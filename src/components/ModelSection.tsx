"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

export default function ModelSection() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    // 1. Scene setup
    const scene = new THREE.Scene();
    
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // 4. Controls setup
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.enableZoom = false; // Usually good to disable zoom for this kind of experience
    controls.minPolarAngle = Math.PI / 4;
    controls.maxPolarAngle = Math.PI / 1.5;

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2);
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.5);
    dirLight2.position.set(-5, -5, -5);
    scene.add(dirLight2);

    // 6. Load Model
    const loader = new GLTFLoader();
    let model: THREE.Group | null = null;

    loader.load(
      "/3d-model/iphone_16_plus.glb",
      (gltf) => {
        model = gltf.scene;
        
        // Prepare original materials and set to transparent
        const originalMaterials = new Map<THREE.Material, boolean>();
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            // Handle array of materials or single material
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
        
        // Calculate the maximum dimension of the model to normalize scale
        const maxDim = Math.max(size.x, size.y, size.z);
        const targetSize = window.innerWidth < 768 ? 2.5 : 3.5; // Adjusted size for desktop/mobile
        const scale = targetSize / maxDim;
        model.scale.set(scale, scale, scale);

        // Recompute box after scaling to properly center
        const scaledBox = new THREE.Box3().setFromObject(model);
        const center = scaledBox.getCenter(new THREE.Vector3());
        model.position.sub(center); // Centers the geometry
        
        // Add model to a wrapper group so we can animate the wrapper's Y position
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
            if (wrapper && model) {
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
            }
          },
          onComplete: () => {
            // Restore original transparency state (mainly to fix sorting issues if any)
            if (model) {
              const updatedMats = new Set();
              model.traverse((child) => {
                if ((child as THREE.Mesh).isMesh) {
                  const mesh = child as THREE.Mesh;
                  const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                  materials.forEach(mat => {
                    if (!updatedMats.has(mat)) {
                      updatedMats.add(mat);
                      // Restore if it wasn't originally transparent
                      if (originalMaterials.has(mat) && !originalMaterials.get(mat)) {
                        mat.transparent = false;
                        mat.needsUpdate = true;
                      }
                    }
                  });
                }
              });

              // Start floating animation
              gsap.to(wrapper.position, {
                y: 0.1,
                duration: 1.5,
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true
              });
            }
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
      if (mountNode && renderer.domElement) {
        mountNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <section className="relative w-full h-[60vh] md:h-screen bg-[#f5f5f7] dark:bg-[#000000] flex flex-col items-center justify-center overflow-hidden">
      {/* Headings */}
      <div className="absolute top-12 md:top-32 left-0 right-0 z-10 flex flex-col items-center pointer-events-none px-4">
        <h2 className="text-3xl md:text-5xl font-bold text-center text-black dark:text-white">
          Experience iPhone 17
        </h2>
        <p className="text-base md:text-lg text-center text-black/50 dark:text-white/60 mt-2">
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
        <p className="flex items-center gap-2 text-sm text-black/50 dark:text-white/50 bg-black/5 dark:bg-white/10 px-4 py-2 rounded-full backdrop-blur-md">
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
