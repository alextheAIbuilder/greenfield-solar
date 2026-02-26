import Hero from "@/components/Hero";

const services = [
  { title: "Residential Solar", desc: "Custom rooftop systems designed to maximize your home's energy production.", icon: "🏠" },
  { title: "Commercial Solar", desc: "Large-scale installations for businesses, warehouses, and office complexes.", icon: "🏢" },
  { title: "Battery Storage", desc: "Store excess energy with cutting-edge lithium battery systems.", icon: "🔋" },
  { title: "EV Charging", desc: "Home and commercial electric vehicle charging station installation.", icon: "⚡" },
  { title: "Maintenance", desc: "Panel cleaning, inverter checks, and performance optimization plans.", icon: "🛠️" },
  { title: "Energy Audits", desc: "Comprehensive assessment of your property's energy usage and savings potential.", icon: "📊" },
];

const stats = [
  { value: "10,000+", label: "Panels Installed" },
  { value: "$2.5M+", label: "Customer Savings" },
  { value: "25yr", label: "Panel Warranty" },
  { value: "48hr", label: "Quote Turnaround" },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* Stats */}
      <section className="bg-green-700 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-bold text-white">{s.value}</div>
              <div className="text-green-200 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-4">Our Solutions</h2>
        <p className="text-gray-500 text-center mb-12 max-w-2xl mx-auto">End-to-end solar energy services from design to installation and beyond.</p>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.title} className="bg-green-50 border border-green-100 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="text-3xl mb-4">{s.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-green-900">{s.title}</h3>
              <p className="text-gray-600 text-sm">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-gray-50 py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: "1", title: "Free Consultation", desc: "We assess your property and design a custom solar plan." },
              { step: "2", title: "Professional Install", desc: "Our certified team installs your system in 1-3 days." },
              { step: "3", title: "Start Saving", desc: "Watch your energy bills drop from day one." },
            ].map((s) => (
              <div key={s.step}>
                <div className="w-12 h-12 bg-yellow-400 text-green-900 font-bold text-xl rounded-full flex items-center justify-center mx-auto mb-4">{s.step}</div>
                <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 py-16 text-center px-6">
        <h2 className="text-3xl font-bold text-white mb-4">Go Solar Today</h2>
        <p className="text-green-100 mb-8 max-w-xl mx-auto">Join thousands of homeowners saving money with clean, renewable energy.</p>
        <a href="#" className="inline-block bg-yellow-400 text-green-900 font-bold px-8 py-3 rounded-lg hover:bg-yellow-300 transition">Get Free Quote</a>
      </section>
    </>
  );
}
