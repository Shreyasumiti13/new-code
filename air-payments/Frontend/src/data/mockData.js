import apiMobilityIcon from '../assets/apiMobilityIcon.svg';
import searchBar from '../assets/searchBar.svg';
import exclamation from '../assets/exclamation.svg';
import check from '../assets/check.svg';
import timer from '../assets/timer.svg';
import pending from '../assets/pending.svg';
import resolution from '../assets/resolution.svg';
import solved from '../assets/solved.svg';
import star from '../assets/star.svg';
import balanceIcon from "../assets/Balance.png";
import ChargeIcon from "../assets/Charge.png";
import TotalTransactionIcon from "../assets/TotalTransaction.png";
import TTTIcon from "../assets/TTT.png";


import {
  Wallet,
  CreditCard,
  ArrowLeftRight,
  CalendarDays,
} from "lucide-react";





/* DASHBOARD STATS */
export const QUERY_STATS = [
  {
    label: "Balance",
    value: 512,
    icon: balanceIcon,
  },
  {
    label: "Charge",
    value: 102,
    icon: ChargeIcon,
  },
  {
    label: "Total Transaction",
    value: 301,
    icon: TotalTransactionIcon,
  },
  {
    label: "Today Total Transaction",
    value: 109,
    icon: TTTIcon,
  },
];

/* PENDING QUERIES */
export const PENDING_QUERIES = [
  {
    id: "TKT-001",
    name: "John Doe",
    email: "john.doe@example.com",
    status: "Pending",
    waiting: "2 days",
  },
  {
    id: "TKT-002",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    status: "Pending",
    waiting: "1 day",
  },
  {
    id: "TKT-003",
    name: "Robert Johnson",
    email: "robert.j@example.com",
    status: "Pending",
    waiting: "3 days",
  },
  {
    id: "TKT-004",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    status: "Pending",
    waiting: "5 hours",
  },
  {
    id: "TKT-005",
    name: "Michael Brown",
    email: "michael.brown@example.com",
    status: "Pending",
    waiting: "1 day",
  },
];

/* SOLVED QUERIES */
export const SOLVED_QUERIES = [
  {
    id: "TKT-101",
    name: "Sarah Wilson",
    email: "sarah.wilson@example.com",
    status: "Solved",
    created: "2 days ago",
  },
  {
    id: "TKT-102",
    name: "David Lee",
    email: "david.lee@example.com",
    status: "Solved",
    created: "1 week ago",
  },
  {
    id: "TKT-103",
    name: "Lisa Anderson",
    email: "lisa.anderson@example.com",
    status: "Solved",
    created: "3 days ago",
  },
  {
    id: "TKT-104",
    name: "James Taylor",
    email: "james.taylor@example.com",
    status: "Solved",
    created: "5 days ago",
  },
  {
    id: "TKT-105",
    name: "Maria Garcia",
    email: "maria.garcia@example.com",
    status: "Solved",
    created: "1 day ago",
  },
];

