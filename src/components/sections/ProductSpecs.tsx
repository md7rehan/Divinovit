const ScaleIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="12" y1="3" x2="12" y2="21" />
    <path d="M5 21h14" />
    <path d="M5 9l-2 6h4l-2-6z" />
    <path d="M19 9l-2 6h4l-2-6z" />
    <line x1="5" y1="9" x2="12" y2="6" />
    <line x1="19" y1="9" x2="12" y2="6" />
  </svg>
);

export default function ProductSpecs() {
  return (
    <section id="specs" className="py-12 md:py-14 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10 text-gray-800">
          Product Specifications
        </h2>

        {/* Top row: Divinovit | spacer | Composition */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-4 md:mb-6">
          {/* Divinovit Card */}
          <div className="border border-gray-200 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 text-base mb-4">Divinovit</h3>
            <div className="space-y-3 text-sm text-gray-600 divide-y divide-gray-100">
              <div className="flex gap-2 pb-2">
                <span className="text-gray-500">Category:</span>
                <span>Poultry Feed Supplement</span>
              </div>
              <div className="flex gap-2 py-2">
                <span className="text-gray-500">Form:</span>
                <span>Powder</span>
              </div>
              <div className="flex gap-2 pt-2">
                <span className="text-gray-500">Net Weight:</span>
                <span>25 kg</span>
              </div>
            </div>
          </div>

          {/* Empty spacer (middle column) */}
          <div className="hidden md:block" />

          {/* Composition Card */}
          <div className="border border-gray-200 rounded-xl p-6">
            <h3 className="font-bold text-blue-900 text-base mb-4">Composition</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
                Vitamin D3 200,000 IU
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
                Cholecalciferol
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-500 flex-shrink-0" />
                Mineral Support Base
              </li>
            </ul>
          </div>
        </div>

        {/* Full-width Usage Guidelines */}
        <div className="border border-gray-200 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="text-blue-700">
              <ScaleIcon />
            </div>
            <h3 className="font-bold text-blue-900 text-base">Usage Guidelines</h3>
          </div>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-1.5 flex-shrink-0" />
              <span>
                <span className="font-medium text-gray-700">Broilers / Layers:</span>{" "}
                50 – 100g per ton feed
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-1.5 flex-shrink-0" />
              <span>
                <span className="font-medium text-gray-700">Breeders:</span>{" "}
                100 – 150g per ton feed
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-1.5 h-1.5 rounded-full bg-gray-500 mt-1.5 flex-shrink-0" />
              <span>
                <span className="font-medium text-gray-700">Store:</span>{" "}
                Store in a cool, dry place.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
