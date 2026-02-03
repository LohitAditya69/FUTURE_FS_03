function Menu() {
  const items = [
    {
      name: "Espresso",
      price: "₹120",
      desc: "Strong, bold shot of pure coffee energy.",
    },
    {
      name: "Cappuccino",
      price: "₹180",
      desc: "Creamy milk foam with rich espresso base.",
    },
    {
      name: "Cold Brew",
      price: "₹200",
      desc: "Smooth, chilled coffee brewed overnight.",
    },
    {
      name: "Croissant",
      price: "₹150",
      desc: "Flaky, buttery pastry fresh every morning.",
    },
  ];

  return (
    <section id="menu" className="py-20 px-10 bg-white">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center text-gray-900">
        Our Menu ☕
      </h2>

      <p className="text-center text-gray-600 mt-4 max-w-xl mx-auto">
        Handcrafted drinks and freshly baked treats made with love.
      </p>

      {/* Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
        {items.map((item, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <h3 className="text-2xl font-semibold">{item.name}</h3>
            <p className="text-gray-600 mt-2">{item.desc}</p>

            <p className="mt-4 font-bold text-lg">{item.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;
