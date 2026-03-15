"use client";

import dynamic from "next/dynamic";

const ModelSection = dynamic(() => import("./ModelSection"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[60vh] md:h-screen flex items-center justify-center bg-[#f5f5f7] dark:bg-black text-black dark:text-white">
      Loading 3D Model...
    </div>
  ),
});

export default function DynamicModel() {
  return <ModelSection />;
}