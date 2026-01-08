import React from "react";
import { useTable, useSortBy } from "react-table";

const data = [
  {
    id: 1,
    merchant: "GANGAWIN (INR)",
    bankTime: "2026-01-04 01:16:16",
    paymentId: "S36",
    toBank: "Punjab National Bank 1234567890 GANGAWIN",
    settlementDate: "2026-01-04 00:00:00",
    paymentDate: "2026-01-04 01:16:16",
    receipt: "NONE",
    type: "NORMAL",
    amount: 118000.0,
    status: "Paid"
  },
  {
    id: 2,
    merchant: "GANGAWIN (INR)",
    bankTime: "2026-01-04 00:22:27",
    paymentId: "S35",
    toBank: "UCO Bank 1234567890 TESTING",
    settlementDate: "2026-01-04 00:00:00",
    paymentDate: "2026-01-04 00:22:27",
    receipt: "NONE",
    type: "NORMAL",
    amount: 10000.0,
    status: "Failed"
  }
];

const columns = [
  { 
    Header: "#", 
    accessor: "id",
    Cell: ({ row }) => <span className="font-medium">{row.index + 1}</span>,
    disableSortBy: true,
    id: "id"
  },
  { 
    Header: "Merchant", 
    accessor: "merchant",
    id: "merchant",
    Cell: ({ value }) => <div className="break-words max-w-[120px]">{value}</div>
  },
  { 
    Header: "Payment ID", 
    accessor: "paymentId",
    id: "paymentId"
  },
  { 
    Header: "Amount", 
    accessor: "amount",
    id: "amount",
    Cell: ({ value }) => (
      <span className="font-medium whitespace-nowrap">
        ₹{value ? value.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : "-"}
      </span>
    )
  },
  {
    Header: "Status",
    accessor: "status",
    id: "status",
    Cell: ({ value }) => (
      <span
        className={`px-2 py-1 rounded-full text-xs font-medium text-white whitespace-nowrap ${
          value === "Paid"
            ? "bg-green-500"
            : value === "Failed"
            ? "bg-red-500"
            : "bg-gray-500"
        }`}
      >
        {value}
      </span>
    )
  },
  { 
    Header: "To Bank", 
    accessor: "toBank",
    id: "toBank",
    Cell: ({ value }) => <div className="break-words max-w-[180px] text-xs">{value}</div>
  },
  { 
    Header: "Bank Time", 
    accessor: "bankTime",
    id: "bankTime",
    Cell: ({ value }) => <div className="text-xs break-words max-w-[140px]">{value}</div>
  },
  { 
    Header: "Settlement Date", 
    accessor: "settlementDate",
    id: "settlementDate",
    Cell: ({ value }) => <div className="text-xs break-words">{value}</div>
  },
  { 
    Header: "Payment Date", 
    accessor: "paymentDate",
    id: "paymentDate",
    Cell: ({ value }) => <div className="text-xs break-words">{value}</div>
  },
  { 
    Header: "Type", 
    accessor: "type",
    id: "type"
  },
  { 
    Header: "Receipt", 
    accessor: "receipt",
    id: "receipt"
  }
];

const SettlementTable = () => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({ columns, data }, useSortBy);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 w-full">
      <div className="w-full">
        <table {...getTableProps()} className="w-full divide-y divide-gray-200" style={{ tableLayout: 'auto' }}>
          <thead className="bg-gray-50">
            {headerGroups.map((headerGroup) => (
              <tr {...headerGroup.getHeaderGroupProps()}>
                {headerGroup.headers.map((column) => (
                  <th
                    {...column.getHeaderProps(column.getSortByToggleProps())}
                    className="px-3 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider border-b border-gray-200 cursor-pointer hover:bg-gray-100 align-top"
                  >
                    <div className="flex items-start gap-1">
                      <span className="break-words leading-tight">{column.render("Header")}</span>
                      {column.canSort && (
                        <span className="text-gray-400 flex-shrink-0 mt-0.5">
                          {column.isSorted ? (
                            column.isSortedDesc ? (
                              <span>▼</span>
                            ) : (
                              <span>▲</span>
                            )
                          ) : (
                            <span className="opacity-50">▲</span>
                          )}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody {...getTableBodyProps()} className="bg-white divide-y divide-gray-200">
            {rows.map((row) => {
              prepareRow(row);
              return (
                <tr 
                  {...row.getRowProps()} 
                  className="hover:bg-gray-50 transition-colors"
                >
                  {row.cells.map((cell) => {
                    // Allow wrapping for specific columns that might be long
                    const isLongColumn = ['toBank', 'merchant', 'bankTime', 'settlementDate', 'paymentDate'].includes(cell.column.id);
                    return (
                      <td
                        {...cell.getCellProps()}
                        className={`px-3 py-2 text-sm text-gray-700 align-top ${
                          isLongColumn ? 'break-words max-w-[200px]' : 'whitespace-nowrap'
                        }`}
                      >
                        {cell.render("Cell")}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SettlementTable;
