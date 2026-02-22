import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Divinovit | Vitamin D3 Poultry Feed Supplement",
  description:
    "High potency Vitamin D3 poultry feed supplement designed to optimize calcium absorption and enhance poultry performance.",
  keywords: [
    "Poultry feed supplement",
    "Vitamin D3 poultry",
    "Calcium absorption poultry",
    "Divinovit D3",
  ],
  openGraph: {
    title: "Divinovit Poultry Feed Supplement",
    description: "Advanced Vitamin D3 formulation for healthier poultry farms.",
    images: ["/images/farm.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-white text-gray-900`}>
        {children}
      </body>
    </html>
  );
}
