function About() {
  return (
    <section
      id="about"
      className="py-20 px-10 bg-yellow-50 flex flex-col md:flex-row items-center gap-12"
    >
      {/* Left Side Text */}
      <div className="md:w-1/2">
        <h2 className="text-4xl font-bold text-gray-900">
          About Brew Haven ☕
        </h2>

        <p className="mt-6 text-lg text-gray-700 leading-relaxed">
          Brew Haven is more than just a café. We are a cozy corner where
          friends meet, students work, and coffee lovers discover handcrafted
          flavors.
        </p>

        <p className="mt-4 text-lg text-gray-700 leading-relaxed">
          From freshly roasted beans to warm pastries, everything is made with
          care to give you the perfect café experience.
        </p>

        <button className="mt-8 bg-black text-white px-6 py-3 rounded-2xl hover:bg-gray-800">
          Learn More
        </button>
      </div>

      {/* Right Side Image Placeholder */}
      <div className="md:w-1/2 flex justify-center">
        <div className="w-[350px] h-[350px] bg-white rounded-3xl shadow-lg flex items-center justify-center text-6xl">
          ☕🍩
        </div>
      </div>
    </section>
  );
}

export default About;
