"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import styles from "./truffle-network.module.css";

type Point = [number, number, number];
type Node = { position: Point; color: string; size?: number };
type Edge = { from: Point; to: Point; color: string; stage: number };

const cyan = "#8cddf4";
const violet = "#c9a8ff";
const existingColor = "#ffe1a8";
const outputColors = ["#a7e8d0", "#f6c982", "#f5a2b3"];
const models = [
  ["MLP", "Premier réseau"],
  ["CNN 1D", "Branche envisagée"],
  ["LSTM", "Branche envisagée"],
  ["GRU", "Branche envisagée"],
  ["TCN", "Branche envisagée"],
  ["Transformer", "Branche envisagée"],
];

// Adapted from the illustrative architecture supplied in truffle-3d.zip.
function buildNetwork() {
  const nodes: Node[] = [];
  const edges: Edge[] = [];
  const add = (position: Point, color: string, size?: number) => {
    nodes.push({ position, color, size });
    return position;
  };
  const layer = (x: number, y: number, z: number, count: number, color: string, spacing = 0.25) =>
    Array.from({ length: count }, (_, index) => add([x, y + (index - (count - 1) / 2) * spacing, z], color));
  const connect = (from: Point[], to: Point[], color: string, stage: number) =>
    from.forEach((start) => to.forEach((end) => edges.push({ from: start, to: end, color, stage })));

  const input = layer(-7, 0, 0, 5, cyan, 0.38);
  const features = layer(-5.8, 0, 0, 7, cyan, 0.28);
  connect(input, features, cyan, 0);

  const branchOutputs: Point[][] = [];
  models.forEach((_, index) => {
    const y = (1 - (index % 3)) * 2;
    const z = index < 3 ? -1.35 : 1.35;
    const branchColor = index === 0 ? existingColor : violet;
    const first = layer(-4.3, y, z, 4, branchColor);
    const second = layer(-3.3, y, z, 5, branchColor);
    const third = layer(-2.3, y, z, 3, branchColor);
    const last = layer(-1.3, y, z, 3, index === 0 ? existingColor : cyan);
    connect(features, first, branchColor, 1);
    connect(first, second, branchColor, 2);
    connect(second, third, branchColor, 3);
    connect(third, last, branchColor, 4);
    branchOutputs.push(last);
  });

  const probabilities = Array.from({ length: 18 }, (_, index) =>
    add([0, (index % 6 - 2.5) * 0.24, (Math.floor(index / 6) - 1) * 0.36], cyan, 0.055));
  branchOutputs.flat().forEach((point, index) => connect([point], [probabilities[index]], cyan, 5));
  const meta1 = layer(1.3, 0, 0, 8, violet);
  const meta2 = layer(2.4, 0, 0, 6, violet);
  const meta3 = layer(3.5, 0, 0, 4, violet);
  connect(probabilities, meta1, violet, 6);
  connect(meta1, meta2, violet, 7);
  connect(meta2, meta3, violet, 8);
  outputColors.forEach((color, index) => {
    const output = add([5, 0.8 - index * 0.8, 0], color, 0.12);
    connect(meta3, [output], color, 9);
  });
  return { nodes, edges };
}

