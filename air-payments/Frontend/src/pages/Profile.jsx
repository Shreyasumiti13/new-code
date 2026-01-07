import React, { useState } from "react";

const Profile = () => {
  const [telegramNotification, setTelegramNotification] = useState(false);

  return (
    <div className="flex-1 bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* Page Heading */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Profile
        </h1>

        {/* GRID: Form + Instructions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT CARD: Profile Form */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-200">

            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Company & Account Details
            </h2>

            <div className="space-y-4">

              {/* Company Name */}
              <div>
                <label className="text-sm text-gray-600">Company Name</label>
                <input
                  placeholder="Enter company name"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Wallet Balance */}
              <div>
                <label className="text-sm text-gray-600">Wallet Balance</label>
                <input
                  placeholder="₹0.00"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Account Status */}
              <div>
                <label className="text-sm text-gray-600">Account Status</label>
                <input
                  value="Active"
                  disabled
                  className="w-full mt-1 px-4 py-2 border rounded-md bg-gray-100 text-gray-700"
                />
              </div>

              {/* Telegram Username */}
              <div>
                <label className="text-sm text-gray-600">Telegram Username</label>
                <input
                  placeholder="@username"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Telegram Notification */}
              <div className="flex items-center gap-3">
                <label className="text-sm text-gray-600">Telegram Notification</label>
                <input
                  type="checkbox"
                  checked={telegramNotification}
                  onChange={() => setTelegramNotification(!telegramNotification)}
                  className="h-5 w-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
              </div>

              {/* Website / URL */}
              <div>
                <label className="text-sm text-gray-600">Website / URL</label>
                <input
                  placeholder="https://example.com"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Merchant ID */}
              <div>
                <label className="text-sm text-gray-600">Merchant ID</label>
                <input
                  placeholder="MID_XXXXXXXXXX"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Update Button */}
              <button className="w-fit px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 mt-4">
                Update Profile
              </button>

            </div>
          </div>

          {/* RIGHT CARD – INSTRUCTIONS */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">
              Profile Instructions
            </h2>

            <ul className="space-y-3 text-sm text-gray-600 list-disc pl-4">
              <li>Keep your company information accurate and up-to-date.</li>
              <li>Do not share your merchant ID or account credentials with anyone.</li>
              <li>Ensure your website URL is correct to avoid issues with notifications.</li>
              <li>Enable Telegram notifications only on trusted devices.</li>
              <li>Regularly monitor your wallet balance for any discrepancies.</li>
              <li>Contact support immediately if you notice unauthorized activity.</li>
              <li>Follow best practices for account security and passwords.</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;
