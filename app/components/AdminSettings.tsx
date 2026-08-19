"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  UserPlus,
  Users as UsersIcon,
  FileText,
  Bell,
  CreditCard,
  Mail,
  ShieldCheck,
  MapPin,
  Key,
  Code,
  ChevronDown,
  ChevronUp,
  Search,
  CheckCircle2,
  Plus,
  Download,
  Upload,
  Clock,
  Eye,
  Copy,
  Sparkles,
  Info,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Truck,
  Wrench,
  XCircle,
  Users,
  Check,
  Settings,
  MoreVertical,
  Lock,
  Home,
  List,
  Calendar,
  UserMinus,
  User,
  Zap,
  Box,
  Hand,
  TrendingUp,
  Briefcase,
  Heart,
  ArrowLeft,
  Ruler,
  Paperclip,
  Calculator,
  Smartphone,
  RefreshCw,
  UserCheck,
  X,
  Filter,
  Edit3,
  Package,
} from "lucide-react";

const DriversBadgeIcon = ({ size = 15, color = "#64748b" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 20 16" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1.5" y="1.5" width="17" height="13" rx="2.5" />
    <circle cx="6" cy="5.8" r="1.8" />
    <path d="M3.5 11.5a2.5 2.5 0 0 1 5 0" />
    <line x1="12" y1="5.5" x2="16" y2="5.5" />
    <line x1="12" y1="8" x2="16" y2="8" />
    <line x1="12" y1="10.5" x2="15" y2="10.5" />
  </svg>
);

const BarChartPillsIcon = ({ size = 15, color = "#64748b" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 18 16" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="9" width="3.2" height="5.5" rx="1.6" />
    <rect x="7.4" y="5" width="3.2" height="9.5" rx="1.6" />
    <rect x="12.8" y="1.5" width="3.2" height="13" rx="1.6" />
  </svg>
);

const PaymentCardIcon = ({ size = 15, color = "#64748b" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 20 16" fill="none" stroke={color} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1.5" y="2" width="17" height="12" rx="2.5" />
    <line x1="1.5" y1="6" x2="18.5" y2="6" strokeWidth="1.6" />
    <line x1="4" y1="10.5" x2="7.5" y2="10.5" strokeWidth="1.4" />
  </svg>
);

interface PersonnelRecord {
  ref: string;
  avatar: string;
  aBg: string;
  aColor: string;
  firstName: string;
  lastName: string;
  name: string;
  sub: string;
  sName: string;
  email: string;
  pass: string;
  mobile: string;
  dob: string;
  gender: string;
  abn: string;
  tfn: string;
  license: string;
  street: string;
  suburb: string;
  state: string;
  postcode: string;
  country: string;
  personType: string;
  empId: string;
  position: string;
  department: string;
  startDate: string;
  empStatus: string;
  reportsTo: { avatar: string; name: string; bg: string };
  hourlyRate: string;
  status: "Active" | "On Leave" | "Inactive";
  statusBg: string;
  statusBorder: string;
  statusColor: string;
  bankName: string;
  accName: string;
  bsb: string;
  accNo: string;
  payFreq: string;
  payMethod: string;
  residency: string;
  visaSubclass: string;
  visaExpiry: string;
  workRights: string;
  medicare: string;
  passport: string;
  kinName: string;
  kinRel: string;
  kinMobile: string;
  kinEmail: string;
  kinAddress: string;
  roles: { title: string; bg: string; border?: string; text: string }[];
}

const INITIAL_PERSONNEL: PersonnelRecord[] = [
  {
    ref: "PER-0142",
    avatar: "DM",
    aBg: "#8b5cf6",
    aColor: "#ffffff",
    firstName: "Daniel",
    lastName: "Martinez",
    name: "Daniel Martinez",
    sub: "Employee · Since 2021",
    sName: "DMART",
    email: "d.martinez@movemystuff.com.au",
    pass: "securepass123",
    mobile: "+61 434 112 890",
    dob: "14 Mar 1989",
    gender: "Male",
    abn: "51 824 753 556",
    tfn: "123456789",
    license: "DL-NSW-8847219",
    street: "42/18 Campbell Parade",
    suburb: "Bondi Beach",
    state: "NSW",
    postcode: "2026",
    country: "Australia",
    personType: "Employee",
    empId: "EMP-2021-0142",
    position: "Senior Driver",
    department: "Operations",
    startDate: "15 Feb 2021",
    empStatus: "Full-Time",
    reportsTo: { avatar: "RN", name: "Rachel Nguyen", bg: "#ea580c" },
    hourlyRate: "$42.50",
    status: "Active",
    statusBg: "#ecfdf5",
    statusBorder: "#d1fae5",
    statusColor: "#059669",
    bankName: "Commonwealth Bank",
    accName: "Daniel Martinez",
    bsb: "062-000",
    accNo: "12345678",
    payFreq: "Fortnightly",
    payMethod: "Bank Transfer",
    residency: "Citizen",
    visaSubclass: "N/A — Citizen",
    visaExpiry: "—",
    workRights: "Unlimited",
    medicare: "2948 17264 1",
    passport: "PA8827419",
    kinName: "Sofia Martinez",
    kinRel: "Spouse",
    kinMobile: "+61 434 112 891",
    kinEmail: "sofia.m@email.com",
    kinAddress: "42/18 Campbell Parade, Bondi Beach NSW 2026",
    roles: [
      { title: "Driver", bg: "#eff6ff", text: "#2563eb" },
      { title: "Lead", bg: "#f8fafc", border: "#e2e8f0", text: "#475569" },
    ],
  },
  {
    ref: "PER-0087",
    avatar: "RN",
    aBg: "#ea580c",
    aColor: "#ffffff",
    firstName: "Rachel",
    lastName: "Nguyen",
    name: "Rachel Nguyen",
    sub: "Employee · Since 2019",
    sName: "RNGUY",
    email: "r.nguyen@movemystuff.com.au",
    pass: "securepass889",
    mobile: "+61 412 998 221",
    dob: "22 Jul 1985",
    gender: "Female",
    abn: "62 911 402 118",
    tfn: "234567890",
    license: "DL-NSW-4491028",
    street: "15/88 George Street",
    suburb: "Sydney CBD",
    state: "NSW",
    postcode: "2000",
    country: "Australia",
    personType: "Employee",
    empId: "EMP-2019-0087",
    position: "Operations Manager & Dispatcher",
    department: "Operations",
    startDate: "10 Jun 2019",
    empStatus: "Full-Time",
    reportsTo: { avatar: "JD", name: "James Doyle", bg: "#F33431" },
    hourlyRate: "$55.00",
    status: "Active",
    statusBg: "#ecfdf5",
    statusBorder: "#d1fae5",
    statusColor: "#059669",
    bankName: "ANZ Bank",
    accName: "Rachel Nguyen",
    bsb: "012-455",
    accNo: "45829104",
    payFreq: "Fortnightly",
    payMethod: "Bank Transfer",
    residency: "Citizen",
    visaSubclass: "N/A — Citizen",
    visaExpiry: "—",
    workRights: "Unlimited",
    medicare: "3891 44021 2",
    passport: "PB1902844",
    kinName: "Kevin Nguyen",
    kinRel: "Spouse",
    kinMobile: "+61 412 998 222",
    kinEmail: "kevin.n@email.com",
    kinAddress: "15/88 George Street, Sydney CBD NSW 2000",
    roles: [
      { title: "Dispatcher", bg: "#f3e8ff", text: "#7e22ce" },
      { title: "Ops Manager", bg: "#e0f2fe", text: "#0284c7" },
    ],
  },
  {
    ref: "PER-0156",
    avatar: "JT",
    aBg: "#0d9488",
    aColor: "#ffffff",
    firstName: "Jake",
    lastName: "Thompson",
    name: "Jake Thompson",
    sub: "Contractor · Since 2023",
    sName: "JTHOM",
    email: "jake.t@contractor.com.au",
    pass: "securepass456",
    mobile: "+61 423 776 543",
    dob: "05 Nov 1994",
    gender: "Male",
    abn: "44 192 884 901",
    tfn: "345678901",
    license: "DL-NSW-9921477",
    street: "7/24 Crown Street",
    suburb: "Surry Hills",
    state: "NSW",
    postcode: "2010",
    country: "Australia",
    personType: "Contractor",
    empId: "CTR-2023-0156",
    position: "Helper",
    department: "Operations",
    startDate: "01 Mar 2023",
    empStatus: "Contract",
    reportsTo: { avatar: "DM", name: "Daniel Martinez", bg: "#8b5cf6" },
    hourlyRate: "$38.00",
    status: "Active",
    statusBg: "#ecfdf5",
    statusBorder: "#d1fae5",
    statusColor: "#059669",
    bankName: "Westpac",
    accName: "Jake Thompson",
    bsb: "032-111",
    accNo: "90238124",
    payFreq: "Weekly",
    payMethod: "Direct Debit",
    residency: "Citizen",
    visaSubclass: "N/A — Citizen",
    visaExpiry: "—",
    workRights: "Unlimited",
    medicare: "1194 88301 4",
    passport: "PC9940128",
    kinName: "Sarah Thompson",
    kinRel: "Parent",
    kinMobile: "+61 423 776 544",
    kinEmail: "sarah.t@email.com",
    kinAddress: "7/24 Crown Street, Surry Hills NSW 2010",
    roles: [
      { title: "Helper", bg: "#fef3c7", text: "#b45309" },
    ],
  },
  {
    ref: "PER-0203",
    avatar: "LP",
    aBg: "#059669",
    aColor: "#ffffff",
    firstName: "Lisa",
    lastName: "Park",
    name: "Lisa Park",
    sub: "Employee · Since 2020",
    sName: "LPARK",
    email: "l.park@movemystuff.com.au",
    pass: "securepass772",
    mobile: "+61 418 223 441",
    dob: "19 Sep 1991",
    gender: "Female",
    abn: "78 204 991 300",
    tfn: "456789012",
    license: "DL-NSW-6619024",
    street: "102/45 Pacific Highway",
    suburb: "North Sydney",
    state: "NSW",
    postcode: "2060",
    country: "Australia",
    personType: "Employee",
    empId: "EMP-2020-0203",
    position: "Driver & QC Inspector",
    department: "Quality Control",
    startDate: "12 Aug 2020",
    empStatus: "Full-Time",
    reportsTo: { avatar: "RN", name: "Rachel Nguyen", bg: "#ea580c" },
    hourlyRate: "$44.00",
    status: "On Leave",
    statusBg: "#fef3c7",
    statusBorder: "#fde68a",
    statusColor: "#b45309",
    bankName: "NAB",
    accName: "Lisa Park",
    bsb: "082-901",
    accNo: "66719401",
    payFreq: "Fortnightly",
    payMethod: "Bank Transfer",
    residency: "Permanent Resident",
    visaSubclass: "PR — Subclass 189",
    visaExpiry: "—",
    workRights: "Unlimited",
    medicare: "5521 99042 3",
    passport: "PD5529104",
    kinName: "David Park",
    kinRel: "Sibling",
    kinMobile: "+61 418 223 442",
    kinEmail: "david.p@email.com",
    kinAddress: "102/45 Pacific Highway, North Sydney NSW 2060",
    roles: [
      { title: "Driver", bg: "#eff6ff", text: "#2563eb" },
      { title: "QC Inspector", bg: "#ffe4e6", text: "#be123c" },
    ],
  },
  {
    ref: "PER-0178",
    avatar: "AR",
    aBg: "#d97706",
    aColor: "#ffffff",
    firstName: "Amira",
    lastName: "Rahman",
    name: "Amira Rahman",
    sub: "Casual · Since 2024",
    sName: "ARAHM",
    email: "amira.r@gmail.com",
    pass: "securepass991",
    mobile: "+61 432 555 198",
    dob: "11 Feb 1996",
    gender: "Female",
    abn: "19 402 881 229",
    tfn: "567890123",
    license: "DL-NSW-7740192",
    street: "8/120 Victoria Road",
    suburb: "Parramatta",
    state: "NSW",
    postcode: "2150",
    country: "Australia",
    personType: "Casual",
    empId: "CAS-2024-0178",
    position: "Driver & Helper",
    department: "Operations",
    startDate: "10 Jan 2024",
    empStatus: "Part-Time",
    reportsTo: { avatar: "DM", name: "Daniel Martinez", bg: "#8b5cf6" },
    hourlyRate: "$36.50",
    status: "Active",
    statusBg: "#ecfdf5",
    statusBorder: "#d1fae5",
    statusColor: "#059669",
    bankName: "Macquarie Bank",
    accName: "Amira Rahman",
    bsb: "182-512",
    accNo: "88902144",
    payFreq: "Weekly",
    payMethod: "Bank Transfer",
    residency: "Citizen",
    visaSubclass: "N/A — Citizen",
    visaExpiry: "—",
    workRights: "Unlimited",
    medicare: "7781 44091 9",
    passport: "PE7710924",
    kinName: "Tariq Rahman",
    kinRel: "Parent",
    kinMobile: "+61 432 555 199",
    kinEmail: "tariq.r@email.com",
    kinAddress: "8/120 Victoria Road, Parramatta NSW 2150",
    roles: [
      { title: "Driver", bg: "#eff6ff", text: "#2563eb" },
      { title: "Helper", bg: "#fef3c7", text: "#b45309" },
    ],
  },
  {
    ref: "PER-0042",
    avatar: "MC",
    aBg: "#64748b",
    aColor: "#ffffff",
    firstName: "Marcus",
    lastName: "Chen",
    name: "Marcus Chen",
    sub: "Employee · 2018 – 2024",
    sName: "MCHEN",
    email: "m.chen@prev.com.au",
    pass: "securepass004",
    mobile: "+61 423 987 654",
    dob: "30 Dec 1988",
    gender: "Male",
    abn: "31 990 442 104",
    tfn: "678901234",
    license: "DL-NSW-3301948",
    street: "3/55 Anzac Parade",
    suburb: "Kensington",
    state: "NSW",
    postcode: "2033",
    country: "Australia",
    personType: "Employee",
    empId: "EMP-2018-0042",
    position: "Former Helper",
    department: "Operations",
    startDate: "04 Apr 2018",
    empStatus: "Full-Time",
    reportsTo: { avatar: "RN", name: "Rachel Nguyen", bg: "#ea580c" },
    hourlyRate: "$35.00",
    status: "Inactive",
    statusBg: "#f1f5f9",
    statusBorder: "#e2e8f0",
    statusColor: "#64748b",
    bankName: "Commonwealth Bank",
    accName: "Marcus Chen",
    bsb: "062-110",
    accNo: "33419028",
    payFreq: "Fortnightly",
    payMethod: "Bank Transfer",
    residency: "Citizen",
    visaSubclass: "N/A — Citizen",
    visaExpiry: "—",
    workRights: "Unlimited",
    medicare: "9920 11440 2",
    passport: "PF3340192",
    kinName: "Lily Chen",
    kinRel: "Spouse",
    kinMobile: "+61 423 987 655",
    kinEmail: "lily.c@email.com",
    kinAddress: "3/55 Anzac Parade, Kensington NSW 2033",
    roles: [
      { title: "Helper", bg: "#f1f5f9", text: "#64748b" },
    ],
  },
];

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<"vehicle" | "person" | "users" | "roles" | "permissions">("vehicle");
  const [vehicleDetailView, setVehicleDetailView] = useState<boolean>(false);
  const [vehicleForm, setVehicleForm] = useState({
    type: "Heavy",
    ref: "VHC-0289",
    shortDesc: "MMS-843",
    regNumber: "MMS-843 · NSW",
    make: "Fuso",
    model: "Fighter",
    year: "2024",
    bodyColour: "White",
    bodyHeight: "2.8",
    bodyWidth: "2.4",
    bodyDepth: "6.2",
    cubicSpace: "41.7 m³",
    clearanceHeight: "3.2",
    seats: "3",
    tailgate: true,
    towBar: false,
    ramp: true,
    status: "Active",
    ownedBy: "Company",
    driver: "Amira Rahman",
    driverId: "DRV-0178",
    driverRating: "4.9 ★",
    driverAvatar: "AR",
    driverBg: "#ea580c",
    helper: "",
    description: "",
  });
  const [personDetailView, setPersonDetailView] = useState<boolean>(false);
  const [personnelList, setPersonnelList] = useState<PersonnelRecord[]>(INITIAL_PERSONNEL);
  const [selectedPerson, setSelectedPerson] = useState<PersonnelRecord>(INITIAL_PERSONNEL[0]);
  const [resourcesOpen, setResourcesOpen] = useState(true);
  const [userMgmtOpen, setUserMgmtOpen] = useState(false);
  const [isPermissionDrawerOpen, setIsPermissionDrawerOpen] = useState(false);
  const [isRoleDrawerOpen, setIsRoleDrawerOpen] = useState(false);
  const [isUserDrawerOpen, setIsUserDrawerOpen] = useState(false);
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [canLoginEnabled, setCanLoginEnabled] = useState(true);
  const [emailNotifEnabled, setEmailNotifEnabled] = useState(true);
  const [passwordOption, setPasswordOption] = useState<"generate" | "invite" | "manual">("invite");
  const [expandedModules, setExpandedModules] = useState<{ [key: string]: boolean }>({ Dashboard: true, Bookings: true });
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadFileName, setUploadFileName] = useState("");

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "var(--font-geist-sans), -apple-system, sans-serif", overflowX: "hidden" }}>
      {/* SIDEBAR NAVIGATION (Exact Match Screenshot 1) */}
      <aside style={{ width: "260px", height: "100vh", position: "sticky", top: 0, background: "#ffffff", borderRight: "1px solid #e2e8f0", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "20px", flexShrink: 0, overflowY: "auto" }}>
        {/* Sidebar Header */}
        <Link href="/dashboard" style={{ textDecoration: "none", display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <Image src="/logo.png" alt="Move My Stuff" width={142} height={25} style={{ objectFit: "contain" }} priority />
          <b style={{ fontSize: "10px", fontWeight: 800, color: "#F33431", letterSpacing: "1.5px", textTransform: "uppercase", textAlign: "center" }}>
            ADMIN SETTINGS
          </b>
        </Link>

        {/* Sidebar Nav Links */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
          {/* RESOURCES GROUP */}
          <div>
            <button
              type="button"
              onClick={() => setResourcesOpen(!resourcesOpen)}
              style={{
                width: "100%",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: 0,
                background: "transparent",
                color: "#1e293b",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <Smartphone size={18} color={activeTab === "vehicle" || activeTab === "person" ? "#F33431" : "#64748b"} />
                <span style={{ color: activeTab === "vehicle" || activeTab === "person" ? "#0f172a" : "#334155", fontWeight: 600 }}>Resources</span>
              </div>
              {resourcesOpen ? (
                <ChevronDown size={14} color="#64748b" />
              ) : (
                <ChevronRight size={14} color="#64748b" />
              )}
            </button>

            {resourcesOpen && (
              <div style={{ marginLeft: "18px", paddingLeft: "12px", borderLeft: "1.5px solid #f1f5f9", display: "flex", flexDirection: "column", gap: "2px", marginTop: "4px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("vehicle");
                    setPersonDetailView(false);
                  }}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "8px 12px",
                    border: 0,
                    borderRadius: "8px",
                    background: activeTab === "vehicle" ? "#f1f5f9" : "transparent",
                    color: activeTab === "vehicle" ? "#0f172a" : "#64748b",
                    fontSize: "12.5px",
                    fontWeight: activeTab === "vehicle" ? 700 : 500,
                    cursor: "pointer",
                  }}
                >
                  Vehicle List
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab("person");
                    setPersonDetailView(false);
                  }}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "8px 12px",
                    border: 0,
                    borderRadius: "8px",
                    background: activeTab === "person" ? "#f1f5f9" : "transparent",
                    color: activeTab === "person" ? "#0f172a" : "#64748b",
                    fontSize: "12.5px",
                    fontWeight: activeTab === "person" ? 700 : 500,
                    cursor: "pointer",
                  }}
                >
                  Person List
                </button>
              </div>
            )}
          </div>

          {/* USER MANAGEMENT GROUP */}
          <div>
            <button
              type="button"
              onClick={() => setUserMgmtOpen(!userMgmtOpen)}
              style={{
                width: "100%",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                border: 0,
                background: "transparent",
                color: "#1e293b",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                borderRadius: "12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <UsersIcon size={18} color={activeTab === "users" || activeTab === "roles" || activeTab === "permissions" ? "#F33431" : "#64748b"} />
                <span style={{ color: activeTab === "users" || activeTab === "roles" || activeTab === "permissions" ? "#0f172a" : "#334155", fontWeight: 600 }}>User Management</span>
              </div>
              {userMgmtOpen ? (
                <ChevronDown size={14} color="#64748b" />
              ) : (
                <ChevronRight size={14} color="#64748b" />
              )}
            </button>

            {userMgmtOpen && (
              <div style={{ marginLeft: "18px", paddingLeft: "12px", borderLeft: "1.5px solid #f1f5f9", display: "flex", flexDirection: "column", gap: "2px", marginTop: "4px" }}>
                <button
                  type="button"
                  onClick={() => setActiveTab("users")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "8px 12px",
                    border: 0,
                    borderRadius: "8px",
                    background: activeTab === "users" ? "#f1f5f9" : "transparent",
                    color: activeTab === "users" ? "#0f172a" : "#64748b",
                    fontSize: "12.5px",
                    fontWeight: activeTab === "users" ? 700 : 500,
                    cursor: "pointer",
                  }}
                >
                  Users
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("roles")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "8px 12px",
                    border: 0,
                    borderRadius: "8px",
                    background: activeTab === "roles" ? "#f1f5f9" : "transparent",
                    color: activeTab === "roles" ? "#0f172a" : "#64748b",
                    fontSize: "12.5px",
                    fontWeight: activeTab === "roles" ? 700 : 500,
                    cursor: "pointer",
                  }}
                >
                  Roles
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("permissions")}
                  style={{
                    width: "100%",
                    textAlign: "left",
                    padding: "8px 12px",
                    border: 0,
                    borderRadius: "8px",
                    background: activeTab === "permissions" ? "#f1f5f9" : "transparent",
                    color: activeTab === "permissions" ? "#0f172a" : "#64748b",
                    fontSize: "12.5px",
                    fontWeight: activeTab === "permissions" ? 700 : 500,
                    cursor: "pointer",
                  }}
                >
                  Permissions
                </button>
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* MAIN CONTENT CONTAINER */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* TOP BAR HEADER (Exact Match Screenshot 2) */}
        <header style={{ height: "60px", background: "#ffffff", borderBottom: "1px solid #e2e8f0", padding: "0 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {(activeTab === "person" && personDetailView) || (activeTab === "vehicle" && vehicleDetailView) ? (
              <button
                type="button"
                onClick={() => {
                  setPersonDetailView(false);
                  setVehicleDetailView(false);
                }}
                style={{ border: 0, background: "transparent", cursor: "pointer", color: "#0f172a", display: "flex", alignItems: "center", padding: "4px" }}
              >
                <ArrowLeft size={16} />
              </button>
            ) : null}
            <div>
              <h1 style={{ margin: 0, fontSize: "16px", fontWeight: 800, color: "#0f172a" }}>Admin Settings</h1>
              <div style={{ fontSize: "11px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px" }}>
                <Link href="/dashboard" className="pb-header-breadcrumb-link">
                  Operation Module
                </Link>
                <span>/</span>
                {activeTab === "vehicle" && vehicleDetailView ? (
                  <>
                    <span style={{ cursor: "pointer" }} onClick={() => setVehicleDetailView(false)}>Vehicle List</span>
                    <span>/</span>
                    <span style={{ color: "#F33431", fontWeight: 700 }}>Add Vehicle</span>
                  </>
                ) : activeTab === "person" && personDetailView ? (
                  <>
                    <span style={{ cursor: "pointer" }} onClick={() => setPersonDetailView(false)}>Person List</span>
                    <span>/</span>
                    <span style={{ color: "#F33431", fontWeight: 700 }}>Person Details</span>
                  </>
                ) : (
                  <span style={{ color: "#F33431", fontWeight: 700 }}>
                    {activeTab === "vehicle" && "Vehicle List"}
                    {activeTab === "person" && "Person List"}
                    {activeTab === "users" && "Users"}
                    {activeTab === "roles" && "Roles"}
                    {activeTab === "permissions" && "Permissions"}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div style={{ position: "relative" }}>
              <button type="button" style={{ border: "1px solid #fee2e2", background: "#ffffff", borderRadius: "50%", width: "32px", height: "32px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <Bell size={15} color="#F33431" />
              </button>
              <span style={{ position: "absolute", top: "2px", right: "2px", width: "6px", height: "6px", borderRadius: "50%", background: "#F33431", border: "1.5px solid #ffffff" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ffffff", border: "1px solid #fee2e2", padding: "4px 10px 4px 6px", borderRadius: "20px" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#F33431", color: "#ffffff", fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                JD
              </div>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a" }}>James Doyle</span>
                <span style={{ fontSize: "8.5px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase" }}>OPERATIONS</span>
              </div>
            </div>
          </div>
        </header>

        {/* ========================================================================= */}
        {/* TAB 1: VEHICLE MANAGEMENT (LIST VIEW & ADD VEHICLE FORM VIEW) */}
        {/* ========================================================================= */}
        {activeTab === "vehicle" && !vehicleDetailView && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* Subheader Intro (Screenshot 2) */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Vehicle Management</h2>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="2" />
                    <polygon points="16 8 20 8 23 11 23 16 16 16 8" />
                    <circle cx="5.5" cy="18.5" r="2.5" />
                    <circle cx="18.5" cy="18.5" r="2.5" />
                  </svg>
                  <span>22 vehicles in fleet</span>
                  <span>·</span>
                  <span>Last sync 2 min ago</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => setVehicleDetailView(true)}
                  style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}
                >
                  <Plus size={14} /> Add Vehicle
                </button>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <Download size={13} /> Export
                </button>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                  <RefreshCw size={13} color="#475569" /> Refresh
                </button>
              </div>
            </div>

            {/* 4 KPI Stat Cards Grid (Exact Match Screenshot 3) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              {/* Card 1: Total Vehicles */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#f1f5f9", color: "#64748b", display: "grid", placeItems: "center" }}>
                    <Truck size={16} />
                  </div>
                  <span style={{ background: "#f1f5f9", color: "#64748b", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>Fleet</span>
                </div>
                <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>TOTAL VEHICLES</div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>22</div>
                <div style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px" }}>Across 4 types</div>
              </div>

              {/* Card 2: Active Vehicles */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#ecfdf5", color: "#10b981", display: "grid", placeItems: "center" }}>
                    <CheckCircle2 size={16} />
                  </div>
                  <span style={{ background: "#ecfdf5", color: "#10b981", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700, display: "flex", alignItems: "center", gap: "3px" }}>
                    <TrendingUp size={11} strokeWidth={2.5} /> +2
                  </span>
                </div>
                <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>ACTIVE VEHICLES</div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>14</div>
                <div style={{ width: "100%", height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
                  <div style={{ width: "64%", height: "100%", background: "#10b981", borderRadius: "2px" }} />
                </div>
              </div>

              {/* Card 3: In Maintenance */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#fef3c7", color: "#d97706", display: "grid", placeItems: "center" }}>
                    <Wrench size={16} />
                  </div>
                  <span style={{ background: "#fef3c7", color: "#b45309", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>3</span>
                </div>
                <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>IN MAINTENANCE</div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>3</div>
                <div style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px" }}>Avg 2.4 days</div>
              </div>

              {/* Card 4: Inactive Vehicles */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#fee2e2", color: "#ef4444", display: "grid", placeItems: "center" }}>
                    <XCircle size={16} />
                  </div>
                  <span style={{ background: "#fee2e2", color: "#b91c1c", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>5</span>
                </div>
                <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>INACTIVE VEHICLES</div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>5</div>
                <div style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px" }}>2 for sale</div>
              </div>
            </div>

            {/* Filter Bar Row (Exact Match Screenshot 3) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 12px", flex: 1, minWidth: "280px", maxWidth: "380px" }}>
                <Search size={13} color="#94a3b8" />
                <input type="text" placeholder="Search vehicles, registration, driver..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                {["All Types", "All Status", "All Drivers", "All Owners", "Yes", "Tow Bar", "All Years"].map((f, idx) => (
                  <div key={idx} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                    <span style={{ fontWeight: 600, color: "#334155" }}>{f}</span>
                    <ChevronDown size={12} color="#94a3b8" />
                  </div>
                ))}
              </div>
            </div>

            {/* Fleet Overview Table Container (Exact Match Screenshot 4) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              {/* Header Bar */}
              <div style={{ padding: "12px 18px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Fleet Overview</b>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>· 22 vehicles</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "10.5px" }}>
                  <span style={{ color: "#10b981", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> Active
                  </span>
                  <span style={{ color: "#d97706", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#d97706" }} /> Maintenance
                  </span>
                  <span style={{ color: "#ef4444", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444" }} /> Inactive
                  </span>
                </div>
              </div>

              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", minWidth: "1200px", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                  <thead>
                    <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>
                      <th style={{ padding: "10px 8px 10px 14px", whiteSpace: "nowrap" }}>REF NO</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>SHORT DESCRIPTION</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>REGISTRATION</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>MODEL</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>YEAR</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>BODY COLOUR</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>DIMENSIONS</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>TAILGATE</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>TOW BAR</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>SEATS</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>STATUS</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>OWNED BY</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>DRIVER</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>HELPER</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>VEHICLES TYPE</th>
                      <th style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { ref: "VHC-0087", title: "MMS-482", sub: "Isuzu NPR 4500", reg: "MMS-482 · NSW", model: "NPR 4500", year: "2023", colour: "White", dim: "6.2 × 2.4 × 2.8 m", tailgate: "Yes", towbar: "No", seats: 3, status: "Active", bg: "#ecfdf5", border: "#d1fae5", color: "#059669", owner: "Company", driverAvatar: "DM", driverBg: "#8b5cf6", driverName: "Daniel M.", helper: "Jake T.", vType: "Heavy · 45 m³" },
                      { ref: "VHC-0112", title: "MMS-312", sub: "Fuso Canter", reg: "MMS-312 · NSW", model: "Canter", year: "2023", colour: "Silver", dim: "6.2 × 2.4 × 2.8 m", tailgate: "Yes", towbar: "Yes", seats: 3, status: "Active", bg: "#ecfdf5", border: "#d1fae5", color: "#059669", owner: "Company", driverAvatar: "RN", driverBg: "#ea580c", driverName: "Rachel N.", helper: "Jake T.", vType: "Medium · 35 m³" },
                      { ref: "VHC-0156", title: "MMS-556", sub: "Iveco Daily", reg: "MMS-556 · NSW", model: "Daily", year: "2023", colour: "White", dim: "6.2 × 2.4 × 2.8 m", tailgate: "Yes", towbar: "No", seats: 3, status: "Maintenance", bg: "#fef3c7", border: "#fde68a", color: "#b45309", owner: "Company", driverAvatar: "", driverBg: "", driverName: "— Unassigned", helper: "—", vType: "Extra Heavy · 60 m³" },
                      { ref: "VHC-0203", title: "MMS-219", sub: "Hino 300", reg: "MMS-219 · NSW", model: "300 Series", year: "2023", colour: "White", dim: "6.2 × 2.4 × 2.8 m", tailgate: "No", towbar: "No", seats: 3, status: "Inactive", bg: "#fee2e2", border: "#fecaca", color: "#ef4444", owner: "Company", driverAvatar: "", driverBg: "", driverName: "— Unassigned", helper: "—", vType: "Heavy · 45 m³" },
                      { ref: "VHC-0178", title: "MMS-678", sub: "Isuzu NLR", reg: "MMS-678 · NSW", model: "NLR", year: "2023", colour: "White", dim: "6.2 × 2.4 × 2.8 m", tailgate: "Yes", towbar: "No", seats: 3, status: "Active", bg: "#ecfdf5", border: "#d1fae5", color: "#059669", owner: "Leased", driverAvatar: "LP", driverBg: "#059669", driverName: "Lisa P.", helper: "—", vType: "Heavy · 45 m³" },
                    ].map((row) => (
                      <tr key={row.ref} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 8px 12px 14px", fontWeight: 600, color: "#64748b", whiteSpace: "nowrap" }}>{row.ref}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "11.5px" }}>{row.title}</div>
                          <div style={{ fontSize: "9.5px", color: "#94a3b8" }}>{row.sub}</div>
                        </td>
                        <td style={{ padding: "12px 8px", fontWeight: 600, color: "#334155", whiteSpace: "nowrap" }}>{row.reg}</td>
                        <td style={{ padding: "12px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.model}</td>
                        <td style={{ padding: "12px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.year}</td>
                        <td style={{ padding: "12px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.colour}</td>
                        <td style={{ padding: "12px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.dim}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <span style={{ background: row.tailgate === "Yes" ? "#ecfdf5" : "#f1f5f9", color: row.tailgate === "Yes" ? "#059669" : "#64748b", borderRadius: "10px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                            {row.tailgate}
                          </span>
                        </td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <span style={{ background: row.towbar === "Yes" ? "#ecfdf5" : "#f1f5f9", color: row.towbar === "Yes" ? "#059669" : "#64748b", borderRadius: "10px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                            {row.towbar}
                          </span>
                        </td>
                        <td style={{ padding: "12px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.seats}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <span style={{ background: row.bg, border: `1px solid ${row.border}`, color: row.color, borderRadius: "12px", padding: "3px 10px", fontSize: "10px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: row.color }} />
                            {row.status}
                          </span>
                        </td>
                        <td style={{ padding: "12px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.owner}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          {row.driverAvatar ? (
                            <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                              <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: row.driverBg, color: "#ffffff", fontSize: "8.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                                {row.driverAvatar}
                              </div>
                              <span style={{ fontSize: "11px", color: "#334155", fontWeight: 600 }}>{row.driverName}</span>
                            </div>
                          ) : (
                            <span style={{ color: "#94a3b8" }}>{row.driverName}</span>
                          )}
                        </td>
                        <td style={{ padding: "12px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.helper}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <span style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#475569", borderRadius: "6px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                            {row.vType}
                          </span>
                        </td>
                        <td style={{ padding: "12px 8px", textAlign: "center", whiteSpace: "nowrap" }}>
                          <button
                            type="button"
                            onClick={() => setVehicleDetailView(true)}
                            style={{ border: 0, background: "transparent", color: "#475569", cursor: "pointer", padding: "2px" }}
                          >
                            <MoreHorizontal size={14} color="#334155" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination Footer (Exact Match Screenshot 4) */}
              <div style={{ padding: "12px 18px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                <div>Showing <b style={{ color: "#0f172a" }}>5</b> of <b style={{ color: "#0f172a" }}>22</b> vehicles</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: 600, color: "#334155", cursor: "pointer" }}>Previous</button>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "11.5px", display: "grid", placeItems: "center" }}>1</span>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", color: "#334155", fontWeight: 600, fontSize: "11.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>2</span>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", color: "#334155", fontWeight: 600, fontSize: "11.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>3</span>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: 600, color: "#334155", cursor: "pointer" }}>Next</button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* TAB 1 (FORM): ADD / EDIT VEHICLE VIEW (Exact Match User Screenshots 1, 2, 3) */}
        {/* ========================================================================= */}
        {activeTab === "vehicle" && vehicleDetailView && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* Form Accordion Container */}
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* CARD 1: VEHICLE INFORMATION */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <Truck size={16} color="#64748b" />
                    </div>
                    <div>
                      <h2 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>Vehicle Information</h2>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Basic identification and classification</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ background: "#ecfdf5", color: "#059669", borderRadius: "12px", padding: "2px 8px", fontSize: "10px", fontWeight: 700, display: "flex", alignItems: "center", gap: "3px" }}>
                      <Check size={11} strokeWidth={2.5} /> Complete
                    </span>
                    <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                  </div>
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Vehicle Type, Vehicle Reference, Short Description */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        VEHICLE TYPE <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={vehicleForm.type}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, type: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Heavy">Heavy</option>
                          <option value="Medium">Medium</option>
                          <option value="Extra Heavy">Extra Heavy</option>
                          <option value="Light">Light</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                      <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Determines capacity and classification</span>
                    </div>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "5px" }}>
                        <label style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>VEHICLE REFERENCE</label>
                        <span style={{ background: "#fff1f2", border: "1px solid #fca5a5", color: "#ef4444", borderRadius: "12px", padding: "1px 7px", fontSize: "9px", fontWeight: 800, letterSpacing: "0.5px", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                          <Sparkles size={9} strokeWidth={2.5} /> AUTO
                        </span>
                      </div>
                      <div style={{ position: "relative" }}>
                        <input
                          type="text"
                          value={vehicleForm.ref}
                          readOnly
                          style={{ width: "100%", padding: "8px 30px 8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: "11.5px", color: "#475569", outline: "none" }}
                        />
                        <Lock size={12} color="#94a3b8" style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)" }} />
                      </div>
                      <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "flex", alignItems: "center", gap: "3px" }}>
                        <Info size={10} /> Auto-generated · Read only
                      </span>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        SHORT DESCRIPTION <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.shortDesc}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, shortDesc: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Brief identifier for the vehicle</span>
                    </div>
                  </div>

                  {/* Row 2: Registration Number, Make, Model */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        REGISTRATION NUMBER <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.regNumber}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, regNumber: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <span style={{ fontSize: "9.5px", color: "#ef4444", marginTop: "4px", display: "flex", alignItems: "center", gap: "3px" }}>
                        <Info size={10} /> Registration number is required
                      </span>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        MAKE <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.make}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, make: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        MODEL <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.model}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, model: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 3: Year, Body Colour */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        YEAR <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <input
                        type="text"
                        value={vehicleForm.year}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, year: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>BODY COLOUR</label>
                      <input
                        type="text"
                        value={vehicleForm.bodyColour}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, bodyColour: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 2: VEHICLE SPECIFICATIONS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <Ruler size={16} color="#64748b" />
                    </div>
                    <div>
                      <h2 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>Vehicle Specifications</h2>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Physical dimensions and features</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Dimensions */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>BODY HEIGHT (M)</label>
                      <input
                        type="text"
                        value={vehicleForm.bodyHeight}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, bodyHeight: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>BODY WIDTH (M)</label>
                      <input
                        type="text"
                        value={vehicleForm.bodyWidth}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, bodyWidth: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>BODY DEPTH (M)</label>
                      <input
                        type="text"
                        value={vehicleForm.bodyDepth}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, bodyDepth: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 2: Space, Clearance, Seats */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "5px" }}>
                        <label style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>CUBIC METRE SPACE (CBM)</label>
                        <span style={{ background: "#eff6ff", border: "1px solid #bfdbfe", color: "#2563eb", borderRadius: "12px", padding: "1px 7px", fontSize: "8.5px", fontWeight: 800, letterSpacing: "0.5px", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                          <Calculator size={9} strokeWidth={2.5} /> CALCULATED
                        </span>
                      </div>
                      <input
                        type="text"
                        value={vehicleForm.cubicSpace}
                        readOnly
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: "11.5px", color: "#475569", outline: "none" }}
                      />
                      <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Auto-calculated from dimensions</span>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>CLEARANCE HEIGHT (M)</label>
                      <input
                        type="text"
                        value={vehicleForm.clearanceHeight}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, clearanceHeight: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Total height including cabin</span>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>SEATS</label>
                      <input
                        type="text"
                        value={vehicleForm.seats}
                        onChange={(e) => setVehicleForm({ ...vehicleForm, seats: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 3: Features Toggle Cards */}
                  <div>
                    <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "8px" }}>FEATURES</label>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                      {/* Tailgate */}
                      <div
                        onClick={() => setVehicleForm({ ...vehicleForm, tailgate: !vehicleForm.tailgate })}
                        style={{ border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", background: vehicleForm.tailgate ? "#ffffff" : "#ffffff" }}
                      >
                        <input type="checkbox" checked={vehicleForm.tailgate} readOnly style={{ accentColor: "#2563eb", marginTop: "2px", cursor: "pointer" }} />
                        <div>
                          <b style={{ display: "block", fontSize: "11.5px", color: "#0f172a" }}>Tailgate</b>
                          <span style={{ fontSize: "10px", color: "#94a3b8" }}>Hydraulic lift gate</span>
                        </div>
                      </div>

                      {/* Tow Bar */}
                      <div
                        onClick={() => setVehicleForm({ ...vehicleForm, towBar: !vehicleForm.towBar })}
                        style={{ border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", background: "#ffffff" }}
                      >
                        <input type="checkbox" checked={vehicleForm.towBar} readOnly style={{ accentColor: "#2563eb", marginTop: "2px", cursor: "pointer" }} />
                        <div>
                          <b style={{ display: "block", fontSize: "11.5px", color: "#0f172a" }}>Tow Bar</b>
                          <span style={{ fontSize: "10px", color: "#94a3b8" }}>Trailer hitch</span>
                        </div>
                      </div>

                      {/* Ramp */}
                      <div
                        onClick={() => setVehicleForm({ ...vehicleForm, ramp: !vehicleForm.ramp })}
                        style={{ border: "1px solid #e2e8f0", borderRadius: "10px", padding: "12px 14px", display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", background: "#ffffff" }}
                      >
                        <input type="checkbox" checked={vehicleForm.ramp} readOnly style={{ accentColor: "#2563eb", marginTop: "2px", cursor: "pointer" }} />
                        <div>
                          <b style={{ display: "block", fontSize: "11.5px", color: "#0f172a" }}>Ramp</b>
                          <span style={{ fontSize: "10px", color: "#94a3b8" }}>Loading ramp</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 3: ASSIGNMENT DETAILS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <UserCheck size={16} color="#64748b" />
                    </div>
                    <div>
                      <h2 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>Assignment Details</h2>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Ownership and personnel assignment</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Status, Owned By, Driver */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>
                        STATUS <span style={{ color: "#ef4444" }}>*</span>
                      </label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={vehicleForm.status}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, status: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Active">Active</option>
                          <option value="Maintenance">Maintenance</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>OWNED BY</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={vehicleForm.ownedBy}
                          onChange={(e) => setVehicleForm({ ...vehicleForm, ownedBy: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Company">Company</option>
                          <option value="Leased">Leased</option>
                          <option value="Contractor">Contractor</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>DRIVER</label>
                      <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: vehicleForm.driverBg, color: "#ffffff", fontSize: "9px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                            {vehicleForm.driverAvatar}
                          </div>
                          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                            <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#0f172a" }}>{vehicleForm.driver}</span>
                            <span style={{ fontSize: "9.5px", color: "#64748b" }}>{vehicleForm.driverId} · {vehicleForm.driverRating}</span>
                          </div>
                        </div>
                        <ChevronDown size={14} color="#94a3b8" />
                      </div>
                      <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Primary driver assigned to this vehicle</span>
                    </div>
                  </div>

                  {/* Row 2: Helper */}
                  <div>
                    <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>HELPER</label>
                    <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", cursor: "pointer" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#94a3b8", fontSize: "11.5px" }}>
                        <UserPlus size={14} />
                        <span>Select helper...</span>
                      </div>
                      <ChevronDown size={14} color="#94a3b8" />
                    </div>
                    <span style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Optional · Secondary crew member</span>
                  </div>
                </div>
              </div>

              {/* CARD 4: ADDITIONAL INFORMATION */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <FileText size={16} color="#64748b" />
                    </div>
                    <div>
                      <h2 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>Additional Information</h2>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Notes and documentation</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Description Textarea */}
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "5px" }}>
                    <label style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>DESCRIPTION</label>
                    <span style={{ fontSize: "9.5px", color: "#94a3b8" }}>Markdown supported</span>
                  </div>
                  <textarea
                    rows={4}
                    value={vehicleForm.description}
                    onChange={(e) => setVehicleForm({ ...vehicleForm, description: e.target.value })}
                    placeholder="Add detailed information about this vehicle, including special features, maintenance history, usage notes, or any other relevant details..."
                    style={{ width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", resize: "vertical", fontFamily: "inherit" }}
                  />
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "6px" }}>
                    <span style={{ fontSize: "9.5px", color: "#94a3b8", display: "flex", alignItems: "center", gap: "3px" }}>
                      <Info size={10} /> Visible to fleet managers and dispatchers
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setUploadFileName(`${vehicleForm.shortDesc} Attachment`);
                        setIsUploadModalOpen(true);
                      }}
                      style={{ display: "inline-flex", alignItems: "center", gap: "4px", border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", color: "#334155", cursor: "pointer" }}
                    >
                      <Paperclip size={12} /> Attach
                    </button>
                  </div>
                </div>
              </div>

              {/* CARD 5: PHOTO UPLOAD */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <b style={{ display: "block", fontSize: "12.5px", fontWeight: 800, color: "#0f172a", marginBottom: "12px" }}>Photo Upload</b>
                <div
                  onClick={() => {
                    setUploadFileName(`${vehicleForm.shortDesc} Photo`);
                    setIsUploadModalOpen(true);
                  }}
                  style={{ border: "1.5px dashed #cbd5e1", borderRadius: "12px", padding: "36px 20px", background: "#fafbfc", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer" }}
                >
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#fef2f2", color: "#ef4444", display: "grid", placeItems: "center" }}>
                    <Upload size={16} color="#ef4444" />
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>Click to upload photos</span>
                  <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>PNG, JPG up to 10MB</span>
                </div>
              </div>

              {/* STICKY BOTTOM ACTION BAR */}
              <div style={{ position: "sticky", bottom: 0, background: "#ffffff", borderTop: "1px solid #e2e8f0", padding: "12px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10, margin: "12px -28px -20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", color: "#64748b" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "#10b981", fontWeight: 700 }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> All changes saved
                  </span>
                  <span>·</span>
                  <span>Last saved 2 min ago</span>
                  <span>·</span>
                  <span style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "4px", padding: "2px 6px", fontSize: "9.5px", color: "#64748b", fontWeight: 600 }}>⌘ S to save</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => setVehicleDetailView(false)}
                    style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                  >
                    <X size={13} /> Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => setVehicleDetailView(false)}
                    style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                  >
                    <Copy size={13} /> Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => setVehicleDetailView(false)}
                    style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 18px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}
                  >
                    <Check size={14} /> Save Vehicle
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* TAB 2: PERSON LIST & DETAILS VIEW (Exact Match User Screenshots 1, 2, 3) */}
        {/* ========================================================================= */}
        {activeTab === "person" && (
          personDetailView ? (
            /* ================= PERSON DETAILS FORM VIEW ================= */
            <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
              {/* CARD 1: PERSONAL DETAILS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <User size={16} color="#64748b" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13.5px", fontWeight: 800, color: "#0f172a" }}>Personal Details</h3>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Basic identification and contact information</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ background: "#ecfdf5", color: "#059669", border: "1px solid #d1fae5", borderRadius: "12px", padding: "2px 10px", fontSize: "10.5px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                      ✓ Complete
                    </span>
                    <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                  </div>
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Person Reference, First Name, Last Name */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "5px" }}>
                        <label style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>PERSON REFERENCE</label>
                        <span style={{ background: "#fff1f2", border: "1px solid #fca5a5", color: "#ef4444", borderRadius: "12px", padding: "1px 7px", fontSize: "9px", fontWeight: 800, letterSpacing: "0.5px", display: "inline-flex", alignItems: "center", gap: "3px" }}>
                          <Sparkles size={9} strokeWidth={2.5} /> AUTO
                        </span>
                      </div>
                      <input
                        type="text"
                        value={selectedPerson.ref}
                        readOnly
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: "11.5px", color: "#475569", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>FIRST NAME <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.firstName}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, firstName: e.target.value, name: `${e.target.value} ${selectedPerson.lastName}` })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>LAST NAME <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.lastName}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, lastName: e.target.value, name: `${selectedPerson.firstName} ${e.target.value}` })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 2: Short Name, Email, App Password */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>SHORT NAME <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.sName}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, sName: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px" }}>Used in reports and driver app</div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>EMAIL <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="email"
                        value={selectedPerson.email}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, email: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>APP PASSWORD</label>
                      <input
                        type="text"
                        value={selectedPerson.pass}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, pass: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Info size={10} color="#94a3b8" /> Used for driver mobile app login
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Mobile, Date of Birth, Gender */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>MOBILE <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.mobile}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, mobile: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>DATE OF BIRTH <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.dob}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, dob: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>GENDER</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.gender}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, gender: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value=""></option>
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                  </div>

                  {/* Row 4: ABN, TFN, Driver Licence No */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>ABN</label>
                      <input
                        type="text"
                        value={selectedPerson.abn}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, abn: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>TFN</label>
                      <input
                        type="text"
                        value={selectedPerson.tfn}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, tfn: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Lock size={10} color="#94a3b8" /> Encrypted · Viewable by authorised staff only
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>DRIVER LICENCE NO</label>
                      <input
                        type="text"
                        value={selectedPerson.license}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, license: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 2: ADDRESS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <MapPin size={16} color="#64748b" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13.5px", fontWeight: 800, color: "#0f172a" }}>Address</h3>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Residential address for correspondence</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Street Address, Suburb */}
                  <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>STREET ADDRESS <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.street}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, street: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>SUBURB <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.suburb}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, suburb: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 2: State, Postcode, Country */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>STATE <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.state}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, state: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="NSW">New South Wales (NSW)</option>
                          <option value="VIC">Victoria (VIC)</option>
                          <option value="QLD">Queensland (QLD)</option>
                          <option value="WA">Western Australia (WA)</option>
                          <option value="SA">South Australia (SA)</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>POSTCODE <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.postcode}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, postcode: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>COUNTRY <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.country}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, country: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Australia">Australia</option>
                          <option value="New Zealand">New Zealand</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 3: BUSINESS DETAILS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <Briefcase size={16} color="#64748b" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13.5px", fontWeight: 800, color: "#0f172a" }}>Business Details</h3>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Employment and role information</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Person Type, Employee ID, Position */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>PERSON TYPE <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.personType}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, personType: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Employee">Employee</option>
                          <option value="Contractor">Contractor</option>
                          <option value="Casual">Casual</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>EMPLOYEE ID</label>
                      <input
                        type="text"
                        value={selectedPerson.empId}
                        readOnly
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: "11.5px", color: "#475569", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>POSITION</label>
                      <input
                        type="text"
                        value={selectedPerson.position}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, position: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 2: Department, Start Date, Employment Status */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>DEPARTMENT</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.department}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, department: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Operations">Operations</option>
                          <option value="Logistics">Logistics</option>
                          <option value="Quality Control">Quality Control</option>
                          <option value="Support">Support</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>START DATE <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.startDate}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, startDate: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>EMPLOYMENT STATUS</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.empStatus}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, empStatus: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Full-Time">Full-Time</option>
                          <option value="Part-Time">Part-Time</option>
                          <option value="Contract">Contract</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Reports To, Hourly Rate, Status */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>REPORTS TO</label>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", minHeight: "35px" }}>
                        <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: selectedPerson.reportsTo?.bg || "#ea580c", color: "#ffffff", fontSize: "8.5px", fontWeight: 800, display: "grid", placeItems: "center", flexShrink: 0 }}>
                          {selectedPerson.reportsTo?.avatar || "RN"}
                        </div>
                        <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#0f172a" }}>{selectedPerson.reportsTo?.name || "Rachel Nguyen"}</span>
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>HOURLY RATE</label>
                      <input
                        type="text"
                        value={selectedPerson.hourlyRate}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, hourlyRate: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>STATUS <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.status}
                          onChange={(e) => {
                            const newStatus = e.target.value as "Active" | "On Leave" | "Inactive";
                            setSelectedPerson({
                              ...selectedPerson,
                              status: newStatus,
                              statusBg: newStatus === "Active" ? "#ecfdf5" : newStatus === "On Leave" ? "#fef3c7" : "#f1f5f9",
                              statusBorder: newStatus === "Active" ? "#d1fae5" : newStatus === "On Leave" ? "#fde68a" : "#e2e8f0",
                              statusColor: newStatus === "Active" ? "#059669" : newStatus === "On Leave" ? "#b45309" : "#64748b",
                            });
                          }}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Active">Active</option>
                          <option value="On Leave">On Leave</option>
                          <option value="Inactive">Inactive</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 4: BANK DETAILS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <CreditCard size={16} color="#64748b" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13.5px", fontWeight: 800, color: "#0f172a" }}>Bank Details</h3>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Payment and settlement information</p>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #dbeafe", borderRadius: "12px", padding: "2px 10px", fontSize: "10.5px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                      <Lock size={10} /> Encrypted
                    </span>
                    <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                  </div>
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Bank Name, Account Name, BSB */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>BANK NAME <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.bankName}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, bankName: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>ACCOUNT NAME <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.accName}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, accName: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>BSB <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.bsb}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, bsb: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                      <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px" }}>6 digits · Format: XXX-XXX</div>
                    </div>
                  </div>

                  {/* Row 2: Account Number, Payment Frequency, Payment Method */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>ACCOUNT NUMBER <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <input
                          type="text"
                          value={selectedPerson.accNo}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, accNo: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                        />
                        <Eye size={13} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", cursor: "pointer" }} />
                      </div>
                      <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Lock size={10} color="#94a3b8" /> Masked · 6-9 digits
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>PAYMENT FREQUENCY</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.payFreq}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, payFreq: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Weekly">Weekly</option>
                          <option value="Fortnightly">Fortnightly</option>
                          <option value="Monthly">Monthly</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>PAYMENT METHOD</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.payMethod}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, payMethod: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Bank Transfer">Bank Transfer</option>
                          <option value="Direct Debit">Direct Debit</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 5: RESIDENTIAL DETAILS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <Home size={16} color="#64748b" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13.5px", fontWeight: 800, color: "#0f172a" }}>Residential Details</h3>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Residency and visa information</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Residency Status, Visa Subclass, Visa Expiry */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>RESIDENCY STATUS <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.residency}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, residency: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Citizen">Citizen</option>
                          <option value="Permanent Resident">Permanent Resident</option>
                          <option value="Work Visa">Work Visa</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>VISA SUBCLASS</label>
                      <input
                        type="text"
                        value={selectedPerson.visaSubclass}
                        readOnly
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", fontSize: "11.5px", color: "#475569", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>VISA EXPIRY</label>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#f8fafc", color: "#94a3b8", fontSize: "11.5px" }}>
                        <Calendar size={13} color="#94a3b8" />
                        <span>{selectedPerson.visaExpiry || "—"}</span>
                      </div>
                    </div>
                  </div>

                  {/* Row 2: Work Rights, Medicare No, Passport No */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>WORK RIGHTS</label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.workRights}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, workRights: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Unlimited">Unlimited</option>
                          <option value="Limited">Limited</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>MEDICARE NO</label>
                      <input
                        type="text"
                        value={selectedPerson.medicare}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, medicare: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>PASSPORT NO</label>
                      <input
                        type="text"
                        value={selectedPerson.passport}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, passport: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 6: NEXT OF KIN */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                {/* Header */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", display: "grid", placeItems: "center" }}>
                      <Heart size={16} color="#64748b" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13.5px", fontWeight: 800, color: "#0f172a" }}>Next of Kin</h3>
                      <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Emergency contact details</p>
                    </div>
                  </div>
                  <ChevronUp size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                </div>

                {/* Grid Fields */}
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* Row 1: Full Name, Relationship, Mobile */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>FULL NAME <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.kinName}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, kinName: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>RELATIONSHIP <span style={{ color: "#ef4444" }}>*</span></label>
                      <div style={{ position: "relative" }}>
                        <select
                          value={selectedPerson.kinRel}
                          onChange={(e) => setSelectedPerson({ ...selectedPerson, kinRel: e.target.value })}
                          style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none", appearance: "none" }}
                        >
                          <option value="Spouse">Spouse</option>
                          <option value="Parent">Parent</option>
                          <option value="Sibling">Sibling</option>
                          <option value="Friend">Friend</option>
                        </select>
                        <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>MOBILE <span style={{ color: "#ef4444" }}>*</span></label>
                      <input
                        type="text"
                        value={selectedPerson.kinMobile}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, kinMobile: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>

                  {/* Row 2: Email, Address */}
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>EMAIL</label>
                      <input
                        type="email"
                        value={selectedPerson.kinEmail}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, kinEmail: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>ADDRESS</label>
                      <input
                        type="text"
                        value={selectedPerson.kinAddress}
                        onChange={(e) => setSelectedPerson({ ...selectedPerson, kinAddress: e.target.value })}
                        style={{ width: "100%", padding: "8px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11.5px", color: "#0f172a", outline: "none" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* CARD 7: PHOTO UPLOAD */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <b style={{ display: "block", fontSize: "12.5px", fontWeight: 800, color: "#0f172a", marginBottom: "12px" }}>Photo Upload</b>
                <div
                  onClick={() => {
                    setUploadFileName(selectedPerson.name ? `${selectedPerson.name} Photo` : "");
                    setIsUploadModalOpen(true);
                  }}
                  style={{ border: "1.5px dashed #cbd5e1", borderRadius: "12px", padding: "36px 20px", background: "#fafbfc", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "8px", cursor: "pointer" }}
                >
                  <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#fef2f2", color: "#ef4444", display: "grid", placeItems: "center" }}>
                    <Upload size={16} color="#ef4444" />
                  </div>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>Click to upload photos</span>
                  <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>PNG, JPG up to 10MB</span>
                </div>
              </div>

              {/* STICKY BOTTOM ACTION BAR */}
              <div style={{ position: "sticky", bottom: 0, background: "#ffffff", borderTop: "1px solid #e2e8f0", padding: "12px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10, margin: "12px -28px -20px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11px", color: "#64748b" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "5px", color: "#10b981", fontWeight: 700 }}>
                    <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> All changes saved
                  </span>
                  <span>·</span>
                  <span>Last saved 2 min ago</span>
                  <span>·</span>
                  <span style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "4px", padding: "2px 6px", fontSize: "9.5px", color: "#64748b", fontWeight: 600 }}>⌘ S to save</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => setPersonDetailView(false)}
                    style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                  >
                    <X size={13} /> Cancel
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPersonnelList(personnelList.map(p => p.ref === selectedPerson.ref ? selectedPerson : p));
                      setPersonDetailView(false);
                    }}
                    style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
                  >
                    <FileText size={13} /> Save as Draft
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPersonnelList(personnelList.map(p => p.ref === selectedPerson.ref ? selectedPerson : p));
                      setPersonDetailView(false);
                    }}
                    style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 18px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "5px", boxShadow: "0 2px 8px rgba(243, 52, 49, 0.3)" }}
                  >
                    <Check size={14} /> Save Changes
                  </button>
                </div>
              </div>
            </main>
          ) : (
            /* ================= PERSONNEL DIRECTORY TABLE VIEW ================= */
            <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
              {/* Subheader Intro */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Person Management</h2>
                  <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="1" y="3" width="15" height="13" rx="2" />
                      <polygon points="16 8 20 8 23 11 23 16 16 16 8" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </svg>
                    <span>22 vehicles in fleet</span>
                    <span>·</span>
                    <span>Last sync 2 min ago</span>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPerson({
                        ref: `PER-0${personnelList.length + 140}`,
                        avatar: "NP",
                        aBg: "#F33431",
                        aColor: "#ffffff",
                        firstName: "",
                        lastName: "",
                        name: "",
                        sub: "Employee · Since 2026",
                        sName: "",
                        email: "",
                        pass: "",
                        mobile: "",
                        dob: "",
                        gender: "",
                        abn: "",
                        tfn: "",
                        license: "",
                        street: "",
                        suburb: "",
                        state: "NSW",
                        postcode: "",
                        country: "Australia",
                        personType: "Employee",
                        empId: `EMP-2026-0${personnelList.length + 140}`,
                        position: "",
                        department: "Operations",
                        startDate: "",
                        empStatus: "Full-Time",
                        reportsTo: { avatar: "RN", name: "Rachel Nguyen", bg: "#ea580c" },
                        hourlyRate: "",
                        status: "Active",
                        statusBg: "#ecfdf5",
                        statusBorder: "#d1fae5",
                        statusColor: "#059669",
                        bankName: "",
                        accName: "",
                        bsb: "",
                        accNo: "",
                        payFreq: "Fortnightly",
                        payMethod: "Bank Transfer",
                        residency: "Citizen",
                        visaSubclass: "N/A — Citizen",
                        visaExpiry: "—",
                        workRights: "Unlimited",
                        medicare: "",
                        passport: "",
                        kinName: "",
                        kinRel: "Spouse",
                        kinMobile: "",
                        kinEmail: "",
                        kinAddress: "",
                        roles: [{ title: "Driver", bg: "#eff6ff", text: "#2563eb" }],
                      });
                      setPersonDetailView(true);
                    }}
                    style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}
                  >
                    <Plus size={14} /> Add New Person
                  </button>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                    <Download size={13} /> Export
                  </button>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <RefreshCw size={13} color="#475569" /> Refresh
                  </button>
                </div>
              </div>

              {/* 4 KPI Stat Cards Grid (Exact Match Screenshot 4) */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
                {/* Card 1: Total Personnel */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#f1f5f9", color: "#64748b", display: "grid", placeItems: "center" }}>
                      <UsersIcon size={16} />
                    </div>
                    <span style={{ background: "#f1f5f9", color: "#64748b", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>All</span>
                  </div>
                  <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>TOTAL PERSONNEL</div>
                  <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>42</div>
                  <div style={{ fontSize: "10.5px", color: "#10b981", marginTop: "4px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                    <TrendingUp size={12} strokeWidth={2.5} /> +3 this month
                  </div>
                </div>

                {/* Card 2: Active Personnel */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#ecfdf5", color: "#10b981", display: "grid", placeItems: "center" }}>
                      <CheckCircle2 size={16} />
                    </div>
                    <span style={{ background: "#ecfdf5", color: "#10b981", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>86%</span>
                  </div>
                  <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>ACTIVE PERSONNEL</div>
                  <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>36</div>
                  <div style={{ width: "100%", height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
                    <div style={{ width: "86%", height: "100%", background: "#10b981", borderRadius: "2px" }} />
                  </div>
                </div>

                {/* Card 3: Drivers */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#eff6ff", color: "#2563eb", display: "grid", placeItems: "center" }}>
                      <Truck size={16} />
                    </div>
                    <span style={{ background: "#eff6ff", color: "#2563eb", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>Drivers</span>
                  </div>
                  <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>DRIVERS</div>
                  <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>26</div>
                  <div style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px" }}>18 on shift today</div>
                </div>

                {/* Card 4: Helpers */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px 16px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#fef3c7", color: "#d97706", display: "grid", placeItems: "center" }}>
                      <Hand size={16} />
                    </div>
                    <span style={{ background: "#fef3c7", color: "#b45309", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700 }}>Helpers</span>
                  </div>
                  <div style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px", marginTop: "10px" }}>HELPERS</div>
                  <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "2px", lineHeight: 1.1 }}>16</div>
                  <div style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px" }}>12 on shift today</div>
                </div>
              </div>

              {/* Filter Bar Row (Exact Match Screenshot 4) */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 12px", flex: 1, minWidth: "280px", maxWidth: "680px" }}>
                  <Search size={13} color="#94a3b8" />
                  <input type="text" placeholder="Search by name, email, mobile, ref no..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }} />
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  {["All Status", "All Person Types", "All Roles"].map((f, idx) => (
                    <div key={idx} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                      <span style={{ fontWeight: 600, color: "#334155" }}>{f}</span>
                      <ChevronDown size={12} color="#94a3b8" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Personnel Directory Table Container (Exact Match Screenshot 5) */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
                {/* Header Bar */}
                <div style={{ padding: "12px 18px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Personnel Directory</b>
                    <span style={{ fontSize: "11px", color: "#64748b" }}>· 42 people</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", fontSize: "10.5px" }}>
                    <span style={{ color: "#10b981", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> Active
                    </span>
                    <span style={{ color: "#d97706", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#d97706" }} /> On Leave
                    </span>
                    <span style={{ color: "#64748b", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                      <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#64748b" }} /> Inactive
                    </span>
                  </div>
                </div>

                <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                  <thead>
                    <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>
                      <th style={{ padding: "10px 8px 10px 14px", whiteSpace: "nowrap" }}>REF NO</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>NAME</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>SHORT NAME</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>EMAIL</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>APP PASSWORD</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>MOBILE</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>STATUS</th>
                      <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>ROLES</th>
                      <th style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {personnelList.map((row) => (
                      <tr key={row.ref} style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 8px 12px 14px", fontWeight: 600, color: "#64748b", whiteSpace: "nowrap" }}>{row.ref}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: row.aBg, color: row.aColor, fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center", flexShrink: 0 }}>
                              {row.avatar}
                            </div>
                            <div>
                              <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "11.5px" }}>{row.name}</div>
                              <div style={{ fontSize: "9.5px", color: "#94a3b8" }}>{row.sub}</div>
                            </div>
                          </div>
                        </td>
                        <td style={{ padding: "12px 8px", fontWeight: 600, color: "#334155", whiteSpace: "nowrap" }}>{row.sName}</td>
                        <td style={{ padding: "12px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.email}</td>
                        <td style={{ padding: "12px 8px", color: "#94a3b8", whiteSpace: "nowrap" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                            <span>••••••••</span>
                            <Eye size={12} color="#94a3b8" style={{ cursor: "pointer" }} />
                          </div>
                        </td>
                        <td style={{ padding: "12px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.mobile}</td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <span style={{ background: row.statusBg, border: `1px solid ${row.statusBorder}`, color: row.statusColor, borderRadius: "12px", padding: "3px 10px", fontSize: "10px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: row.statusColor }} />
                            {row.status}
                          </span>
                        </td>
                        <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                          <div style={{ display: "flex", gap: "4px" }}>
                            {row.roles.map((r, idx) => (
                              <span key={idx} style={{ background: r.bg, border: r.border ? `1px solid ${r.border}` : "none", color: r.text, borderRadius: "6px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                                {r.title}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td style={{ padding: "12px 8px", textAlign: "center", whiteSpace: "nowrap" }}>
                          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedPerson(row);
                                setPersonDetailView(true);
                              }}
                              style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "10.5px", fontWeight: 600, color: "#334155", cursor: "pointer", boxShadow: "0 1px 2px rgba(0,0,0,0.04)" }}
                            >
                              View Profile
                            </button>
                            <button type="button" style={{ border: 0, background: "transparent", color: "#475569", cursor: "pointer", padding: "2px" }}>
                              <MoreHorizontal size={14} color="#334155" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Pagination Footer (Exact Match Screenshot 5) */}
                <div style={{ padding: "12px 18px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                  <div>Showing <b style={{ color: "#0f172a" }}>6</b> of <b style={{ color: "#0f172a" }}>42</b> personnel</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: 600, color: "#334155", cursor: "pointer" }}>Previous</button>
                    <span style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "11.5px", display: "grid", placeItems: "center" }}>1</span>
                    <span style={{ width: "24px", height: "24px", borderRadius: "6px", color: "#334155", fontWeight: 600, fontSize: "11.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>2</span>
                    <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: 600, color: "#334155", cursor: "pointer" }}>Next</button>
                  </div>
                </div>
              </div>
            </main>
          )
        )}

        {/* ========================================================================= */}
        {/* ========================================================================= */}
        {/* TAB 3: USERS VIEW (Exact Match Screenshots 1, 2, 3, 4) */}
        {/* ========================================================================= */}
        {activeTab === "users" && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* Subheader Intro */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Users</h2>
                <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Manage system users and access.</p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <Download size={13} /> Export
                </button>
                <button type="button" onClick={() => setIsUserDrawerOpen(true)} style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                  <Plus size={14} /> Add User
                </button>
              </div>
            </div>

            {/* 3 KPI Stat Cards Grid (Exact Match Screenshot 2) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
              {/* Card 1: Total Users */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", position: "relative", overflow: "hidden" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Total Users</div>
                    <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "6px", lineHeight: 1.1 }}>142</div>
                    <div style={{ fontSize: "10.5px", color: "#10b981", fontWeight: 700, marginTop: "4px" }}>+8 added this month</div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f3e8ff", border: "1px solid #e9d5ff", color: "#9333ea", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <UsersIcon size={18} />
                  </div>
                </div>
                {/* Soft purple sparkline chart */}
                <svg width="85" height="24" viewBox="0 0 85 24" fill="none" style={{ position: "absolute", right: "20px", bottom: "14px", pointerEvents: "none" }}>
                  <path d="M2 20L18 18L34 20L50 14L66 16L83 4" stroke="#c084fc" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Card 2: Active Users */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", position: "relative", overflow: "hidden" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Active Users</div>
                    <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "6px", lineHeight: 1.1 }}>136</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "4px" }}>95.8% of all accounts</div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#dcfce7", border: "1px solid #bbf7d0", color: "#16a34a", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <CheckCircle2 size={18} />
                  </div>
                </div>
                {/* Soft green sparkline chart */}
                <svg width="85" height="24" viewBox="0 0 85 24" fill="none" style={{ position: "absolute", right: "20px", bottom: "14px", pointerEvents: "none" }}>
                  <path d="M2 22L18 20L34 16L50 14L66 10L83 6" stroke="#86efac" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Card 3: Inactive Users */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", position: "relative", overflow: "hidden" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Inactive Users</div>
                    <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "6px", lineHeight: 1.1 }}>6</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "4px" }}>Includes 1 pending invite</div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#fef9c3", border: "1px solid #fef08a", color: "#ca8a04", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <UserMinus size={18} />
                  </div>
                </div>
                {/* Soft yellow sparkline chart */}
                <svg width="85" height="24" viewBox="0 0 85 24" fill="none" style={{ position: "absolute", right: "20px", bottom: "14px", pointerEvents: "none" }}>
                  <path d="M2 16L18 14L34 19L50 17L66 21L83 20" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>

            {/* Filter Bar Row (Exact Match Screenshot 2) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 12px", width: "360px" }}>
                <Search size={13} color="#94a3b8" />
                <input type="text" placeholder="Search user by name, email or phone..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                {["All Roles", "All Status", "All Businesses", "All Zones"].map((f, idx) => (
                  <div key={idx} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                    <span style={{ fontWeight: 600, color: "#334155" }}>{f}</span>
                    <ChevronDown size={12} color="#94a3b8" />
                  </div>
                ))}
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <Filter size={12} color="#334155" /> Advanced
                </button>
                <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                  <RefreshCw size={12} /> Reset
                </button>
              </div>
            </div>

            {/* All Users Table Container (Exact Match Screenshots 3 & 4) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              {/* Table Action Bar */}
              <div style={{ padding: "12px 18px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <b style={{ fontSize: "12.5px", color: "#0f172a" }}>All Users</b>
                  <span style={{ background: "#f1f5f9", borderRadius: "10px", padding: "1px 6px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>142</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}>
                    <RefreshCw size={13} />
                  </button>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}>
                    <Filter size={13} />
                  </button>
                  <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "6px", padding: "3px 8px", fontSize: "10.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                    <Download size={11} /> CSV
                  </button>
                </div>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                <thead>
                  <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700 }}>
                    <th style={{ padding: "10px 8px 10px 14px", width: "32px" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <span>User</span>
                        <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#e0f2fe", color: "#0284c7", fontSize: "8px", fontWeight: 800, display: "grid", placeItems: "center" }}>i</div>
                      </div>
                    </th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Email</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Phone</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Business</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Role</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Zone</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Status</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                      <div style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        <span>Last Login</span>
                        <div style={{ width: "12px", height: "12px", borderRadius: "3px", background: "#e0f2fe", color: "#0284c7", fontSize: "8px", fontWeight: 800, display: "grid", placeItems: "center" }}>i</div>
                      </div>
                    </th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "3px" }}>
                        Created <span style={{ color: "#8b5cf6" }}>↓</span>
                      </span>
                    </th>
                    <th style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { avatar: "JK", name: "James Kim", aBg: "#e0e7ff", aColor: "#4338ca", email: "james.kim@movemystuff.com", phone: "+1 (415) 569-4707", biz: "MMS Commercial", role: "Driver Manager", rBg: "#ede9fe", rColor: "#6d28d9", zone: "North Zone", status: "Active", login: "1w ago", created: "Jul 04, 2026" },
                    { avatar: "DI", name: "Daniel Ivanov", aBg: "#f3e8ff", aColor: "#9333ea", email: "daniel.ivanov@movemystuff.com", phone: "+1 (415) 539-4782", biz: "MMS Storage", role: "Onboarding Specialist", rBg: "#ecfccb", rColor: "#4d7c0f", zone: "North Zone", status: "Active", login: "2w ago", created: "Jun 30, 2026" },
                    { avatar: "CM", name: "Caleb Martinez", aBg: "#fef3c7", aColor: "#d97706", email: "caleb.martinez@movemystuff.com", phone: "+1 (415) 566-8236", biz: "MMS Logistics", role: "Driver Manager", rBg: "#ede9fe", rColor: "#6d28d9", zone: "North Zone", status: "Active", login: "2w ago", created: "Jun 29, 2026" },
                    { avatar: "ER", name: "Emma Rossi", aBg: "#f3e8ff", aColor: "#7c3aed", email: "emma.rossi@movemystuff.com", phone: "+1 (415) 599-4083", biz: "MMS Storage", role: "Booking Manager", rBg: "#cffafe", rColor: "#0e7490", zone: "South Zone", status: "Active", login: "12h ago", created: "Jun 25, 2026" },
                    { avatar: "HC", name: "Henry Chen", aBg: "#ccfbf1", aColor: "#0f766e", email: "henry.chen@movemystuff.com", phone: "+1 (415) 533-9884", biz: "MMS Commercial", role: "Driver Manager", rBg: "#ede9fe", rColor: "#6d28d9", zone: "West Zone", status: "Active", login: "3d ago", created: "Jun 18, 2026" },
                    { avatar: "LK", name: "Logan Kim", aBg: "#dcfce7", aColor: "#15803d", email: "logan.kim@movemystuff.com", phone: "+1 (415) 585-2529", biz: "MMS Storage", role: "Finance", rBg: "#ccfbf1", rColor: "#0f766e", zone: "West Zone", status: "Active", login: "15h ago", created: "Jun 16, 2026" },
                    { avatar: "GT", name: "Grace Turner", aBg: "#cffafe", aColor: "#0284c7", email: "grace.turner@movemystuff.com", phone: "+1 (415) 545-9245", biz: "MMS Commercial", role: "Booking Manager", rBg: "#cffafe", rColor: "#0e7490", zone: "South Zone", status: "Active", login: "6h ago", created: "Jun 11, 2026" },
                    { avatar: "JM", name: "James Martinez", aBg: "#ffe4e6", aColor: "#e11d48", email: "james.martinez@movemystuff.com", phone: "+1 (415) 528-3269", biz: "MMS Logistics", role: "Driver Manager", rBg: "#ede9fe", rColor: "#6d28d9", zone: "North Zone", status: "Inactive", login: "May 06, 2026", created: "Jun 09, 2026" },
                    { avatar: "JY", name: "James Yamada", aBg: "#e0e7ff", aColor: "#4338ca", email: "james.yamada@movemystuff.com", phone: "+1 (415) 562-3077", biz: "MMS Logistics", role: "Driver Manager", rBg: "#ede9fe", rColor: "#6d28d9", zone: "South Zone", status: "Active", login: "6d ago", created: "Jun 08, 2026" },
                  ].map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "10px 8px 10px 14px" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: row.aBg, color: row.aColor, fontSize: "9px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                            {row.avatar}
                          </div>
                          <span style={{ fontWeight: 700, color: "#0f172a" }}>{row.name}</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px", color: "#334155", whiteSpace: "nowrap" }}>{row.email}</td>
                      <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.phone}</td>
                      <td style={{ padding: "10px 8px", color: "#334155", fontWeight: 600, whiteSpace: "nowrap" }}>{row.biz}</td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <span style={{ background: row.rBg, color: row.rColor, borderRadius: "6px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                          {row.role}
                        </span>
                      </td>
                      <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>
                        <div style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                          <MapPin size={11} color="#cbd5e1" />
                          <span>{row.zone}</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        {row.status === "Active" ? (
                          <span style={{ background: "#ecfdf5", border: "1px solid #d1fae5", borderRadius: "9999px", padding: "3px 10px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
                            <span style={{ fontSize: "11px", fontWeight: 600, color: "#047857" }}>Active</span>
                          </span>
                        ) : (
                          <span style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "9999px", padding: "3px 10px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#94a3b8", display: "inline-block" }} />
                            <span style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Inactive</span>
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.login}</td>
                      <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.created}</td>
                      <td style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px" }}>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><Eye size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><Edit3 size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><MoreVertical size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Footer (Exact Match Screenshot 4) */}
              <div style={{ padding: "12px 18px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                <div>Showing <b style={{ color: "#0f172a" }}>1–10</b> of <b style={{ color: "#0f172a" }}>142</b> users</div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>Rows per page</span>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", width: "54px", height: "28px", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#ffffff" }}>
                      <ChevronDown size={12} color="#94a3b8" />
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <button type="button" style={{ border: 0, background: "transparent", color: "#cbd5e1", cursor: "pointer", display: "flex", alignItems: "center" }}>
                      <ChevronLeft size={14} />
                    </button>
                    <span style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "12px", display: "grid", placeItems: "center" }}>
                      1
                    </span>
                    <span style={{ width: "28px", height: "28px", borderRadius: "8px", color: "#334155", fontWeight: 600, fontSize: "12px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                      2
                    </span>
                    <span style={{ color: "#94a3b8", padding: "0 2px" }}>...</span>
                    <span style={{ width: "28px", height: "28px", borderRadius: "8px", color: "#334155", fontWeight: 600, fontSize: "12px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                      14
                    </span>
                    <span style={{ width: "28px", height: "28px", borderRadius: "8px", color: "#334155", fontWeight: 600, fontSize: "12px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                      15
                    </span>
                    <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center" }}>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: ROLES VIEW (Exact Match Screenshots 1 & 2) */}
        {/* ========================================================================= */}
        {activeTab === "roles" && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* Subheader Intro */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Roles</h2>
                <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Manage permissions and access levels.</p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <Download size={13} /> Export
                </button>
                <button type="button" onClick={() => setIsRoleDrawerOpen(true)} style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                  <Plus size={14} /> Add Role
                </button>
              </div>
            </div>

            {/* 3 KPI Stat Cards Grid (Exact Match User Screenshot 2) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "14px" }}>
              {/* Card 1: Total Roles */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Total Roles</div>
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginTop: "6px", lineHeight: 1.1 }}>10</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "4px" }}>Across all businesses</div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f3e8ff", border: "1px solid #e9d5ff", color: "#9333ea", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <ShieldCheck size={18} />
                  </div>
                </div>
              </div>

              {/* Card 2: System Roles */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>System Roles</div>
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginTop: "6px", lineHeight: 1.1 }}>7</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "4px" }}>Managed by MMS</div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#eff6ff", border: "1px solid #dbeafe", color: "#2563eb", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Lock size={18} />
                  </div>
                </div>
              </div>

              {/* Card 3: Custom Roles */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Custom Roles</div>
                    <div style={{ fontSize: "24px", fontWeight: 800, color: "#0f172a", marginTop: "6px", lineHeight: 1.1 }}>3</div>
                    <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "4px" }}>Created by your team</div>
                  </div>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#fefce8", border: "1px solid #fef08a", color: "#ca8a04", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    <Filter size={18} />
                  </div>
                </div>
              </div>
            </div>

            {/* Filter Bar Row */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "16px", padding: "4px 12px", width: "340px" }}>
                <Search size={13} color="#94a3b8" />
                <input type="text" placeholder="Search role by name or description..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {["All Types", "All Status", "All Businesses"].map((f, idx) => (
                  <div key={idx} style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "4px 12px", fontSize: "11px", display: "flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ fontWeight: 600, color: "#334155" }}>{f}</span>
                    <ChevronDown size={12} color="#64748b" />
                  </div>
                ))}
                <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                  <RefreshCw size={12} /> Reset
                </button>
              </div>
            </div>

            {/* All Roles Table Container */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              {/* Table Action Bar */}
              <div style={{ padding: "12px 18px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <b style={{ fontSize: "12.5px", color: "#0f172a" }}>All Roles</b>
                  <span style={{ background: "#f1f5f9", borderRadius: "10px", padding: "1px 6px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>10</span>
                </div>
                <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}>
                  <RefreshCw size={13} />
                </button>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                <thead>
                  <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700 }}>
                    <th style={{ padding: "10px 8px 10px 14px", width: "32px" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Role Name</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Description</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Users</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Permissions</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Business</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Status</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>Created</th>
                    <th style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Super Admin", isSystem: true, desc: "Full access to all modules, settings and s...", users: [{ label: "SL", bg: "#fce7f3", color: "#db2777" }], permText: "All", permPct: 100, biz: "All Businesses", status: "Active", created: "Jan 08, 2024" },
                    { name: "Operations Manager", isSystem: true, desc: "Oversees bookings, jobs, dispatch and fl...", users: [{ label: "LN", bg: "#fef3c7", color: "#d97706" }, { label: "IM", bg: "#e0f2fe", color: "#0284c7" }, { label: "OK", bg: "#f3e8ff", color: "#9333ea" }, { label: "+17", bg: "#f1f5f9", color: "#475569" }], permText: "39", permPct: 55, biz: "MMS Logistics", status: "Active", created: "Jan 08, 2024" },
                    { name: "Booking Manager", isSystem: true, desc: "Manages the full booking pipeline, custo...", users: [{ label: "ER", bg: "#f3e8ff", color: "#9333ea" }, { label: "GT", bg: "#e0f2fe", color: "#0284c7" }, { label: "BS", bg: "#fef3c7", color: "#d97706" }, { label: "+19", bg: "#f1f5f9", color: "#475569" }], permText: "19", permPct: 27, biz: "MMS Logistics", status: "Active", created: "Jan 15, 2024" },
                    { name: "Dispatcher", isSystem: true, desc: "Assigns jobs, builds runsheets and publi...", users: [{ label: "RL", bg: "#e0f2fe", color: "#0284c7" }, { label: "NT", bg: "#f3e8ff", color: "#9333ea" }, { label: "OP", bg: "#dcfce7", color: "#15803d" }, { label: "+14", bg: "#f1f5f9", color: "#475569" }], permText: "14", permPct: 20, biz: "MMS Logistics", status: "Active", created: "Feb 02, 2024" },
                    { name: "Driver Manager", isSystem: true, desc: "Maintains driver records, vehicles and fle...", users: [{ label: "JK", bg: "#e0f2fe", color: "#0284c7" }, { label: "CH", bg: "#fef3c7", color: "#d97706" }, { label: "HC", bg: "#dcfce7", color: "#15803d" }, { label: "+21", bg: "#f1f5f9", color: "#475569" }], permText: "17", permPct: 24, biz: "MMS Freight", status: "Active", created: "Feb 02, 2024" },
                    { name: "Customer Support", isSystem: true, desc: "Handles customer profiles, booking quer...", users: [{ label: "AP", bg: "#fce7f3", color: "#db2777" }, { label: "NM", bg: "#fef3c7", color: "#d97706" }, { label: "OH", bg: "#e0f2fe", color: "#0284c7" }, { label: "+15", bg: "#f1f5f9", color: "#475569" }], permText: "14", permPct: 20, biz: "All Businesses", status: "Active", created: "Mar 11, 2024" },
                    { name: "Finance", isSystem: true, desc: "Billing, payments, invoicing and financial ...", users: [{ label: "LK", bg: "#dcfce7", color: "#15803d" }, { label: "ER", bg: "#f3e8ff", color: "#9333ea" }, { label: "SS", bg: "#fef3c7", color: "#d97706" }, { label: "+8", bg: "#f1f5f9", color: "#475569" }], permText: "16", permPct: 23, biz: "All Businesses", status: "Active", created: "Mar 11, 2024" },
                    { name: "Warehouse Coordinator", isSystem: false, desc: "Coordinates warehouse runsheets and s...", users: [{ label: "HD", bg: "#e0f2fe", color: "#0284c7" }, { label: "LB", bg: "#dcfce7", color: "#15803d" }, { label: "IA", bg: "#fef3c7", color: "#d97706" }, { label: "+3", bg: "#f1f5f9", color: "#475569" }], permText: "8", permPct: 11, biz: "MMS Storage", status: "Active", created: "Jun 20, 2025" },
                    { name: "Fleet Supervisor", isSystem: false, desc: "Draft role for regional fleet supervision · ...", users: [{ label: "UT", bg: "#e0f2fe", color: "#0284c7" }, { label: "NV", bg: "#f3e8ff", color: "#9333ea" }, { label: "DI", bg: "#fef3c7", color: "#d97706" }], permText: "5", permPct: 7, biz: "MMS Freight", status: "Inactive", created: "Oct 02, 2025" },
                  ].map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "10px 8px 10px 14px" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{ width: "30px", height: "30px", borderRadius: "10px", background: row.isSystem ? "#fef2f2" : "#fefce8", border: row.isSystem ? "1px solid #fee2e2" : "1px solid #fef08a", display: "grid", placeItems: "center", flexShrink: 0 }}>
                            <ShieldCheck size={16} color={row.isSystem ? "#ef4444" : "#d97706"} />
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "11.5px" }}>{row.name}</div>
                            <div style={{ fontSize: "8.5px", color: row.isSystem ? "#ef4444" : "#d97706", fontWeight: 800, textTransform: "uppercase" }}>
                              {row.isSystem ? "SYSTEM" : "CUSTOM"}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.desc}</td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center" }}>
                          {row.users.map((u, i) => (
                            <div
                              key={i}
                              style={{
                                width: "20px",
                                height: "20px",
                                borderRadius: "50%",
                                background: u.bg,
                                color: u.color,
                                fontSize: "8.5px",
                                fontWeight: 800,
                                display: "grid",
                                placeItems: "center",
                                marginLeft: i === 0 ? 0 : "-4px",
                                border: "1px solid #ffffff",
                              }}
                            >
                              {u.label}
                            </div>
                          ))}
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                          <b style={{ fontSize: "11px", color: "#0f172a" }}>{row.permText}</b>
                          <div style={{ width: "48px", height: "4px", background: "#e2e8f0", borderRadius: "2px", overflow: "hidden" }}>
                            <div style={{ width: `${row.permPct}%`, height: "100%", background: "#ef4444" }} />
                          </div>
                          <span style={{ fontSize: "9.5px", color: "#94a3b8" }}>{row.permPct}%</span>
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px", color: "#334155", fontWeight: 600, whiteSpace: "nowrap" }}>{row.biz}</td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        {row.status === "Active" ? (
                          <span style={{ background: "#ecfdf5", border: "1px solid #d1fae5", borderRadius: "9999px", padding: "3px 10px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
                            <span style={{ fontSize: "11px", fontWeight: 600, color: "#047857" }}>Active</span>
                          </span>
                        ) : (
                          <span style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "9999px", padding: "3px 10px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#94a3b8", display: "inline-block" }} />
                            <span style={{ fontSize: "11px", fontWeight: 600, color: "#64748b" }}>Inactive</span>
                          </span>
                        )}
                      </td>
                      <td style={{ padding: "10px 8px", color: "#64748b", whiteSpace: "nowrap" }}>{row.created}</td>
                      <td style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><Eye size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><Edit3 size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><Copy size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "flex", alignItems: "center" }}><MoreVertical size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Footer (Exact Match User Screenshots 2 & 4) */}
              <div style={{ padding: "12px 18px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                <div>Showing <b style={{ color: "#0f172a" }}>1–10</b> of <b style={{ color: "#0f172a" }}>10</b> roles</div>
                <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span>Rows per page</span>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 10px", width: "54px", height: "28px", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#ffffff" }}>
                      <ChevronDown size={12} color="#94a3b8" />
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button type="button" style={{ border: 0, background: "transparent", color: "#cbd5e1", cursor: "pointer", display: "flex", alignItems: "center" }}>
                      <ChevronLeft size={14} />
                    </button>
                    <span style={{ width: "28px", height: "28px", borderRadius: "8px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "12px", display: "grid", placeItems: "center" }}>
                      1
                    </span>
                    <button type="button" style={{ border: 0, background: "transparent", color: "#cbd5e1", cursor: "pointer", display: "flex", alignItems: "center" }}>
                      <ChevronRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* TAB 5: PERMISSIONS VIEW (Exact Match Screenshot 3) */}
        {/* ========================================================================= */}
        {activeTab === "permissions" && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* Subheader Intro */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Permissions</h2>
                <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Create and manage granular system permissions for modules, sub-modules and fields.</p>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}>
                  <Download size={13} /> Export
                </button>
                <button type="button" onClick={() => setIsPermissionDrawerOpen(true)} style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                  <Plus size={14} /> Add Permission
                </button>
              </div>
            </div>

            {/* 4 KPI Stat Cards Grid (Exact Match User Screenshot) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              {/* Card 1: TOTAL PERMISSIONS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#fef2f2", border: "1px solid #fee2e2", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <ShieldCheck size={16} color="#ef4444" />
                </div>
                <div>
                  <div style={{ fontSize: "9px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.4px", textTransform: "uppercase" }}>TOTAL PERMISSIONS</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", lineHeight: 1.1, marginTop: "2px" }}>0</div>
                  <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "2px" }}>across - modules</div>
                </div>
              </div>

              {/* Card 2: ACTIVE PERMISSIONS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f0fdf4", border: "1px solid #dcfce7", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Check size={16} color="#16a34a" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: "9px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.4px", textTransform: "uppercase" }}>ACTIVE PERMISSIONS</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", lineHeight: 1.1, marginTop: "2px" }}>0</div>
                  <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "2px" }}>- currently inactive</div>
                </div>
              </div>

              {/* Card 3: INACTIVE PERMISSIONS */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#fef2f2", border: "1px solid #fee2e2", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <X size={16} color="#dc2626" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: "9px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.4px", textTransform: "uppercase" }}>INACTIVE PERMISSIONS</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", lineHeight: 1.1, marginTop: "2px" }}>0</div>
                  <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "2px" }}>0 of - defined modules</div>
                </div>
              </div>

              {/* Card 4: MODULES */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#fefce8", border: "1px solid #fef08a", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <Package size={16} color="#ca8a04" />
                </div>
                <div>
                  <div style={{ fontSize: "9px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.4px", textTransform: "uppercase" }}>MODULES</div>
                  <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", lineHeight: 1.1, marginTop: "2px" }}>0</div>
                  <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "2px" }}>- of all permissions</div>
                </div>
              </div>
            </div>

            {/* Filter Bar Row */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "16px", padding: "4px 12px", width: "320px" }}>
                <Search size={13} color="#94a3b8" />
                <input type="text" placeholder="Name, slug, module, sub-module or field..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }} />
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                {["All Module", "Sub-module", "Permission Level", "Status"].map((f, idx) => (
                  <div key={idx} style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "4px 12px", fontSize: "11px", display: "flex", alignItems: "center", gap: "4px" }}>
                    <span style={{ fontWeight: 600, color: "#334155" }}>{f}</span>
                    <ChevronDown size={12} color="#64748b" />
                  </div>
                ))}
                <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                  <RefreshCw size={12} /> Reset
                </button>
              </div>
            </div>

            {/* All Permissions Table Container (Empty State exact match Screenshot 3) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              {/* Table Action Bar */}
              <div style={{ padding: "12px 18px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <b style={{ fontSize: "12.5px", color: "#0f172a" }}>All Permissions</b>
                  <span style={{ background: "#f1f5f9", borderRadius: "10px", padding: "1px 6px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>0</span>
                </div>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                <thead>
                  <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>
                    <th style={{ padding: "10px 8px 10px 14px", width: "32px" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>PERMISSION NAME</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>SLUG</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>MODULE</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>SUB-MODULE</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>FIELD</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>LEVEL</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>ROLES</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>STATUS</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>CREATED</th>
                    <th style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Empty rows state */}
                </tbody>
              </table>

              {/* Pagination Footer (Exact Match User Screenshot 2) */}
              <div style={{ padding: "10px 16px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span>Rows per page</span>
                  <div style={{ width: "44px", height: "24px", border: "1px solid #cbd5e1", borderRadius: "8px", background: "#ffffff" }} />
                </div>
              </div>
            </div>
          </main>
        )}
      </div>

      {/* ========================================================================= */}
      {/* CREATE PERMISSION SIDE DRAWER MODAL (Exact Match User Screenshots 1 & 2) */}
      {/* 2-Second Animation on Both Open and Close */}
      {/* ========================================================================= */}
      {/* Dim Backdrop with 1s Fade Animation */}
      <div
        onClick={() => setIsPermissionDrawerOpen(false)}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: "rgba(15, 23, 42, 0.45)",
          backdropFilter: "blur(2px)",
          zIndex: 99998,
          opacity: isPermissionDrawerOpen ? 1 : 0,
          visibility: isPermissionDrawerOpen ? "visible" : "hidden",
          transition: "opacity 1s cubic-bezier(0.16, 1, 0.3, 1), visibility 1s cubic-bezier(0.16, 1, 0.3, 1)",
          pointerEvents: isPermissionDrawerOpen ? "auto" : "none",
        }}
      />

      {/* Right-Side Drawer Panel with 1s Slide Animation */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "440px",
          maxWidth: "100vw",
          background: "#ffffff",
          boxShadow: isPermissionDrawerOpen ? "-8px 0 30px rgba(0,0,0,0.15)" : "none",
          visibility: isPermissionDrawerOpen ? "visible" : "hidden",
          pointerEvents: isPermissionDrawerOpen ? "auto" : "none",
          zIndex: 99999,
          display: "flex",
          flexDirection: "column",
          transform: isPermissionDrawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1), visibility 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Drawer Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#fef2f2", color: "#ef4444", display: "grid", placeItems: "center", flexShrink: 0 }}>
              <UserPlus size={18} />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Create Permission</h3>
              <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Manage permission details and view its usage</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsPermissionDrawerOpen(false)}
            style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", padding: "4px" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Form Body (Scrollable) */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Permission Name */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Permission Name <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <input
              type="text"
              placeholder="e.g. View Leads"
              style={{
                width: "100%",
                padding: "9px 12px",
                border: "1px solid #fca5a5",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#0f172a",
                outline: "none",
                background: "#ffffff",
                boxShadow: "0 0 0 2px rgba(239,68,68,0.08)",
              }}
            />
          </div>

          {/* Slug */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Slug
            </label>
            <input
              type="text"
              placeholder="Auto-generated from name if left blank"
              style={{
                width: "100%",
                padding: "9px 12px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#0f172a",
                outline: "none",
                background: "#ffffff",
              }}
            />
          </div>

          {/* Module */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Module
            </label>
            <div style={{ position: "relative" }}>
              <select
                defaultValue=""
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#94a3b8",
                  appearance: "none",
                  background: "#ffffff",
                  outline: "none",
                }}
              >
                <option value="" disabled>e.g. lead, deal, user</option>
                <option value="lead">Lead</option>
                <option value="deal">Deal</option>
                <option value="user">User</option>
                <option value="booking">Booking</option>
              </select>
              <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
            </div>
          </div>

          {/* Sub-module */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Sub-module
            </label>
            <div style={{ position: "relative" }}>
              <select
                defaultValue=""
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#94a3b8",
                  appearance: "none",
                  background: "#ffffff",
                  outline: "none",
                }}
              >
                <option value="" disabled>e.g. lead, deal, user</option>
                <option value="lead">Lead</option>
                <option value="deal">Deal</option>
                <option value="user">User</option>
              </select>
              <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
            </div>
          </div>

          {/* Fields */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Fields
            </label>
            <div style={{ position: "relative" }}>
              <select
                defaultValue=""
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#94a3b8",
                  appearance: "none",
                  background: "#ffffff",
                  outline: "none",
                }}
              >
                <option value="" disabled>e.g. lead, deal, user</option>
                <option value="lead">Lead</option>
                <option value="deal">Deal</option>
                <option value="user">User</option>
              </select>
              <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
            </div>
          </div>

          {/* Description */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Description
            </label>
            <textarea
              placeholder="What does this permission allow?"
              rows={4}
              style={{
                width: "100%",
                padding: "9px 12px",
                border: "1px solid #cbd5e1",
                borderRadius: "8px",
                fontSize: "12px",
                color: "#0f172a",
                outline: "none",
                background: "#ffffff",
                resize: "none",
                fontFamily: "inherit",
              }}
            />
          </div>

          {/* Status */}
          <div>
            <label style={{ display: "block", fontSize: "11.5px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
              Status
            </label>
            <div style={{ position: "relative" }}>
              <select
                defaultValue="Active"
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  border: "1px solid #cbd5e1",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "#0f172a",
                  fontWeight: 600,
                  appearance: "none",
                  background: "#ffffff",
                  outline: "none",
                }}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
              <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid #f1f5f9", background: "#ffffff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "11px", color: "#ef4444" }}>* Required fields</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={() => setIsPermissionDrawerOpen(false)}
              style={{
                border: "1px solid #cbd5e1",
                background: "#ffffff",
                borderRadius: "8px",
                padding: "8px 16px",
                fontSize: "12px",
                fontWeight: 600,
                color: "#334155",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setIsPermissionDrawerOpen(false)}
              style={{
                border: 0,
                background: "#F33431",
                color: "#ffffff",
                borderRadius: "8px",
                padding: "8px 18px",
                fontSize: "12px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 8px rgba(243, 52, 49, 0.3)",
              }}
            >
              Create Permission
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CREATE ROLE SIDE DRAWER MODAL (Exact Match User Screenshots 1, 2, 3) */}
      {/* ========================================================================= */}
      {/* Backdrop */}
      <div
        onClick={() => setIsRoleDrawerOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(15, 23, 42, 0.4)",
          backdropFilter: "blur(2px)",
          zIndex: 999,
          opacity: isRoleDrawerOpen ? 1 : 0,
          pointerEvents: isRoleDrawerOpen ? "auto" : "none",
          transition: "opacity 1s ease",
        }}
      />

      {/* Drawer Container (1s Slide in/out animation) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "480px",
          maxWidth: "100vw",
          background: "#ffffff",
          zIndex: 1000,
          boxShadow: isRoleDrawerOpen ? "-8px 0 24px rgba(0,0,0,0.12)" : "none",
          visibility: isRoleDrawerOpen ? "visible" : "hidden",
          pointerEvents: isRoleDrawerOpen ? "auto" : "none",
          display: "flex",
          flexDirection: "column",
          transform: isRoleDrawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1), visibility 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Drawer Header */}
        <div style={{ padding: "18px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#fef2f2", border: "1px solid #fee2e2", display: "grid", placeItems: "center" }}>
              <ShieldCheck size={18} color="#ef4444" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 800, color: "#0f172a" }}>Create Role</h3>
              <p style={{ margin: "2px 0 0", fontSize: "10.5px", color: "#64748b" }}>Configure role permissions.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsRoleDrawerOpen(false)}
            style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", padding: "4px", display: "grid", placeItems: "center" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Scrollable Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* SECTION 1: Role Information */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                1
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Role Information</b>
            </div>

            {/* Field: Role Name */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Role Name <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Fleet Supervisor"
                style={{
                  width: "100%",
                  border: "1.5px solid #f87171",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "11.5px",
                  color: "#0f172a",
                  outline: "none",
                  boxShadow: "0 0 0 2px rgba(248,113,113,0.15)",
                }}
              />
            </div>

            {/* Field: Description */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Description
              </label>
              <textarea
                rows={2}
                placeholder="What is this role responsible for?"
                style={{
                  width: "100%",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "11.5px",
                  color: "#0f172a",
                  outline: "none",
                  resize: "vertical",
                  fontFamily: "inherit",
                }}
              />
            </div>

            {/* Field: Business */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Business
              </label>
              <div style={{ position: "relative" }}>
                <select
                  defaultValue=""
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "11.5px",
                    color: "#0f172a",
                    background: "#ffffff",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none",
                  }}
                >
                  <option value="" disabled>Select business</option>
                  <option value="All Businesses">All Businesses</option>
                  <option value="MMS Logistics">MMS Logistics</option>
                  <option value="MMS Freight">MMS Freight</option>
                  <option value="MMS Storage">MMS Storage</option>
                </select>
                <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
              </div>
            </div>
          </div>

          {/* SECTION 2: Permission Builder */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                2
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Permission Builder</b>
            </div>

            {/* Action control bar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2px" }}>
              <span style={{ background: "#fef2f2", color: "#ef4444", borderRadius: "12px", padding: "3px 10px", fontSize: "10px", fontWeight: 700 }}>
                {selectedPermissions.length} Permissions Selected
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setSelectedPermissions([])}
                  style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const allKeys = [
                      "Dashboard:View Dashboard",
                      "Bookings:View", "Bookings:Create", "Bookings:Edit", "Bookings:Delete", "Bookings:Assign", "Bookings:Import", "Bookings:Export", "Bookings:Approve",
                      "Customers:View", "Customers:Create", "Customers:Edit", "Customers:Delete", "Customers:Export",
                      "Pre-Bookings:View", "Pre-Bookings:Create", "Pre-Bookings:Edit", "Pre-Bookings:Delete", "Pre-Bookings:Confirm", "Pre-Bookings:Export",
                      "Jobs:View", "Jobs:Create", "Jobs:Edit", "Jobs:Delete", "Jobs:Assign", "Jobs:Export",
                      "Drivers:View", "Drivers:Create", "Drivers:Edit", "Drivers:Delete", "Drivers:Assign",
                      "Vehicles:View", "Vehicles:Create", "Vehicles:Edit", "Vehicles:Delete",
                      "Capacity Management:View", "Capacity Management:Edit", "Capacity Management:Export",
                      "Scheduling:View", "Scheduling:Create", "Scheduling:Edit", "Scheduling:Delete",
                      "Runsheets:View", "Runsheets:Create", "Runsheets:Edit", "Runsheets:Delete", "Runsheets:Export",
                      "Invoices:View", "Invoices:Create", "Invoices:Edit", "Invoices:Delete", "Invoices:Send", "Invoices:Export",
                      "Payments:View", "Payments:Create", "Payments:Refund", "Payments:Export",
                      "Reports:View", "Reports:Generate", "Reports:Export",
                      "Notifications:View", "Notifications:Send", "Notifications:Manage",
                      "Settings:View", "Settings:Edit", "Settings:Manage",
                      "API:View", "API:Generate Key", "API:Manage",
                      "Audit Logs:View", "Audit Logs:Export",
                    ];
                    setSelectedPermissions(allKeys);
                  }}
                  style={{
                    border: "1px solid #fecaca",
                    background: "#ffffff",
                    color: "#ef4444",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    fontSize: "10.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Check size={12} strokeWidth={2.5} /> Grant All Permissions
                </button>
              </div>
            </div>

            {/* Search permissions bar */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px" }}>
              <Search size={13} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search permissions..."
                style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }}
              />
            </div>

            {/* 17 Permission Category Modules (Exact Match Screenshots 1, 2, 3) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
              {[
                { name: "Dashboard", count: 1, Icon: Home, permissions: ["View Dashboard"] },
                { name: "Bookings", count: 8, Icon: Calendar, permissions: ["View", "Create", "Edit", "Delete", "Assign", "Import", "Export", "Approve"] },
                { name: "Customers", count: 5, Icon: Users, permissions: ["View", "Create", "Edit", "Delete", "Export"] },
                { name: "Pre-Bookings", count: 6, Icon: Clock, permissions: ["View", "Create", "Edit", "Delete", "Confirm", "Export"] },
                { name: "Jobs", count: 6, Icon: Box, permissions: ["View", "Create", "Edit", "Delete", "Assign", "Export"] },
                { name: "Drivers", count: 5, Icon: DriversBadgeIcon, permissions: ["View", "Create", "Edit", "Delete", "Assign"] },
                { name: "Vehicles", count: 4, Icon: Truck, permissions: ["View", "Create", "Edit", "Delete"] },
                { name: "Capacity Management", count: 3, Icon: BarChartPillsIcon, permissions: ["View", "Edit", "Export"] },
                { name: "Scheduling", count: 4, Icon: Calendar, permissions: ["View", "Create", "Edit", "Delete"] },
                { name: "Runsheets", count: 5, Icon: FileText, permissions: ["View", "Create", "Edit", "Delete", "Export"] },
                { name: "Invoices", count: 6, Icon: FileText, permissions: ["View", "Create", "Edit", "Delete", "Send", "Export"] },
                { name: "Payments", count: 4, Icon: PaymentCardIcon, permissions: ["View", "Create", "Refund", "Export"] },
                { name: "Reports", count: 3, Icon: BarChartPillsIcon, permissions: ["View", "Generate", "Export"] },
                { name: "Notifications", count: 3, Icon: Bell, permissions: ["View", "Send", "Manage"] },
                { name: "Settings", count: 3, Icon: Settings, permissions: ["View", "Edit", "Manage"] },
                { name: "API", count: 3, Icon: Code, permissions: ["View", "Generate Key", "Manage"] },
                { name: "Audit Logs", count: 2, Icon: List, permissions: ["View", "Export"] },
              ].map((m, idx) => {
                const isExpanded = !!expandedModules[m.name];
                const moduleKeys = m.permissions.map(p => `${m.name}:${p}`);
                const allModuleSelected = moduleKeys.every(k => selectedPermissions.includes(k));

                return (
                  <div key={idx} style={{ border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden", background: "#ffffff" }}>
                    {/* Module Accordion Header */}
                    <div
                      onClick={() => setExpandedModules(prev => ({ ...prev, [m.name]: !prev[m.name] }))}
                      style={{
                        padding: "10px 14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                        background: isExpanded ? "#fafbfc" : "#ffffff",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {isExpanded ? (
                          <ChevronDown size={13} color="#94a3b8" />
                        ) : (
                          <ChevronRight size={13} color="#94a3b8" />
                        )}
                        <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#f8fafc", display: "grid", placeItems: "center", color: "#64748b" }}>
                          <m.Icon size={14} />
                        </div>
                        <b style={{ fontSize: "12px", color: "#0f172a" }}>{m.name}</b>
                        <span style={{ fontSize: "10px", color: "#94a3b8" }}>({m.count} {m.count === 1 ? "permission" : "permissions"})</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={allModuleSelected}
                        onChange={(e) => {
                          e.stopPropagation();
                          if (allModuleSelected) {
                            setSelectedPermissions(prev => prev.filter(k => !moduleKeys.includes(k)));
                          } else {
                            setSelectedPermissions(prev => Array.from(new Set([...prev, ...moduleKeys])));
                          }
                        }}
                        style={{ borderRadius: "3px", cursor: "pointer" }}
                      />
                    </div>

                    {/* Module Accordion Body */}
                    {isExpanded && (
                      <div style={{ padding: "12px 14px", borderTop: "1px solid #f1f5f9", background: "#ffffff" }}>
                        {m.name === "Dashboard" ? (
                          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11.5px", color: "#334155", cursor: "pointer" }}>
                            <input
                              type="checkbox"
                              checked={selectedPermissions.includes("Dashboard:View Dashboard")}
                              onChange={() => {
                                const key = "Dashboard:View Dashboard";
                                setSelectedPermissions(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
                              }}
                              style={{ borderRadius: "3px" }}
                            />
                            <span>View Dashboard</span>
                          </label>
                        ) : (
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
                            {m.permissions.map((p, pIdx) => {
                              const key = `${m.name}:${p}`;
                              const isChecked = selectedPermissions.includes(key);
                              return (
                                <label key={pIdx} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11.5px", color: "#334155", cursor: "pointer" }}>
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      setSelectedPermissions(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
                                    }}
                                    style={{ borderRadius: "3px" }}
                                  />
                                  <span>{p}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div style={{ padding: "14px 24px", borderTop: "1px solid #f1f5f9", background: "#ffffff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>* Required fields</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={() => setIsRoleDrawerOpen(false)}
              style={{
                border: "1px solid #cbd5e1",
                background: "#ffffff",
                borderRadius: "6px",
                padding: "6px 14px",
                fontSize: "11.5px",
                fontWeight: 600,
                color: "#334155",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setIsRoleDrawerOpen(false)}
              style={{
                border: 0,
                background: "#F33431",
                color: "#ffffff",
                borderRadius: "6px",
                padding: "6px 16px",
                fontSize: "11.5px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)",
              }}
            >
              Create Role
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* CREATE USER SIDE DRAWER MODAL (Exact Match User Screenshots 1, 2, 3, 4) */}
      {/* ========================================================================= */}
      {/* Backdrop */}
      <div
        onClick={() => setIsUserDrawerOpen(false)}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(15, 23, 42, 0.4)",
          backdropFilter: "blur(2px)",
          zIndex: 999,
          opacity: isUserDrawerOpen ? 1 : 0,
          pointerEvents: isUserDrawerOpen ? "auto" : "none",
          transition: "opacity 1s ease",
        }}
      />

      {/* Drawer Container (1s Slide in/out animation) */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "480px",
          maxWidth: "100vw",
          background: "#ffffff",
          zIndex: 1000,
          boxShadow: isUserDrawerOpen ? "-8px 0 24px rgba(0,0,0,0.12)" : "none",
          visibility: isUserDrawerOpen ? "visible" : "hidden",
          pointerEvents: isUserDrawerOpen ? "auto" : "none",
          display: "flex",
          flexDirection: "column",
          transform: isUserDrawerOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 1s cubic-bezier(0.16, 1, 0.3, 1), visibility 1s cubic-bezier(0.16, 1, 0.3, 1)",
        }}
      >
        {/* Drawer Header */}
        <div style={{ padding: "18px 24px", borderBottom: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "10px", background: "#fef2f2", border: "1px solid #fee2e2", display: "grid", placeItems: "center" }}>
              <UserPlus size={18} color="#ef4444" />
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 800, color: "#0f172a" }}>Create User</h3>
              <p style={{ margin: "2px 0 0", fontSize: "10.5px", color: "#64748b" }}>Create a new system user.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setIsUserDrawerOpen(false)}
            style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", padding: "4px", display: "grid", placeItems: "center" }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Drawer Scrollable Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* SECTION 1: Basic Information */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                1
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Basic Information</b>
            </div>

            {/* Field: First Name & Last Name (2 columns) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                  First Name <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amelia"
                  style={{
                    width: "100%",
                    border: "1.5px solid #f87171",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "11.5px",
                    color: "#0f172a",
                    outline: "none",
                    boxShadow: "0 0 0 2px rgba(248,113,113,0.15)",
                  }}
                />
              </div>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                  Last Name <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Carter"
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "11.5px",
                    color: "#0f172a",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            {/* Field: Email */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Email <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <input
                type="email"
                placeholder="name@movemystuff.com"
                style={{
                  width: "100%",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "11.5px",
                  color: "#0f172a",
                  outline: "none",
                }}
              />
            </div>

            {/* Field: Phone */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Phone
              </label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                style={{
                  width: "100%",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  fontSize: "11.5px",
                  color: "#0f172a",
                  outline: "none",
                }}
              />
            </div>

            {/* Field: Profile Photo */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Profile Photo
              </label>
              <div
                style={{
                  border: "1.5px dashed #cbd5e1",
                  borderRadius: "14px",
                  padding: "14px 18px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#ffffff",
                  cursor: "pointer",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "#f1f5f9", display: "grid", placeItems: "center" }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M6 20v-1a6 6 0 0 1 12 0v1" />
                    </svg>
                  </div>
                  <div>
                    <div style={{ fontSize: "12.5px", fontWeight: 700, color: "#0f172a" }}>Click to upload a photo</div>
                    <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 500, marginTop: "2px" }}>PNG or JPG · max 2 MB</div>
                  </div>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="18" rx="4" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
            </div>
          </div>

          {/* SECTION 2: Employment */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                2
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Employment</b>
            </div>

            {/* Field: Business */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Business <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <select
                  defaultValue=""
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "11.5px",
                    color: "#0f172a",
                    background: "#ffffff",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none",
                  }}
                >
                  <option value="" disabled>Select business</option>
                  <option value="MMS Commercial">MMS Commercial</option>
                  <option value="MMS Logistics">MMS Logistics</option>
                  <option value="MMS Storage">MMS Storage</option>
                  <option value="MMS Freight">MMS Freight</option>
                </select>
                <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
              </div>
            </div>

            {/* Field: Pickup Zone & Dropoff Zone (2 columns) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                  Pickup Zone
                </label>
                <div style={{ position: "relative" }}>
                  <select
                    defaultValue=""
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "11.5px",
                      color: "#0f172a",
                      background: "#ffffff",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                    }}
                  >
                    <option value="" disabled>Select zone</option>
                    <option value="North Zone">North Zone</option>
                    <option value="South Zone">South Zone</option>
                    <option value="West Zone">West Zone</option>
                    <option value="East Zone">East Zone</option>
                  </select>
                  <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                  Dropoff Zone
                </label>
                <div style={{ position: "relative" }}>
                  <select
                    defaultValue=""
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "11.5px",
                      color: "#0f172a",
                      background: "#ffffff",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                    }}
                  >
                    <option value="" disabled>Select zone</option>
                    <option value="North Zone">North Zone</option>
                    <option value="South Zone">South Zone</option>
                    <option value="West Zone">West Zone</option>
                    <option value="East Zone">East Zone</option>
                  </select>
                  <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                </div>
              </div>
            </div>

            {/* Field: Pickup State & Dropoff State (2 columns) */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                  Pickup State
                </label>
                <div style={{ position: "relative" }}>
                  <select
                    defaultValue=""
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "11.5px",
                      color: "#0f172a",
                      background: "#ffffff",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                    }}
                  >
                    <option value="" disabled>Select state</option>
                    <option value="NSW">NSW</option>
                    <option value="VIC">VIC</option>
                    <option value="QLD">QLD</option>
                    <option value="WA">WA</option>
                    <option value="SA">SA</option>
                  </select>
                  <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                </div>
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                  Dropoff State
                </label>
                <div style={{ position: "relative" }}>
                  <select
                    defaultValue=""
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "11.5px",
                      color: "#0f172a",
                      background: "#ffffff",
                      outline: "none",
                      cursor: "pointer",
                      appearance: "none",
                    }}
                  >
                    <option value="" disabled>Select state</option>
                    <option value="NSW">NSW</option>
                    <option value="VIC">VIC</option>
                    <option value="QLD">QLD</option>
                    <option value="WA">WA</option>
                    <option value="SA">SA</option>
                  </select>
                  <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                </div>
              </div>
            </div>
          </div>

          {/* SECTION 3: Role & Access */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                3
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Role & Access</b>
            </div>

            {/* Field: Primary Role */}
            <div>
              <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>
                Primary Role <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <div style={{ position: "relative" }}>
                <select
                  defaultValue=""
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "11.5px",
                    color: "#0f172a",
                    background: "#ffffff",
                    outline: "none",
                    cursor: "pointer",
                    appearance: "none",
                  }}
                >
                  <option value="" disabled>Select primary role</option>
                  <option value="Driver Manager">Driver Manager</option>
                  <option value="Booking Manager">Booking Manager</option>
                  <option value="Operations Manager">Operations Manager</option>
                  <option value="Onboarding Specialist">Onboarding Specialist</option>
                  <option value="Finance">Finance</option>
                  <option value="Super Admin">Super Admin</option>
                </select>
                <ChevronDown size={14} color="#64748b" style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
              </div>
            </div>

            {/* Switch 1: Require MFA */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0" }}>
              <div>
                <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>Require MFA</div>
                <div style={{ fontSize: "10px", color: "#94a3b8" }}>Multi-factor authentication at sign-in.</div>
              </div>
              <div
                onClick={() => setMfaEnabled(!mfaEnabled)}
                style={{
                  width: "36px",
                  height: "20px",
                  borderRadius: "10px",
                  background: mfaEnabled ? "#ef4444" : "#cbd5e1",
                  position: "relative",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              >
                <div
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    position: "absolute",
                    top: "2px",
                    left: mfaEnabled ? "18px" : "2px",
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
            </div>

            {/* Switch 2: Can Login */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0" }}>
              <div>
                <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>Can Login</div>
                <div style={{ fontSize: "10px", color: "#94a3b8" }}>Allow portal access for this user.</div>
              </div>
              <div
                onClick={() => setCanLoginEnabled(!canLoginEnabled)}
                style={{
                  width: "36px",
                  height: "20px",
                  borderRadius: "10px",
                  background: canLoginEnabled ? "#ef4444" : "#cbd5e1",
                  position: "relative",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              >
                <div
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    position: "absolute",
                    top: "2px",
                    left: canLoginEnabled ? "18px" : "2px",
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
            </div>

            {/* Switch 3: Email Notifications */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0" }}>
              <div>
                <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>Email Notifications</div>
                <div style={{ fontSize: "10px", color: "#94a3b8" }}>Receive job & booking alerts by email.</div>
              </div>
              <div
                onClick={() => setEmailNotifEnabled(!emailNotifEnabled)}
                style={{
                  width: "36px",
                  height: "20px",
                  borderRadius: "10px",
                  background: emailNotifEnabled ? "#ef4444" : "#cbd5e1",
                  position: "relative",
                  cursor: "pointer",
                  transition: "background 0.2s",
                }}
              >
                <div
                  style={{
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: "#ffffff",
                    position: "absolute",
                    top: "2px",
                    left: emailNotifEnabled ? "18px" : "2px",
                    transition: "left 0.2s",
                    boxShadow: "0 1px 3px rgba(0,0,0,0.2)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* SECTION 4: Password */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                4
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Password</b>
            </div>

            {/* Option 1: Generate Password */}
            <div
              onClick={() => setPasswordOption("generate")}
              style={{
                border: passwordOption === "generate" ? "1.5px solid #f87171" : "1px solid #e2e8f0",
                borderRadius: "10px",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                background: "#ffffff",
              }}
            >
              <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: passwordOption === "generate" ? "2px solid #ef4444" : "1.5px solid #cbd5e1", display: "grid", placeItems: "center", flexShrink: 0 }}>
                {passwordOption === "generate" && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444" }} />}
              </div>
              <Zap size={14} color={passwordOption === "generate" ? "#ef4444" : "#64748b"} />
              <div>
                <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>Generate Password</div>
                <div style={{ fontSize: "10px", color: "#94a3b8" }}>Auto-generate a strong, secure password.</div>
              </div>
            </div>

            {/* Option 2: Send Invite Email (Selected default) */}
            <div
              onClick={() => setPasswordOption("invite")}
              style={{
                border: passwordOption === "invite" ? "1.5px solid #f87171" : "1px solid #e2e8f0",
                borderRadius: "10px",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                background: "#ffffff",
                boxShadow: passwordOption === "invite" ? "0 0 0 1px rgba(248,113,113,0.15)" : "none",
              }}
            >
              <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: passwordOption === "invite" ? "2px solid #ef4444" : "1.5px solid #cbd5e1", display: "grid", placeItems: "center", flexShrink: 0 }}>
                {passwordOption === "invite" && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444" }} />}
              </div>
              <Mail size={14} color={passwordOption === "invite" ? "#ef4444" : "#64748b"} />
              <div>
                <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>Send Invite Email</div>
                <div style={{ fontSize: "10px", color: "#94a3b8" }}>User sets their own password via invite link.</div>
              </div>
            </div>

            {/* Option 3: Manually Enter Password */}
            <div
              onClick={() => setPasswordOption("manual")}
              style={{
                border: passwordOption === "manual" ? "1.5px solid #f87171" : "1px solid #e2e8f0",
                borderRadius: "10px",
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                cursor: "pointer",
                background: "#ffffff",
              }}
            >
              <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: passwordOption === "manual" ? "2px solid #ef4444" : "1.5px solid #cbd5e1", display: "grid", placeItems: "center", flexShrink: 0 }}>
                {passwordOption === "manual" && <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444" }} />}
              </div>
              <Key size={14} color={passwordOption === "manual" ? "#ef4444" : "#64748b"} />
              <div>
                <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>Manually Enter Password</div>
                <div style={{ fontSize: "10px", color: "#94a3b8" }}>Type a password and share it securely.</div>
              </div>
            </div>
          </div>

          {/* SECTION 5: Permission Builder */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                5
              </span>
              <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Permission Builder</b>
            </div>

            {/* Action control bar */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "2px" }}>
              <span style={{ background: "#fef2f2", color: "#ef4444", borderRadius: "12px", padding: "3px 10px", fontSize: "10px", fontWeight: 700 }}>
                {selectedPermissions.length} Permissions Selected
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setSelectedPermissions([])}
                  style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const allKeys = [
                      "Dashboard:View Dashboard",
                      "Bookings:View", "Bookings:Create", "Bookings:Edit", "Bookings:Delete", "Bookings:Assign", "Bookings:Import", "Bookings:Export", "Bookings:Approve",
                      "Customers:View", "Customers:Create", "Customers:Edit", "Customers:Delete", "Customers:Export",
                      "Pre-Bookings:View", "Pre-Bookings:Create", "Pre-Bookings:Edit", "Pre-Bookings:Delete", "Pre-Bookings:Confirm", "Pre-Bookings:Export",
                      "Jobs:View", "Jobs:Create", "Jobs:Edit", "Jobs:Delete", "Jobs:Assign", "Jobs:Export",
                      "Drivers:View", "Drivers:Create", "Drivers:Edit", "Drivers:Delete", "Drivers:Assign",
                      "Vehicles:View", "Vehicles:Create", "Vehicles:Edit", "Vehicles:Delete",
                      "Capacity Management:View", "Capacity Management:Edit", "Capacity Management:Export",
                      "Scheduling:View", "Scheduling:Create", "Scheduling:Edit", "Scheduling:Delete",
                      "Runsheets:View", "Runsheets:Create", "Runsheets:Edit", "Runsheets:Delete", "Runsheets:Export",
                      "Invoices:View", "Invoices:Create", "Invoices:Edit", "Invoices:Delete", "Invoices:Send", "Invoices:Export",
                      "Payments:View", "Payments:Create", "Payments:Refund", "Payments:Export",
                      "Reports:View", "Reports:Generate", "Reports:Export",
                      "Notifications:View", "Notifications:Send", "Notifications:Manage",
                      "Settings:View", "Settings:Edit", "Settings:Manage",
                      "API:View", "API:Generate Key", "API:Manage",
                      "Audit Logs:View", "Audit Logs:Export",
                    ];
                    setSelectedPermissions(allKeys);
                  }}
                  style={{
                    border: "1px solid #fecaca",
                    background: "#ffffff",
                    color: "#ef4444",
                    borderRadius: "6px",
                    padding: "4px 10px",
                    fontSize: "10.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Check size={12} strokeWidth={2.5} /> Grant All Permissions
                </button>
              </div>
            </div>

            {/* Search permissions bar */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px" }}>
              <Search size={13} color="#94a3b8" />
              <input
                type="text"
                placeholder="Search permissions..."
                style={{ border: 0, background: "transparent", outline: "none", fontSize: "11px", width: "100%", color: "#0f172a" }}
              />
            </div>

            {/* 17 Permission Category Modules */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
              {[
                { name: "Dashboard", count: 1, Icon: Home, permissions: ["View Dashboard"] },
                { name: "Bookings", count: 8, Icon: Calendar, permissions: ["View", "Create", "Edit", "Delete", "Assign", "Import", "Export", "Approve"] },
                { name: "Customers", count: 5, Icon: Users, permissions: ["View", "Create", "Edit", "Delete", "Export"] },
                { name: "Pre-Bookings", count: 6, Icon: Clock, permissions: ["View", "Create", "Edit", "Delete", "Confirm", "Export"] },
                { name: "Jobs", count: 6, Icon: Box, permissions: ["View", "Create", "Edit", "Delete", "Assign", "Export"] },
                { name: "Drivers", count: 5, Icon: DriversBadgeIcon, permissions: ["View", "Create", "Edit", "Delete", "Assign"] },
                { name: "Vehicles", count: 4, Icon: Truck, permissions: ["View", "Create", "Edit", "Delete"] },
                { name: "Capacity Management", count: 3, Icon: BarChartPillsIcon, permissions: ["View", "Edit", "Export"] },
                { name: "Scheduling", count: 4, Icon: Calendar, permissions: ["View", "Create", "Edit", "Delete"] },
                { name: "Runsheets", count: 5, Icon: FileText, permissions: ["View", "Create", "Edit", "Delete", "Export"] },
                { name: "Invoices", count: 6, Icon: FileText, permissions: ["View", "Create", "Edit", "Delete", "Send", "Export"] },
                { name: "Payments", count: 4, Icon: PaymentCardIcon, permissions: ["View", "Create", "Refund", "Export"] },
                { name: "Reports", count: 3, Icon: BarChartPillsIcon, permissions: ["View", "Generate", "Export"] },
                { name: "Notifications", count: 3, Icon: Bell, permissions: ["View", "Send", "Manage"] },
                { name: "Settings", count: 3, Icon: Settings, permissions: ["View", "Edit", "Manage"] },
                { name: "API", count: 3, Icon: Code, permissions: ["View", "Generate Key", "Manage"] },
                { name: "Audit Logs", count: 2, Icon: List, permissions: ["View", "Export"] },
              ].map((m, idx) => {
                const isExpanded = !!expandedModules[m.name];
                const moduleKeys = m.permissions.map(p => `${m.name}:${p}`);
                const allModuleSelected = moduleKeys.every(k => selectedPermissions.includes(k));

                return (
                  <div key={idx} style={{ border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden", background: "#ffffff" }}>
                    {/* Module Accordion Header */}
                    <div
                      onClick={() => setExpandedModules(prev => ({ ...prev, [m.name]: !prev[m.name] }))}
                      style={{
                        padding: "10px 14px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        cursor: "pointer",
                        background: isExpanded ? "#fafbfc" : "#ffffff",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        {isExpanded ? (
                          <ChevronDown size={13} color="#94a3b8" />
                        ) : (
                          <ChevronRight size={13} color="#94a3b8" />
                        )}
                        <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#f8fafc", display: "grid", placeItems: "center", color: "#64748b" }}>
                          <m.Icon size={14} />
                        </div>
                        <b style={{ fontSize: "12px", color: "#0f172a" }}>{m.name}</b>
                        <span style={{ fontSize: "10px", color: "#94a3b8" }}>({m.count} {m.count === 1 ? "permission" : "permissions"})</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={allModuleSelected}
                        onChange={(e) => {
                          e.stopPropagation();
                          if (allModuleSelected) {
                            setSelectedPermissions(prev => prev.filter(k => !moduleKeys.includes(k)));
                          } else {
                            setSelectedPermissions(prev => Array.from(new Set([...prev, ...moduleKeys])));
                          }
                        }}
                        style={{ borderRadius: "3px", cursor: "pointer" }}
                      />
                    </div>

                    {/* Module Accordion Body */}
                    {isExpanded && (
                      <div style={{ padding: "12px 14px", borderTop: "1px solid #f1f5f9", background: "#ffffff" }}>
                        {m.name === "Dashboard" ? (
                          <label style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11.5px", color: "#334155", cursor: "pointer" }}>
                            <input
                              type="checkbox"
                              checked={selectedPermissions.includes("Dashboard:View Dashboard")}
                              onChange={() => {
                                const key = "Dashboard:View Dashboard";
                                setSelectedPermissions(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
                              }}
                              style={{ borderRadius: "3px" }}
                            />
                            <span>View Dashboard</span>
                          </label>
                        ) : (
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px 20px" }}>
                            {m.permissions.map((p, pIdx) => {
                              const key = `${m.name}:${p}`;
                              const isChecked = selectedPermissions.includes(key);
                              return (
                                <label key={pIdx} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11.5px", color: "#334155", cursor: "pointer" }}>
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    onChange={() => {
                                      setSelectedPermissions(prev => prev.includes(key) ? prev.filter(k => k !== key) : [...prev, key]);
                                    }}
                                    style={{ borderRadius: "3px" }}
                                  />
                                  <span>{p}</span>
                                </label>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div style={{ padding: "14px 24px", borderTop: "1px solid #f1f5f9", background: "#ffffff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>* Required fields</span>
          <div style={{ display: "flex", gap: "8px" }}>
            <button
              type="button"
              onClick={() => setIsUserDrawerOpen(false)}
              style={{
                border: "1px solid #cbd5e1",
                background: "#ffffff",
                borderRadius: "6px",
                padding: "6px 14px",
                fontSize: "11.5px",
                fontWeight: 600,
                color: "#334155",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => setIsUserDrawerOpen(false)}
              style={{
                border: 0,
                background: "#F33431",
                color: "#ffffff",
                borderRadius: "6px",
                padding: "6px 16px",
                fontSize: "11.5px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)",
              }}
            >
              Create User
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* UPLOAD FILE MODAL DIALOG (Exact Match User Screenshot) */}
      {/* ========================================================================= */}
      {isUploadModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.45)",
            backdropFilter: "blur(2px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 99999,
          }}
          onClick={() => setIsUploadModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "#ffffff",
              borderRadius: "14px",
              width: "440px",
              maxWidth: "92vw",
              padding: "22px 24px",
              boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.15), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {/* Modal Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Upload File</h3>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                style={{ border: 0, background: "transparent", cursor: "pointer", color: "#64748b", padding: "2px", display: "grid", placeItems: "center" }}
              >
                <X size={15} />
              </button>
            </div>

            {/* Name Field */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>Name</label>
              <input
                type="text"
                value={uploadFileName}
                onChange={(e) => setUploadFileName(e.target.value)}
                placeholder=""
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #e2e8f0",
                  background: "#ffffff",
                  fontSize: "12px",
                  color: "#0f172a",
                  outline: "none",
                }}
              />
            </div>

            {/* Photo Upload Dashed Area */}
            <div>
              <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#334155", marginBottom: "6px" }}>Photo Upload</label>
              <div
                style={{
                  border: "1.5px dashed #cbd5e1",
                  borderRadius: "10px",
                  padding: "28px 16px",
                  background: "#fafbfc",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  cursor: "pointer",
                }}
              >
                <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#fff1f2", color: "#ef4444", display: "grid", placeItems: "center" }}>
                  <Upload size={16} color="#ef4444" />
                </div>
                <span style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>Click to upload photos</span>
                <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>PNG, JPG up to 10MB</span>
              </div>
            </div>

            {/* Modal Actions */}
            <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px", marginTop: "6px" }}>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                style={{
                  border: "1px solid #e2e8f0",
                  background: "#ffffff",
                  borderRadius: "8px",
                  padding: "7px 18px",
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "#334155",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                style={{
                  border: 0,
                  background: "#ef4444",
                  color: "#ffffff",
                  borderRadius: "8px",
                  padding: "7px 22px",
                  fontSize: "12px",
                  fontWeight: 700,
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(239,68,68,0.25)",
                }}
              >
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