export function TruffleNetwork() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotateRef = useRef(true);
  const runAt = useRef<number | null>(null);
  const [rotate, setRotate] = useState(true);
  const [labels, setLabels] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      container.setAttribute("data-unavailable", "");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    const controls = new OrbitControls(camera, canvas);
    controls.target.set(-1, 0, 0);
    controls.enableDamping = true;
    controls.autoRotateSpeed = 0.45;
    controls.enablePan = false;
    controls.minDistance = 7;
    controls.maxDistance = 32;

    const { nodes, edges } = buildNetwork();
    const positions = new Float32Array(edges.length * 6);
    const colors = new Float32Array(edges.length * 6);
    edges.forEach((edge, index) => {
      positions.set([...edge.from, ...edge.to], index * 6);
      const color = new THREE.Color(edge.color);
      colors.set([color.r, color.g, color.b, color.r, color.g, color.b], index * 6);
    });
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    lineGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.28, depthWrite: false });
    scene.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const sphereGeometry = new THREE.SphereGeometry(1, 12, 9);
    const nodeMaterials: THREE.MeshBasicMaterial[] = [];
    const transform = new THREE.Object3D();
    for (const color of [cyan, violet, existingColor, ...outputColors]) {
      const group = nodes.filter((node) => node.color === color);
      const material = new THREE.MeshBasicMaterial({ color });
      const mesh = new THREE.InstancedMesh(sphereGeometry, material, group.length);
      group.forEach((node, index) => {
        transform.position.set(...node.position);
        transform.scale.setScalar(node.size ?? 0.085);
        transform.updateMatrix();
        mesh.setMatrixAt(index, transform.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      scene.add(mesh);
      nodeMaterials.push(material);
    }

    const pulseGeometry = new THREE.SphereGeometry(0.042, 7, 6);
    const pulseMaterial = new THREE.MeshBasicMaterial({ color: "#edfbff" });
    const pulses = new THREE.InstancedMesh(pulseGeometry, pulseMaterial, edges.length);
    pulses.frustumCulled = false;
    const startPoints = edges.map(({ from }) => new THREE.Vector3(...from));
    const endPoints = edges.map(({ to }) => new THREE.Vector3(...to));
    const blank = new THREE.Object3D();
    blank.scale.setScalar(0);
    blank.updateMatrix();
    edges.forEach((_, index) => pulses.setMatrixAt(index, blank.matrix));
    pulses.instanceMatrix.needsUpdate = true;
    scene.add(pulses);

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let onScreen = false;
    let animation = 0;
    const visibility = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; });
    visibility.observe(container);
    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.set(1.5, 2.2, Math.max(10, 15 / camera.aspect));
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    };
    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(container);
    resize();

    const animate = (time: number) => {
      if (onScreen && !document.hidden) {
        controls.autoRotate = rotateRef.current && !motionPreference.matches;
        controls.update();
        if (runAt.current !== null) {
          const elapsed = (time - runAt.current) / 1000;
          edges.forEach((edge, index) => {
            const progress = (elapsed - edge.stage * 0.48) / 0.48;
            transform.position.copy(startPoints[index]).lerp(endPoints[index], Math.max(0, Math.min(1, progress)));
            transform.scale.setScalar(progress >= 0 && progress <= 1 ? 1 : 0);
            transform.updateMatrix();
            pulses.setMatrixAt(index, transform.matrix);
          });
          pulses.instanceMatrix.needsUpdate = true;
          if (elapsed > 5.3) runAt.current = null;
        }
        renderer.render(scene, camera);
      }
      animation = window.requestAnimationFrame(animate);
    };
    animation = window.requestAnimationFrame(animate);
    container.setAttribute("data-ready", "");

    return () => {
      window.cancelAnimationFrame(animation);
      visibility.disconnect();
      sizeObserver.disconnect();
      controls.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      sphereGeometry.dispose();
      nodeMaterials.forEach((material) => material.dispose());
      pulseGeometry.dispose();
      pulseMaterial.dispose();
      renderer.dispose();
      container.removeAttribute("data-ready");
    };
  }, []);

  return (
    <section className={styles.figure} aria-labelledby="truffle-network-title">
      <header className={styles.header}>
        <div>
          <p className={styles.kicker}>TRUFFLE / MLP EN PLACE · SUITE EN PROJET</p>
          <h2 id="truffle-network-title">Du marché aux trois signaux</h2>
        </div>
        <span className={styles.mode}>Schéma 3D</span>
      </header>
      <div className={styles.stage} ref={containerRef}>
        <canvas ref={canvasRef} role="img" aria-label="Schéma 3D illustratif : données de marché, MLP existant en surbrillance, cinq autres modèles envisagés, dix-huit probabilités et méta-MLP cibles" />
        <p className={styles.fallback}>Visualisation 3D indisponible sur cet appareil.</p>
        {labels && <div className={styles.axis} aria-hidden="true"><span>OHLCV → VARIABLES</span><span>MLP EN PLACE · SUITE ENVISAGÉE</span><span>MÉTA-MLP → SORTIES</span></div>}
      </div>
      {labels && <ul className={styles.models} aria-label="Modèles représentés">{models.map(([name, detail], index) => <li className={index === 0 ? styles.currentModel : undefined} key={name}><strong>{name}</strong>{index === 0 && <em>Existant</em>}<span>{detail}</span></li>)}</ul>}
      <div className={styles.controls}>
        <button type="button" onClick={() => { runAt.current = performance.now(); }}>Simuler la propagation</button>
        <button type="button" aria-pressed={rotate} onClick={() => { rotateRef.current = !rotate; setRotate(!rotate); }}>Rotation : {rotate ? "activée" : "arrêtée"}</button>
        <button type="button" aria-pressed={labels} onClick={() => setLabels((value) => !value)}>Légendes : {labels ? "visibles" : "masquées"}</button>
      </div>
      <p className={styles.note}>Glisser pour tourner · Molette pour zoomer. Le MLP est le modèle existant ; les autres branches et l’assemblage final illustrent une cible. Les nœuds ne représentent pas les neurones exacts et l’animation n’effectue aucune prédiction.</p>
    </section>
  );
}
