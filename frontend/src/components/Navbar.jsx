function Navbar() {
  return (
    <nav className="w-full flex justify-between items-center px-10 py-5 bg-white shadow-md sticky top-0 z-50">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-yellow-700">☕ Brew Haven</h1>

      {/* Links */}
      <ul className="flex gap-8 text-lg font-medium text-gray-700">
        <li>
          <a href="#home" className="hover:text-black cursor-pointer">
            Home
          </a>
        </li>

        <li>
          <a href="#menu" className="hover:text-black cursor-pointer">
            Menu
          </a>
        </li>

        <li>
          <a href="#about" className="hover:text-black cursor-pointer">
            About
          </a>
        </li>

        <li>
          <a href="#contact" className="hover:text-black cursor-pointer">
            Contact
          </a>
        </li>
      </ul>

      {/* Button */}
      <a
        href="#contact"
        className="bg-black text-white px-5 py-2 rounded-xl hover:bg-gray-800"
      >
        Order Now
      </a>
    </nav>
  );
}

export default Navbar;
