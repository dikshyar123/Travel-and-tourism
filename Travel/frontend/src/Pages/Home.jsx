import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import '../Home.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);
  
  const navigate = useNavigate();

  const reviews = [
    {
      id: 1,
      name: "Sarah Johnson",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      rating: 5,
      comment: "Absolutely amazing experience! Everything was well planned, and I enjoyed every moment of my trip!"
    },
    {
      id: 2,
      name: "James Smith",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      rating: 4,
      comment: "Great service and friendly guides. Would definitely recommend Travel Agency to my friends."
    },
    {
      id: 3,
      name: "Emily Davis",
      image: "https://randomuser.me/api/portraits/women/68.jpg",
      rating: 5,
      comment: "Had a fantastic vacation thanks to Travel Agency. Smooth bookings and wonderful destinations!"
    }
  ];

  const bookings = [
    {
      id: 1,
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      place: 'Paris, France',
      description: 'Romantic city with rich history and landmarks.',
      duration: '5 Days / 4 Nights',
      price: '$999'
    },
    {
      id: 2,
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      place: 'Maldives',
      description: 'Relaxing beach resort experience in the tropics.',
      duration: '7 Days / 6 Nights',
      price: '$1,499'
    },
    {
      id: 3,
      img: 'https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80',
      place: 'Tokyo, Japan',
      description: 'Explore modern cityscapes and traditional temples.',
      duration: '6 Days / 5 Nights',
      price: '$1,299'
    }
  ];

  const aboutData = {
    description: `At Travel Agency, we specialize in creating unforgettable travel experiences.
    Whether you're seeking adventure, relaxation, or cultural discovery, our team is dedicated to crafting the perfect itinerary tailored just for you.
    With years of industry expertise and a passion for exploration, we make every journey safe, smooth, and spectacular.`,
    image: "https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=1470&q=80",
  };

  const destinations = [
    {
      id: 1,
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
      name: 'Paris, France',
      description: 'City of lights and love with iconic landmarks.',
    },
    {
      id: 2,
      img: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80',
      name: 'Maldives',
      description: 'Tropical paradise with crystal clear waters.',
    },
    {
      id: 3,
      img: 'https://images.unsplash.com/photo-1555400038-63f5ba517a47?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      name: 'Tokyo, Japan',
      description: 'Vibrant city blending tradition and modernity.',
    },
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section id="home-hero" className="hero-section relative flex items-center justify-center h-[500px] sm:h-[600px] md:h-[700px]" >
        <div className="overlay absolute inset-0 bg-black opacity-0"></div>
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-6">
            Explore the World with Us
          </h1>
          <p className="text-base sm:text-lg md:text-2xl max-w-xl mx-auto mb-8">
            Discover amazing destinations, exclusive deals, and unforgettable experiences.
          </p>
          <button className="bg-orange-300 px-6 sm:px-8 py-3 rounded-full text-white text-lg font-semibold hover:bg-amber-500 transition">
            Book Your Trip
          </button>
        </div>
      </section>
      <br /> <br /> <br />

      {/* About Us with Parallax */}
<section
  className="relative bg-fixed bg-center bg-cover py-24"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
  }}
>
  {/* Overlay */}
  <div className="absolute inset-0  bg-opacity-60"></div>

  {/* Content */}
  <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center gap-10 text-white">
    {/* Image Section
    <div className="w-full md:w-1/2">
      <img
        src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="About Us"
        className="rounded-lg shadow-lg object-cover w-full max-w-full h-auto max-h-[400px] border-4 border-white"
      />
    </div> */}

    {/* Text Section */}
    <div className="w-full md:w-1/2 text-center md:text-left">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6">About Us</h2>
      <p className="text-xl leading-relaxed mb-6">
        At Travel Agency, we specialize in creating unforgettable travel experiences.
        Whether you're seeking adventure, relaxation, or cultural discovery, our team is
        dedicated to crafting the perfect itinerary tailored just for you. With years of
        industry expertise and a passion for exploration, we make every journey safe,
        smooth, and spectacular.
      </p>
      <button
        onClick={() => navigate('/about')}
        className="bg-orange-400 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold transition duration-200"
      >
        Learn More
      </button>
    </div>
  </div>
