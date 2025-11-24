// TourPage.jsx
import React from "react";

const tours = [
  {
    id: "1",
    title: "Everest Base Camp Trek",
    description:
      "Trek to the base of the world’s highest mountain and witness breathtaking Himalayan views.",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "2",
    title: "Pokhara City Tour",
    description:
      "Relax in the scenic city of Pokhara with lakeside views, caves, and peaceful stupa.",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "3",
    title: "Chitwan Jungle Safari",
    description:
      "Go on a thrilling jungle safari to see rhinos, tigers, and elephants in Chitwan National Park.",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "4",
    title: "Annapurna Circuit Trek",
    description:
      "A beautiful trek through diverse landscapes, traditional villages, and snow-covered peaks.",
    price: 1099,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
  },
];

const TourPage = () => {
  return (
  <>
    {/* Hero Banner */}
      <section
        className="relative text-white py-28 px-6 text-center"
        style={{
          backgroundImage:
            "url('https://solo-elementor.travelerwp.com/wp-content/uploads/2020/04/Group-230-1.png')",
        }}
      >
        <h2 className="text-5xl text-black font-extrabold max-w-4xl mx-auto mb-4">Explore Our Tour</h2>
      </section>

    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
        Explore Our Tours
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {tours.map((tour) => (
          <div
            key={tour.id}
            className="bg-white rounded-2xl shadow-lg overflow-hidden transition-transform hover:scale-105"
          >
            <img
              src={tour.image}
              alt={tour.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-4 space-y-2">
              <h2 className="text-xl font-bold">{tour.title}</h2>
              <p className="text-gray-600 text-sm line-clamp-3">
                {tour.description}
              </p>
              <div className="flex justify-between items-center mt-4">
                <span className="text-lg font-semibold text-blue-600">
                  ${tour.price}
                </span>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default TourPage;
