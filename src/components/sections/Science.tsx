const SunIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const DropletIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 2C6 8 4 12 4 15a8 8 0 0 0 16 0c0-3-2-7-8-13z" />
  </svg>
);

const BoneIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M17 10c.7-.7 1.69-1 2.5-1 1.93 0 3.5 1.57 3.5 3.5S21.43 16 19.5 16c-.81 0-1.8-.3-2.5-1L14 12l3-2z" />
    <path d="M7 14c-.7.7-1.69 1-2.5 1C2.57 15 1 13.43 1 11.5S2.57 8 4.5 8c.81 0 1.8.3 2.5 1l3 3-3 2z" />
    <line x1="14" y1="12" x2="10" y2="12" />
    <path d="M10 7c-.7-.7-1-1.69-1-2.5C9 2.57 10.57 1 12.5 1S16 2.57 16 4.5c0 .81-.3 1.8-1 2.5L12 10l-2-3z" />
    <path d="M14 17c.7.7 1 1.69 1 2.5 0 1.93-1.57 3.5-3.5 3.5S8 21.43 8 19.5c0-.81.3-1.8 1-2.5l3-3 2 3z" />
  </svg>
);

const EggIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 22C6.5 22 2 17 2 12 2 6.5 6.5 2 12 2s10 4.5 10 10c0 5-4.5 10-10 10z" />
  </svg>
);

const ChevronRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#93c5fd"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const steps = [
  {
    icon: <SunIcon />,
    title: "Vitamin D3",
    desc: "Activates calcium absorption in poultry.",
  },
  {
    icon: <DropletIcon />,
    title: "Calcium Absorption",
    desc: "Enhances calcium uptake for bone structure.",
  },
  {
    icon: <BoneIcon />,
    title: "Bone Strength",
    desc: "Builds stronger musculoskeletal framework for poultry productivity.",
  },
  {
    icon: <EggIcon />,
    title: "Egg Shell Quality",
    desc: "Boosts egg shell integrity and production performance.",
  },
];

export default function Science() {
  return (
    <section className="py-12 md:py-16 bg-white text-center">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-8 md:mb-10 text-gray-800">
          The Role of{" "}
          <span className="text-blue-700">Vitamin D3</span>{" "}
          in Poultry Nutrition
        </h2>

        {/* Flow Steps */}
        <div className="flex flex-col md:flex-row items-center md:items-start justify-center">
          {steps.map((step, i) => (
            <div key={i} className="flex md:flex-row flex-col items-center md:items-start flex-1">
              {/* Step Item */}
              <div className="flex flex-col items-center text-center flex-1 px-2">
                {/* Icon Circle */}
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-blue-900 flex items-center justify-center text-white mb-3 shadow-lg">
                  {step.icon}
                </div>
                <p className="font-bold text-blue-800 text-sm mb-1">{step.title}</p>
                <p className="text-gray-500 text-xs leading-relaxed max-w-[130px] mx-auto">
                  {step.desc}
                </p>
              </div>

              {/* Arrow between steps */}
              {i < steps.length - 1 && (
                <div className="flex items-center justify-center md:mt-6 my-1 md:my-0 flex-shrink-0">
                  <div className="rotate-90 md:rotate-0">
                    <ChevronRight />
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
