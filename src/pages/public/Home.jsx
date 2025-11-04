import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import BannerImg from "../../assets/banner4.jpg";
import ExpertsImg from "../../assets/doctor-consultation.png";
import OnlineConfImg from "../../assets/online-conference.png";
import PrivacyLockImg from "../../assets/privacy-policy.png";
import AffordableImg from "../../assets/affordable.png";
import LeafImg from "../../assets/nature.png";
import SimleyWomenImg from "../../assets/smiley-women.png";
import Footer from "./Footer";
import PsychologistCard from "../../components/common/PsychologistCard";

const howItWorksData = {
  "1-on-1 Sessions": [
    {
      step: "01",
      title: "Sign Up Easily",
      desc: "Create your profile, select your preferences, and get matched with licensed psychologists based on your needs.",
    },
    {
      step: "02",
      title: "Pick Your Therapist",
      desc: "Browse through qualified therapists, check their bios and specialties, and choose the right one for you.",
    },
    {
      step: "03",
      title: "Start Your Session",
      desc: "Book your preferred time and meet your therapist online via secure video or audio call.",
    },
  ],
  "Self-Help Modules": [
    {
      step: "01",
      title: "Explore Library",
      desc: "Access guided therapy modules for anxiety, depression, stress, and more — all self-paced.",
    },
    {
      step: "02",
      title: "Set Your Schedule",
      desc: "Choose when and how much to engage. Progress through exercises at your own pace.",
    },
    {
      step: "03",
      title: "Track Progress",
      desc: "Monitor your mental health improvements and get personalized recommendations.",
    },
  ],
  "Workplace Wellness": [
    {
      step: "01",
      title: "Company Onboarding",
      desc: "Organizations sign up and enroll employees for mental health programs.",
    },
    {
      step: "02",
      title: "Employee Access",
      desc: "Staff get individual dashboards to book sessions or access workshops.",
    },
    {
      step: "03",
      title: "Monthly Reports",
      desc: "Admins receive anonymized usage insights and wellness engagement reports.",
    },
  ],
  "Assessment Tools": [
    {
      step: "01",
      title: "Take a Quiz",
      desc: "Begin with a science-backed mental health assessment to understand your emotional state.",
    },
    {
      step: "02",
      title: "Review Results",
      desc: "Receive a clear breakdown of your score and what it means for your well-being.",
    },
    {
      step: "03",
      title: "Get Matched",
      desc: "Based on your results, we suggest relevant therapy options or professionals.",
    },
  ],
};

const services = [
  {
    title: "Sports Physiotherapy",
    description:
      "Specialized treatment for sports-related injuries and rehabilitation.",
    image: "/assets/images/sports-physio.jpg",
  },
  {
    title: "Rehabilitation",
    description:
      "Comprehensive rehabilitation programs for various conditions.",
    image: "/assets/images/rehabilitation.jpg",
  },
  {
    title: "Pain Management",
    description:
      "Expert treatment for chronic pain and musculoskeletal conditions.",
    image: "/assets/images/pain-management.jpg",
  },
];

const features = [
  {
    title: "Expert Physiotherapists",
    description: "Highly qualified and experienced professionals.",
    icon: "👨‍⚕️",
  },
  {
    title: "Convenient Booking",
    description: "Easy online booking system available 24/7.",
    icon: "📱",
  },
  {
    title: "Personalized Care",
    description: "Tailored treatment plans for your specific needs.",
    icon: "🎯",
  },
];

