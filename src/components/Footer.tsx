export default function Footer() {
  return (
    <footer className="bg-green-900 text-white py-12 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold mb-3">Greenfield <span className="text-yellow-400">Solar</span></h3>
          <p className="text-green-300 text-sm">Making clean energy accessible for homes and businesses since 2012.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Solutions</h4>
          <ul className="space-y-2 text-sm text-green-300">
            <li><a href="#" className="hover:text-yellow-400">Residential Solar</a></li>
            <li><a href="#" className="hover:text-yellow-400">Commercial Solar</a></li>
            <li><a href="#" className="hover:text-yellow-400">Battery Storage</a></li>
            <li><a href="#" className="hover:text-yellow-400">EV Charging</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Resources</h4>
          <ul className="space-y-2 text-sm text-green-300">
            <li><a href="#" className="hover:text-yellow-400">Solar Calculator</a></li>
            <li><a href="#" className="hover:text-yellow-400">Tax Credits Guide</a></li>
            <li><a href="#" className="hover:text-yellow-400">Blog</a></li>
            <li><a href="#" className="hover:text-yellow-400">FAQ</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Contact</h4>
          <p className="text-xl font-bold text-yellow-400">(555) 867-SOLAR</p>
          <p className="text-green-300 text-sm mt-2">hello@greenfieldsolar.com</p>
          <p className="text-green-300 text-sm">456 Sunray Blvd, Suite 200</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-green-800 text-center text-green-400 text-sm">
        © {new Date().getFullYear()} Greenfield Solar Inc. All rights reserved. License #SOL-2024-5678
      </div>
    </footer>
  );
}
