function Contact() {
  return (
    <section id="contact" className="py-20 px-10 bg-white">
      {/* Heading */}
      <h2 className="text-4xl font-bold text-center text-gray-900">
        Contact Us 📍
      </h2>

      <p className="text-center text-gray-600 mt-4 max-w-xl mx-auto">
        Visit Brew Haven for great coffee, cozy vibes, and fresh treats. Reach
        out anytime!
      </p>

      <div className="mt-12 grid md:grid-cols-2 gap-10">
        {/* Left Side Info */}
        <div className="space-y-6 text-lg text-gray-700">
          <p>
            <span className="font-bold">📌 Address:</span>
            <br />
            12 Coffee Street, Chennai, India
          </p>

          <p>
            <span className="font-bold">📞 Phone:</span>
            <br />
            +91 63805 67852
          </p>

          <p>
            <span className="font-bold">⏰ Opening Hours:</span>
            <br />
            Mon – Sun: 9 AM – 10 PM
          </p>

          {/* WhatsApp Button */}
          <a
            href="https://wa.me/916381567852"
            target="_blank"
            className="inline-block bg-green-600 text-white px-6 py-3 rounded-2xl hover:bg-green-700"
          >
            💬 Chat on WhatsApp
          </a>
        </div>

        {/* Right Side Google Map */}
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <iframe
            title="Cafe Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.047394403183!2d80.237617!3d13.082680!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a5265f1b2f5b8d7%3A0x4e1b5c7d8c3d1f0!2sChennai!5e0!3m2!1sen!2sin!4v1700000000000"
            width="100%"
            height="350"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

export default Contact;
