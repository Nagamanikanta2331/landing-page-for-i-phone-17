import Image from "next/image";
import Link from "next/link";

export default function FooterSection() {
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

  const colors = [
    { label: "Black", file: "black_Iphone-17.png", param: "black" },
    { label: "Gray", file: "gray_Iphone-17.png", param: "gray" },
    { label: "Green", file: "green_Iphone-17.png", param: "green" },
    { label: "Purple", file: "purple_Iphone-17.png", param: "purple" },
    { label: "Sky Blue", file: "sky_blue_Iphone-17.png", param: "sky_blue" },
    { label: "White", file: "white_Iphone-17.png", param: "white" },
  ];

  return (
    <section className="w-full bg-[#f5f5f7] dark:bg-[#000000] text-black dark:text-white pt-24 pb-8 px-6 md:px-12 flex flex-col items-center">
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
              <Link
                href={`/order?color=${color.param}`}
                key={idx}
                className="flex flex-col items-center gap-4 group w-full cursor-pointer"
              >
                <div className="relative w-full max-w-[160px] aspect-[1/2.1] drop-shadow-xl overflow-hidden rounded-2xl">
                  <Image
                    src={`/different-colors/${color.file}`}
                    alt={`${color.label} iPhone 17`}
                    fill
                    className="object-contain transition-transform duration-300 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 200px"
                  />
                </div>
                <span className="text-sm text-center font-medium mt-2">
                  {color.label}
                </span>
              </Link>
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