</section>


      {/* Popular Destinations */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center" data-aos="fade-up">Popular Destinations</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {destinations.map((dest, idx) => (
            <div key={dest.id} className="rounded-lg shadow-lg overflow-hidden" data-aos="fade-up" data-aos-delay={idx * 150}>
              <img src={dest.img} alt={dest.name} className="w-full h-64 sm:h-72 md:h-80 object-cover" />
              <div className="p-6 bg-white">
                <h3 className="text-xl font-semibold mb-1">{dest.name}</h3>
                <p className="text-gray-700">{dest.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Parallax Section */}
      <section
        className="relative bg-fixed bg-center bg-cover h-[300px] sm:h-[400px] md:h-[500px] flex items-center justify-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1494783367193-149034c05e8f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0')" }}
      >
        <div className="w-full h-full absolute top-0 left-0" />
        <div className="relative z-10 text-center text-white px-4">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold mb-4">Your Journey Begins Here</h2>
          <p className="text-sm sm:text-lg md:text-xl max-w-2xl mx-auto">
            Discover breathtaking destinations and unforgettable experiences curated just for you.
          </p>
          <button onClick={() => navigate('/tour')} className="mt-6 bg-orange-300 hover:bg-orange-500 text-white px-6 py-3 rounded-full font-semibold transition">
            Explore Now
          </button>
        </div>
      </section>

      {/* Book Your Travel */}
      <section className="py-20 px-4 sm:px-6 max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-gray-800" data-aos="fade-up">Book Your Travel</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {bookings.map((trip, index) => (
            <div key={trip.id} className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden" data-aos="fade-up" data-aos-delay={index * 150}>
              <img src={trip.img} alt={trip.place} className="w-full h-64 sm:h-72 object-cover" />
              <div className="p-6 flex flex-col gap-3">
                <h3 className="text-xl font-bold text-gray-800 hover:text-orange-500 transition">{trip.place}</h3>
                <p className="text-sm text-gray-600">{trip.description}</p>
                <div className="flex justify-between items-center text-sm text-gray-500 mt-2">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-medium">{trip.duration}</span>
                  <span className="text-green-600 font-semibold text-base">{trip.price}</span>
                </div>
                <button onClick={() => navigate('/destination')} className="mt-4 bg-orange-300 text-white font-semibold py-2 rounded hover:bg-orange-600 transition duration-200">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      



   {/* Reviews with Parallax Background */}
<section
  className="relative bg-fixed bg-center bg-cover py-20 px-4 sm:px-6 text-white"
  style={{
    backgroundImage:
      "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80')",
  }}
  data-aos="fade-up"
>
  {/* Overlay for readability */}
  <div className="absolute inset-0  bg-opacity-60"></div>

  <div className="relative max-w-7xl mx-auto text-center z-10">
    <h2 className="text-3xl font-bold mb-12">What Our Customers Say</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
      {reviews.map((review, idx) => (
        <div
          key={review.id}
          className="bg-white bg-opacity-90 shadow-lg rounded-lg p-6 text-gray-800"
          data-aos="fade-up"
          data-aos-delay={idx * 150}
        >
          <img
            src={review.image}
            alt={review.name}
            className="w-16 h-16 rounded-full mx-auto mb-4"
          />
          <h4 className="text-xl font-semibold mb-2">{review.name}</h4>
          <p className="text-yellow-500 text-sm mb-2">
            {"★".repeat(review.rating)}
            {"☆".repeat(5 - review.rating)}
          </p>
          <p className="text-sm">{review.comment}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* CTA */}
      <section className="bg-orange-300 py-12 sm:py-16 px-4 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready for your next adventure?</h2>
        <p className="mb-8 max-w-xl mx-auto">
          Contact us today and let’s plan the perfect trip tailored just for you.
        </p>
        <button onClick={() => navigate('/contact-us')} className="bg-white text-amber-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition">
          Contact Us
        </button>
      </section>
    </div>
  );
};

export default Home;
