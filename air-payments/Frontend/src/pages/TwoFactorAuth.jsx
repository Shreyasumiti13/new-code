import React, { useState } from "react";
import { QrCode } from "lucide-react";

const TwoFactorAuth = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleVerify = async () => {
    setError("");
    setLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 800));

      if (otp.length !== 6) {
        throw new Error();
      }

      alert("2FA verified successfully");
    } catch {
      setError("Invalid authentication code. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    /* ✅ CENTER CONTENT INSIDE DASHBOARD */
    <div className="flex items-center justify-center h-[calc(100vh-120px)]">
      <div className="bg-white rounded-xl shadow-sm p-8 w-full max-w-md">

        {/* QR Icon */}
        <div className="flex justify-center mb-4">
          <QrCode size={36} className="text-[#305EFF]" />
        </div>

        <h1 className="text-2xl font-semibold text-gray-900 text-center mb-2">
          Scan QR code
        </h1>

        <p className="text-sm text-gray-600 text-center mb-6">
          Scan this QR code to verify this device
        </p>

        {/* QR Placeholder */}
        <div className="flex justify-center mb-6">
          <div className="w-40 h-40 border border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-sm">
            QR Code
          </div>
        </div>

        {/* OTP Input */}
        <input
          type="text"
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
          className="w-full text-center tracking-widest text-lg px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#305EFF]"
        />

        {error && (
          <div className="mt-3 text-sm text-red-600 text-center">
            {error}
          </div>
        )}

        <button
          onClick={handleVerify}
          disabled={loading}
          className="mt-6 w-full bg-[#305EFF] hover:bg-[#2449CC] text-white py-3 rounded-lg font-semibold transition disabled:opacity-50"
        >
          {loading ? "Verifying..." : "Continue"}
        </button>

      </div>
    </div>
  );
};

export default TwoFactorAuth;
