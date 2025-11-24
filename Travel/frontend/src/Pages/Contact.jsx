import React, { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    //  connect API like: axios.post('/api/contact', formData)
  };

  return (
    <div>

      {/* Hero Section */}
      <div className="h-64 bg-cover bg-center flex items-center justify-center text-white text-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?auto=format&fit=crop&w=1470&q=80')",
        }}
      >
        <div className=" bg-opacity-50 p-3 rounded">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="mt-2 text-lg">We’d love to hear from you</p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 py-16 px-4">
        <div className="text-center shadow-lg p-6 bg-amber-100 rounded-lg">
          <h3 className="text-lg font-semibold text-orange-600 mb-2">Phone</h3>
          <p className="text-gray-600">+1 234 567 890</p>
        </div>
        <div className="text-center shadow-lg p-6 bg-amber-100 rounded-lg">
          <h3 className="text-lg font-semibold text-orange-600 mb-2">Email</h3>
          <p className="text-gray-600">info@travelco.com</p>
        </div>
        <div className="text-center shadow-lg p-6 bg-amber-100 rounded-lg">
          <h3 className="text-lg font-semibold text-orange-600 mb-2">Location</h3>
          <p className="text-gray-600">123 Beach Ave, Bali, Indonesia</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="max-w-4xl mx-auto px-4 pb-20">
        <h2 className="text-3xl font-bold text-center mb-8">Send a Message</h2>
        {submitted ? (
          <p className="text-green-600 text-center">Thank you! We'll get back to you soon.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 bg-white p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-2 gap-6">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className="border border-gray-300 p-3 rounded w-full"
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className="border border-gray-300 p-3 rounded w-full"
                onChange={handleChange}
                required
              />
            </div>
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className="border border-gray-300 p-3 rounded w-full"
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              className="border border-gray-300 p-3 rounded w-full"
              onChange={handleChange}
              required
            ></textarea>
            <button
              type="submit"
              className="bg-orange-600 text-white font-semibold px-8 py-3 rounded transition duration-150 ease-in-out 
             hover:bg-orange-700 shadow-md active:translate-y-1 active:shadow-2xl"
>
              Send Message
            </button>
          </form>
        )}
      </div>

      {/* Map Section */}
      <div className="w-full">
        
        <iframe
          title="Google Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d51144.320591277676!2d85.3261328!3d27.708960349999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb198a307baabf%3A0xb5137c1bf18db1ea!2sKathmandu%2044600!5e1!3m2!1sen!2snp!4v1747636455876!5m2!1sen!2snp"
          className="w-full h-96 border-0"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>

    </div>
  );
};

export default Contact;
