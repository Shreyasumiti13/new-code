// src/components/transactions/TransactionHeader.jsx
import React from "react";
import { Download } from "lucide-react";

// Dummy data generator (same as TransactionTable - temporarily using dummy data)
const generateDummyTransactions = () => {
  const statuses = ['SUCCESS', 'PENDING', 'FAILED'];
  const merchants = ['GANGAWIN (INR)', 'MERCHANT A', 'MERCHANT B', 'MERCHANT C', 'MERCHANT D'];
  const createdByOptions = ['System', 'Admin', 'User1', 'User2'];
  
  const transactions = [];
  const baseDate = new Date();
  
  for (let i = 1; i <= 150; i++) {
    const randomDays = Math.floor(Math.random() * 30);
    const transactionDate = new Date(baseDate);
    transactionDate.setDate(transactionDate.getDate() - randomDays);
    
    transactions.push({
      platformTransactionId: `TXN${String(i).padStart(8, '0')}`,
      transactionId: `TXN${String(i).padStart(8, '0')}`,
      referenceId: `REF${String(i).padStart(8, '0')}`,
      amount: Math.floor(Math.random() * 1000000) + 1000,
      status: statuses[Math.floor(Math.random() * statuses.length)],
      merchantName: merchants[Math.floor(Math.random() * merchants.length)],
      customerCode: `CUST${String(Math.floor(Math.random() * 1000)).padStart(4, '0')}`,
      createdBy: createdByOptions[Math.floor(Math.random() * createdByOptions.length)],
      remark: i % 5 === 0 ? `Remark for transaction ${i}` : null,
      utr: i % 3 === 0 ? `UTR${String(i).padStart(12, '0')}` : null,
      createdAt: transactionDate.toISOString(),
    });
  }
  
  return transactions;
};

const DUMMY_TRANSACTIONS = generateDummyTransactions();

const TransactionHeader = ({ onExportCSV, transactions = [], filters = {} }) => {
  const handleExportCSV = async () => {
    if (onExportCSV) {
      onExportCSV();
      return;
    }

    // Export using dummy data (API temporarily disabled)
    try {
      // Apply filters to dummy data (same logic as TransactionTable)
      let filteredData = [...DUMMY_TRANSACTIONS];

      // Filter by Transaction ID
      if (filters.transactionId?.trim()) {
        const searchTerm = filters.transactionId.trim().toLowerCase();
        filteredData = filteredData.filter(
          txn => 
            txn.platformTransactionId?.toLowerCase().includes(searchTerm) ||
            txn.transactionId?.toLowerCase().includes(searchTerm)
        );
      }

      // Filter by Merchant Name
      if (filters.merchantName && filters.merchantName !== "All") {
        filteredData = filteredData.filter(txn => txn.merchantName === filters.merchantName);
      }

      // Filter by Customer Code
      if (filters.customerCode?.trim()) {
        const searchTerm = filters.customerCode.trim().toLowerCase();
        filteredData = filteredData.filter(txn => 
          txn.customerCode?.toLowerCase().includes(searchTerm)
        );
      }

      // Filter by Created By
      if (filters.createdBy && filters.createdBy !== "All") {
        filteredData = filteredData.filter(txn => txn.createdBy === filters.createdBy);
      }

      // Filter by Status
      if (filters.status && filters.status !== "All") {
        filteredData = filteredData.filter(txn => txn.status === filters.status.toUpperCase());
      }

      // Filter by Remark
      if (filters.remark?.trim()) {
        const searchTerm = filters.remark.trim().toLowerCase();
        filteredData = filteredData.filter(txn => 
          txn.remark?.toLowerCase().includes(searchTerm)
        );
      }

      // Filter by Date Range
      if (filters.startDate?.trim()) {
        const startDate = new Date(filters.startDate);
        filteredData = filteredData.filter(txn => {
          const txnDate = new Date(txn.createdAt);
          return txnDate >= startDate;
        });
      }

      if (filters.endDate?.trim()) {
        const endDate = new Date(filters.endDate);
        endDate.setHours(23, 59, 59, 999);
        filteredData = filteredData.filter(txn => {
          const txnDate = new Date(txn.createdAt);
          return txnDate <= endDate;
        });
      }

      const allTransactions = filteredData;

      if (allTransactions.length === 0) {
        alert("No transactions to export");
        return;
      }

      // Convert transactions to CSV format
      const headers = ["#", "Transaction ID", "Reference ID", "Amount", "Status", "Date", "UTR"];
      const csvRows = [
        headers.join(","),
        ...allTransactions.map((txn, index) => {
          const row = [
            index + 1,
            txn.platformTransactionId || "-",
            txn.referenceId || "-",
            txn.amount ? `₹${txn.amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-",
            txn.status ? txn.status.toUpperCase() : "-",
            txn.createdAt ? new Date(txn.createdAt).toLocaleString("en-IN") : "-",
            txn.utr || "-"
          ];
          return row.map(field => `"${String(field).replace(/"/g, '""')}"`).join(",");
        })
      ];

      const csvContent = csvRows.join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      
      link.setAttribute("href", url);
      link.setAttribute("download", `transactions_${new Date().toISOString().split("T")[0]}.csv`);
      link.style.visibility = "hidden";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error exporting CSV:", error);
      alert("Failed to export CSV. Please try again.");
    }
  };

  return (
    <div className="flex items-center justify-between mb-6">
      <h1 className="text-2xl font-semibold text-gray-800">
        Transaction List
      </h1>

      <button 
        onClick={handleExportCSV}
        className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
      >
        <Download size={18} />
        Export CSV
      </button>
    </div>
  );
};

export default TransactionHeader;
