"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";
import { useTheme } from "../context/ThemeContext";

export default function ModelSection() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const { theme } = useTheme();

  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    if (sceneRef.current) {
      sceneRef.current.background = new THREE.Color("#000000");
    }
  }, [theme]);

  useEffect(() => {
    if (!mountRef.current) return;
    // Prevent multiple initializations in React strict mode
    if (sceneRef.current) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color("#000000");
    
    // 2. Camera setup
    const initialAspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(
      45,
      initialAspect,
      0.1,
      100
    );
    camera.position.z = initialAspect < 1 ? 9 : 5;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    mountRef.current.appendChild(renderer.domElement);

    // 4. Controls setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.enableZoom = false;

    // 5. Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 2.0);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.5);
    dirLight1.position.set(4, 6, 4);
    dirLight1.castShadow = false;
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 1.2);
    dirLight2.position.set(-4, 2, 2);
    scene.add(dirLight2);

    const dirLight3 = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight3.position.set(0, 3, -5);
    scene.add(dirLight3);

    // 6. Load Model
    const loader = new GLTFLoader();

    loader.load(
      "/3d-model/iphone_16_plus.glb",
      (gltf) => {
        const model = gltf.scene;
        
        // Prepare original materials and set to transparent
        const originalMaterials = new Map<THREE.Material, boolean>();
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
            
            materials.forEach(mat => {
              if (!originalMaterials.has(mat)) {
                originalMaterials.set(mat, mat.transparent);
                mat.transparent = true;
                mat.opacity = 0;
                mat.needsUpdate = true;
              }
            });
          }
        });

        // Center and scale model depending on its actual size
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        
        const maxDim = Math.max(size.x, size.y, size.z);
        const targetSize = window.innerWidth < 768 ? 2.5 : 3.5;
        const scale = targetSize / maxDim;
        model.scale.set(scale, scale, scale);

        const scaledBox = new THREE.Box3().setFromObject(model);
        const center = scaledBox.getCenter(new THREE.Vector3());
        model.position.sub(center); 
        
        const wrapper = new THREE.Group();
        wrapper.add(model);
        scene.add(wrapper);

        // Intro animation
        const animState = { opacity: 0, y: -3 };
        
        gsap.to(animState, {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          onUpdate: () => {
             wrapper.position.y = animState.y;
             const updatedMats = new Set();
             model.traverse((child) => {
               if ((child as THREE.Mesh).isMesh) {
                 const mesh = child as THREE.Mesh;
                 const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                 materials.forEach(mat => {
                   if (!updatedMats.has(mat)) {
                     updatedMats.add(mat);
                     mat.opacity = animState.opacity;
                   }
                 });
               }
             });
          },
          onComplete: () => {
             const updatedMats = new Set();
             model.traverse((child) => {
               if ((child as THREE.Mesh).isMesh) {
                 const mesh = child as THREE.Mesh;
                 const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                 materials.forEach(mat => {
                   if (!updatedMats.has(mat)) {
                     updatedMats.add(mat);
                     if (originalMaterials.has(mat) && !originalMaterials.get(mat)) {
                       mat.transparent = false;
                       mat.needsUpdate = true;
                     }
                   }
                 });
               }
             });

             gsap.to(wrapper.position, {
               y: 0.1,
               duration: 1.5,
               ease: "sine.inOut",
               repeat: -1,
               yoyo: true
             });
          }
        });
      },
      undefined,
      (error) => {
        console.error("Error loading model:", error);
      }
    );

    // 7. Render loop
    let reqId: number;
    const animate = () => {
      reqId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // 8. Resize handling
    const mountNode = mountRef.current;
    const handleResize = () => {
      if (!mountNode) return;
      const resAspect = mountNode.clientWidth / mountNode.clientHeight;
      camera.aspect = resAspect;
      camera.position.z = resAspect < 1 ? 9 : 5;
      camera.updateProjectionMatrix();
      renderer.setSize(mountNode.clientWidth, mountNode.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(reqId);
      // Wait, we cannot easily wipe everything here if we separated applyLighting.
      // But typical React 18 strict mode mount/unmount will wipe DOM node.
      if (mountNode && renderer.domElement) {
        mountNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
      sceneRef.current = null;
    };
  }, []); // Remove theme from dependency array

  return (
    <section className="relative w-full h-[60vh] md:h-screen bg-[#000000] flex flex-col items-center justify-center overflow-hidden transition-colors duration-500">
      {/* Headings */}
      <div className="absolute top-12 md:top-32 left-0 right-0 z-10 flex flex-col items-center pointer-events-none px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-white opacity-0 animate-fade-in-up" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
          Experience iPhone 17
        </h2>
        <p className="text-base md:text-lg text-center text-white/60 mt-2 opacity-0 animate-fade-in-up" style={{ animationDelay: "0.8s", animationFillMode: "forwards" }}>
          Turn it. Explore it. Feel it.
        </p>
      </div>

      {/* 3D Canvas Container */}
      <div
        ref={mountRef}
        onPointerDown={() => setHasInteracted(true)}
        onTouchStart={() => setHasInteracted(true)}
        className="w-full h-full cursor-grab active:cursor-grabbing"
      />

      {/* Helper Label */}
      <div
        className={`absolute bottom-16 md:bottom-24 left-0 right-0 z-10 flex justify-center pointer-events-none transition-opacity duration-700 ${
          hasInteracted ? "opacity-0" : "opacity-100"
        }`}
      >
        <p className="flex items-center gap-2 text-sm text-white/50 bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-8.4l5.67-5.67" />
          </svg>
          Drag to explore
        </p>
      </div>
    </section>
  );
}
