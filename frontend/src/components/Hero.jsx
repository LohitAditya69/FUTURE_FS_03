function Hero() {
  return (
    <section
      id="home"
      className="h-[90vh] flex flex-col justify-center items-center text-center bg-gradient-to-b from-yellow-50 to-white px-6"
    >
      <h2 className="text-5xl font-extrabold text-gray-900 leading-tight">
        Fresh Coffee <br /> Made With Love ☕
      </h2>

      <p className="mt-6 text-lg text-gray-600 max-w-xl">
        Welcome to Brew Haven, your neighborhood café for handcrafted coffee,
        cozy vibes, and delicious bites.
      </p>

      <div className="mt-8 flex gap-6">
        <button className="bg-black text-white px-6 py-3 rounded-2xl text-lg hover:bg-gray-800">
          View Menu
        </button>

        <button className="border border-black px-6 py-3 rounded-2xl text-lg hover:bg-black hover:text-white">
          Visit Us
        </button>
      </div>
    </section>
  );
}

export default Hero;
