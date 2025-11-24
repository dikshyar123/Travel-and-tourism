import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const About = () => {
  const [aboutData, setAboutData] = useState({
    hero: {
      title: "About Us",
      subtitle:
        "Discover who we are, what drives us, and why we’re passionate about creating your perfect travel experience.",
    },
    mainSection: {
      heading: "Your Trusted Travel Partner",
      paragraphs: [
        "At Travel Agency, we craft bespoke journeys that bring your dream vacations to life. Whether you seek adventure, relaxation, or cultural discovery, we personalize every detail to make your trip unforgettable.",
        "Our expert team leverages years of experience and a deep love for travel to ensure your experience is seamless, safe, and spectacular.",
        "We believe travel is not just a trip—it’s a story waiting to be told, and we’re honored to be part of yours.",
      ],
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    },
    missionVision: {
      mission:
        "To connect travelers with the world's most beautiful destinations by delivering personalized, memorable experiences with care and professionalism.",
      vision:
        "To be recognized as a leading travel agency that inspires exploration while promoting sustainable tourism and cultural respect.",
    },
    whyChooseUs: [
      {
        title: "Expert Guides",
        description:
          "Professional and knowledgeable guides to enhance your journey.",
        icon: "🧭",
      },
      {
        title: "Customized Trips",
        description: "Every itinerary is designed to fit your unique preferences.",
        icon: "✈️",
      },
      {
        title: "24/7 Support",
        description: "Reliable support before, during, and after your trip.",
        icon: "☎️",
      },
    ],
  });

  // Later replace this with an API fetch, example:
  // useEffect(() => {
  //   fetch('/api/about')
  //     .then(res => res.json())
  //     .then(data => setAboutData(data));
  // }, []);

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Section */}
      <section
        className="relative text-white py-28 px-6 text-center"
        style={{
          backgroundImage:
            "url('https://solo-elementor.travelerwp.com/wp-content/uploads/2020/04/Group-230-1.png')",
        }}
        data-aos="fade-down"
      >
        <h1 className="text-5xl text-black font-extrabold max-w-4xl mx-auto mb-4">
          {aboutData.hero.title}
        </h1>
        <p className="max-w-2xl text-black mx-auto text-lg md:text-xl font-light">
          {aboutData.hero.subtitle}
        </p>
      </section>

      {/* Main Content Section */}
      <section
        className="max-w-7xl mx-auto py-20 px-6 grid grid-cols-1 md:grid-cols-2 gap-16 items-center"
        data-aos="fade-up"
      >
        <div>
          <h2 className="text-4xl font-bold mb-6">{aboutData.mainSection.heading}</h2>
          {aboutData.mainSection.paragraphs.map((para, i) => (
            <p key={i} className="mb-6 leading-relaxed text-lg">
              {para}
            </p>
          ))}
        </div>
        <img
          src={aboutData.mainSection.image}
          alt="Travel"
          className="rounded-lg shadow-lg object-cover w-full h-96"
        />
      </section>

      {/* Mission & Vision */}
      <section
        className="bg-gray-50 py-20 px-6 text-center"
        data-aos="fade-up"
      >
        <h3 className="text-3xl font-bold mb-10">Our Mission & Vision</h3>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h4 className="text-xl font-semibold mb-3">Mission</h4>
            <p>{aboutData.missionVision.mission}</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h4 className="text-xl font-semibold mb-3">Vision</h4>
            <p>{aboutData.missionVision.vision}</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section
        className="max-w-7xl mx-auto py-20 px-6"
        data-aos="fade-up"
      >
        <h3 className="text-3xl font-bold mb-12 text-center">Why Choose Us</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {aboutData.whyChooseUs.map(({ title, description, icon }, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md p-8"
            >
              <div className="text-5xl mb-6">{icon}</div>
              <h4 className="text-xl font-semibold mb-3">{title}</h4>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
