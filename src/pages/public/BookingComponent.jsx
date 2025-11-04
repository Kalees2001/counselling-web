import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CounsellingBooking = () => {
    const navigate = useNavigate()
  const [currentView, setCurrentView] = useState('individual');

  // ------------------ Date Navigation State ------------------
  const [startIndex, setStartIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState(0);

  // Example: next 14 days for booking
  const today = new Date();
  const availableDates = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    return {
      day: d.toLocaleDateString('en-US', { weekday: 'short' }),
      date: d.getDate(),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
    };
  });

  const visibleCount = 3; // show 3 dates at a time
  const getVisibleDates = () =>
    availableDates.slice(startIndex, startIndex + visibleCount);

  const goToPrevious = () => {
    if (startIndex > 0) setStartIndex(startIndex - 1);
  };

  const goToNext = () => {
    if (startIndex < availableDates.length - visibleCount) {
      setStartIndex(startIndex + 1);
    }
  };

  // ------------------ Packages ------------------
  const individualPackages = [
    {
      name: "Path To New Beginnings",
      sessions: "5 sessions upto 60 mins",
      originalPrice: "INR 15000/-",
      discountedPrice: "INR 10500/-",
      offer: "30 %OFF",
    },
    {
      name: "Heal Your Innerself",
      sessions: "10 sessions upto 60 mins",
      originalPrice: "INR 30000/-",
      discountedPrice: "INR 19500/-",
      offer: "35 %OFF",
    },
    {
      name: "Cure till you are Sure",
      sessions: "15 sessions upto 60 mins",
      originalPrice: "INR 45000/-",
      discountedPrice: "INR 27000/-",
      offer: "40 %OFF",
    },
    {
      name: "Session Plan",
      sessions: "20 sessions upto 60 mins",
      originalPrice: "INR 60000/-",
      discountedPrice: "INR 33000/-",
      offer: "45 %OFF",
    },
  ];

  const couplePackages = [
    {
      name: "Session Plan",
      sessions: "25 sessions upto 60 mins",
      originalPrice: "INR 75000/-",
      discountedPrice: "INR 39750/-",
      offer: "47 %OFF",
    },
    {
      name: "Off to a healthy start",
      sessions: "5 session upto 60 mins",
      originalPrice: "INR 15000/-",
      discountedPrice: "INR 12500/-",
      offer: "17 %OFF",
    },
    {
      name: "Breaking the patterns",
      sessions: "10 session upto 60 mins",
      originalPrice: "INR 30000/-",
      discountedPrice: "INR 22000/-",
      offer: "27 %OFF",
    },
    {
      name: "A roadmap for your love",
      sessions: "15 session upto 60 mins",
      originalPrice: "INR 45000/-",
      discountedPrice: "INR 30000/-",
      offer: "33 %OFF",
    },
    {
      name: "Rediscover your relationship",
      sessions: "20 session upto 60 mins",
      originalPrice: "INR 60000/-",
      discountedPrice: "INR 38000/-",
      offer: "37 %OFF",
    },
    {
      name: "Take it till you make it",
      sessions: "25 session upto 60 mins",
      originalPrice: "INR 75000/-",
      discountedPrice: "INR 42500/-",
      offer: "43 %OFF",
    },
  ];

  // ------------------ Card Component ------------------
  const PackageCard = ({ pkg }) => (
    <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-100 flex justify-between items-center">
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">{pkg.name}</h3>
        <p className="text-gray-600 text-sm mb-3">( {pkg.sessions} )</p>
        <div className="inline-block bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
          Offer: {pkg.offer}
        </div>
      </div>
      <div className="text-right">
        <div className="text-gray-400 line-through text-sm mb-1">{pkg.originalPrice}</div>
        <div className="text-lg font-semibold text-gray-800 mb-3">{pkg.discountedPrice}</div>
        <button className="bg-indigo-900 text-white px-6 py-2 rounded-md font-medium hover:bg-indigo-800 transition-colors" onClick={()=>{navigate("/buynow")}}>
          Buy Now
        </button>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 min-h-screen">
      {/* Header Section */}
      <div className="bg-purple-200 rounded-lg p-6 mb-8">
        <div className="flex justify-between items-start">
          <div className="text-center">
            <h1 className="text-lg font-semibold text-gray-800 mb-2">
              Consult Mr. Thilagar Karunanithi - Clinical<br />
              Psychologist for Anxiety, Depression &<br />
              Stress Management
            </h1>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Time zone : Asia/Kolkata</p>
            <div className="flex items-center gap-2 mt-4">
              <ChevronLeft
                className={`w-5 h-5 cursor-pointer transition-colors ${
                  startIndex > 0 ? 'text-gray-600 hover:text-gray-800' : 'text-gray-300'
                }`}
                onClick={goToPrevious}
              />
              <div className="flex gap-2">
                {getVisibleDates().map((date, index) => {
                  const actualIndex = startIndex + index;
                  return (
                    <div
                      key={actualIndex}
                      className={`px-3 py-1 rounded text-sm cursor-pointer transition-colors ${
                        selectedDate === actualIndex
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                      onClick={() => setSelectedDate(actualIndex)}
                    >
                      {date.day} {date.date} {date.month}
                    </div>
                  );
                })}
              </div>
              <ChevronRight
                className={`w-5 h-5 cursor-pointer transition-colors ${
                  startIndex < availableDates.length - visibleCount
                    ? 'text-gray-600 hover:text-gray-800'
                    : 'text-gray-300'
                }`}
                onClick={goToNext}
              />
            </div>
          </div>
        </div>

        {/* Therapist Profile */}
        <div className="bg-white rounded-lg p-6 mt-6 text-center max-w-sm mx-auto">
          <div className="w-20 h-20 bg-gray-300 rounded-full mx-auto mb-4 overflow-hidden">
            <img
              src="/api/placeholder/80/80"
              alt="Mr. Thilagar Karunanithi"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-xl font-semibold text-gray-800 mb-1">Mr. Thilagar Karunanithi</h2>
          <p className="text-gray-600 font-medium">MSc. Psychology</p>
          <p className="text-gray-500 text-sm">Counselling Psychologist</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setCurrentView('individual')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            currentView === 'individual'
              ? 'bg-indigo-900 text-white'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
        >
          Individual Counselling
        </button>
        <button
          onClick={() => setCurrentView('couple')}
          className={`px-6 py-2 rounded-lg font-medium transition-colors ${
            currentView === 'couple'
              ? 'bg-indigo-900 text-white'
              : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
          }`}
        >
          Couple Counselling
        </button>
      </div>

      {/* Individual Counselling Section */}
      {currentView === 'individual' && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
            Select Plan for Multiple Counselling Session Package
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {individualPackages.map((pkg, index) => (
              <PackageCard key={index} pkg={pkg} />
            ))}
          </div>

          <div className="bg-gray-100 rounded-lg p-6 text-center">
            <p className="text-gray-600 leading-relaxed max-w-4xl mx-auto">
              Online counseling has emerged as a convenient and accessible way for people to seek mental health support. With the utilization of digital platforms,
              individuals can associate with licensed therapists from the comfort of their own homes. This eliminates geographical boundaries and offers adaptability for
              those with occupied schedules. Thus, online counseling has become an engaging option for many seeking help.
            </p>
          </div>
        </div>
      )}

      {/* Couple Counselling Section */}
      {currentView === 'couple' && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-8 text-center">
            Select Plan for Multiple Couple Counselling Session Package
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {couplePackages.map((pkg, index) => (
              <PackageCard key={index} pkg={pkg} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CounsellingBooking;
