import React, { useState } from 'react';

const BuyNowComponent = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    concerns: ''
  });

  const [selectedCountryCode, setSelectedCountryCode] = useState('+91');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = () => {
    // Handle payment logic here
    console.log('Form submitted:', formData);
    alert('Proceeding to payment...');
  };

  const countryCodes = [
    { code: '+91', country: 'IN' },
    { code: '+1', country: 'US' },
    { code: '+44', country: 'UK' },
    { code: '+61', country: 'AU' },
    { code: '+971', country: 'AE' }
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Side - Package Details */}
          <div className="bg-white rounded-lg shadow-sm p-6">
            {/* Header Message */}
            <div className="bg-purple-100 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-purple-800 mb-2">Break the Stigma</h3>
              <p className="text-purple-700 text-sm">
                Contact psychologist to discuss your concerns and the construct a 
                therapy path for yourself.
              </p>
            </div>

            {/* Package Info */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                Path To New Beginnings
              </h2>
              <p className="text-gray-600 text-center mb-8">
                ( 5 sessions upto 60 mins)
              </p>

              {/* Steps */}
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Step-1</h4>
                  <p className="text-gray-600 text-sm">
                    We will help you connect with a psychologist
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Step-2</h4>
                  <p className="text-gray-600 text-sm">
                    Online counselling session for identifying concerns
                  </p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-800 mb-2">Step-3</h4>
                  <p className="text-gray-600 text-sm">
                    Resolve the concerns
                  </p>
                </div>
              </div>
            </div>

            {/* Price Button */}
            <button className="w-full bg-indigo-900 text-white py-3 rounded-lg font-semibold text-lg hover:bg-indigo-800 transition-colors">
              ₹ 10500
            </button>
          </div>

          {/* Right Side - Form */}
          <div className="bg-purple-50 rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">
              Enter Your Details
            </h2>

            <div className="space-y-6">
              {/* Name and Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Mobile Number Row */}
              <div className="flex gap-2">
                <select
                  value={selectedCountryCode}
                  onChange={(e) => setSelectedCountryCode(e.target.value)}
                  className="px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                >
                  {countryCodes.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.code}
                    </option>
                  ))}
                </select>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile"
                  value={formData.mobile}
                  onChange={handleInputChange}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              {/* Concerns */}
              <textarea
                name="concerns"
                placeholder="Concerns"
                rows="4"
                value={formData.concerns}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
              />

              {/* Psychologist Details */}
              <div className="bg-white rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-3">Psychologist Detail</h3>
                <div className="space-y-1">
                  <p className="text-gray-700">
                    Mr. Thilagar Karunanithi | Counselling Psychologist
                  </p>
                  <p className="text-gray-600">
                    MSc - Psychology
                  </p>
                </div>
              </div>

              {/* Pay Now Button */}
              <button
                onClick={handleSubmit}
                className="w-full bg-indigo-900 text-white py-4 rounded-lg font-semibold text-lg hover:bg-indigo-800 transition-colors"
              >
                Pay Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BuyNowComponent;