const Home = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("1-on-1 Sessions");

  return (
    <div className="w-full">
      {/* Banner */}
      <div className="relative h-[60vh] w-full bg-black">
        <img
          src={BannerImg}
          alt="Banner"
          className="w-full h-full object-cover opacity-70"
        />
        <div className="absolute inset-0 flex items-center justify-start">
          <div className="text-left text-white px-4 ml-[100px]">
            <h1 className="text-3xl md:text-4xl font-bold mb-4 max-w-xl">
              Online Counselling And Therapy By Best Psychologists{" "}
            </h1>
            <button
              onClick={() => navigate("/booking")}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white font-medium transition custom-btn tracking-wider"
            >
              BOOK ONLINE COUNSELLING
            </button>
          </div>
        </div>
      </div>

      {/* Services */}
      <section className="py-16 bg-green-50 relative overflow-hidden">
        {/* Top-left Leaf */}
        <img
          src={LeafImg}
          alt="Top Left Leaf"
          className="absolute top-0 left-0 w-24 md:w-32 lg:w-40 z-0"
        />

        {/* Bottom-right Leaf */}
        <img
          src={LeafImg}
          alt="Bottom Right Leaf"
          className="absolute bottom-0 right-0 w-24 md:w-32 lg:w-40 z-0 rotate-90 -scale-x-100"
        />
        <div className="w-full text-center relative z-10">
          <h3 className="text-2xl !text-[var(--text-primary)] tracking-wide">
            Easily book confidential online sessions with licensed
            psychologists—anytime, anywhere.
          </h3>
        </div>
        {/* Cards Section */}
        <div className="flex flex-wrap justify-center gap-8 mt-12 relative z-10">
          {/* Card 1 */}
          <div className="w-72 bg-white p-6 rounded-lg shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
            <img
              src={ExpertsImg}
              alt="Card 1"
              className="w-20 h-20 object-center rounded-md mx-auto"
            />
            <h5 className="mt-4 text-md text-center !text-[var(--text-primary)] !font-primary">
              Connect with Licensed Psychologists
            </h5>
          </div>

          {/* Card 2 */}
          <div className="w-72 bg-white p-6 rounded-lg shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
            <img
              src={OnlineConfImg}
              alt="Card 2"
              className="w-20 h-20 object-center rounded-md mx-auto"
            />
            <h5 className="mt-4 text-md text-center !text-[var(--text-primary)] !font-primary">
              Confidential Online Therapy Sessions
            </h5>
          </div>

          {/* Card 3 */}
          <div className="w-72 bg-white p-6 rounded-lg shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
            <img
              src={PrivacyLockImg}
              alt="Card 3"
              className="w-20 h-20 object-center rounded-md mx-auto"
            />
            <h5 className="mt-4 text-md text-center !text-[var(--text-primary)] !font-primary">
              Book Anytime, Anywhere Easily
            </h5>
          </div>

          {/* Card 4 */}
          <div className="w-72 bg-white p-6 rounded-lg shadow-lg transform transition duration-300 ease-in-out hover:scale-105 hover:-translate-y-2 hover:shadow-2xl">
            <img
              src={AffordableImg}
              alt="Card 4"
              className="w-20 h-20 object-center rounded-md mx-auto"
            />

            <h5 className="mt-4 text-md text-center !text-[var(--text-primary)] !font-primary">
              Affordable Mental Health Support
            </h5>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 bg-green-100 p-4 flex flex-wrap items-center justify-between relative rounded-tr-xl rounded-bl-xl">
          {/* Text Content */}
          <div className="w-full md:w-3/5 mb-6 md:mb-0">
            <h2 className="text-3xl font-semibold mb-6 text-left !text-[var(--text-primary)] !font-headers">
              Your Path to Better Mental Health Starts Here
            </h2>
            <ul className="list-disc list-inside space-y-3 text-md">
              <li>
                Certified and experienced psychologists, thoroughly vetted for
                quality and professionalism.
              </li>
              <li>
                Fully encrypted sessions to protect your privacy and ensure
                safe, confidential therapy.
              </li>
              <li>
                Simple, fast online booking—no phone calls or paperwork needed
                to schedule a session.
              </li>
              <li>
                Choose appointment times that work for you, including evenings
                and weekends.
              </li>
              <li>
                Support for anxiety, depression, stress, relationships, trauma,
                and more.
              </li>
              <li>
                Get care from anywhere—no need to travel or sit in waiting
                rooms.
              </li>
              <li>
                Seamless experience on mobile, tablet, and desktop devices.
              </li>
              <li>
                Clear, upfront pricing with flexible session packages and no
                hidden fees.
              </li>
              <li>
                Read real client reviews to help you choose the right
                psychologist.
              </li>
              <li>
                Access therapy in multiple languages for better understanding
                and comfort.
              </li>
            </ul>
            <button
              onClick={() => navigate("/booking")}
              className="bg-green-600 hover:bg-green-700 px-6 py-1 rounded text-white font-medium transition tracking-wider mt-4 ml-4"
            >
              BOOK APPOINTMENT
            </button>
          </div>

          {/* Image on the Right */}
          <div className="w-full md:w-2/5 flex justify-center">
            <img
              src={SimleyWomenImg} // Replace with your image source
              alt="Better Mental Health"
              className="w-full h-full object-cover rounded-md"
            />
          </div>
          <div className="absolute top-0 left-0 w-96 h-40 border-t-4 border-l-4 border-emerald-500"></div>
          <div className="absolute bottom-0 right-0 w-96 h-40 border-b-4 border-r-4 border-emerald-500"></div>
        </div>
      </section>
      <section className="py-1 bg-gray-50">
        <div className="max-w-8xl mx-auto px-8">
          <h2 className="text-3xl font-semibold text-center mb-10 !text-[var(--text-primary)] !font-headers">
            Meet Our Experts
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((_, i) => (
              <PsychologistCard />
            ))}
          </div>
        </div>
      </section>
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10 text-[var(--text-primary)]">
            How Our Platform Works
          </h2>

          {/* Tabs */}
          <div className="flex justify-center flex-wrap gap-4 mb-8">
            {Object.keys(howItWorksData).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-full border text-sm transition-all ${
                  activeTab === tab
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-gray-100 text-gray-800 border-gray-300 hover:bg-gray-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {howItWorksData[activeTab].map((item, idx) => (
              <div
                key={idx}
                className="bg-blue-50 border border-blue-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="text-4xl font-bold text-blue-400 mb-3">
                  {item.step}
                </div>
                <h4 className="text-lg font-semibold mb-2 text-gray-800">
                  {item.title}
                </h4>
                <p className="text-sm text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => (window.location.href = "/booking")}
              className="bg-[var(--primary-blue)] hover:bg-[var(--btn-primary-hover)] px-8 py-3 rounded-lg text-white font-semibold text-sm tracking-wide shadow-md"
            >
              Get Started
            </button>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;
