import React from "react";

const ApiSettings = () => {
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
                  defaultValue="MID_9823749823"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* API Key */}
              <div>
                <label className="text-sm text-gray-600">API Key</label>
                <input
                  defaultValue="91b7c0549e9a99aef76ff9be4d2eb0"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Secret Key */}
              <div>
  <label className="text-sm text-gray-600">Secret Key</label>
  <input
    type="text" // changed from "password" to "text"
    defaultValue="utnGUkTS3QS7xuxyMhZdZHBhqzQ600"
    className="w-full mt-1 px-4 py-2 border rounded-md"
  />
</div>
              {/* Payin Webhook */}
              <div>
                <label className="text-sm text-gray-600">Pay-in Webhook URL</label>
                <input
                  defaultValue="https://example.com/api/payin/webhook"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* Payout Webhook */}
              <div>
                <label className="text-sm text-gray-600">Payout Webhook URL</label>
                <input
                  defaultValue="https://example.com/api/payout/webhook"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
                />
              </div>

              {/* API Status */}
              <div>
                <label className="text-sm text-gray-600">API Status</label>
                <input
                  defaultValue="Working"
                  className="w-full mt-1 px-4 py-2 border rounded-md"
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
                    defaultValue="₹1,000"
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Max Balance</label>
                  <input
                    defaultValue="₹10,00,000"
                    className="w-full mt-1 px-4 py-2 border rounded-md"
                  />
                </div>

                <div>
                  <label className="text-sm text-gray-600">Whitelist IP</label>
                  <input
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
