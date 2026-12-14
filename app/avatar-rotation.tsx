"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import styles from "./avatar-rotation.module.css";

const fullTurnSeconds = 12;
const modelUrl = "/models/model.glb";

export function AvatarRotation({ alt, compact = false }: { alt: string; compact?: boolean }) {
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
      return;
    }

    renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 1.65), 2));
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.5;

    const scene = new THREE.Scene();
    scene.add(new THREE.HemisphereLight(0xffffff, 0xaaa2c9, 2.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(2, 4, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xdac6ff, 1.4);
    rimLight.position.set(-3, 3, -3);
    scene.add(rimLight);
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 30);
    camera.position.set(0, 1, 6);
    camera.lookAt(0, 0.9, 0);

    const figure = new THREE.Group();
    let angle = 0;
    let mixer: THREE.AnimationMixer | undefined;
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
      if (previous !== undefined) {
        const delta = Math.min((time - previous) / 1000, 0.05);
        angle += delta * 2 * Math.PI / fullTurnSeconds;
        mixer?.update(delta);
      }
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
      const halfHeight = Math.max(1.13, 0.9 / aspect);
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
      const textures = new Set<THREE.Texture>();
      model.traverse((part) => {
        if (!(part instanceof THREE.Mesh)) return;
        geometries.add(part.geometry);
        const parts = Array.isArray(part.material) ? part.material : [part.material];
        parts.forEach((material) => materials.add(material));
      });
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => {
        Object.values(material).forEach((value) => {
          if (value instanceof THREE.Texture) textures.add(value);
        });
        material.dispose();
      });
      textures.forEach((texture) => texture.dispose());
    }

    const modelRequest = new GLTFLoader().loadAsync(modelUrl);
    void modelRequest.then((gltf) => {
      if (disposed) {
        disposeModel(gltf.scene);
        return;
      }

      const model = gltf.scene;
      const bounds = new THREE.Box3().setFromObject(model);
      const center = bounds.getCenter(new THREE.Vector3());
      const size = bounds.getSize(new THREE.Vector3());
      const scale = 1.8 / Math.max(size.y, 0.01);
      model.scale.setScalar(scale);
      model.position.set(-center.x * scale, -bounds.min.y * scale, -center.z * scale);
      figure.add(model);
      if (gltf.animations.length) {
        mixer = new THREE.AnimationMixer(model);
        mixer.clipAction(gltf.animations[0]).play();
      }
      loaded = true;
      if (!lost) {
        render();
        element.setAttribute("data-rendered", "");
        syncMotion();
      }
    }).catch(() => {
      // The visible fallback remains available if the model cannot load.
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

      mixer?.stopAllAction();
      disposeModel(figure);
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`hero-avatar${compact ? ` ${styles.compact}` : ""}`}>
      <div className={styles.stage} ref={stage} role="img" aria-label={alt}>
        <span className={styles.fallback} aria-hidden="true">JV.</span>
        <canvas aria-hidden="true" className={styles.canvas} ref={surface} />
      </div>
    </div>
  );
}

