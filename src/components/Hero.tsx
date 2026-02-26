export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 py-28 px-6">
      <div className="max-w-4xl mx-auto text-center text-white">
        <div className="inline-block bg-yellow-400/20 text-yellow-300 text-sm font-medium px-4 py-1 rounded-full mb-6">☀️ Harness the Power of the Sun</div>
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
          Clean Energy for a <span className="text-yellow-400">Brighter</span> Future
        </h1>
        <p className="text-green-100 text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Save up to 70% on electricity bills with premium solar panel systems designed and installed by certified professionals.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#" className="bg-yellow-400 text-green-900 font-bold px-8 py-4 rounded-lg hover:bg-yellow-300 transition text-lg">Get Free Quote</a>
          <a href="#" className="border-2 border-white/50 text-white font-bold px-8 py-4 rounded-lg hover:bg-white/10 transition text-lg">See Our Work</a>
        </div>
      </div>
    </section>
  );
}
