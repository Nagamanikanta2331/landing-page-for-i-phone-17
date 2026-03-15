"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function FooterSection() {
  const router = useRouter();

  const specs = [
    {
      title: "A19 Chip",
      subtitle: "6-core CPU \u00B7 5-core GPU \u00B7 Neural Accelerators",
    },
    {
      title: "48MP Camera",
      subtitle: "Dual Fusion system \u00B7 18MP Center Stage front camera",
    },
    {
      title: "30 Hours",
      subtitle: "Video playback battery life \u00B7 50% charge in 20 min",
    },
    {
      title: "\u20B982,900",
      subtitle: "Starting price \u00B7 256GB\u2013512GB storage options",
    },
  ];

  const colorMap: Record<string, string> = {
    'black_Iphone-17.png': 'black',
    'gray_Iphone-17.png': 'gray',
    'green_Iphone-17.png': 'green',
    'purple_Iphone-17.png': 'purple',
    'sky_blue_Iphone-17.png': 'sky_blue',
    'white_Iphone-17.png': 'white',
  };

  const colors = [
    { label: "Black", file: "black_Iphone-17.png", glow: "rgba(100,100,100,0.3)" },
    { label: "Gray", file: "gray_Iphone-17.png", glow: "rgba(142,142,147,0.3)" },
    { label: "Green", file: "green_Iphone-17.png", glow: "rgba(52,199,89,0.3)" },
    { label: "Purple", file: "purple_Iphone-17.png", glow: "rgba(175,82,222,0.3)" },
    { label: "Sky Blue", file: "sky_blue_Iphone-17.png", glow: "rgba(50,173,230,0.3)" },
    { label: "White", file: "white_Iphone-17.png", glow: "rgba(200,200,200,0.3)" },
  ];

  return (
    <section id="footer" className="w-full bg-[#f5f5f7] dark:bg-[#000000] text-black dark:text-white pt-24 pb-8 px-6 md:px-12 flex flex-col items-center">
      {/* Target inner width for layout */}
      <div className="w-full max-w-6xl flex flex-col">
        {/* Section 1 - Key Specs Grid */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-12">
            iPhone 17. The full picture.
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {specs.map((spec, idx) => (
              <div
                key={idx}
                className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-6 flex flex-col justify-center"
              >
                <h3 className="text-2xl pt-2 font-bold mb-1">{spec.title}</h3>
                <p className="text-sm pb-2 text-black/50 dark:text-white/60">
                  {spec.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2 - Color Variants */}
        <div className="mt-8 mb-20 flex flex-col items-center">
          <h2 className="text-2xl md:text-4xl font-bold text-center mb-12">
            Six stunning finishes.
          </h2>
          
          <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-4 justify-items-center">
            {colors.map((color, idx) => (
              <div
                onClick={() => router.push(`/order?color=${colorMap[color.file]}`)}
                key={idx}
                className="flex flex-col items-center gap-4 group w-full cursor-pointer relative"
              >
                <div className="relative w-full max-w-[160px] aspect-[1/2.1] drop-shadow-xl overflow-visible rounded-2xl flex justify-center">
                  {/* Glow effect */}
                  <div 
                    className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[70%] h-[20px] blur-xl rounded-full transition-opacity duration-300 opacity-0 group-hover:opacity-100 z-0"
                    style={{ backgroundColor: color.glow }}
                  />

                  <Image
                    src={`/different-colors/${color.file}`}
                    alt={`${color.label} iPhone 17`}
                    width={320}
                    height={672}
                    className="z-10 h-auto w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 40vw, 160px"
                    unoptimized
                  />

                  {/* Hover pill */}
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 bg-white/90 dark:bg-black/80 text-black dark:text-white rounded-full px-3 py-1 text-xs font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-250 ease-in-out z-20 whitespace-nowrap shadow-lg">
                    Order in {color.label}
                  </div>
                </div>
                <span className="text-sm text-center font-medium mt-2">
                  {color.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3 - Bottom footer bar */}
      <div className="w-full border-t border-black/10 dark:border-white/10 pt-6 mt-8">
        <p className="text-xs text-center text-black/30 dark:text-white/30">
          iPhone 17 &middot; Apple Inc. &middot; Concept Landing Page
        </p>
      </div>
    </section>
  );
}
