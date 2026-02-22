export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-10 text-center text-sm">
      <div className="max-w-6xl mx-auto px-6">
        © {new Date().getFullYear()} Divinovit. All rights reserved.
      </div>
    </footer>
  );
}
