import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";

function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [number, setNumber] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const validateInputs = () => {
    if (!name.trim()) {
      toast.error("Name is required");
      return false;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      toast.error("Enter a valid email address");
      return false;
    }
    if (!/^\d{10}$/.test(number)) {
      toast.error("Phone number must be 10 digits");
      return false;
    }
    if (!password || password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return false;
    }
    return true;
  };

  async function handleRegister(e) {
    console.log(name, email, )
    e.preventDefault();
    if (!validateInputs()) return;

    setLoading(true);
    try {
      const response = await fetch("http://localhost:8000/api/v4/registration", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname: name,
          email: email,
          phone: number,
          password: password,
        }),
      });

      const result = await response.json();
      if (response.ok && result.status) {
        toast.success(result.message || "Registration successful!");
        navigate("/verify"); // Change route as needed
      } else {
        toast.error(result.message || "Registration failed");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      toast.error("Failed to connect to the server.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-cream-500 to-blue-900">
      <div className="bg-white shadow-xl rounded-lg p-8 w-96">
        <h1 className="text-3xl font-semibold text-center text-gray-700 mb-6">Sign Up</h1>
        <form onSubmit={handleRegister} className="flex flex-col gap-6">
          <input
            type="text"
            placeholder="Name"
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-teal-500"
            required
            disabled={loading}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email"
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-teal-500"
            required
            disabled={loading}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="text"
            placeholder="Phone"
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-teal-500"
            required
            disabled={loading}
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="border-2 border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:border-teal-500"
              required
              disabled={loading}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-3 right-3 text-sm text-gray-500 hover:text-gray-700"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="bg-teal-500 text-white py-3 rounded-lg font-semibold transition-all hover:bg-teal-600 focus:outline-none"
          >
            {loading ? "loading..." : "Sign Up"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
