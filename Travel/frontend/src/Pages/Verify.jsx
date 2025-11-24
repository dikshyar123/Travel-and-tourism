import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function VerifyPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const email = location.state?.email || "your email";

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = (e) => {
    e.preventDefault();

    if (!/^\d{6}$/.test(code)) {
      toast.error("Enter a valid 6-digit code");
      return;
    }

    setLoading(true);
    setTimeout(() => {
      toast.success("Email verified successfully!");
      navigate("/login"); // Or wherever you want
      setLoading(false);
    }, 1500); // Simulate API delay
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-100 to-blue-200">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96 text-center">
        <h2 className="text-xl font-bold text-gray-700 mb-2">Verify Your Email</h2>
        <p className="text-sm text-gray-600 mb-4">
          We've sent a 6-digit code to <strong>{email}</strong>. Please enter it below to verify your account.
        </p>
        <form onSubmit={handleVerify} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Enter verification code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="border-2 border-gray-300 p-3 rounded-lg focus:outline-none focus:border-purple-500"
            maxLength={6}
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-purple-500 text-white py-3 rounded-lg font-semibold hover:bg-purple-600 transition"
          >
            {loading ? "loading..." : "Verify"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default VerifyPage;
