import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Destination() {
  const [destinations, setDestinations] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const mockData = [
        {
          id: 1,
          name: 'Paris, France',
          image: 'https://images.unsplash.com/photo-1616930067077-d24ea2044130?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
          id: 2,
          name: 'Bali, Indonesia',
          image: 'https://plus.unsplash.com/premium_photo-1718035557075-5111d9d906d2?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        },
        {
          id: 3,
          name: 'New York, USA',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
        { id: 4,
          name: 'New York, USA',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
        { id: 5,
          name: 'New York, USA',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
        { 
          id: 6,
          name: 'New York, USA',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
        { id: 7,
          name: 'New York, USA',
          image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
        },
      ];
      setDestinations(mockData);
    };

    fetchData();
  }, []);

  const handleClick = (id) => {
    navigate(`/destination/${id}`);
  };

  return (
    <div className="font-sans text-gray-800">
      {/* Hero Banner */}
      <section
        className="relative text-white py-28 px-6 text-center"
        style={{
          backgroundImage:
            "url('https://solo-elementor.travelerwp.com/wp-content/uploads/2020/04/Group-230-1.png')",
        }}
      >
        <h2 className="text-5xl text-black font-extrabold max-w-4xl mx-auto mb-4">Explore Your Destinations</h2>
      </section>

      {/* Destination Grid */}
      <div className="grid grid-cols-1 mt-10 mb-8 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {destinations.map((destination) => (
          <div
            key={destination.id}
            className="relative group cursor-pointer overflow-hidden rounded-lg"
            onClick={() => handleClick(destination.id)}
          >
            <img
              src={destination.image}
              alt={destination.name}
              className="w-full h-64 object-cover transform transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0  bg-opacity-40 flex items-center justify-center">
              <h3 className="text-white text-2xl font-bold">{destination.name}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Destination;
