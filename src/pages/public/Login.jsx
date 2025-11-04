import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react"; // For close icon
import LoginImage from "../../assets/login-image.jpg"; // Replace with your image path

const LoginModal = ({ onClose, onSwitchToSignup, onSwitchToForgotPass }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((state) => state.auth);
  const [credentials, setCredentials] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(login(credentials));
    if (!result.error) {
      navigate("/dashboard");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-3xl relative flex">
        {/* Left Side Image */}
        <div className="hidden md:block md:w-1/2">
          <img
            src={LoginImage}
            alt="Login"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Login Form */}
        <div className="w-full md:w-1/2 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <X size={20} />
          </button>

          <h2 className="text-2xl font-semibold text-center mb-6 !text-[var(--text-primary)] !font-headers">
            Welcome Back
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium !text-[var(--text-primary)] !font-primary">
                Email
              </label>
              <input
                type="email"
                value={credentials.email}
                onChange={(e) =>
                  setCredentials({ ...credentials, email: e.target.value })
                }
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium !text-[var(--text-primary)] !font-primary">
                Password
              </label>
              <input
                type="password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                className="mt-1 block w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full !bg-[var(--btn-primary-bg)] hover:!bg-[var(--btn-primary-hover)] text-white py-2 rounded-md transition !font-primary"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <div className="mt-4 text-center text-sm">
            <button
              type="button"
              onClick={() => {
                onClose(); // Close login modal
                onSwitchToForgotPass(); // Open signup modal
              }}
              className="text-blue-600 hover:underline !font-primary"
            >
              Forgot Password?
            </button>
          </div>

          <div className="mt-2 text-center text-sm text-[var(--text-primary)] !font-primary">
            Don't have an account?{" "}
            <button
              type="button"
              onClick={() => {
                onClose(); // Close login modal
                onSwitchToSignup(); // Open signup modal
              }}
              className="text-blue-600 hover:underline ml-1"
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
