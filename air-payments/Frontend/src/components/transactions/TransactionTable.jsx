// src/components/transactions/TransactionTable.jsx
import React, { useState, useEffect, useMemo, useRef } from "react";
import { useTable, useSortBy } from "react-table";
import { useNavigate } from "react-router-dom";
// import { transactionAPI } from "../../services/api"; // Temporarily disabled for dummy data

// Dummy transaction data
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

const TransactionTable = ({ filters = {}, onStatusFilterChange, onTransactionsUpdate }) => {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pageIndex, setPageIndex] = useState(0);
  const [pageSize] = useState(50);
  const [totalPages, setTotalPages] = useState(0);

  // Normalize status filter
  const normalizeStatusForAPI = (status) => {
    if (status === "All" || !status) return "All";
    return status.toUpperCase();
  };

  const normalizeStatusForDisplay = (status) => {
    if (status === "All" || !status) return "All";
    const statusMap = { "SUCCESS": "SUCCESS", "PENDING": "PENDING", "FAILED": "FAILED" };
    return statusMap[status.toUpperCase()] || status.toUpperCase();
  };

  const [statusFilter, setStatusFilter] = useState(
    filters.status ? normalizeStatusForDisplay(filters.status) : "All"
  );

  // Update status filter when filters prop changes
  useEffect(() => {
    if (filters.status && filters.status !== statusFilter) {
      const normalizedStatus = normalizeStatusForDisplay(filters.status);
      if (normalizedStatus !== statusFilter) {
        setStatusFilter(normalizedStatus);
      }
    }
  }, [filters.status, statusFilter]);

  // Filter and paginate dummy data (API temporarily disabled)
  useEffect(() => {
    const filterAndPaginateTransactions = () => {
      setLoading(true);
      setError(null);
      
      try {
        // Simulate API delay
        setTimeout(() => {
          // Apply filters to dummy data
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
          const statusToUse = statusFilter !== "All" ? statusFilter : (filters.status && filters.status !== "All" ? filters.status : null);
          if (statusToUse && statusToUse !== "All") {
            filteredData = filteredData.filter(txn => txn.status === statusToUse.toUpperCase());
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
            endDate.setHours(23, 59, 59, 999); // Include full end day
            filteredData = filteredData.filter(txn => {
              const txnDate = new Date(txn.createdAt);
              return txnDate <= endDate;
            });
          }

          // Calculate pagination
          const totalItems = filteredData.length;
          const calculatedTotalPages = Math.ceil(totalItems / pageSize) || 1;
          const startIndex = pageIndex * pageSize;
          const endIndex = startIndex + pageSize;
          const paginatedData = filteredData.slice(startIndex, endIndex);

          setTransactions(paginatedData);
          setTotalPages(calculatedTotalPages);

          if (onTransactionsUpdate) onTransactionsUpdate(paginatedData);

          setLoading(false);
        }, 300); // Simulate network delay

      } catch (error) {
        console.error("Error processing transactions:", error);
        setError("Failed to process transactions");
        setTransactions([]);
        setLoading(false);
      }
    };

    filterAndPaginateTransactions();
  }, [filters, statusFilter, pageIndex, pageSize, onTransactionsUpdate]);

  // Reset to first page when filters change
  const prevFiltersRef = useRef(null);
  useEffect(() => {
    if (prevFiltersRef.current === null) {
      prevFiltersRef.current = { ...filters };
      return;
    }

    const filtersChanged = 
      prevFiltersRef.current.transactionId !== filters.transactionId ||
      prevFiltersRef.current.merchantName !== filters.merchantName ||
      prevFiltersRef.current.customerCode !== filters.customerCode ||
      prevFiltersRef.current.createdBy !== filters.createdBy ||
      prevFiltersRef.current.status !== filters.status ||
      prevFiltersRef.current.remark !== filters.remark ||
      prevFiltersRef.current.startDate !== filters.startDate ||
      prevFiltersRef.current.endDate !== filters.endDate;

    if (filtersChanged) setPageIndex(0);

    prevFiltersRef.current = { ...filters };
  }, [filters]);

  // Table columns
  const columns = useMemo(
    () => [
      { Header: "#", Cell: ({ row }) => <span className="whitespace-nowrap text-xs">{row.index + 1}</span>, required: true },
      { Header: "Transaction ID", accessor: "platformTransactionId", required: true, Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value || "-"}</span> },
      { Header: "Reference ID", accessor: "referenceId", required: true, Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value || "-"}</span> },
      { Header: "Amount", accessor: "amount", required: true, Cell: ({ value }) => (<span className="whitespace-nowrap text-xs">{value != null ? `₹ ${value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : "-"}</span>) },
      {
        Header: "Status",
        accessor: "status",
        required: true,
        Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value ? value.toUpperCase() : "-"}</span>,
      },
      { Header: "Date", accessor: "createdAt", required: true, Cell: ({ value }) => (<span className="whitespace-nowrap text-xs">{value ? new Date(value).toLocaleString("en-IN", { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }) : "-"}</span>) },
      { Header: "UTR", accessor: "utr", required: false, Cell: ({ value }) => <span className="whitespace-nowrap text-xs">{value || "-"}</span> },
    ],
    []
  );

  const { getTableProps, getTableBodyProps, headerGroups, prepareRow } = useTable(
    { columns, data: transactions, manualPagination: true, pageCount: totalPages },
    useSortBy
  );

  if (loading) return <div className="p-4 bg-white rounded shadow"><div className="text-center py-8 text-gray-700">Loading transactions...</div></div>;
  if (error) return <div className="p-4 bg-white rounded shadow"><div className="text-center py-8 text-red-600">{error}</div></div>;
  if (transactions.length === 0) return <div className="p-4 bg-white rounded shadow"><div className="text-center py-8 text-gray-500">No transactions found</div></div>;

  return (
    <div className="p-4 bg-white rounded shadow">
      <div className="overflow-x-auto">
        <table {...getTableProps()} className="min-w-full border border-collapse">
          <thead className="bg-gray-100 text-left">
            {headerGroups.map((headerGroup) => {
              const { key, ...headerGroupProps } = headerGroup.getHeaderGroupProps();
              return (
                <tr key={key} {...headerGroupProps}>
                  {headerGroup.headers.map((column) => {
                    const { key: columnKey, ...headerProps } = column.getHeaderProps();
                    return (
                      <th key={columnKey} {...headerProps} className="px-2 py-1.5 text-xs font-semibold text-gray-700 border-b border-gray-300">
                        {column.render("Header")}
                      </th>
                    );
                  })}
                </tr>
              );
            })}
          </thead>
          <tbody {...getTableBodyProps()}>
            {transactions.map((rowData, rowIndex) => {
              const rowNumber = pageIndex * pageSize + rowIndex + 1;
              const transactionId = rowData.platformTransactionId || rowData.transactionId;

              return (
                <tr key={rowIndex} onClick={() => transactionId && navigate(`/transactions/${encodeURIComponent(transactionId)}`)} className="border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors">
                  {columns.map((column, colIndex) => {
                    let cellContent;
                    if (column.Header === "#") cellContent = <span className="whitespace-nowrap text-xs">{rowNumber}</span>;
                    else if (column.Cell) {
                      const cellValue = column.accessor ? rowData[column.accessor] : null;
                      cellContent = column.Cell({ value: cellValue, row: { index: rowIndex, original: rowData } });
                    } else {
                      const cellValue = column.accessor ? rowData[column.accessor] : null;
                      cellContent = <span className="whitespace-nowrap text-xs">{cellValue || "-"}</span>;
                    }
                    return <td key={colIndex} className="px-2 py-1.5 text-xs text-gray-700 whitespace-nowrap">{cellContent}</td>;
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ✅ Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-gray-600">
          Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''} 
          {totalPages > 0 && ` (Page ${pageIndex + 1} of ${totalPages} - Using Dummy Data)`}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (pageIndex > 0) setPageIndex(pageIndex - 1); }}
            disabled={pageIndex === 0 || loading}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            Previous
          </button>
          <span className="text-sm text-gray-600 px-2">{pageIndex + 1} / {totalPages || 1}</span>
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); if (pageIndex < totalPages - 1) setPageIndex(pageIndex + 1); }}
            disabled={pageIndex >= totalPages - 1 || loading || totalPages === 0}
            className="px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default TransactionTable;
