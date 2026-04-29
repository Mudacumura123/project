import { useState, useEffect, useRef } from "react";
import InputField from "./components/InputField";

function LoginForm() {
  const emailRef = useRef(null);

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({
    email: "",
    password: ""
  });

  useEffect(() => {
    emailRef.current.focus();
  }, []);

  const handleForm = (e) => {
    if (e.type === "change") {
      setFormData({
        ...formData,
        [e.target.name]: e.target.value
      });
    }

    if (e.type === "submit") {
      e.preventDefault();

      let newErrors = {
        email: "",
        password: ""
      };

      // Email validation
      if (!formData.email.includes("@")) {
        newErrors.email = "Email must contain @";
      }

      // Password validation
      if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters";
      }

      setErrors(newErrors);

      if (!newErrors.email && !newErrors.password) {
        console.log("Login Data:", formData);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 to-blue-300">
      <form
        onSubmit={handleForm}
        className="bg-white p-8 rounded-2xl shadow-xl w-80 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-gray-700">
          Login
        </h2>

        {/* Email */}
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">
            Email
          </label>
          <input
            ref={emailRef}
            type="text"
            name="email"
            value={formData.email}
            onChange={handleForm}
            placeholder="Enter your Email"
            className={`w-full px-3 py-2 border rounded-lg outline-none text-sm
              ${
                errors.email
                  ? "border-red-500 focus:ring-2 focus:ring-red-300"
                  : "border-gray-300 focus:ring-2 focus:ring-blue-400"
              }`}
          />
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-semibold text-gray-600 mb-1">
            Password
          </label>
          <InputField
            type="password"
            name="password"
            value={formData.password}
            onChange={handleForm}
            placeholder="Enter your Password"
            className={`w-full px-3 py-2 border rounded-lg outline-none text-sm
              ${
                errors.password
                  ? "border-red-500 focus:ring-2 focus:ring-red-300"
                  : "border-gray-300 focus:ring-2 focus:ring-blue-400"
              }`}
          />
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">
              {errors.password}
            </p>
          )}
        </div>

        {/* Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition duration-300"
        >
          Login Now
        </button>
      </form>
    </div>
  );
}

export default LoginForm;