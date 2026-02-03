function Footer() {
  return (
    <footer className="bg-black text-white py-10 px-10 mt-10">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-yellow-500">☕ Brew Haven</h2>
          <p className="mt-4 text-gray-300">
            Fresh coffee, warm vibes, and handcrafted moments every day.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold">Quick Links</h3>
          <ul className="mt-4 space-y-2 text-gray-300">
            <li>
              <a href="#home" className="hover:text-white">
                Home
              </a>
            </li>
            <li>
              <a href="#menu" className="hover:text-white">
                Menu
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white">
                About
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold">Follow Us</h3>
          <p className="mt-4 text-gray-300">Instagram • Facebook • Google</p>
          <p className="mt-2 text-gray-400 text-sm">(Add real links later)</p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Brew Haven Café. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
