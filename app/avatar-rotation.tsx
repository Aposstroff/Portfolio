"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import front from "../public/images/avatar-julien-reference-hd.webp";
import { createAvatarMaterial } from "./avatar-material";
import styles from "./avatar-rotation.module.css";

const fullTurnSeconds = 6;
const modelUrl = "/models/avatar-julien-detail-hd.glb";

export function AvatarRotation({ alt }: { alt: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const surface = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const element = stage.current;
    const canvas = surface.current;
    if (!element || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return; // Keep the illustrated front view when WebGL is unavailable.
    }

    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.65), 2));
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 2, -2, 0.1, 30);
    camera.position.set(0, 2.45, 8);
    camera.lookAt(0, 1.73, 0);

    const figure = new THREE.Group();
    let angle = 0;
    figure.rotation.y = angle;
    scene.add(figure);

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let previous: number | undefined;
    let animation = 0;
    let lost = false;
    let loaded = false;
    let disposed = false;

    function render() {
      if (!lost) renderer.render(scene, camera);
    }

    function draw(time: number) {
      if (previous !== undefined) angle += Math.min((time - previous) / 1000, 0.05) * 2 * Math.PI / fullTurnSeconds;
      previous = time;
      figure.rotation.y = angle;
      render();
      animation = window.requestAnimationFrame(draw);
    }

    function syncMotion() {
      window.cancelAnimationFrame(animation);
      previous = undefined;
      if (loaded && !lost && !document.hidden && !preference.matches) animation = window.requestAnimationFrame(draw);
    }

    function resize() {
      if (!element) return;
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      const aspect = width / height;
      const halfHeight = Math.max(1.86, 0.8 / aspect);
      camera.left = -halfHeight * aspect;
      camera.right = halfHeight * aspect;
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      render();
    }

    function loseContext(event: Event) {
      event.preventDefault();
      lost = true;
      element?.removeAttribute("data-rendered");
      syncMotion();
    }

    function restoreContext() {
      lost = false;
      resize();
      if (loaded) element?.setAttribute("data-rendered", "");
      syncMotion();
    }

    const observer = new ResizeObserver(resize);
    observer.observe(element);
    canvas.addEventListener("webglcontextlost", loseContext);
    canvas.addEventListener("webglcontextrestored", restoreContext);
    preference.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncMotion);
    resize();

    function disposeModel(model: THREE.Object3D) {
      const geometries = new Set<THREE.BufferGeometry>();
      const materials = new Set<THREE.Material>();
      model.traverse((part) => {
        if (!(part instanceof THREE.Mesh)) return;
        geometries.add(part.geometry);
        const parts = Array.isArray(part.material) ? part.material : [part.material];
        parts.forEach((material) => materials.add(material));
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => {
        if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
        material.dispose();
      });
    }

    const modelRequest = new GLTFLoader().loadAsync(modelUrl);
    const textureRequest = new THREE.TextureLoader().loadAsync(front.src);
    void Promise.allSettled([modelRequest, textureRequest]).then(([modelResult, textureResult]) => {
      if (disposed || modelResult.status !== "fulfilled" || textureResult.status !== "fulfilled") {
        if (modelResult.status === "fulfilled") disposeModel(modelResult.value.scene);
        if (textureResult.status === "fulfilled") textureResult.value.dispose();
        return;
      }

      const model = modelResult.value.scene;
      const portraitTexture = textureResult.value;
      portraitTexture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 8);
      const detailedMaterial = createAvatarMaterial(portraitTexture);
      detailedMaterial.addEventListener("dispose", () => portraitTexture.dispose());
      const originalMaterials = new Set<THREE.Material>();
      model.traverse((part) => {
        if (!(part instanceof THREE.Mesh)) return;
        const materials = Array.isArray(part.material) ? part.material : [part.material];
        materials.forEach((material) => originalMaterials.add(material));
        part.material = detailedMaterial;
      });
      originalMaterials.forEach((material) => material.dispose());
      figure.add(model);
      loaded = true;
      if (!lost) {
        render();
        element.setAttribute("data-rendered", "");
        syncMotion();
      }
    });

    return () => {
      disposed = true;
      lost = true;
      syncMotion();
      observer.disconnect();
      element.removeAttribute("data-rendered");
      canvas.removeEventListener("webglcontextlost", loseContext);
      canvas.removeEventListener("webglcontextrestored", restoreContext);
      preference.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncMotion);

      disposeModel(figure);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="hero-avatar">
      <div className={styles.stage} ref={stage} role="img" aria-label={alt}>
        <Image src={front} alt="" className={styles.fallback} unoptimized loading="eager" />
        <canvas aria-hidden="true" className={styles.canvas} ref={surface} />
      </div>
    </div>
  );
}

