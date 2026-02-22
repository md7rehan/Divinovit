import Image from "next/image";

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
    <circle cx="6.5" cy="6.5" r="2.5" />
    <circle cx="17.5" cy="17.5" r="2.5" />
    <circle cx="17.5" cy="6.5" r="2.5" />
    <circle cx="6.5" cy="17.5" r="2.5" />
    <line x1="8.5" y1="8.5" x2="15.5" y2="15.5" />
    <line x1="15.5" y1="8.5" x2="8.5" y2="15.5" />
  </svg>
);

const EggShellIcon = () => (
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
    <path d="M12 2C7 2 3 7 3 12.5 3 18 7.5 22 12 22s9-4 9-9.5C21 7 17 2 12 2z" />
    <path d="M8 12l2 2 4-4" />
  </svg>
);

const LightningIcon = () => (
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
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

const TrendingUpIcon = () => (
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
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
    <polyline points="17 6 23 6 23 12" />
  </svg>
);

const benefits = [
  {
    icon: <BoneIcon />,
    title: "Stronger Bone Development",
    desc: "Optimizes calcium metabolism for robust skeletal structure in poultry.",
  },
  {
    icon: <EggShellIcon />,
    title: "Improved Egg Shell Quality",
    desc: "Lowers crack rates and improves shell thickness and quality.",
  },
  {
    icon: <LightningIcon />,
    title: "Prevents Hypocalcaemia",
    desc: "Maintains optimal blood calcium levels to prevent metabolic disorders.",
  },
  {
    icon: <TrendingUpIcon />,
    title: "Optimized Growth Performance",
    desc: "Enhances feed conversion and accelerates healthy weight gain.",
  },
];

export default function Benefits() {
  return (
    <section className="relative py-16 md:py-20 overflow-hidden">
      {/* Farm background — bright, minimal tint */}
      <div className="absolute inset-0">
        <Image
          src="/images/farm.png"
          alt="Farm Background"
          fill
          className="object-cover"
        />
        {/* Very light overlay so farm image remains bright and visible */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-10">
          Benefits of Divinovit
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {benefits.map((item, i) => (
            <div
              key={i}
              className="bg-white rounded-xl p-6 flex flex-col items-center text-center shadow-md hover:shadow-lg transition"
            >
              {/* Solid blue icon circle */}
              <div className="w-14 h-14 rounded-full bg-blue-700 flex items-center justify-center text-white mb-4 flex-shrink-0">
                {item.icon}
              </div>
              <h3 className="font-bold text-blue-900 text-sm mb-2">
                {item.title}
              </h3>
              <p className="text-gray-500 text-xs leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
