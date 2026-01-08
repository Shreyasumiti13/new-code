import React, { useState } from "react";

const SettlementStatus = () => {
  const [formData, setFormData] = useState({
    // First Card - Section 1
    merchantId: "",
    netAmount: "",
    // First Card - Section 2
    charges: "",
    totalInterest: "",
    // Second Card - Section 1
    status: "",
    // Second Card - Section 2 (remains as is)
    // Third Card
    field1: "",
    field2: "",
    field3: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission - can integrate with API here
    console.log("Form Data:", formData);
  };

  return (
    <div className="flex-1 bg-gray-50 p-4 w-full">
      <div className="max-w-4xl mx-auto">
        
        {/* Page Heading */}
        <h1 className="text-xl font-semibold text-gray-800 mb-4">
          Settlement Status
        </h1>

        <form onSubmit={handleSubmit}>
          {/* First Card - 2 Form Sections */}
          <div className="bg-white rounded-xl px-4 py-4 shadow-sm border border-gray-200 mb-3">
            <h2 className="text-base font-semibold text-gray-800 mb-3">
              Settlement Overview
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* Section 1 */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-1.5">
                    Merchant ID
                  </label>
                  <input
                    type="text"
                    name="merchantId"
                    value={formData.merchantId}
                    onChange={handleInputChange}
                    placeholder="Enter Merchant ID"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-1.5">
                    Net Amount
                  </label>
                  <input
                    type="number"
                    name="netAmount"
                    value={formData.netAmount}
                    onChange={handleInputChange}
                    placeholder="Enter Net Amount"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-1.5">
                    Charges
                  </label>
                  <input
                    type="number"
                    name="charges"
                    value={formData.charges}
                    onChange={handleInputChange}
                    placeholder="Enter Charges"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-600 block mb-1.5">
                    Total Interest
                  </label>
                  <input
                    type="number"
                    name="totalInterest"
                    value={formData.totalInterest}
                    onChange={handleInputChange}
                    placeholder="Enter Total Interest"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Second Card - 2 Sections */}
          <div className="bg-white rounded-xl px-4 py-4 shadow-sm border border-gray-200 mb-3">
            <h2 className="text-base font-semibold text-gray-800 mb-3">
              Settlement Details
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
              {/* Section 1 - Dropdown for Status */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1.5">
                  Status
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Completed">Completed</option>
                  <option value="Failed">Failed</option>
                  <option value="Processing">Processing</option>
                </select>
              </div>

              {/* Section 2 - Remains as is (can add content here) */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1.5">
                  Additional Info
                </label>
                <div className="px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm text-gray-600">
                  Settlement Information
                </div>
              </div>
            </div>

            {/* Button beneath the sections */}
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Submit Settlement
            </button>
          </div>

          {/* Third Card - 3 Form Sections */}
          <div className="bg-white rounded-xl px-4 py-4 shadow-sm border border-gray-200">
            <h2 className="text-base font-semibold text-gray-800 mb-3">
              Additional Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Section 1 */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1.5">
                  Field 1
                </label>
                <input
                  type="text"
                  name="field1"
                  value={formData.field1}
                  onChange={handleInputChange}
                  placeholder="Enter value"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Section 2 */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1.5">
                  Field 2
                </label>
                <input
                  type="text"
                  name="field2"
                  value={formData.field2}
                  onChange={handleInputChange}
                  placeholder="Enter value"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>

              {/* Section 3 */}
              <div>
                <label className="text-sm font-medium text-gray-600 block mb-1.5">
                  Field 3
                </label>
                <input
                  type="text"
                  name="field3"
                  value={formData.field3}
                  onChange={handleInputChange}
                  placeholder="Enter value"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          </div>
        </form>

      </div>
    </div>
  );
};

export default SettlementStatus;
