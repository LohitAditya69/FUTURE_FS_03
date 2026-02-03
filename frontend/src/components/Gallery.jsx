function Gallery() {
  const testimonials = [
    {
      name: "Aditi",
      review: "Best cappuccino in town! Cozy atmosphere and friendly staff.",
    },
    {
      name: "Rahul",
      review: "Perfect place to work and chill. Loved the pastries!",
    },
    {
      name: "Sneha",
      review: "A hidden gem. The cold brew is absolutely amazing.",
    },
  ];

  return (
    <section className="py-20 px-10 bg-yellow-50">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center text-gray-900">
        Gallery & Reviews ⭐
      </h2>

      <p className="text-center text-gray-600 mt-4 max-w-xl mx-auto">
        Take a look at our cozy café vibes and hear what our customers say.
      </p>

      {/* Gallery */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="h-56 bg-white rounded-3xl shadow-md flex items-center justify-center text-5xl">
          ☕
        </div>
        <div className="h-56 bg-white rounded-3xl shadow-md flex items-center justify-center text-5xl">
          🍰
        </div>
        <div className="h-56 bg-white rounded-3xl shadow-md flex items-center justify-center text-5xl">
          🪴
        </div>
      </div>

      {/* Testimonials */}
      <div className="grid md:grid-cols-3 gap-8 mt-16">
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="p-6 bg-white rounded-3xl shadow-md hover:shadow-xl transition"
          >
            <p className="text-gray-700 italic">“{t.review}”</p>
            <h3 className="mt-4 font-bold text-lg text-gray-900">- {t.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Gallery;
