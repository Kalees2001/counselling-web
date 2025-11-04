import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../features/auth/authSlice";
import { Menu } from "@headlessui/react";
import { ChevronDownIcon, ChevronUpIcon } from "@heroicons/react/solid";
import LogoImg from "../../assets/sample-logo.png";
import LoginModal from "../../pages/public/Login";
import SignupModal from "../../pages/public/Signup";
import ForgotPasswordModal from "../../pages/public/ForgotPassword";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  // separate states for each dropdown
  const [servicesOpen, setServicesOpen] = useState(false);
  const [expertsOpen, setExpertsOpen] = useState(false);
  const [businessOpen, setBusinessOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const [isLoginOpen, setLoginOpen] = useState(false);
  const [showSignup, setShowSignup] = useState(false);
  const [showForgotPass, setShowForgotPass] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav className="fixed w-full bg-white shadow-lg z-30 nav-bar">
      <div className="max-w-7xl mx-auto flex justify-center items-center px-6 py-4">
        {/* Brand */}
        <div className="w-[100px]">
          <img
            src={LogoImg}
            alt="Logo"
            className="w-[50px] h-[50px] object-center"
          />
        </div>

        {/* Navigation Items */}
        <div className="flex items-center gap-2 relative">
          {/* Services Dropdown */}
          <div
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            className="relative"
          >
            <Menu>
              <Menu.Button className="flex items-center gap-1 dropdown-btn py-2 px-2 rounded-sm text-xs tracking-wider font-normal menu-txt">
                SERVICES
                {servicesOpen ? (
                  <ChevronUpIcon className="w-5 h-5" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5" />
                )}
              </Menu.Button>
              <Menu.Items
                static
                className={`absolute left-0 mt-2 w-56 bg-white text-black rounded-md shadow-lg transition-all ${
                  servicesOpen ? "block" : "hidden"
                }`}
              >
                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/services/individual-therapy")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Individual Counselling
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/services/couples-therapy")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Couples Therapy
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() =>
                          navigate("/services/stress-management")
                        }
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Stress Management
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Menu>
          </div>

          {/* Experts Dropdown */}
          <div
            onMouseEnter={() => setExpertsOpen(true)}
            onMouseLeave={() => setExpertsOpen(false)}
            className="relative"
          >
            <Menu>
              <Menu.Button className="flex items-center gap-1 dropdown-btn py-2 px-2 rounded-sm text-xs tracking-wider font-normal menu-txt">
                EXPERTS
                {expertsOpen ? (
                  <ChevronUpIcon className="w-5 h-5" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5" />
                )}
              </Menu.Button>
              <Menu.Items
                static
                className={`absolute left-0 mt-2 w-56 bg-white text-black rounded-md shadow-lg transition-all ${
                  expertsOpen ? "block" : "hidden"
                }`}
              >
                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/experts/psychologists")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Psychologists
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/experts/therapists")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Therapists
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/experts/coaches")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Wellness Coaches
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Menu>
          </div>

          {/* Business Dropdown */}
          <div
            onMouseEnter={() => setBusinessOpen(true)}
            onMouseLeave={() => setBusinessOpen(false)}
            className="relative"
          >
            <Menu>
              <Menu.Button className="flex items-center gap-1 dropdown-btn py-2 px-2 rounded-sm text-xs tracking-wider font-normal menu-txt">
                BUSINESS
                {businessOpen ? (
                  <ChevronUpIcon className="w-5 h-5" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5" />
                )}
              </Menu.Button>
              <Menu.Items
                static
                className={`absolute left-0 mt-2 w-56 bg-white text-black rounded-md shadow-lg transition-all ${
                  businessOpen ? "block" : "hidden"
                }`}
              >
                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/business/partner-with-us")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Partner With Us
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/business/corporate-wellness")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Corporate Wellness
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Menu>
          </div>

          {/* Resources Dropdown */}
          <div
            onMouseEnter={() => setResourcesOpen(true)}
            onMouseLeave={() => setResourcesOpen(false)}
            className="relative"
          >
            <Menu>
              <Menu.Button className="flex items-center gap-1 dropdown-btn py-2 px-2 rounded-sm text-xs tracking-wider font-normal menu-txt">
                RESOURCES
                {resourcesOpen ? (
                  <ChevronUpIcon className="w-5 h-5" />
                ) : (
                  <ChevronDownIcon className="w-5 h-5" />
                )}
              </Menu.Button>
              <Menu.Items
                static
                className={`absolute left-0 mt-2 w-56 bg-white text-black rounded-md shadow-lg transition-all ${
                  resourcesOpen ? "block" : "hidden"
                }`}
              >
                <div className="py-1">
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/resources/blogs")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Blogs & Articles
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/resources/self-help")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        Self-help Tools
                      </button>
                    )}
                  </Menu.Item>
                  <Menu.Item>
                    {({ active }) => (
                      <button
                        onClick={() => navigate("/resources/faq")}
                        className={`${
                          active ? "bg-gray-100" : ""
                        } block px-4 py-2 w-full text-left`}
                      >
                        FAQs
                      </button>
                    )}
                  </Menu.Item>
                </div>
              </Menu.Items>
            </Menu>
          </div>

          {/* Auth Section */}
          {isAuthenticated ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate("/profile")}
                className="hover:underline"
              >
                {user?.name}
              </button>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              onClick={() => setLoginOpen(true)}
              className="px-4 py-1 rounded hover:bg-gray-100 custom-btn"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      </div>

      {/* Modals */}
      {isLoginOpen && (
        <LoginModal
          onClose={() => setLoginOpen(false)}
          onSwitchToSignup={() => setShowSignup(true)}
          onSwitchToForgotPass={() => setShowForgotPass(true)}
        />
      )}
      {showSignup && (
        <SignupModal
          onClose={() => setShowSignup(false)}
          onSwitchToLogin={() => setLoginOpen(true)}
        />
      )}
      {showForgotPass && (
        <ForgotPasswordModal
          onClose={() => setShowForgotPass(false)}
          onSwitchToLogin={() => setLoginOpen(true)}
        />
      )}
    </nav>
  );
};

export default Navbar;
