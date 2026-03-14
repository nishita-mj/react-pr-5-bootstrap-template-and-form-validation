import React, { useState } from "react";
import { toast } from "react-toastify";

const App = () => {
  const [input, setInput] = useState({
    name: "",
    email: "",
    password: "",
    cpassword: "",
    gender: "",
    city: "",
    message: "",
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
    setError({ ...error, [e.target.name]: false });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let errorObj = {};
    const emailRgx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (input.name.trim() === "") {
      errorObj.name = true;
    }

    if (input.email.trim() === "" || !emailRgx.test(input.email)) {
      errorObj.email = true;
    }

    if (input.password.trim().length < 8) {
      errorObj.password = true;
    }

    if (input.cpassword.trim() === "" || input.cpassword !== input.password) {
      errorObj.cpassword = true;
    }

    if (input.gender.trim() === "") {
      errorObj.gender = true;
    }

    if (input.city.trim() === "") {
      errorObj.city = true;
    }

    if (input.message.trim() === "") {
      errorObj.message = true;
    }

    setError(errorObj);

    if (Object.keys(errorObj).length === 0) {
      toast.success("Form Submitted Successfully 🎉");

      setInput({
        name: "",
        email: "",
        password: "",
        cpassword: "",
        gender: "",
        city: "",
        message: "",
      });
    }
  };

  return (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 p-5">

    <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Form Validation
      </h1>

      <form noValidate onSubmit={handleSubmit}>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">Your Name</label>
          <input
            type="text"
            name="name"
            value={input.name}
            onChange={handleChange}
            placeholder="John Doe"
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 transition ${
              error.name
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          {error.name && (
            <p className="text-red-500 text-sm mt-1">Invalid Name</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={input.email}
            onChange={handleChange}
            placeholder="abc@gmail.com"
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 ${
              error.email
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          {error.email && (
            <p className="text-red-500 text-sm mt-1">Invalid Email</p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={input.password}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 ${
              error.password
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          {error.password && (
            <p className="text-red-500 text-sm mt-1">
              Password must be 8 characters
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">
            Confirm Password
          </label>
          <input
            type="password"
            name="cpassword"
            value={input.cpassword}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 ${
              error.cpassword
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />
          {error.cpassword && (
            <p className="text-red-500 text-sm mt-1">
              Passwords must match
            </p>
          )}
        </div>

        <div className="mb-4">
          <label className="block text-sm font-semibold mb-2">Gender</label>

          <div className="flex gap-6">
            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="male"
                onChange={handleChange}
                checked={input.gender === "male"}
              />
              Male
            </label>

            <label className="flex items-center gap-2">
              <input
                type="radio"
                name="gender"
                value="female"
                onChange={handleChange}
                checked={input.gender === "female"}
              />
              Female
            </label>
          </div>

          {error.gender && (
            <p className="text-red-500 text-sm mt-1">
              Please select gender
            </p>
          )}
        </div>

        {/* CITY */}
        <div className="mb-4">
          <label className="block text-sm font-semibold mb-1">City</label>

          <select
            name="city"
            value={input.city}
            onChange={handleChange}
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 ${
              error.city
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          >
            <option value="">Choose a City</option>
            <option value="1">Surat</option>
            <option value="2">Ahmedabad</option>
            <option value="3">Vadodara</option>
            <option value="4">Gandhinagar</option>
          </select>

          {error.city && (
            <p className="text-red-500 text-sm mt-1">
              Please select city
            </p>
          )}
        </div>

        <div className="mb-6">
          <label className="block text-sm font-semibold mb-1">
            Your Message
          </label>

          <textarea
            rows="3"
            name="message"
            value={input.message}
            onChange={handleChange}
            placeholder="Write your thoughts..."
            className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 ${
              error.message
                ? "border-red-500 focus:ring-red-300"
                : "border-gray-300 focus:ring-blue-300"
            }`}
          />

          {error.message && (
            <p className="text-red-500 text-sm mt-1">
              Please write a message
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition duration-300"
        >
          Submit
        </button>

      </form>
    </div>
  </div>
)
};

export default App;