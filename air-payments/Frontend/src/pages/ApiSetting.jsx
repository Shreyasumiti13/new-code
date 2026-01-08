import React, { useState, useEffect } from "react";
import { Eye, EyeOff } from "lucide-react";

const ApiSettings = () => {
  const [formData, setFormData] = useState({
    merchantId: "",
    apiKey: "",
    secretKey: "",
    payinWebhookUrl: "",
    payoutWebhookUrl: "",
    apiStatus: "",
    minBalance: "",
    maxBalance: "",
    whitelistIp: "",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showSecretKey, setShowSecretKey] = useState(false);

  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2OTViOTM5ZmE2NmRhZmUzNDJlYjllNTciLCJtZXJjaGFudElkIjoibmV3LXRlc3QtODgiLCJnYXRld2F5UHJvdmlkZXIiOiI4OG1pZHMiLCJpYXQiOjE3Njc3ODgxOTEsImV4cCI6MTc2ODM5Mjk5MX0.chvoIiVM1kJs8I1bBcWviGzf_cIocikS022CFfkXuXg";
  const API_URL = "http://192.168.1.7:5001/api/auth/me";

  // Format number with Indian currency formatting
  const formatCurrency = (amount) => {
    return `₹${amount.toLocaleString("en-IN")}`;
  };

  // Format balance from API response
  const formatBalance = (amount) => {
    return amount.toLocaleString("en-IN");
  };

  // Fetch API data
  useEffect(() => {
    const fetchApiData = async () => {
      console.log("API CALL STARTED", API_URL);
      try {
        setLoading(true);
        setError(null);

        // Add timeout to prevent hanging
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); // 10 second timeout

        const response = await fetch(API_URL, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          signal: controller.signal,
        });

        clearTimeout(timeoutId);

        console.log("RESPONSE RECEIVED", response.status);

        if (!response.ok) {
          const errorText = await response.text();
          let errorMessage = `HTTP error! status: ${response.status}`;
          try {
            const errorJson = JSON.parse(errorText);
            errorMessage = errorJson.message || errorMessage;
          } catch (e) {
            errorMessage = errorText || errorMessage;
          }
          throw new Error(errorMessage);
        }

        const result = await response.json();
        console.log("API DATA", result);

        if (result.success && result.data) {
          setFormData({
            merchantId: result.data.merchantId || "",
            apiKey: result.data.apiKey || "",
            secretKey: result.data.secretKey || "",
            payinWebhookUrl: result.data.callbackUrl || "",
            payoutWebhookUrl: result.data.callbackUrl || "",
            apiStatus: result.data.isActive ? "Working" : "Inactive",
            minBalance: result.data.minimumBalance ? formatBalance(result.data.minimumBalance) : "",
            maxBalance: result.data.maximumBalance ? formatBalance(result.data.maximumBalance) : "",
            whitelistIp: Array.isArray(result.data.allowedIpAddresses)
              ? result.data.allowedIpAddresses.join(", ")
              : "",
          });
        } else {
          throw new Error("Invalid response format from API");
        }
      } catch (err) {
        console.error("FETCH ERROR", err);
        setError(err.message || "Failed to fetch API settings. Please check your connection and try again.");
      } finally {
        console.log("LOADING STOPPED");
        setLoading(false);
      }
    };

    fetchApiData();
  }, []);


  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (loading) {
    return (
      <div className="flex-1 bg-gray-50 p-6 flex items-center justify-center">
        <div className="text-gray-600">Loading API settings...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex-1 bg-gray-50 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-600">
            Error: {error}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          API Settings
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT CARD */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              My API Keys & Webhook
            </h2>

            <div className="space-y-4">

              {/* Merchant ID */}
              <div>
                <label className="text-sm text-gray-600">Merchant ID</label>
                <input
                  name="merchantId"
                  value={formData.merchantId}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* API Key */}
              <div>
                <label className="text-sm text-gray-600">API Key</label>
                <input
                  name="apiKey"
                  value={formData.apiKey}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Secret Key */}
              <div>
                <label className="text-sm text-gray-600">Secret Key</label>
                <div className="relative">
                  <input
                    type={showSecretKey ? "text" : "password"}
                    name="secretKey"
                    value={formData.secretKey}
                    onChange={handleChange}
                    placeholder="Enter secret key"
                    className="w-full mt-1 px-4 py-2 pr-10 border rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => setShowSecretKey(!showSecretKey)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showSecretKey ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>

              {/* Payin Webhook */}
              <div>
                <label className="text-sm text-gray-600">Pay-in Webhook URL</label>
                <input
                  name="payinWebhookUrl"
                  value={formData.payinWebhookUrl}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Payout Webhook */}
              <div>
                <label className="text-sm text-gray-600">Payout Webhook URL</label>
                <input
                  name="payoutWebhookUrl"
                  value={formData.payoutWebhookUrl}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* API Status */}
              <div>
                <label className="text-sm text-gray-600">API Status</label>
                <input
                  name="apiStatus"
                  value={formData.apiStatus}
                  onChange={handleChange}
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                  readOnly
                />
              </div>

              {/* Update Button */}
              <button className="w-fit px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Update Webhook
              </button>

              {/* Balance Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div>
                  <label className="text-sm text-gray-600">Min Balance</label>
                  <input
                    name="minBalance"
                    value={formData.minBalance}
                    onChange={handleChange}
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Max Balance</label>
                  <input
                    name="maxBalance"
                    value={formData.maxBalance}
                    onChange={handleChange}
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Whitelist IP</label>
                  <input
                    name="whitelistIp"
                    value={formData.whitelistIp}
                    onChange={handleChange}
                    placeholder="e.g. 192.168.1.1, 103.21.244.0"
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                  />
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT CARD – INSTRUCTIONS */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Instructions for API
            </h2>

            <ul className="space-y-3 text-sm text-gray-600 list-disc pl-4">
              <li>Do not share your API key and payout API key with anyone.</li>
              <li>We are not responsible if someone misuses your API keys.</li>
              <li>Ensure API keys are stored securely.</li>
              <li>Regularly check for unauthorized activity.</li>
              <li>Contact support immediately if you suspect a breach.</li>
              <li>Follow best practices for API security.</li>
              <li>Always use strong and unique passwords.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ApiSettings;
