const FlaskIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 3h6v7.5l3.5 6.04A2 2 0 0 1 16.76 20H7.24a2 2 0 0 1-1.74-3.46L9 10.5V3z" />
    <line x1="6" y1="14" x2="18" y2="14" />
  </svg>
);

const BalanceIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="5" r="1" />
    <path d="M12 6v13" />
    <path d="M5 21h14" />
    <path d="M5 9l-2 6h4l-2-6z" />
    <path d="M19 9l-2 6h4l-2-6z" />
    <line x1="5" y1="9" x2="12" y2="6" />
    <line x1="19" y1="9" x2="12" y2="6" />
  </svg>
);

const ShieldCheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="22"
    height="22"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </svg>
);

export default function FeatureHighlights() {
  const features = [
    {
      icon: <FlaskIcon />,
      title: "High Potency Formula",
      desc: "Scientifically formulated 200,000 IU Vitamin D3 for lean gene senses.",
    },
    {
      icon: <BalanceIcon />,
      title: "Scientifically Balanced",
      desc: "Optimized, balanced formulation for calcium absorption and poultry productivity.",
    },
    {
      icon: <ShieldCheckIcon />,
      title: "Quality Assured",
      desc: "Stringent industry-standard filtration and testing ensure superior quality control.",
    },
  ];

  return (
    <section className="py-14 md:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <h2 className="text-center text-lg sm:text-xl md:text-3xl font-bold mb-8 md:mb-10">
          <span className="text-blue-800">Precision Nutrition</span>
          <span className="text-gray-500 font-normal"> for Poultry Excellence</span>
        </h2>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-700 flex-shrink-0">
                  {item.icon}
                </div>
                <h3 className="font-bold text-blue-900 text-base">{item.title}</h3>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
