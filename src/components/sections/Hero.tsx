import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden min-h-[320px] sm:min-h-[440px] md:min-h-[540px] flex items-center">
      {/* Background */}
      <Image
        src="/images/farm.png"
        alt="Modern Poultry Farm"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 py-10 md:py-20">
        {/* Always 2 columns — text left, bag right */}
        <div className="grid grid-cols-2 items-center gap-4 md:gap-12">
          {/* TEXT */}
          <div className="text-white">
            <h1 className="text-lg sm:text-3xl md:text-5xl font-bold leading-tight mb-1.5 md:mb-3">
              Advanced Poultry Feed Supplementation
            </h1>

            <p className="text-xs sm:text-lg md:text-xl font-semibold text-gray-200 mb-2 md:mb-4">
              For Healthier Farm Performance
            </p>

            <p className="hidden sm:block text-xs sm:text-sm md:text-base text-gray-300 mb-5 md:mb-8 max-w-md">
              Scientific Vitamin D3 formulation to enhance calcium absorption
              and boost poultry productivity.
            </p>

            <div className="flex flex-col gap-2 sm:flex-row sm:gap-3 mt-3 sm:mt-0">
              <a
                href="#contact"
                className="bg-blue-700 hover:bg-blue-800 text-white px-3 py-2 md:px-6 md:py-3 rounded-md font-medium text-[10px] sm:text-sm transition text-center"
              >
                Request Product Info
              </a>
              <a
                href="#specs"
                className="border border-white text-white hover:bg-white hover:text-gray-900 px-3 py-2 md:px-6 md:py-3 rounded-md font-medium text-[10px] sm:text-sm transition text-center"
              >
                View Specifications
              </a>
            </div>
          </div>

          {/* PRODUCT BAG — fills its column fully */}
          <div className="flex items-center justify-center md:justify-end">
            <Image
              src="/images/product-bag.png"
              alt="Divinovit Vitamin D3"
              width={600}
              height={720}
              className="w-full max-w-[200px] sm:max-w-[300px] md:max-w-[500px] h-auto drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
