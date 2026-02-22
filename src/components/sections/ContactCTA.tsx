export default function ContactCTA() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-20 scroll-mt-24"
      style={{ backgroundColor: "#0d1f4e" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <h2
          id="contact-heading"
          className="text-2xl md:text-3xl font-bold text-white text-center mb-10"
        >
          Partner With Divinovit
        </h2>

        <form className="space-y-4">
          {/* Row 1: Name | Company | Email */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              id="name"
              type="text"
              placeholder="Name"
              className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              id="company"
              type="text"
              placeholder="Company"
              className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              id="email"
              type="email"
              placeholder="Email"
              className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          {/* Row 2: Phone | (empty) | Message */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              id="phone"
              type="tel"
              placeholder="Phone"
              className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <div className="hidden md:block" />
            <textarea
              id="message"
              placeholder="Message"
              rows={3}
              className="w-full px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>

          {/* Submit */}
          <div className="flex justify-center pt-2">
            <button
              type="submit"
              className="bg-blue-700 hover:bg-blue-800 text-white font-medium px-16 py-3 rounded-md transition text-sm"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
