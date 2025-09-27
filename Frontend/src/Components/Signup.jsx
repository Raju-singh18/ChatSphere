import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiMessageCircle, FiShield, FiZap, FiGlobe } from "react-icons/fi";
import axios from "axios";
import toast from "react-hot-toast";

const Signup = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    userName: "",
    password: "",
    confirmPassword: "",
    gender: "",
  });

  const navigate = useNavigate();

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (!formData.gender) {
      toast.error("Please select your gender!");
      return;
    }

    console.log("Signup Data:", formData);

    // TODO: Call backend API here
    try {
      const res = await axios.post(
        "http://localhost:8080/api/v1/user/register",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      console.log(res);
      if(res.data.success){
        navigate("/login")
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
    }
  }; 

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 px-6">
      <div className="flex w-full max-w-5xl shadow-2xl rounded-2xl overflow-hidden border border-gray-700">
        {/* Left Side - Branding & Info */}
        <div className="hidden md:flex flex-col justify-center items-start w-1/2 p-10 bg-gradient-to-br from-gray-800 to-gray-900 text-white">
          <h1 className="text-4xl font-extrabold mb-4">
            Welcome to <span className="text-blue-500">ChatApp</span>
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Connect instantly with friends and teams. Experience lightning-fast,
            secure, and modern conversations.
          </p>

          {/* Features with Icons */}
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-center gap-3">
              <FiMessageCircle className="text-blue-400 text-2xl" />
              <span className="text-gray-300 text-sm">Real-time Chat</span>
            </div>
            <div className="flex items-center gap-3">
              <FiShield className="text-green-400 text-2xl" />
              <span className="text-gray-300 text-sm">Secure & Private</span>
            </div>
            <div className="flex items-center gap-3">
              <FiZap className="text-yellow-400 text-2xl" />
              <span className="text-gray-300 text-sm">Lightning Fast</span>
            </div>
            <div className="flex items-center gap-3">
              <FiGlobe className="text-purple-400 text-2xl" />
              <span className="text-gray-300 text-sm">Connect Globally</span>
            </div>
          </div>
        </div>

        {/* Right Side - Signup Form */}
        <div className="w-full md:w-1/2 bg-white/10 backdrop-blur-lg p-8">
          {/* Branding */}
          <h1 className="text-3xl font-extrabold text-center text-white tracking-wide">
            Create an Account
          </h1>
          <p className="text-center text-gray-300 text-sm mt-1 mb-6">
            Join ChatApp and start your journey
          </p>

          {/* Form */}
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm text-gray-200 mb-1">
                Full Name
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-2 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/40 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-200 mb-1">
                Username
              </label>
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                placeholder="johndoe123"
                className="w-full px-4 py-2 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/40 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-200 mb-1">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                className="w-full px-4 py-2 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/40 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-sm text-gray-200 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="********"
                className="w-full px-4 py-2 rounded-lg bg-gray-900 text-white border border-gray-700 focus:border-blue-500 focus:ring focus:ring-blue-500/40 outline-none"
                required
              />
            </div>

            {/* Gender */}
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-gray-300 text-sm">
                <input
                  type="radio"
                  name="gender"
                  value="male"
                  checked={formData.gender === "male"}
                  onChange={handleChange}
                  className="radio radio-primary"
                />
                male
              </label>
              <label className="flex items-center gap-2 text-gray-300 text-sm">
                <input
                  type="radio"
                  name="gender"
                  value="female"
                  checked={formData.gender === "female"}
                  onChange={handleChange}
                  className="radio radio-primary"
                />
                female
              </label>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="w-full py-2 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition duration-300 shadow-md"
            >
              Create Account
            </button>
          </form>

          {/* Footer */}
          <p className="text-gray-400 text-sm text-center mt-4">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
