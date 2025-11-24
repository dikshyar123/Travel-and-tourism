import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function DestinationDetail() {
  const { id } = useParams();
  const [destination, setDestination] = useState(null);

  useEffect(() => {
    const mockData = [
      {
        id: '1',
        name: 'Paris, France',
        image: 'https://images.unsplash.com/photo-1616930067077-d24ea2044130?q=80&w=1964',
        description: 'Experience the romance and charm of Paris, the city of lights.',
        price: 1200,
        duration: '5 Days / 4 Nights',
        availability: 'Available all year',
        itinerary: [
          'Arrival in Paris, airport pickup, check-in and welcome dinner.',
          'Visit Eiffel Tower, Seine River Cruise, and Louvre Museum.',
          'Day trip to Versailles Palace and Gardens.',
          'Explore Montmartre, shopping, and farewell dinner.',
          'Departure from Paris.',
        ],
        gallery: [
          'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
          'https://images.unsplash.com/photo-1543349686-4bf3d5a1bf8d',
          'https://images.unsplash.com/photo-1549144511-f099e773c147',
        ],
      },
      {
        id: '2',
        name: 'Bali, Indonesia',
        image: 'https://plus.unsplash.com/premium_photo-1718035557075-5111d9d906d2?q=80&w=2071',
        description: 'Bali is a tropical paradise with stunning beaches and rich culture.Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quod corporis hic ut, doloribus fugiat atque maxime incidunt soluta voluptatem illo magnam commodi quibusdam dicta? Deleniti vel enim rem tenetur laboriosam cum quaerat libero sequi nostrum hic ipsum, perferendis iusto expedita voluptatem aliquam, doloribus laudantium distinctio odit sint nobis soluta velit.', 
        price: 950,
        duration: '7 Days / 6 Nights',
        availability: 'March - November',
        itinerary: [
          'Arrival in Bali, transfer to hotel, relax at the beach.',
          'Explore Ubud and Monkey Forest, local market visit.',
          'Tegallalang rice terrace and Tirta Empul Temple.',
          'Day trip to Nusa Penida Island.',
          'Visit temples and traditional Balinese dance performance.',
          'Beach day in Seminyak or Kuta.',
          'Departure from Bali.',
        ],
        gallery: [
          'https://plus.unsplash.com/premium_photo-1718035557075-5111d9d906d2?q=80&w=2071',
          'https://plus.unsplash.com/premium_photo-1718035557075-5111d9d906d2?q=80&w=2071',
          'https://plus.unsplash.com/premium_photo-1718035557075-5111d9d906d2?q=80&w=2071',
        ],
      },
    ];

    const selected = mockData.find((dest) => dest.id === id);
    setDestination(selected);
  }, [id]);

  if (!destination) return <div className="text-center py-20">Loading....</div>;

return (
  <div className="font-sans text-gray-900">
    {/* Hero Banner */}
    <div
      className="relative h-[85vh] bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${destination.image})` }}
    >
      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
        <h1 className="text-white text-5xl md:text-6xl font-bold drop-shadow-xl">
          {destination.name}
        </h1>
      </div>
    </div>

    {/* Main Content */}
    <div className="max-w-6xl mx-auto px-6 py-12 space-y-16">
      {/* Overview */}
      <section>
        <h2 className="text-4xl font-bold mb-4 text-gray-800">{destination.name}</h2>
        <p className="text-lg leading-relaxed text-gray-700">
          {destination.description}
        </p>
      </section>

{/* Booking + Itinerary Section */}
<section className="grid md:grid-cols-2 gap-6 items-start">
  {/* Itinerary on the Left */}
  <div className="space-y-3">
    <h3 className="text-xl font-bold mb-2">Itinerary</h3>
    <div className="space-y-2">
      {destination.itinerary.map((step, index) => (
        <div key={index} className="p-3 bg-gray-50 border-l-4 border-blue-500 rounded-md shadow-sm">
          <h4 className="font-semibold text-gray-800 text-sm">Day {index + 1}</h4>
          <p className="text-gray-600 text-sm">{step}</p>
        </div>
      ))}
    </div>
  </div>

  {/* Booking Info on the Right */}
  <div className="bg-white/90 backdrop-blur border border-gray-200 shadow-md rounded-lg p-4 max-w-sm ml-auto w-full">
    <h3 className="text-xl font-semibold mb-3">Booking Information</h3>
    <ul className="space-y-2 text-sm text-gray-700">
      <li><strong>Price:</strong> ${destination.price}</li>
      <li><strong>Duration:</strong> {destination.duration}</li>
      <li><strong>Availability:</strong> {destination.availability}</li>
    </ul>
    <button className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm py-2 rounded-md transition">
      Book Now
    </button>
  </div>
</section>


      {/* Gallery */}
      <section>
        <h3 className="text-2xl font-bold mb-4">Gallery</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {destination.gallery.map((img, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-xl transition">
              <img
                src={img}
                alt={`Gallery ${index + 1}`}
                className="w-full h-52 object-cover transform hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  </div>
);
}
export default DestinationDetail;
