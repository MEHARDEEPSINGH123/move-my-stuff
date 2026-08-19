"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  UserPlus,
  Users,
  Table,
  FileText,
  Command,
  Bell,
  Building,
  CreditCard,
  Mail,
  ShieldCheck,
  MapPin,
  DollarSign,
  Key,
  KeyRound,
  Code,
  CodeXml,
  ClipboardList,
  Headphones,
  Newspaper,
  Sparkles,
  Plus,
  Trash2,
  Copy,
  RotateCw,
  RefreshCw,
  Eye,
  EyeOff,
  ChevronDown,
  Bold,
  Italic,
  List,
  ListOrdered,
  Link as LinkIcon,
  Check,
  AlertCircle,
  Filter,
  Search,
  Edit3,
  Download,
  Upload,
  Info,
  Clock,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  Tag,
  RotateCcw,
  AlertTriangle,
  Repeat,
  Clipboard,
  Undo2,
  Menu,
  Save,
  ArrowUpDown,
  MoreVertical,
  X,
} from "lucide-react";

const KpiFileIcon = ({ size = 28, color = "#ef4444" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="16" y2="17" />
  </svg>
);

const KpiShieldIcon = ({ size = 28, color = "#059669" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4.5 8-11.5V5l-8-3-8 3v5.5C4 17.5 12 22 12 22z" />
    <path d="m9 12 2 2 4-4" />
  </svg>
);

const KpiClockIcon = ({ size = 28, color = "#d97706" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 15 15" />
  </svg>
);

const KpiUsersIcon = ({ size = 28, color = "#6366f1" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="6.5" r="3" />
    <path d="M7 21a5 5 0 0 1 10 0" />
    <circle cx="5.5" cy="9.5" r="2.2" />
    <path d="M1.5 21a4 4 0 0 1 4.2-3.5" />
    <circle cx="18.5" cy="9.5" r="2.2" />
    <path d="M18.3 17.5a4 4 0 0 1 4.2 3.5" />
  </svg>
);

const ListSortArrowIcon = ({ size = 13, color = "#475569" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="13" y2="6" />
    <line x1="3" y1="12" x2="13" y2="12" />
    <line x1="3" y1="18" x2="13" y2="18" />
    <path d="M17 10l3.5-3.5L24 10" />
    <line x1="20.5" y1="6.5" x2="20.5" y2="19" />
  </svg>
);

const SlidersVerticalEqualizer = ({ size = 13, color = "#475569" }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="4" y1="21" x2="4" y2="14" />
    <line x1="4" y1="10" x2="4" y2="3" />
    <line x1="12" y1="21" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12" y2="3" />
    <line x1="20" y1="21" x2="20" y2="16" />
    <line x1="20" y1="12" x2="20" y2="3" />
    <line x1="1" y1="14" x2="7" y2="14" />
    <line x1="9" y1="8" x2="15" y2="8" />
    <line x1="17" y1="16" x2="23" y2="16" />
  </svg>
);

type CustomerTabType = "onboard" | "customers" | "tables" | "templates";

export default function CustomerManagement() {
  const [activeTab, setActiveTab] = useState<CustomerTabType>("onboard");
  const [selectedCustomer, setSelectedCustomer] = useState<string | null>(null);
  const [profileTab, setProfileTab] = useState("basic");
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);
  const [templateDetailTab, setTemplateDetailTab] = useState<"matrix" | "addons">("matrix");
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [tableDetailTab, setTableDetailTab] = useState<"overview" | "matrix" | "addons" | "history">("overview");
  const [historySubTab, setHistorySubTab] = useState<"versions" | "activity">("activity");
  const [isAddServiceDrawerOpen, setIsAddServiceDrawerOpen] = useState(false);
  const [isAddLocationModalOpen, setIsAddLocationModalOpen] = useState(false);
  const [serviceStatusActive, setServiceStatusActive] = useState(true);
  const [gstApplicable, setGstApplicable] = useState(true);
  const [subHeaderTab, setSubHeaderTab] = useState("basic");
  const [confirmationType, setConfirmationType] = useState<"sms" | "call" | "manual">("sms");
  const [showPassword, setShowPassword] = useState(false);
  const [showApiToken, setShowApiToken] = useState(false);
  const [credentialMode, setCredentialMode] = useState<"auto" | "manual">("auto");
  const [pricingTabMode, setPricingTabMode] = useState<"existing" | "new">("existing");
  const [selectedPricingTemplate, setSelectedPricingTemplate] = useState("Standard Melbourne Metro");
  const [enablePortal, setEnablePortal] = useState(true);

  // Section collapse states
  const [collapsedSections, setCollapsedSections] = useState<{ [key: string]: boolean }>({});

  const toggleSection = (sectionKey: string) => {
    setCollapsedSections((prev) => ({ ...prev, [sectionKey]: !prev[sectionKey] }));
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f8fafc", fontFamily: "sans-serif" }}>
      {/* LEFT SIDEBAR */}
      <aside
        style={{
          width: "260px",
          height: "100vh",
          position: "sticky",
          top: 0,
          background: "#ffffff",
          borderRight: "1px solid #e2e8f0",
          padding: "20px 16px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          flexShrink: 0,
          overflowY: "auto",
        }}
      >
        {/* Brand Header */}
        <Link
          href="/dashboard"
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textDecoration: "none" }}
        >
          <Image src="/logo.png" alt="Move My Stuff" width={142} height={25} style={{ objectFit: "contain" }} priority />
          <b style={{ fontSize: "10px", fontWeight: 800, color: "#F33431", letterSpacing: "1.5px", textAlign: "center" }}>
            CUSTOMER MODULE
          </b>
        </Link>

        {/* Navigation Items */}
        <nav style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
          {[
            { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard, isLink: true, href: "/dashboard" },
            { id: "onboard", label: "Onboard Customer", Icon: UserPlus },
            { id: "customers", label: "Customers", Icon: Users },
            { id: "tables", label: "Pricing Tables", Icon: Table },
            { id: "templates", label: "Pricing Templates", Icon: FileText },
          ].map(({ id, label, Icon, isLink, href }) => {
            const isActive = activeTab === id;
            const content = (
              <>
                <Icon size={18} style={{ color: isActive ? "#F33431" : "#64748b", flexShrink: 0 }} />
                <span>{label}</span>
              </>
            );

            if (isLink && href) {
              return (
                <Link
                  key={id}
                  href={href}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    padding: "10px 14px",
                    borderRadius: "12px",
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#475569",
                    textDecoration: "none",
                  }}
                >
                  {content}
                </Link>
              );
            }

            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id as CustomerTabType)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "10px 14px",
                  borderRadius: "12px",
                  fontSize: "13px",
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? "#0f172a" : "#475569",
                  background: isActive ? "#f1f5f9" : "transparent",
                  border: 0,
                  width: "100%",
                  textAlign: "left",
                  cursor: "pointer",
                  transition: "background-color 0.15s ease, color 0.15s ease",
                }}
              >
                {content}
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT WRAPPER */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0, position: "relative", paddingBottom: "80px" }}>
        {/* TOP BAR HEADER (Exact 1:1 Match with Job Management) */}
        <header
          style={{
            height: "64px",
            background: "#ffffff",
            borderBottom: "1px solid #e2e8f0",
            padding: "0 28px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div>
            <Link href="/dashboard" className="pb-header-title-link" style={{ textDecoration: "none" }}>
              <h1 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>Customer Management</h1>
            </Link>
            <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>
              <Link href="/dashboard" className="pb-header-breadcrumb-link">
                Operation Module
              </Link>{" "}
              /{" "}
              {activeTab === "onboard" ? (
                <b style={{ color: "#F33431" }}>Onboard Customer</b>
              ) : activeTab === "customers" ? (
                selectedCustomer ? (
                  <>
                    <span onClick={() => setSelectedCustomer(null)} className="pb-header-breadcrumb-link" style={{ cursor: "pointer" }}>Customers</span>
                    {" / "}
                    <b style={{ color: "#F33431" }}>Profile</b>
                  </>
                ) : (
                  <b style={{ color: "#F33431" }}>Customers</b>
                )
              ) : activeTab === "tables" ? (
                selectedTable ? (
                  <>
                    <span onClick={() => setSelectedTable(null)} className="pb-header-breadcrumb-link" style={{ cursor: "pointer" }}>Pricing Tables</span>
                    {" / "}
                    <b style={{ color: "#F33431" }}>Details</b>
                  </>
                ) : (
                  <b style={{ color: "#F33431" }}>Pricing Tables</b>
                )
              ) : selectedTemplate ? (
                <>
                  <span onClick={() => setSelectedTemplate(null)} className="pb-header-breadcrumb-link" style={{ cursor: "pointer" }}>Pricing Templates</span>
                  {" / "}
                  <b style={{ color: "#F33431" }}>Details</b>
                </>
              ) : (
                <b style={{ color: "#F33431" }}>Pricing Templates</b>
              )}
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Search bar for Customers, Tables, Templates */}
            {activeTab !== "onboard" && (
              <div
                style={{
                  height: "36px",
                  border: "1px solid #e2e8f0",
                  borderRadius: "18px",
                  padding: "0 14px",
                  background: "#f8fafc",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  width: "320px",
                }}
              >
                <Search size={14} color="#94a3b8" />
                <input
                  type="text"
                  placeholder="Search clients, business, email, ABN..."
                  style={{
                    border: 0,
                    background: "transparent",
                    outline: "none",
                    fontSize: "11.5px",
                    width: "100%",
                    color: "#0f172a",
                  }}
                />
                <span
                  style={{
                    fontSize: "9.5px",
                    fontWeight: 700,
                    color: "#94a3b8",
                    background: "#ffffff",
                    border: "1px solid #cbd5e1",
                    borderRadius: "4px",
                    padding: "2px 6px",
                  }}
                >
                  ⌘K
                </span>
              </div>
            )}

            {/* Command / Grid Layout Icon Button */}
            <button
              type="button"
              style={{
                border: 0,
                background: "transparent",
                color: "#64748b",
                cursor: "pointer",
                display: "grid",
                placeItems: "center",
                padding: "6px",
              }}
            >
              <Command size={16} />
            </button>

            {/* Bell Notification Button */}
            <button
              type="button"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                border: "1px solid #fee2e2",
                background: "#ffffff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <Bell size={16} color="#64748b" />
              <span
                style={{
                  position: "absolute",
                  top: "6px",
                  right: "6px",
                  width: "7px",
                  height: "7px",
                  borderRadius: "50%",
                  background: "#F33431",
                }}
              />
            </button>

            {/* User Profile Chip (Exact Match Screenshot 2) */}
            <div
              style={{
                height: "36px",
                border: "1px solid #fee2e2",
                background: "#ffffff",
                borderRadius: "20px",
                padding: "3px 14px 3px 4px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#F33431",
                  color: "#ffffff",
                  fontSize: "11px",
                  fontWeight: 800,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                JD
              </div>
              <div>
                <div style={{ fontSize: "11px", fontWeight: 800, color: "#0f172a", lineHeight: "1" }}>James Doyle</div>
                <div style={{ fontSize: "8.5px", color: "#94a3b8", fontWeight: 700, letterSpacing: "0.5px" }}>OPERATIONS</div>
              </div>
            </div>

            {/* Header Action Buttons for Onboard Customer */}
            {activeTab === "onboard" && (
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "6px" }}>
                <button
                  type="button"
                  style={{
                    border: 0,
                    background: "transparent",
                    fontSize: "11.5px",
                    color: "#475569",
                    fontWeight: 600,
                    cursor: "pointer",
                    padding: "6px 10px",
                  }}
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  style={{
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    borderRadius: "8px",
                    padding: "6px 14px",
                    fontSize: "11.5px",
                    color: "#334155",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  style={{
                    border: 0,
                    background: "#F33431",
                    color: "#ffffff",
                    borderRadius: "8px",
                    padding: "6px 16px",
                    fontSize: "11.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                    boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)",
                  }}
                >
                  Create Customer
                </button>
              </div>
            )}
          </div>
        </header>

        {/* ========================================================================= */}
        {/* TAB 1: ONBOARD CUSTOMER FORM */}
        {/* ========================================================================= */}
        {activeTab === "onboard" && (
          <>
            {/* SUB-HEADER PILL TABS BAR */}
            <div
              style={{
                background: "#ffffff",
                borderBottom: "1px solid #e2e8f0",
                padding: "8px 24px",
                overflowX: "auto",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              <div style={{ display: "flex", gap: "8px", width: "max-content", paddingRight: "32px", alignItems: "center" }}>
                {[
                  { id: "basic", label: "Basic Details", icon: Newspaper },
                  { id: "financial", label: "Financial Details", icon: CreditCard },
                  { id: "imt", label: "IMT Configuration", icon: Mail },
                  { id: "final", label: "Final Confirmation", icon: ShieldCheck },
                  { id: "locations", label: "Locations", icon: MapPin },
                  { id: "pricing", label: "Pricing", icon: DollarSign },
                  { id: "max", label: "MAX Portal", icon: KeyRound },
                  { id: "api", label: "API Configuration", icon: CodeXml },
                  { id: "instructions", label: "Job Instructions", icon: ClipboardList },
                  { id: "service", label: "Customer Service", icon: Headphones },
                ].map((tab) => {
                  const IconComp = tab.icon;
                  const isActive = subHeaderTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setSubHeaderTab(tab.id)}
                      style={{
                        border: isActive ? "1.5px solid #F33431" : "1px solid #e2e8f0",
                        background: "#ffffff",
                        color: isActive ? "#F33431" : "#475569",
                        borderRadius: "20px",
                        padding: "6px 14px",
                        fontSize: "12px",
                        fontWeight: isActive ? 700 : 500,
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        cursor: "pointer",
                        outline: "none",
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                        transition: "all 0.15s ease",
                      }}
                    >
                      <IconComp size={13} color={isActive ? "#F33431" : "#64748b"} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MAIN SCROLLABLE FORM BODY */}
            <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
              {/* TOP DRAFT BANNER CARD */}
              <section
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "16px 20px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
                }}
              >
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 800, color: "#0f172a" }}>New Customer — Draft</h3>
                  <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>
                    Auto-saving every 20 seconds. Complete all required sections before creating.
                  </p>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ textAlign: "right" }}>
                    <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 800, textTransform: "uppercase", display: "block" }}>
                      COMPLETENESS
                    </small>
                    <b style={{ fontSize: "16px", fontWeight: 900, color: "#0f172a" }}>71%</b>
                  </div>

                  {/* Dashed Pink/Red Circle Progress Badge (Exact 1:1 Match with Picture 1) */}
                  <div
                    style={{
                      width: "36px",
                      height: "36px",
                      borderRadius: "50%",
                      background: "#fef2f2",
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 32 32">
                      <circle cx="16" cy="16" r="10.5" fill="none" stroke="#e2e8f0" strokeWidth="3" />
                      <circle
                        cx="16"
                        cy="16"
                        r="10.5"
                        fill="none"
                        stroke="#ef4444"
                        strokeWidth="3"
                        strokeDasharray="11.5 5"
                        strokeLinecap="round"
                        transform="rotate(-45 16 16)"
                      />
                    </svg>
                  </div>
                </div>
              </section>

              {/* SECTION 1: BASIC DETAILS */}
              <section
                id="sec-basic"
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.02)",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                  onClick={() => toggleSection("basic")}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        background: "#fef2f2",
                        color: "#ef4444",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <Building size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>Basic Details</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "10.5px", color: "#64748b" }}>Core identity for this client account.</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    color="#64748b"
                    style={{ transform: collapsedSections["basic"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
                  />
                </div>

                {!collapsedSections["basic"] && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Customer Name <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue="Harvey Norman Pty Ltd"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Customer Short Name <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <div style={{ position: "relative" }}>
                          <input
                            type="text"
                            defaultValue="Harvey"
                            style={{
                              width: "100%",
                              border: "1px solid #e2e8f0",
                              borderRadius: "8px",
                              padding: "8px 12px",
                              paddingRight: "32px",
                              fontSize: "12px",
                              outline: "none",
                              color: "#0f172a",
                              background: "#ffffff",
                            }}
                          />
                          <Sparkles
                            size={14}
                            color="#94a3b8"
                            style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)" }}
                          />
                        </div>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Business Name <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <input
                          type="text"
                          defaultValue="Harvey Norman"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Business Type <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                          <select defaultValue="Retail" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#0f172a", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                            <option value="Retail">Retail</option>
                            <option value="Logistics">Logistics</option>
                            <option value="Wholesale">Wholesale</option>
                          </select>
                          <ChevronDown size={14} color="#64748b" />
                        </div>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Client ID
                        </label>
                        <input
                          type="text"
                          defaultValue="CL-1597"
                          readOnly
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#f8fafc",
                            fontFamily: "'JetBrains Mono', monospace",
                          }}
                        />
                        <span style={{ fontSize: "10px", color: "#94a3b8" }}>Auto-generated and read-only.</span>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          ABN / Registration Number
                        </label>
                        <input
                          type="text"
                          defaultValue="12 345 678 901"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Business Email <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <input
                          type="email"
                          defaultValue="ops@harveynorman.com"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Phone Number <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <div style={{ display: "flex", gap: "8px" }}>
                          <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", alignItems: "center", gap: "6px", width: "90px", background: "#ffffff" }}>
                            <span style={{ fontSize: "13px" }}>🇦🇺</span>
                            <span style={{ fontSize: "12px", color: "#0f172a", fontWeight: 600 }}>+61</span>
                            <ChevronDown size={12} color="#64748b" />
                          </div>
                          <input
                            type="text"
                            defaultValue="4XX XXX XXX"
                            style={{
                              flex: 1,
                              border: "1px solid #e2e8f0",
                              borderRadius: "8px",
                              padding: "8px 12px",
                              fontSize: "12px",
                              color: "#0f172a",
                              outline: "none",
                              background: "#ffffff",
                            }}
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Notes</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                        <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "6px 10px", display: "flex", gap: "12px", color: "#64748b" }}>
                          <Bold size={13} style={{ cursor: "pointer" }} />
                          <Italic size={13} style={{ cursor: "pointer" }} />
                          <List size={13} style={{ cursor: "pointer" }} />
                          <ListOrdered size={13} style={{ cursor: "pointer" }} />
                          <LinkIcon size={13} style={{ cursor: "pointer" }} />
                        </div>
                        <textarea placeholder="Internal notes about this client..." rows={3} style={{ width: "100%", border: 0, padding: "8px 12px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a" }} />
                      </div>
                    </div>
                  </div>
                )}
              </section>

              {/* SECTION 2: FINANCIAL DETAILS */}
              <section
                id="sec-financial"
                style={{
                  background: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: "14px",
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
                }}
              >
                <div
                  style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
                  onClick={() => toggleSection("financial")}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div
                      style={{
                        width: "32px",
                        height: "32px",
                        borderRadius: "8px",
                        background: "#fef2f2",
                        color: "#ef4444",
                        display: "grid",
                        placeItems: "center",
                      }}
                    >
                      <CreditCard size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Financial Details</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Payment, banking, and invoicing setup.</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    color="#64748b"
                    style={{ transform: collapsedSections["financial"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
                  />
                </div>

                {!collapsedSections["financial"] && (
                  <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          BSB/ Account No.
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Account Name
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Account Email
                        </label>
                        <input
                          type="email"
                          defaultValue="accounts@harveynorman.com"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Business Name on Invoice
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Accounts Contact
                        </label>
                        <input
                          type="text"
                          placeholder="Name · phone"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Payment Method <span style={{ color: "#ef4444" }}>*</span>
                        </label>
                        <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                          <select
                            defaultValue="Online"
                            style={{
                              width: "100%",
                              border: 0,
                              fontSize: "12px",
                              outline: "none",
                              background: "transparent",
                              color: "#0f172a",
                              cursor: "pointer",
                              appearance: "none",
                            }}
                          >
                            <option value="Online">Online</option>
                            <option value="Bank Transfer">Bank Transfer</option>
                            <option value="Credit Card">Credit Card</option>
                          </select>
                          <ChevronDown size={14} color="#64748b" />
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Payment Type
                        </label>
                        <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                          <select
                            defaultValue="Inv"
                            style={{
                              width: "100%",
                              border: 0,
                              fontSize: "12px",
                              outline: "none",
                              background: "transparent",
                              color: "#0f172a",
                              cursor: "pointer",
                              appearance: "none",
                            }}
                          >
                            <option value="Inv">Inv</option>
                            <option value="Prepaid">Prepaid</option>
                          </select>
                          <ChevronDown size={14} color="#64748b" />
                        </div>
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Invoice Term
                        </label>
                        <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                          <select
                            defaultValue="Net 30"
                            style={{
                              width: "100%",
                              border: 0,
                              fontSize: "12px",
                              outline: "none",
                              background: "transparent",
                              color: "#0f172a",
                              cursor: "pointer",
                              appearance: "none",
                            }}
                          >
                            <option value="Net 30">Net 30</option>
                            <option value="Net 14">Net 14</option>
                            <option value="Net 7">Net 7</option>
                          </select>
                          <ChevronDown size={14} color="#64748b" />
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                          Discount %
                        </label>
                        <input
                          type="number"
                          defaultValue="0"
                          style={{
                            width: "100%",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "8px 12px",
                            fontSize: "12px",
                            outline: "none",
                            color: "#0f172a",
                            background: "#ffffff",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </section>

          {/* SECTION 3: IMT CONFIGURATION */}
          <section
            id="sec-imt"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => toggleSection("imt")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Mail size={16} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>IMT Configuration</h3>
                  <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>
                    Distribution lists for IMT and POD notifications.
                  </p>
                </div>
              </div>
              <ChevronDown
                size={16}
                color="#64748b"
                style={{ transform: collapsedSections["imt"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            </div>

            {!collapsedSections["imt"] && (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    IMT Email(s)
                  </label>
                  <input
                    type="text"
                    defaultValue="imt1@company.com, imt2@company.com"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                  <small style={{ fontSize: "10px", color: "#94a3b8", display: "block", marginTop: "3px" }}>
                    Comma-separated. Multiple recipients supported.
                  </small>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    POD Email(s)
                  </label>
                  <input
                    type="text"
                    defaultValue="pod@company.com"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                  <small style={{ fontSize: "10px", color: "#94a3b8", display: "block", marginTop: "3px" }}>
                    Proof-of-delivery recipients.
                  </small>
                </div>
              </div>
            )}
          </section>

          {/* SECTION 4: FINAL CONFIRMATION */}
          <section
            id="sec-final"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => toggleSection("final")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Final Confirmation</h3>
                  <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>How this client confirms bookings.</p>
                </div>
              </div>
              <ChevronDown
                size={16}
                color="#64748b"
                style={{ transform: collapsedSections["final"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            </div>

            {!collapsedSections["final"] && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                {/* Option 1: Auto SMS */}
                <div
                  onClick={() => setConfirmationType("sms")}
                  style={{
                    border: confirmationType === "sms" ? "1.5px solid #ef4444" : "1px solid #e2e8f0",
                    background: confirmationType === "sms" ? "#fef2f2" : "#ffffff",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      border: confirmationType === "sms" ? "4px solid #ef4444" : "1px solid #cbd5e1",
                      background: "#ffffff",
                    }}
                  />
                  <div>
                    <b style={{ display: "block", fontSize: "11.5px", color: "#0f172a" }}>Auto SMS</b>
                    <span style={{ fontSize: "9.5px", color: "#64748b" }}>Automated SMS sent for every job.</span>
                  </div>
                </div>

                {/* Option 2: Auto Call */}
                <div
                  onClick={() => setConfirmationType("call")}
                  style={{
                    border: confirmationType === "call" ? "1.5px solid #ef4444" : "1px solid #e2e8f0",
                    background: confirmationType === "call" ? "#fef2f2" : "#ffffff",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      border: confirmationType === "call" ? "4px solid #ef4444" : "1px solid #cbd5e1",
                      background: "#ffffff",
                    }}
                  />
                  <div>
                    <b style={{ display: "block", fontSize: "11.5px", color: "#0f172a" }}>Auto Call</b>
                    <span style={{ fontSize: "9.5px", color: "#64748b" }}>Automated voice call to the primary contact.</span>
                  </div>
                </div>

                {/* Option 3: Manual Confirmation */}
                <div
                  onClick={() => setConfirmationType("manual")}
                  style={{
                    border: confirmationType === "manual" ? "1.5px solid #ef4444" : "1px solid #e2e8f0",
                    background: confirmationType === "manual" ? "#fef2f2" : "#ffffff",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: "14px",
                      height: "14px",
                      borderRadius: "50%",
                      border: confirmationType === "manual" ? "4px solid #ef4444" : "1px solid #cbd5e1",
                      background: "#ffffff",
                    }}
                  />
                  <div>
                    <b style={{ display: "block", fontSize: "11.5px", color: "#0f172a" }}>Manual Confirmation</b>
                    <span style={{ fontSize: "9.5px", color: "#64748b" }}>Operator confirms by phone or email.</span>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* SECTION 5: LOCATIONS */}
          <section
            id="sec-locations"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "18px 20px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div
                style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }}
                onClick={() => toggleSection("locations")}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <MapPin size={16} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Locations</h3>
                  <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Warehouses, stores, and delivery points.</p>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setIsAddLocationModalOpen(true)}
                  style={{
                    border: 0,
                    background: "#F33431",
                    color: "#ffffff",
                    borderRadius: "8px",
                    padding: "6px 14px",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    boxShadow: "0 1px 2px rgba(243, 52, 49, 0.2)",
                  }}
                >
                  <Plus size={13} /> Add Location
                </button>
                <ChevronDown
                  size={16}
                  color="#64748b"
                  onClick={() => toggleSection("locations")}
                  style={{
                    transform: collapsedSections["locations"] ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                    cursor: "pointer",
                  }}
                />
              </div>
            </div>

            {!collapsedSections["locations"] && (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                {/* Sydney HQ Location Item Box */}
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", padding: "14px", background: "#ffffff" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div
                        style={{
                          width: "24px",
                          height: "24px",
                          borderRadius: "6px",
                          background: "#fef2f2",
                          color: "#ef4444",
                          display: "grid",
                          placeItems: "center",
                        }}
                      >
                        <MapPin size={13} />
                      </div>
                      <div>
                        <b style={{ fontSize: "12px", color: "#0f172a" }}>Sydney HQ</b>
                        <span style={{ fontSize: "10px", color: "#94a3b8", marginLeft: "8px" }}>
                          Level 8, 100 George St, Sydney NSW
                        </span>
                      </div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span
                        style={{
                          background: "#fef2f2",
                          color: "#ef4444",
                          fontSize: "9px",
                          fontWeight: 700,
                          padding: "2px 8px",
                          borderRadius: "10px",
                          display: "flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        ● Active
                      </span>
                      <button
                        type="button"
                        style={{
                          border: "1px solid #e2e8f0",
                          background: "#ffffff",
                          borderRadius: "6px",
                          padding: "3px 8px",
                          fontSize: "10.5px",
                          color: "#334155",
                          fontWeight: 500,
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          gap: "3px",
                        }}
                      >
                        <Copy size={10} /> Duplicate
                      </button>
                      <button
                        type="button"
                        style={{
                          border: "1px solid #cbd5e1",
                          background: "#ffffff",
                          borderRadius: "6px",
                          width: "22px",
                          height: "22px",
                          display: "grid",
                          placeItems: "center",
                          color: "#64748b",
                          cursor: "pointer",
                        }}
                      >
                        <Trash2 size={11} />
                      </button>
                    </div>
                  </div>

                  {/* Location Fields */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                        Address 1
                      </label>
                      <input
                        type="text"
                        style={{
                          width: "100%",
                          border: "1px solid #cbd5e1",
                          borderRadius: "6px",
                          padding: "6px 10px",
                          fontSize: "11px",
                          outline: "none",
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                        Address 2
                      </label>
                      <input
                        type="text"
                        style={{
                          width: "100%",
                          border: "1px solid #cbd5e1",
                          borderRadius: "6px",
                          padding: "6px 10px",
                          fontSize: "11px",
                          outline: "none",
                        }}
                      />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                          State
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                          Suburb
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                          Postal Code
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                          Location Code
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                          Note
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", fontSize: "10px", fontWeight: 700, color: "#64748b", marginBottom: "3px" }}>
                          SOP
                        </label>
                        <input
                          type="text"
                          style={{
                            width: "100%",
                            border: "1px solid #cbd5e1",
                            borderRadius: "6px",
                            padding: "6px 10px",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* SECTION 6: PRICING CONFIGURATION */}
          <section
            id="sec-pricing"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "10px",
                  background: "#fef2f2",
                  color: "#ef4444",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <DollarSign size={18} color="#ef4444" strokeWidth={2.4} />
              </div>
              <div>
                <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Pricing Configuration</h3>
                <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>
                  Attach a pricing template or create a new one for this customer
                </p>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <button
                type="button"
                onClick={() => setPricingTabMode("existing")}
                style={{
                  border: pricingTabMode === "existing" ? "1.5px solid #ef4444" : "1px solid #e2e8f0",
                  background: "#ffffff",
                  color: pricingTabMode === "existing" ? "#ef4444" : "#475569",
                  borderRadius: "8px",
                  padding: "7px 18px",
                  fontSize: "12px",
                  fontWeight: pricingTabMode === "existing" ? 600 : 500,
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                Select Existing Template
              </button>
              <button
                type="button"
                onClick={() => setPricingTabMode("new")}
                style={{
                  border: pricingTabMode === "new" ? "1.5px solid #ef4444" : "1px solid #e2e8f0",
                  background: "#ffffff",
                  color: pricingTabMode === "new" ? "#ef4444" : "#475569",
                  borderRadius: "8px",
                  padding: "7px 18px",
                  fontSize: "12px",
                  fontWeight: pricingTabMode === "new" ? 600 : 500,
                  cursor: "pointer",
                  outline: "none",
                }}
              >
                + Create New Pricing Table
              </button>
            </div>

            {/* Pricing Templates Table */}
            <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px", tableLayout: "fixed" }}>
                <colgroup>
                  <col style={{ width: "35%" }} />
                  <col style={{ width: "22%" }} />
                  <col style={{ width: "25%" }} />
                  <col style={{ width: "18%" }} />
                </colgroup>
                <thead>
                  <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                    <th style={{ padding: "12px 20px", textAlign: "left", fontSize: "10.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>TEMPLATE NAME</th>
                    <th style={{ padding: "12px 20px", textAlign: "left", fontSize: "10.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>PRICING TYPE</th>
                    <th style={{ padding: "12px 20px", textAlign: "left", fontSize: "10.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>LAST UPDATED</th>
                    <th style={{ padding: "12px 28px", textAlign: "center", fontSize: "10.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: "Standard Melbourne Metro", type: "CBM", updated: "28 Jun 2026" },
                    { name: "Interstate Express", type: "Weight", updated: "25 Jun 2026" },
                    { name: "Hourly Removals — VIC", type: "Hourly", updated: "20 Jun 2026" },
                    { name: "Zone-Based — Sydney", type: "Zone", updated: "15 Jun 2026" },
                  ].map((row, idx) => {
                    const isSelected = selectedPricingTemplate === row.name;
                    return (
                      <tr key={row.name} style={{ borderTop: idx > 0 ? "1px solid #f1f5f9" : "none" }}>
                        <td style={{ padding: "16px 20px", fontWeight: 700, color: "#0f172a", fontSize: "12.5px" }}>{row.name}</td>
                        <td style={{ padding: "16px 20px", color: "#334155", fontSize: "12px", fontWeight: 500 }}>{row.type}</td>
                        <td style={{ padding: "16px 20px", color: "#334155", fontSize: "12px", fontWeight: 500 }}>{row.updated}</td>
                        <td style={{ padding: "16px 28px", textAlign: "center" }}>
                          <div style={{ display: "flex", justifyContent: "center" }}>
                            <button
                              type="button"
                              onClick={() => setSelectedPricingTemplate(row.name)}
                              style={{
                                width: "72px",
                                border: isSelected ? 0 : "1px solid #e2e8f0",
                                background: isSelected ? "#F33431" : "#ffffff",
                                color: isSelected ? "#ffffff" : "#475569",
                                borderRadius: "6px",
                                padding: "5px 0",
                                fontSize: "11.5px",
                                fontWeight: isSelected ? 600 : 500,
                                cursor: "pointer",
                                outline: "none",
                                textAlign: "center",
                                transition: "all 0.15s ease",
                              }}
                            >
                              Select
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {/* SECTION 7: MAX PORTAL */}
          <section
            id="sec-max"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => toggleSection("max")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <KeyRound size={18} color="#ef4444" strokeWidth={2.4} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>MAX Portal</h3>
                  <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Self-service portal access for this client.</p>
                </div>
              </div>
              <ChevronDown
                size={16}
                color="#94a3b8"
                style={{ transform: collapsedSections["max"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            </div>

            {!collapsedSections["max"] && (
              <div style={{ display: "flex", flexDirection: "column", gap: "18px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                {/* Enable Portal Toggle Row */}
                <div
                  style={{
                    border: "1px solid #f1f5f9",
                    background: "#ffffff",
                    borderRadius: "10px",
                    padding: "16px 20px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <b style={{ fontSize: "12px", color: "#0f172a" }}>Enable Portal</b>
                    <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Allow this client to sign in to the MAX Portal.</p>
                  </div>

                  <div
                    onClick={() => setEnablePortal(!enablePortal)}
                    style={{
                      width: "40px",
                      height: "22px",
                      borderRadius: "12px",
                      background: enablePortal ? "#F33431" : "#cbd5e1",
                      padding: "2px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: enablePortal ? "flex-end" : "flex-start",
                      transition: "all 0.2s",
                    }}
                  >
                    <div style={{ width: "18px", height: "18px", borderRadius: "50%", background: "#ffffff", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                  </div>
                </div>

                {/* Credential Mode Row */}
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Credential Mode</span>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "2px", display: "inline-flex", gap: "2px" }}>
                    <button
                      type="button"
                      onClick={() => setCredentialMode("auto")}
                      style={{
                        border: credentialMode === "auto" ? "1px solid #e2e8f0" : 0,
                        background: credentialMode === "auto" ? "#ffffff" : "transparent",
                        color: credentialMode === "auto" ? "#0f172a" : "#64748b",
                        borderRadius: "6px",
                        padding: "5px 14px",
                        fontSize: "11px",
                        fontWeight: credentialMode === "auto" ? 700 : 500,
                        cursor: "pointer",
                        boxShadow: credentialMode === "auto" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
                        outline: "none",
                      }}
                    >
                      Auto Generate
                    </button>
                    <button
                      type="button"
                      onClick={() => setCredentialMode("manual")}
                      style={{
                        border: credentialMode === "manual" ? "1px solid #e2e8f0" : 0,
                        background: credentialMode === "manual" ? "#ffffff" : "transparent",
                        color: credentialMode === "manual" ? "#0f172a" : "#64748b",
                        borderRadius: "6px",
                        padding: "5px 14px",
                        fontSize: "11px",
                        fontWeight: credentialMode === "manual" ? 700 : 500,
                        cursor: "pointer",
                        boxShadow: credentialMode === "manual" ? "0 1px 2px rgba(0,0,0,0.05)" : "none",
                        outline: "none",
                      }}
                    >
                      Manual Entry
                    </button>
                  </div>
                </div>

                {/* Credentials Grid */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>
                      Username
                    </label>
                    <input
                      type="text"
                      defaultValue="harvey.norman.ops"
                      style={{
                        width: "100%",
                        height: "38px",
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        padding: "0 12px",
                        fontSize: "12px",
                        outline: "none",
                        color: "#0f172a",
                        background: "#ffffff",
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>
                      Password
                    </label>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <div
                        style={{
                          flex: 1,
                          height: "38px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          padding: "0 12px",
                          background: "#ffffff",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <input
                          type={showPassword ? "text" : "password"}
                          defaultValue="Ax7#kL9pQ2rT"
                          style={{
                            border: 0,
                            outline: "none",
                            fontSize: "12px",
                            color: "#0f172a",
                            background: "transparent",
                            width: "100%",
                            fontFamily: "monospace",
                          }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{ border: 0, background: "transparent", cursor: "pointer", padding: 0, color: "#64748b", display: "flex", alignItems: "center" }}
                        >
                          {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                        </button>
                      </div>
                      <button
                        type="button"
                        style={{
                          width: "38px",
                          height: "38px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          background: "#ffffff",
                          display: "grid",
                          placeItems: "center",
                          cursor: "pointer",
                          color: "#64748b",
                        }}
                      >
                        <Copy size={14} />
                      </button>
                      <button
                        type="button"
                        style={{
                          width: "38px",
                          height: "38px",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          background: "#ffffff",
                          display: "grid",
                          placeItems: "center",
                          cursor: "pointer",
                          color: "#64748b",
                        }}
                      >
                        <RotateCw size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* SECTION 8: API CONFIGURATION */}
          <section
            id="sec-api"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => toggleSection("api")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <CodeXml size={18} color="#ef4444" strokeWidth={2.4} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>API Configuration</h3>
                  <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Programmatic access credentials.</p>
                </div>
              </div>
              <ChevronDown
                size={16}
                color="#94a3b8"
                style={{ transform: collapsedSections["api"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            </div>

            {!collapsedSections["api"] && (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    API Endpoint
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      type="text"
                      defaultValue="https://api.movemystuff.com.au/v2/partners/harvey-norman"
                      style={{
                        flex: 1,
                        border: "1px solid #e2e8f0",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        fontSize: "12px",
                        outline: "none",
                        color: "#0f172a",
                        background: "#ffffff",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    />
                    <button
                      type="button"
                      style={{
                        border: "1px solid #e2e8f0",
                        background: "#ffffff",
                        borderRadius: "8px",
                        padding: "0 12px",
                        fontSize: "11.5px",
                        fontWeight: 600,
                        color: "#334155",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Copy size={12} /> Copy
                    </button>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    API Token
                  </label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <div style={{ flex: 1, position: "relative" }}>
                      <input
                        type={showApiToken ? "text" : "password"}
                        defaultValue="mms_live_9x7hK3n2QcTvZaB4rE1yLpS8dY0mNfWj"
                        style={{
                          width: "100%",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          paddingRight: "32px",
                          fontSize: "12px",
                          outline: "none",
                          color: "#0f172a",
                          background: "#ffffff",
                          fontFamily: "'JetBrains Mono', monospace",
                        }}
                      />
                      <button
                        type="button"
                        onClick={() => setShowApiToken(!showApiToken)}
                        style={{
                          position: "absolute",
                          right: "8px",
                          top: "50%",
                          transform: "translateY(-50%)",
                          border: 0,
                          background: "transparent",
                          cursor: "pointer",
                          padding: 0,
                        }}
                      >
                        {showApiToken ? <EyeOff size={13} color="#64748b" /> : <Eye size={13} color="#64748b" />}
                      </button>
                    </div>

                    <button
                      type="button"
                      style={{
                        border: "1px solid #e2e8f0",
                        background: "#ffffff",
                        borderRadius: "8px",
                        padding: "0 12px",
                        fontSize: "11.5px",
                        fontWeight: 600,
                        color: "#334155",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <Copy size={12} /> Copy
                    </button>

                    <button
                      type="button"
                      style={{
                        border: "1px solid #e2e8f0",
                        background: "#ffffff",
                        borderRadius: "8px",
                        padding: "0 12px",
                        fontSize: "11.5px",
                        fontWeight: 600,
                        color: "#334155",
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                      }}
                    >
                      <RotateCw size={12} /> Regenerate
                    </button>
                  </div>
                </div>

                <a
                  href="#docs"
                  style={{
                    color: "#F33431",
                    fontSize: "11.5px",
                    fontWeight: 600,
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    width: "max-content",
                  }}
                >
                  <FileText size={12} color="#F33431" /> API Documentation
                </a>
              </div>
            )}
          </section>

          {/* SECTION 9: JOB INSTRUCTIONS */}
          <section
            id="sec-instructions"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => toggleSection("instructions")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <ClipboardList size={18} color="#ef4444" strokeWidth={2.4} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Job Instructions</h3>
                  <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>
                    Operational notes for jobs booked under this client.
                  </p>
                </div>
              </div>
              <ChevronDown
                size={16}
                color="#94a3b8"
                style={{ transform: collapsedSections["instructions"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            </div>

            {!collapsedSections["instructions"] && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                  {/* Driver Notes */}
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>
                      Driver Notes
                    </label>
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                      <div
                        style={{
                          background: "#f8fafc",
                          borderBottom: "1px solid #e2e8f0",
                          padding: "6px 10px",
                          display: "flex",
                          gap: "12px",
                          color: "#64748b",
                        }}
                      >
                        <Bold size={13} style={{ cursor: "pointer" }} />
                        <Italic size={13} style={{ cursor: "pointer" }} />
                        <List size={13} style={{ cursor: "pointer" }} />
                        <ListOrdered size={13} style={{ cursor: "pointer" }} />
                        <LinkIcon size={13} style={{ cursor: "pointer" }} />
                      </div>
                      <textarea
                        placeholder="e.g. Ring doorbell twice on arrival..."
                        style={{
                          width: "100%",
                          height: "75px",
                          border: 0,
                          padding: "10px 12px",
                          fontSize: "12px",
                          outline: "none",
                          resize: "none",
                          color: "#0f172a",
                        }}
                      />
                    </div>
                  </div>

                  {/* Operations Notes */}
                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>
                      Operations Notes
                    </label>
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                      <div
                        style={{
                          background: "#f8fafc",
                          borderBottom: "1px solid #e2e8f0",
                          padding: "6px 10px",
                          display: "flex",
                          gap: "12px",
                          color: "#64748b",
                        }}
                      >
                        <Bold size={13} style={{ cursor: "pointer" }} />
                        <Italic size={13} style={{ cursor: "pointer" }} />
                        <List size={13} style={{ cursor: "pointer" }} />
                        <ListOrdered size={13} style={{ cursor: "pointer" }} />
                        <LinkIcon size={13} style={{ cursor: "pointer" }} />
                      </div>
                      <textarea
                        placeholder="e.g. Confirm asset tag before dispatch..."
                        style={{
                          width: "100%",
                          height: "75px",
                          border: 0,
                          padding: "10px 12px",
                          fontSize: "12px",
                          outline: "none",
                          resize: "none",
                          color: "#0f172a",
                        }}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#475569", marginBottom: "6px" }}>
                    SOP Links
                  </label>
                  <input
                    type="text"
                    placeholder="https://..."
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                  <small style={{ fontSize: "10px", color: "#94a3b8", display: "block", marginTop: "3px" }}>
                    One URL per line.
                  </small>
                </div>
              </div>
            )}
          </section>

          {/* SECTION 10: CUSTOMER SERVICE INSTRUCTIONS */}
          <section
            id="sec-service"
            style={{
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "14px",
              padding: "24px 28px",
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
            }}
          >
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}
              onClick={() => toggleSection("service")}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "10px",
                    background: "#fef2f2",
                    color: "#ef4444",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <Headphones size={18} color="#ef4444" strokeWidth={2.4} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Customer Service Instructions</h3>
                  <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>
                    How to greet, handle complaints, and escalate.
                  </p>
                </div>
              </div>
              <ChevronDown
                size={16}
                color="#94a3b8"
                style={{ transform: collapsedSections["service"] ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            </div>

            {!collapsedSections["service"] && (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "8px", borderTop: "1px solid #f1f5f9" }}>
                <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                  <div
                    style={{
                      background: "#f8fafc",
                      borderBottom: "1px solid #e2e8f0",
                      padding: "6px 10px",
                      display: "flex",
                      gap: "12px",
                      color: "#64748b",
                    }}
                  >
                    <Bold size={13} style={{ cursor: "pointer" }} />
                    <Italic size={13} style={{ cursor: "pointer" }} />
                    <List size={13} style={{ cursor: "pointer" }} />
                    <ListOrdered size={13} style={{ cursor: "pointer" }} />
                    <LinkIcon size={13} style={{ cursor: "pointer" }} />
                  </div>
                  <textarea
                    placeholder="Greeting · Complaint handling · Escalation path · Special handling..."
                    style={{
                      width: "100%",
                      height: "120px",
                      border: 0,
                      padding: "12px 14px",
                      fontSize: "12px",
                      outline: "none",
                      resize: "none",
                      color: "#0f172a",
                    }}
                  />
                </div>
              </div>
            )}
          </section>
        </main>

        {/* FLOATING BOTTOM ACTION BAR */}
        <div
          style={{
            position: "fixed",
            bottom: "20px",
            left: "50%",
            transform: "translateX(-50%)",
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "30px",
            padding: "6px 12px 6px 18px",
            display: "flex",
            alignItems: "center",
            gap: "14px",
            boxShadow: "0 10px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.04)",
            zIndex: 99,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "#64748b" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#F33431" }} />
            Saved 25s ago
          </div>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button
              type="button"
              style={{
                border: 0,
                background: "transparent",
                fontSize: "11.5px",
                fontWeight: 600,
                color: "#334155",
                cursor: "pointer",
                padding: "4px 8px",
              }}
            >
              Cancel
            </button>
            <button
              type="button"
              style={{
                border: "1px solid #e2e8f0",
                background: "#ffffff",
                borderRadius: "16px",
                padding: "5px 14px",
                fontSize: "11.5px",
                fontWeight: 600,
                color: "#334155",
                cursor: "pointer",
              }}
            >
              Save Draft
            </button>
            <button
              type="button"
              style={{
                border: 0,
                background: "#F33431",
                color: "#ffffff",
                borderRadius: "16px",
                padding: "6px 18px",
                fontSize: "11px",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)",
              }}
            >
              Create Customer
            </button>
          </div>
        </div>
      </>
    )}

        {/* ========================================================================= */}
        {/* TAB 2: CUSTOMERS DASHBOARD (Picture 1) */}
        {/* ========================================================================= */}
        {activeTab === "customers" && !selectedCustomer && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>
            {/* 5 KPI Stat Cards Grid (Exact Match Screenshot 1 & 3) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "14px" }}>
              {/* Card 1: Total Clients (Active Red Highlight Border & Filtering Badge) */}
              <div style={{ background: "#fff", border: "1.5px solid #f87171", borderRadius: "16px", padding: "16px 18px", boxShadow: "0 2px 8px rgba(248,113,113,0.08)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                    <Users size={18} />
                  </div>
                  <span style={{ background: "#f1f5f9", color: "#0f172a", borderRadius: "12px", padding: "3px 10px", fontSize: "10.5px", fontWeight: 700 }}>Filtering</span>
                </div>
                <div style={{ marginTop: "12px", fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>8</div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b", marginTop: "2px" }}>Total Clients</div>
              </div>

              {/* Card 2: Active Clients */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f8fafc", color: "#64748b", display: "grid", placeItems: "center" }}>
                  <UserCheck size={18} />
                </div>
                <div style={{ marginTop: "12px", fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>4</div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b", marginTop: "2px" }}>Active Clients</div>
              </div>

              {/* Card 3: Pending Clients */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f8fafc", color: "#64748b", display: "grid", placeItems: "center" }}>
                  <Clock size={18} />
                </div>
                <div style={{ marginTop: "12px", fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>2</div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b", marginTop: "2px" }}>Pending Clients</div>
              </div>

              {/* Card 4: Total Locations */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f8fafc", color: "#64748b", display: "grid", placeItems: "center" }}>
                  <MapPin size={18} />
                </div>
                <div style={{ marginTop: "12px", fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>42</div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b", marginTop: "2px" }}>Total Locations</div>
              </div>

              {/* Card 5: New This Month */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px 18px", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
                <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#f8fafc", color: "#64748b", display: "grid", placeItems: "center" }}>
                  <Sparkles size={18} />
                </div>
                <div style={{ marginTop: "12px", fontSize: "24px", fontWeight: 800, color: "#0f172a" }}>1</div>
                <div style={{ fontSize: "11px", fontWeight: 600, color: "#64748b", marginTop: "2px" }}>New This Month</div>
              </div>
            </div>

            {/* Filter Bar Row (Picture 1 Match) */}
            <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "12px 18px", display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", boxShadow: "0 2px 8px rgba(0,0,0,0.03)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "#475569" }}>
                <Filter size={14} />
                <span>Filters</span>
              </div>
              {[
                { label: "Status", options: ["All", "Active", "Pending", "Suspended"] },
                { label: "Business", options: ["All", "Retail", "Logistics", "Wholesale"] },
                { label: "Region", options: ["All", "NSW", "VIC", "QLD", "WA", "SA"] },
                { label: "Manager", options: ["All", "Aarav Shah", "James Doyle", "Mia Roberts"] },
                { label: "Portal", options: ["All", "Enabled", "Disabled"] },
                { label: "API", options: ["All", "Active", "Inactive"] },
              ].map((f, idx) => (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: "4px", background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "18px", padding: "4px 12px", fontSize: "11px", boxShadow: "0 1px 3px rgba(0,0,0,0.03)" }}>
                  <span style={{ color: "#64748b", fontWeight: 600 }}>{f.label}:</span>
                  <select style={{ border: 0, background: "transparent", fontSize: "11px", fontWeight: 700, color: "#0f172a", outline: "none", cursor: "pointer", appearance: "none" }}>
                    {f.options.map((opt) => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </select>
                  <ChevronDown size={12} color="#64748b" />
                </div>
              ))}
            </div>

            {/* Customers Table Container (Fixed width 100% matching screenshot 1:1) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.03)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "12px" }}>
                <thead>
                  <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "10.5px", fontWeight: 700 }}>
                    <th style={{ padding: "10px 8px 10px 14px", width: "32px", whiteSpace: "nowrap" }}>
                      <div style={{ width: "15px", height: "15px", borderRadius: "4px", border: "1.5px solid #ef4444" }} />
                    </th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Client ID ↕</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Client Name ↕</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Business Type ↕</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Joining Date ↕</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Locations ↕</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Assigned Manager ↕</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Email</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Phone</th>
                    <th style={{ padding: "10px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Status ↕</th>
                    <th style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap", color: "#64748b", fontWeight: 600 }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "CLI-10253", avatar: "HO", name: "Hana Osei", sub: "Osei Logistics", type: "Logistics", date: "01 July 2026", locs: 9, manager: "Aarav Shah", email: "hana@osei.co", phone: "+61 406 007 001", status: "Pending", bg: "#fef3c7", color: "#d97706" },
                    { id: "CLI-10252", avatar: "OB", name: "Owen Blake", sub: "Blake Interiors", type: "Retail", date: "15 June 2026", locs: 3, manager: "James Doyle", email: "owen@blake.au", phone: "+61 408 221 006", status: "Active", bg: "#dcfce7", color: "#15803d" },
                    { id: "CLI-10251", avatar: "ER", name: "Elena Rossi", sub: "Rossi Studio", type: "Retail", date: "02 Mar 2026", locs: 1, manager: "Mia Roberts", email: "elena@rossistudio.com", phone: "+61 405 776 100", status: "Suspended", bg: "#fee2e2", color: "#b91c1c" },
                    { id: "CLI-10249", avatar: "PK", name: "Priya Kapoor", sub: "Kapoor & Co", type: "Wholesale", date: "11 Feb 2026", locs: 2, manager: "Mia Roberts", email: "priya@kapoorco.com", phone: "+61 403 887 221", status: "Pending", bg: "#fef3c7", color: "#d97706" },
                    { id: "CLI-10248", avatar: "DN", name: "David Nguyen", sub: "Bluewave Logistics", type: "Logistics", date: "04 Jan 2026", locs: 12, manager: "Aarav Shah", email: "david@bluewave.io", phone: "+61 401 224 900", status: "Active", bg: "#dcfce7", color: "#15803d" },
                    { id: "CLI-10247", avatar: "SW", name: "Sarah Whitman", sub: "Whitman Interiors", type: "Retail", date: "18 Nov 2025", locs: 4, manager: "Aarav Shah", email: "sarah@whitman.co", phone: "+61 402 118 447", status: "Active", bg: "#dcfce7", color: "#15803d" },
                  ].map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedCustomer(row.id)}
                      style={{ borderBottom: "1px solid #f1f5f9", cursor: "pointer", transition: "background 0.15s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
                    >
                      <td style={{ padding: "10px 8px 10px 14px", whiteSpace: "nowrap" }}>
                        <div style={{ width: "15px", height: "15px", borderRadius: "4px", border: "1.5px solid #ef4444" }} />
                      </td>
                      <td style={{ padding: "10px 8px", fontWeight: 500, color: "#64748b", fontSize: "11px", whiteSpace: "nowrap" }}>{row.id}</td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center", flexShrink: 0 }}>
                            {row.avatar}
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.name}</div>
                            <div style={{ fontSize: "9.5px", color: "#94a3b8", fontWeight: 500, whiteSpace: "nowrap" }}>{row.sub}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "10px 8px", fontWeight: 600, color: "#334155", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.type}</td>
                      <td style={{ padding: "10px 8px", color: "#64748b", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.date}</td>
                      <td style={{ padding: "10px 8px", fontWeight: 700, color: "#0f172a", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.locs}</td>
                      <td style={{ padding: "10px 8px", fontWeight: 600, color: "#334155", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.manager}</td>
                      <td style={{ padding: "10px 8px", color: "#64748b", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.email}</td>
                      <td style={{ padding: "10px 8px", color: "#64748b", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.phone}</td>
                      <td style={{ padding: "10px 8px", whiteSpace: "nowrap" }}>
                        <span style={{ background: row.bg, color: row.color, borderRadius: "12px", padding: "2px 8px", fontSize: "10px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: "3px", whiteSpace: "nowrap" }}>
                          ● {row.status}
                        </span>
                      </td>
                      <td style={{ padding: "10px 8px", textAlign: "center", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCustomer(row.id);
                            }}
                            style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "6px", padding: "4px 10px", fontSize: "10.5px", fontWeight: 600, color: "#0f172a", cursor: "pointer", boxShadow: "0 1px 2px rgba(0,0,0,0.04)", whiteSpace: "nowrap" }}
                          >
                            View Profile
                          </button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#475569", cursor: "pointer", display: "grid", placeItems: "center", padding: "2px" }}>
                            <MoreHorizontal size={14} color="#334155" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Footer (Exact Match 2nd Picture) */}
              <div style={{ padding: "14px 20px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11.5px", color: "#64748b" }}>
                <div>Showing <b>1–6</b> of <b>8</b> clients</div>
                <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                    <ChevronLeft size={13} color="#94a3b8" />
                  </button>
                  <span style={{ fontSize: "11.5px", color: "#64748b" }}>Page <b style={{ color: "#0f172a" }}>1</b> / 2</span>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#334155", cursor: "pointer", display: "grid", placeItems: "center" }}>
                    <ChevronRight size={13} color="#334155" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* CUSTOMER PROFILE VIEW (Exact Match Screenshots 2, 3, 4, 5) */}
        {activeTab === "customers" && selectedCustomer && (
          <div style={{ display: "flex", flexDirection: "column", width: "100%" }}>
            {/* SUB-HEADER PILL TABS BAR */}
            <div
              style={{
                background: "#ffffff",
                borderBottom: "1px solid #e2e8f0",
                padding: "8px 24px",
                overflowX: "auto",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              <div style={{ display: "flex", gap: "6px", width: "max-content", paddingRight: "32px", alignItems: "center" }}>
                {[
                  { id: "basic", label: "Basic Details", icon: Building },
                  { id: "financial", label: "Financial Details", icon: CreditCard },
                  { id: "imt", label: "IMT Configuration", icon: Mail },
                  { id: "final", label: "Final Confirmation", icon: ShieldCheck },
                  { id: "locations", label: "Locations", icon: MapPin },
                  { id: "pricing", label: "Pricing", icon: DollarSign },
                  { id: "max", label: "MAX Portal", icon: Key },
                  { id: "api", label: "API Configuration", icon: Code },
                  { id: "instructions", label: "Job Instructions", icon: ClipboardList },
                  { id: "service", label: "Customer Service", icon: Headphones },
                  { id: "alert", label: "Alert Message", icon: AlertTriangle },
                ].map((tab) => {
                  const IconComp = tab.icon;
                  const isActive = profileTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setProfileTab(tab.id)}
                      style={{
                        border: isActive ? "1.5px solid #F33431" : "1px solid #cbd5e1",
                        background: isActive ? "#fff5f5" : "#ffffff",
                        color: isActive ? "#F33431" : "#64748b",
                        borderRadius: "20px",
                        padding: "4px 12px",
                        fontSize: "10.5px",
                        fontWeight: isActive ? 700 : 500,
                        display: "flex",
                        alignItems: "center",
                        gap: "5px",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      <IconComp size={12} color={isActive ? "#F33431" : "#64748b"} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* MAIN 2-COLUMN PROFILE CONTENT */}
            <main style={{ padding: "20px 28px", display: "grid", gridTemplateColumns: "1fr 340px", gap: "20px", alignItems: "start", width: "100%" }}>
              {/* LEFT COLUMN: FORM CARDS */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* 1. BASIC DETAILS CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                      <Building size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Basic Details</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Core identity for this client account.</p>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", marginTop: "4px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Client Name *</label>
                      <input type="text" defaultValue="Harvey Norman Pty Ltd" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Business Name *</label>
                      <input type="text" defaultValue="Harvey Norman" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Business Type *</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                        <select defaultValue="Retail" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#0f172a", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                          <option value="Retail">Retail</option>
                          <option value="Logistics">Logistics</option>
                          <option value="Wholesale">Wholesale</option>
                        </select>
                        <ChevronDown size={14} color="#64748b" />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Client ID</label>
                      <input type="text" defaultValue="CL-3882" readOnly style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", background: "#f8fafc", outline: "none", fontFamily: "'JetBrains Mono', monospace" }} />
                      <span style={{ fontSize: "10px", color: "#94a3b8" }}>Auto-generated and read-only.</span>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>ABN / Registration Number</label>
                      <input type="text" defaultValue="12 345 678 901" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Business Email *</label>
                      <input type="email" defaultValue="ops@harveynorman.com" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Phone Number *</label>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", alignItems: "center", gap: "6px", width: "90px", background: "#ffffff" }}>
                        <span style={{ fontSize: "13px" }}>🇦🇺</span>
                        <span style={{ fontSize: "12px", color: "#0f172a", fontWeight: 600 }}>+61</span>
                        <ChevronDown size={12} color="#64748b" />
                      </div>
                      <input type="text" defaultValue="4XX XXX XXX" style={{ flex: 1, border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Notes</label>
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                      <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "6px 10px", display: "flex", gap: "12px", color: "#64748b" }}>
                        <Bold size={13} style={{ cursor: "pointer" }} />
                        <Italic size={13} style={{ cursor: "pointer" }} />
                        <List size={13} style={{ cursor: "pointer" }} />
                        <ListOrdered size={13} style={{ cursor: "pointer" }} />
                        <LinkIcon size={13} style={{ cursor: "pointer" }} />
                      </div>
                      <textarea placeholder="Internal notes about this client..." rows={3} style={{ width: "100%", border: 0, padding: "8px 12px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a" }} />
                    </div>
                  </div>
                </div>

                {/* 2. FINANCIAL DETAILS CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                      <CreditCard size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Financial Details</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Payment, banking, and invoicing setup.</p>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Payment Method *</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                        <select defaultValue="Invoice" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#0f172a", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                          <option value="Invoice">Invoice</option>
                          <option value="Credit Card">Credit Card</option>
                          <option value="Direct Debit">Direct Debit</option>
                        </select>
                        <ChevronDown size={14} color="#64748b" />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Business Name on Invoice</label>
                      <input type="text" placeholder="" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Account Email</label>
                      <input type="email" defaultValue="accounts@harveynorman.com" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Invoice Payment Type</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                        <select defaultValue="Net 30" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#0f172a", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                          <option value="Net 30">Net 30</option>
                          <option value="Net 14">Net 14</option>
                          <option value="Net 7">Net 7</option>
                          <option value="Prepaid">Prepaid</option>
                        </select>
                        <ChevronDown size={14} color="#64748b" />
                      </div>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Accounts Contact</label>
                      <input type="text" defaultValue="Name - phone" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Discount %</label>
                      <input type="number" defaultValue={0} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Invoice Terms</label>
                    <textarea rows={2} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", resize: "vertical" }} />
                  </div>
                </div>

                {/* 3. IMT CONFIGURATION CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                      <Mail size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>IMT Configuration</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Distribution lists for IMT and POD notifications.</p>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>IMT Email(s)</label>
                      <input type="text" defaultValue="imt1@company.com, imt2@company.com" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                      <span style={{ fontSize: "10px", color: "#94a3b8" }}>Comma-separated. Multiple recipients supported.</span>
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>POD Email(s)</label>
                      <input type="text" defaultValue="pod@company.com" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                      <span style={{ fontSize: "10px", color: "#94a3b8" }}>Proof-of-delivery recipients.</span>
                    </div>
                  </div>
                </div>

                {/* 4. FINAL CONFIRMATION CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Final Confirmation</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>How this client confirms bookings.</p>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                    {[
                      { id: "sms", title: "Auto SMS", desc: "Automated SMS sent for every job." },
                      { id: "call", title: "Auto Call", desc: "Automated voice call to the primary contact." },
                      { id: "manual", title: "Manual Confirmation", desc: "Operator confirms by phone or email." },
                    ].map((c) => {
                      const isSel = confirmationType === c.id;
                      return (
                        <div
                          key={c.id}
                          onClick={() => setConfirmationType(c.id as "sms" | "call" | "manual")}
                          style={{
                            border: isSel ? "1.5px solid #f87171" : "1px solid #e2e8f0",
                            background: isSel ? "#fff5f5" : "#ffffff",
                            borderRadius: "10px",
                            padding: "14px",
                            cursor: "pointer",
                            display: "flex",
                            flexDirection: "column",
                            gap: "4px",
                            transition: "all 0.15s ease",
                          }}
                        >
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <div style={{ width: "14px", height: "14px", borderRadius: "50%", border: isSel ? "4px solid #F33431" : "1.5px solid #cbd5e1", background: "#ffffff" }} />
                            <b style={{ fontSize: "12px", color: "#0f172a" }}>{c.title}</b>
                          </div>
                          <span style={{ fontSize: "10.5px", color: "#64748b", marginTop: "2px" }}>{c.desc}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* 5. LOCATIONS CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                        <MapPin size={16} />
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Locations</h3>
                        <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Warehouses, stores, and delivery points.</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsAddLocationModalOpen(true)}
                      style={{
                        border: 0,
                        background: "#F33431",
                        color: "#ffffff",
                        borderRadius: "8px",
                        padding: "6px 14px",
                        fontSize: "11.5px",
                        fontWeight: 600,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        boxShadow: "0 1px 2px rgba(243, 52, 49, 0.2)",
                      }}
                    >
                      <Plus size={13} /> Add Location
                    </button>
                  </div>

                  {/* Location Accordion Box */}
                  <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", overflow: "hidden" }}>
                    <div style={{ padding: "12px 16px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#fee2e2", color: "#F33431", display: "grid", placeItems: "center" }}>
                          <MapPin size={14} />
                        </div>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ fontWeight: 600, fontSize: "12px", color: "#0f172a" }}>Sydney HQ</span>
                            <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "8px", padding: "1px 6px", fontSize: "9.5px", fontWeight: 600 }}>● Active</span>
                          </div>
                          <span style={{ fontSize: "10px", color: "#64748b" }}>Level 8, 100 George St, Sydney NSW</span>
                        </div>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "11px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                          <Copy size={12} /> Duplicate
                        </button>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#ef4444", cursor: "pointer", display: "grid", placeItems: "center" }}>
                          <Trash2 size={13} />
                        </button>
                        <ChevronDown size={14} color="#64748b" />
                      </div>
                    </div>

                    <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Location Name</label>
                          <input type="text" defaultValue="Sydney HQ" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                        </div>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Type</label>
                          <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                            <select defaultValue="Warehouse" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#0f172a", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                              <option value="Warehouse">Warehouse</option>
                              <option value="Store">Store</option>
                              <option value="Delivery Point">Delivery Point</option>
                            </select>
                            <ChevronDown size={14} color="#64748b" />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Address</label>
                        <input type="text" defaultValue="" placeholder="" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Contact</label>
                          <input type="text" defaultValue="Emma Chen" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                        </div>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Phone</label>
                          <input type="text" defaultValue="+61 2 8000 1122" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                        </div>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Operating Hours</label>
                          <input type="text" defaultValue="Mon–Fri 8:00–18:00" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                        </div>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Email</label>
                          <input type="email" defaultValue="emma@harveynorman.com" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                        </div>
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Location Notes</label>
                        <textarea placeholder="Loading dock notes, access instructions..." rows={2} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", resize: "vertical", background: "#ffffff" }} />
                      </div>

                      <div>
                        <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Standard Operating Procedure (SOP)</label>
                        <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                          <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "6px 10px", display: "flex", gap: "12px", color: "#64748b" }}>
                            <Bold size={13} style={{ cursor: "pointer" }} />
                            <Italic size={13} style={{ cursor: "pointer" }} />
                            <List size={13} style={{ cursor: "pointer" }} />
                            <ListOrdered size={13} style={{ cursor: "pointer" }} />
                            <LinkIcon size={13} style={{ cursor: "pointer" }} />
                          </div>
                          <textarea placeholder="Site-specific SOP for drivers and operations..." rows={3} style={{ width: "100%", border: 0, padding: "8px 10px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a" }} />
                        </div>
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", alignItems: "end" }}>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Attachments</label>
                          <div style={{ display: "flex", gap: "8px" }}>
                            <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: 500, color: "#334155", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                              <Download size={12} /> Upload PDF
                            </button>
                            <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: 500, color: "#334155", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                              <Upload size={12} /> Upload Image
                            </button>
                          </div>
                        </div>
                        <div>
                          <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Hyperlinks</label>
                          <div style={{ display: "flex", gap: "6px" }}>
                            <input type="text" placeholder="https://..." style={{ flex: 1, border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                            <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer" }}>
                              + Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6. MAX PORTAL CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                      <Key size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>MAX Portal</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Self-service portal access for this client.</p>
                    </div>
                  </div>

                  <div style={{ border: "1px solid #f1f5f9", background: "#f8fafc", borderRadius: "10px", padding: "12px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <b style={{ fontSize: "12px", color: "#0f172a" }}>Enable Portal</b>
                      <p style={{ margin: "1px 0 0", fontSize: "10.5px", color: "#64748b" }}>Allow this client to sign in to the MAX Portal.</p>
                    </div>
                    <div
                      onClick={() => setEnablePortal(!enablePortal)}
                      style={{
                        width: "36px",
                        height: "20px",
                        borderRadius: "12px",
                        background: enablePortal ? "#F33431" : "#cbd5e1",
                        padding: "2px",
                        cursor: "pointer",
                        display: "flex",
                        justifyContent: enablePortal ? "flex-end" : "flex-start",
                        transition: "all 0.2s",
                      }}
                    >
                      <div style={{ width: "16px", height: "16px", borderRadius: "50%", background: "#ffffff" }} />
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 600, color: "#334155" }}>Credential Mode</span>
                    <div style={{ display: "flex", gap: "4px" }}>
                      <button type="button" onClick={() => setCredentialMode("auto")} style={{ border: 0, background: credentialMode === "auto" ? "#0f172a" : "#f1f5f9", color: credentialMode === "auto" ? "#ffffff" : "#64748b", borderRadius: "6px", padding: "4px 12px", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>
                        Auto Generate
                      </button>
                      <button type="button" onClick={() => setCredentialMode("manual")} style={{ border: 0, background: credentialMode === "manual" ? "#0f172a" : "#f1f5f9", color: credentialMode === "manual" ? "#ffffff" : "#64748b", borderRadius: "6px", padding: "4px 12px", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>
                        Manual Entry
                      </button>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Username</label>
                      <input type="text" defaultValue="harvey.norman.ops" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff" }} />
                    </div>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Password</label>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <div style={{ position: "relative", flex: 1 }}>
                          <input type={showPassword ? "text" : "password"} defaultValue="Ax7#kL9pQ2rT" style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 30px 7px 10px", fontSize: "12px", color: "#0f172a", outline: "none", background: "#ffffff", fontFamily: "'JetBrains Mono', monospace" }} />
                          <button type="button" onClick={() => setShowPassword(!showPassword)} style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", border: 0, background: "transparent", cursor: "pointer", padding: 0 }}>
                            {showPassword ? <EyeOff size={13} color="#64748b" /> : <Eye size={13} color="#64748b" />}
                          </button>
                        </div>
                        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "0 10px", fontSize: "11px", color: "#334155", cursor: "pointer" }}><Copy size={12} /></button>
                        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "0 10px", fontSize: "11px", color: "#334155", cursor: "pointer" }}><RotateCw size={12} /></button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 7. API CONFIGURATION CARD */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                      <Code size={16} />
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>API Configuration</h3>
                      <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Programmatic access credentials.</p>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>API Endpoint</label>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <input type="text" readOnly defaultValue="https://api.movemystuff.com.au/v2/partners/harvey-norman" style={{ flex: 1, border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", background: "#f8fafc", outline: "none", fontFamily: "'JetBrains Mono', monospace" }} />
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "0 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Copy size={12} /> Copy
                      </button>
                    </div>
                  </div>

                  <div>
                    <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>API Token</label>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <input type="text" readOnly defaultValue="mms_live_9x7hk3n2QcTvZa84rE1yLpS0dY0mWfWj" style={{ flex: 1, border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", fontSize: "12px", color: "#0f172a", background: "#f8fafc", outline: "none", fontFamily: "'JetBrains Mono', monospace" }} />
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "0 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Copy size={12} /> Copy
                      </button>
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "8px", padding: "0 12px", fontSize: "11.5px", fontWeight: 600, color: "#334155", cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                        <RotateCw size={12} /> Regenerate
                      </button>
                    </div>
                  </div>

                  <a href="#docs" style={{ color: "#F33431", fontSize: "11.5px", fontWeight: 600, textDecoration: "none", display: "flex", alignItems: "center", gap: "4px", width: "max-content", marginTop: "2px" }}>
                    <FileText size={12} color="#F33431" /> API Documentation
                  </a>
                </div>

                {/* 8. JOB INSTRUCTIONS CARD (Screenshot 1) */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                        <ClipboardList size={16} />
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Job Instructions</h3>
                        <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Operational notes for jobs booked under this client.</p>
                      </div>
                    </div>
                    <ChevronDown size={14} color="#64748b" />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Driver Notes</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                        <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "6px 10px", display: "flex", gap: "12px", color: "#64748b" }}>
                          <Bold size={13} style={{ cursor: "pointer" }} />
                          <Italic size={13} style={{ cursor: "pointer" }} />
                          <List size={13} style={{ cursor: "pointer" }} />
                          <ListOrdered size={13} style={{ cursor: "pointer" }} />
                          <LinkIcon size={13} style={{ cursor: "pointer" }} />
                        </div>
                        <textarea placeholder="e.g. Ring doorbell twice on arrival..." rows={3} style={{ width: "100%", border: 0, padding: "8px 10px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a" }} />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Operations Notes</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                        <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "6px 10px", display: "flex", gap: "12px", color: "#64748b" }}>
                          <Bold size={13} style={{ cursor: "pointer" }} />
                          <Italic size={13} style={{ cursor: "pointer" }} />
                          <List size={13} style={{ cursor: "pointer" }} />
                          <ListOrdered size={13} style={{ cursor: "pointer" }} />
                          <LinkIcon size={13} style={{ cursor: "pointer" }} />
                        </div>
                        <textarea placeholder="e.g. Confirm asset tag before dispatch..." rows={3} style={{ width: "100%", border: 0, padding: "8px 10px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a" }} />
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>SOP Links</label>
                      <textarea placeholder="https://..." rows={2} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 10px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a", background: "#ffffff" }} />
                      <span style={{ fontSize: "10px", color: "#94a3b8" }}>One URL per line.</span>
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Location SOP</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                        <select style={{ border: 0, background: "transparent", fontSize: "12px", color: "#64748b", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                          <option value="">Select a location SOP</option>
                          <option value="Sydney HQ SOP">Sydney HQ SOP</option>
                          <option value="Melbourne DC SOP">Melbourne DC SOP</option>
                        </select>
                        <ChevronDown size={14} color="#64748b" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* 9. CUSTOMER SERVICE INSTRUCTIONS CARD (Screenshot 2) */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                        <Headphones size={16} />
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Customer Service Instructions</h3>
                        <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>How to greet, handle complaints, and escalate.</p>
                      </div>
                    </div>
                    <ChevronDown size={14} color="#64748b" />
                  </div>

                  <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", overflow: "hidden" }}>
                    <div style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", padding: "6px 10px", display: "flex", gap: "12px", color: "#64748b" }}>
                      <Bold size={13} style={{ cursor: "pointer" }} />
                      <Italic size={13} style={{ cursor: "pointer" }} />
                      <List size={13} style={{ cursor: "pointer" }} />
                      <ListOrdered size={13} style={{ cursor: "pointer" }} />
                      <LinkIcon size={13} style={{ cursor: "pointer" }} />
                    </div>
                    <textarea placeholder="Greeting · Complaint handling · Escalation path · Special handling..." rows={4} style={{ width: "100%", border: 0, padding: "10px 12px", fontSize: "12px", outline: "none", resize: "none", color: "#0f172a" }} />
                  </div>
                </div>

                {/* 10. ALERT FLASH MESSAGE CARD (Screenshot 2) */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "32px", height: "32px", borderRadius: "8px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                        <AlertTriangle size={16} />
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Alert Flash Message</h3>
                        <p style={{ margin: "1px 0 0", fontSize: "11px", color: "#64748b" }}>Shown across the app when this client is opened.</p>
                      </div>
                    </div>
                    <ChevronDown size={14} color="#64748b" />
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "1fr 140px", gap: "14px" }}>
                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Alert Message</label>
                      <textarea placeholder="e.g. Client requires COD only until further notice." rows={2} style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 10px", fontSize: "12px", outline: "none", resize: "vertical", color: "#0f172a", background: "#ffffff" }} />
                    </div>

                    <div>
                      <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>Severity</label>
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                        <select defaultValue="Information" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#0f172a", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                          <option value="Information">Information</option>
                          <option value="Warning">Warning</option>
                          <option value="Critical">Critical</option>
                        </select>
                        <ChevronDown size={14} color="#64748b" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <span style={{ fontSize: "10px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: "6px" }}>LIVE PREVIEW</span>
                    <div style={{ background: "#fff5f5", border: "1px solid #fecaca", borderRadius: "8px", padding: "10px 14px", display: "flex", alignItems: "center", gap: "8px", color: "#ef4444", fontSize: "11.5px" }}>
                      <AlertCircle size={14} color="#ef4444" />
                      <span>Preview will appear here...</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: CUSTOMER PREVIEW CARD (Screenshots 2-5) */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px", display: "flex", flexDirection: "column", gap: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", position: "sticky", top: "80px" }}>
                <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Customer Preview</h3>

                {/* Quick Stats Grid */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Quick Stats</span>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
                    <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px" }}>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>Total Locations</span>
                      <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>5</div>
                    </div>
                    <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px" }}>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>Active Services</span>
                      <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>4</div>
                    </div>
                    <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px" }}>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>Total Jobs</span>
                      <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>127</div>
                    </div>
                    <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px" }}>
                      <span style={{ fontSize: "11px", color: "#64748b" }}>Documents</span>
                      <div style={{ fontSize: "18px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>8</div>
                    </div>
                  </div>
                </div>

                {/* Portal & API Status */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Portal & API Status</span>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11.5px" }}>
                    <span style={{ color: "#334155", fontWeight: 500 }}>MAX Portal</span>
                    <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "8px", padding: "2px 8px", fontSize: "10px", fontWeight: 600 }}>● Enabled</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11.5px" }}>
                    <span style={{ color: "#334155", fontWeight: 500 }}>API Access</span>
                    <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "8px", padding: "2px 8px", fontSize: "10px", fontWeight: 600 }}>● Enabled</span>
                  </div>
                </div>

                {/* Financial Summary */}
                <div style={{ display: "flex", flexDirection: "column", gap: "8px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Financial Summary</span>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11.5px" }}>
                    <span style={{ color: "#64748b" }}>Payment Method</span>
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>Bank Transfer</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11.5px" }}>
                    <span style={{ color: "#64748b" }}>Invoice Terms</span>
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>Net 30</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11.5px" }}>
                    <span style={{ color: "#64748b" }}>Discount</span>
                    <span style={{ color: "#0f172a", fontWeight: 600 }}>5%</span>
                  </div>
                </div>

                {/* Recent Activity */}
                <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
                  <span style={{ fontSize: "10.5px", fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Recent Activity</span>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#f1f5f9", color: "#64748b", display: "grid", placeItems: "center" }}>
                      <Mail size={12} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#0f172a" }}>Email updated</span>
                      <span style={{ fontSize: "10px", color: "#94a3b8" }}>2 days ago</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#f1f5f9", color: "#64748b", display: "grid", placeItems: "center" }}>
                      <MapPin size={12} />
                    </div>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontSize: "11.5px", fontWeight: 600, color: "#0f172a" }}>Location added</span>
                      <span style={{ fontSize: "10px", color: "#94a3b8" }}>4 days ago</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Alert Card */}
                <div style={{ background: "#fffbeb", border: "1px solid #fef3c7", borderRadius: "10px", padding: "10px 12px", fontSize: "11px", color: "#b45309", display: "flex", alignItems: "flex-start", gap: "6px", marginTop: "4px" }}>
                  <AlertTriangle size={14} color="#d97706" style={{ flexShrink: 0, marginTop: "1px" }} />
                  <span style={{ lineHeight: "1.4" }}>
                    <b>Alert:</b> Customer requires POD confirmation before unloading.
                  </span>
                </div>
              </div>
            </main>
          </div>
        )}

        {/* ========================================================================= */}
        {/* TAB 3: PRICING TABLES DASHBOARD & DETAIL VIEW (Exact 1:1 Match Screenshots) */}
        {/* ========================================================================= */}
        {activeTab === "tables" && !selectedTable && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "18px", width: "100%" }}>
            {/* 5 KPI Stat Cards Grid (Exact 1:1 Match Screenshots) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "14px" }}>
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px" }}>TOTAL PRICING TABLES</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="18" x="3" y="3" rx="2" />
                    <path d="M3 9h18" />
                    <path d="M9 21V9" />
                  </svg>
                </div>
                <div style={{ marginTop: "8px", fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>8</div>
              </div>

              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px" }}>ACTIVE</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div style={{ marginTop: "8px", fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>5</div>
              </div>

              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px" }}>DRAFTS</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <div style={{ marginTop: "8px", fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>2</div>
              </div>

              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px" }}>PUBLISHED VERSIONS</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F33431" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                </div>
                <div style={{ marginTop: "8px", fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>47</div>
              </div>

              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 18px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "9.5px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px" }}>CUSTOMERS USING</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <div style={{ marginTop: "8px", fontSize: "24px", fontWeight: 700, color: "#0f172a" }}>12</div>
              </div>
            </div>

            {/* Filter Bar Row (Exact 1:1 Match Screenshots) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                <Filter size={14} color="#64748b" />
                {[
                  { label: "All customers", options: ["All customers", "Kennards Removals", "Allied Pickfords", "Grace Removals", "Two Men and a Truck"] },
                  { label: "All regions", options: ["All regions", "NSW Metro", "NSW Regional", "VIC", "QLD", "WA", "SA"] },
                  { label: "All statuses", options: ["All statuses", "ACTIVE", "DRAFT"] },
                  { label: "All models", options: ["All models", "Zone-based", "CBM-based", "Hybrid", "Flat-rate"] },
                ].map((f, idx) => (
                  <div key={idx} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "6px" }}>
                    <select style={{ border: 0, background: "transparent", fontSize: "11.5px", fontWeight: 500, color: "#334155", outline: "none", cursor: "pointer", appearance: "none" }}>
                      {f.options.map((opt) => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                    <ChevronDown size={12} color="#64748b" />
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 12px", width: "240px" }}>
                <Search size={13} color="#94a3b8" />
                <input type="text" placeholder="Search by name, customer, ID..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11.5px", width: "100%", color: "#0f172a" }} />
              </div>
            </div>

            {/* Pricing Tables Table Container (Exact 1:1 Match Screenshots) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11.5px" }}>
                <thead>
                  <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.4px" }}>
                    <th style={{ padding: "12px 8px 12px 16px", width: "32px", whiteSpace: "nowrap" }}>
                      <div style={{ width: "15px", height: "15px", borderRadius: "4px", border: "1.5px solid #F33431", background: "#ffffff" }} />
                    </th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>PRICING ID</th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                        CUSTOMER / TABLE <ArrowUpDown size={11} color="#64748b" />
                      </span>
                    </th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>REGION</th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>MODEL</th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>ROWS</th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>VERSION</th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>STATUS</th>
                    <th style={{ padding: "12px 8px", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}>UPDATED</th>
                    <th style={{ padding: "12px 8px", textAlign: "center", whiteSpace: "nowrap", color: "#64748b", fontWeight: 700 }}></th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "PT-10241", title: "Metro Standard 2025", sub: "Kennards Removals", region: "NSW Metro", model: "Zone-based", rows: "4,820", version: "v3.2", status: "ACTIVE", updated: "2 hours ago", author: "by L. Nguyen", border: "#bbf7d0", bg: "#f0fdf4", color: "#16a34a" },
                    { id: "PT-10240", title: "Regional NSW Q4", sub: "Kennards Removals", region: "NSW Regional", model: "CBM-based", rows: "2,140", version: "v1.8", status: "ACTIVE", updated: "Yesterday", author: "by M. Chen", border: "#bbf7d0", bg: "#f0fdf4", color: "#16a34a" },
                    { id: "PT-10239", title: "VIC Interstate 2025", sub: "Allied Pickfords", region: "VIC", model: "Hybrid", rows: "8,210", version: "v2.0-draft", status: "DRAFT", updated: "3 days ago", author: "by S. Patel", border: "#fde68a", bg: "#fffbeb", color: "#d97706" },
                    { id: "PT-10238", title: "QLD Coastal", sub: "Grace Removals", region: "QLD", model: "Zone-based", rows: "3,610", version: "v4.1", status: "ACTIVE", updated: "5 days ago", author: "by A. Robinson", border: "#bbf7d0", bg: "#f0fdf4", color: "#16a34a" },
                    { id: "PT-10237", title: "SA Basic Flat", sub: "Two Men and a Truck", region: "SA", model: "Flat-rate", rows: "420", version: "v1.0", status: "DRAFT", updated: "1 week ago", author: "by J. Doyle", border: "#fde68a", bg: "#fffbeb", color: "#d97706" },
                    { id: "PT-10236", title: "WA Perth Metro", sub: "Grace Removals", region: "WA", model: "CBM-based", rows: "1,980", version: "v2.4", status: "ACTIVE", updated: "1 week ago", author: "by S. Patel", border: "#bbf7d0", bg: "#f0fdf4", color: "#16a34a" },
                  ].map((row) => (
                    <tr
                      key={row.id}
                      onClick={() => {
                        setSelectedTable(row.id);
                        setTableDetailTab("overview");
                      }}
                      style={{ borderBottom: "1px solid #f1f5f9", cursor: "pointer", transition: "background 0.15s ease" }}
                      onMouseEnter={(e) => (e.currentTarget.style.background = "#f8fafc")}
                      onMouseLeave={(e) => (e.currentTarget.style.background = "#ffffff")}
                    >
                      <td style={{ padding: "12px 8px 12px 16px", whiteSpace: "nowrap" }} onClick={(e) => e.stopPropagation()}>
                        <div style={{ width: "15px", height: "15px", borderRadius: "4px", border: "1.5px solid #F33431", background: "#ffffff", cursor: "pointer" }} />
                      </td>
                      <td style={{ padding: "12px 8px", fontWeight: 500, color: "#64748b", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.id}</td>
                      <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "12px" }}>{row.title}</div>
                        <div style={{ fontSize: "10.5px", color: "#64748b", fontWeight: 400, marginTop: "1px" }}>{row.sub}</div>
                      </td>
                      <td style={{ padding: "12px 8px", fontWeight: 500, color: "#0f172a", fontSize: "12px", whiteSpace: "nowrap" }}>{row.region}</td>
                      <td style={{ padding: "12px 8px", color: "#0f172a", fontSize: "12px", fontWeight: 500, whiteSpace: "nowrap" }}>{row.model}</td>
                      <td style={{ padding: "12px 8px", fontWeight: 600, color: "#0f172a", fontSize: "12px", whiteSpace: "nowrap" }}>{row.rows}</td>
                      <td style={{ padding: "12px 8px", fontWeight: 500, color: "#0f172a", fontSize: "12px", whiteSpace: "nowrap" }}>{row.version}</td>
                      <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                        <span style={{ background: row.bg, border: `1px solid ${row.border}`, color: row.color, borderRadius: "6px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.5px", display: "inline-block", whiteSpace: "nowrap" }}>
                          {row.status}
                        </span>
                      </td>
                      <td style={{ padding: "12px 8px", whiteSpace: "nowrap" }}>
                        <div style={{ fontSize: "11.5px", color: "#64748b", fontWeight: 400 }}>{row.updated}</div>
                        <div style={{ fontSize: "10.5px", color: "#94a3b8", fontWeight: 400 }}>{row.author}</div>
                      </td>
                      <td style={{ padding: "12px 8px", textAlign: "center", whiteSpace: "nowrap" }} onClick={(e) => e.stopPropagation()}>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#475569", cursor: "pointer", display: "grid", placeItems: "center", padding: "2px" }}>
                          <MoreHorizontal size={14} color="#475569" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Footer */}
              <div style={{ padding: "12px 18px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11.5px", color: "#64748b" }}>
                <div>Showing <b>1–6</b> of <b>8</b></div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                    <ChevronLeft size={13} color="#94a3b8" />
                  </button>
                  <span style={{ fontSize: "11.5px", color: "#64748b" }}>Page <b style={{ color: "#0f172a" }}>1</b> of 2</span>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#334155", cursor: "pointer", display: "grid", placeItems: "center" }}>
                    <ChevronRight size={13} color="#334155" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* PRICING TABLE DETAILS VIEW (Exact 1:1 Match Screenshots 1, 2, 3, 4, 5) */}
        {/* ========================================================================= */}
        {activeTab === "tables" && selectedTable && (
          <main style={{ padding: "16px 28px", display: "flex", flexDirection: "column", gap: "14px", width: "100%" }}>
            {/* 1. Header Area (1:1 Match 4th Picture - Compact 90% Scale) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "8px", width: "100%", padding: "2px 0 8px" }}>
              {/* Row 1: Title on left, Action buttons on far right */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                <h2 style={{ margin: 0, fontSize: "17px", fontWeight: 700, color: "#0f172a" }}>Pricing Table</h2>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                  <button
                    type="button"
                    style={{
                      border: "1px solid #e2e8f0",
                      background: "#ffffff",
                      color: "#334155",
                      borderRadius: "6px",
                      padding: "5px 12px",
                      fontSize: "11px",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: "5px",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    <Upload size={12} color="#64748b" /> Export
                  </button>
                  <button
                    type="button"
                    style={{
                      border: "1px solid #e2e8f0",
                      background: "#ffffff",
                      color: "#F33431",
                      borderRadius: "6px",
                      padding: "5px 14px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    Save Draft
                  </button>
                  <button
                    type="button"
                    style={{
                      border: 0,
                      background: "#F33431",
                      color: "#ffffff",
                      borderRadius: "6px",
                      padding: "5px 18px",
                      fontSize: "11px",
                      fontWeight: 600,
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    Publish
                  </button>
                  <button
                    type="button"
                    style={{
                      border: "1px solid #e2e8f0",
                      background: "#ffffff",
                      color: "#64748b",
                      borderRadius: "6px",
                      padding: "5px 8px",
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                      outline: "none",
                    }}
                  >
                    <MoreVertical size={13} />
                  </button>
                </div>
              </div>

              {/* Row 2: Metadata items in a single horizontal row */}
              <div style={{ display: "flex", alignItems: "center", gap: "20px", fontSize: "11px", flexWrap: "wrap" }}>
                <span>
                  <span style={{ color: "#94a3b8" }}>Customer:</span>{" "}
                  <strong style={{ color: "#0f172a", fontWeight: 600, marginLeft: "3px" }}>Harvey Norman — Bondi</strong>
                </span>
                <span>
                  <span style={{ color: "#94a3b8" }}>Region:</span>{" "}
                  <strong style={{ color: "#0f172a", fontWeight: 600, marginLeft: "3px" }}>Sydney Metro</strong>
                </span>
                <span>
                  <span style={{ color: "#94a3b8" }}>Version:</span>{" "}
                  <strong style={{ color: "#0f172a", fontWeight: 600, marginLeft: "3px" }}>V3.2</strong>
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                  <span style={{ color: "#94a3b8" }}>Status:</span>
                  <span
                    style={{
                      background: "#d1fae5",
                      color: "#059669",
                      borderRadius: "10px",
                      padding: "1.5px 7px",
                      fontSize: "10px",
                      fontWeight: 600,
                    }}
                  >
                    ● Active
                  </span>
                </span>
                <span>
                  <span style={{ color: "#94a3b8" }}>Last Updated:</span>{" "}
                  <strong style={{ color: "#0f172a", fontWeight: 600, marginLeft: "3px" }}>July 8, 2026 at 10:30 AM</strong>
                </span>
                <span>
                  <span style={{ color: "#94a3b8" }}>Updated By:</span>{" "}
                  <strong style={{ color: "#0f172a", fontWeight: 600, marginLeft: "3px" }}>Liam Carter</strong>
                </span>
              </div>
            </div>

            {/* 2. Detail Tabs Bar (Screenshots 1-5) */}
            <div style={{ display: "flex", gap: "20px", borderBottom: "1px solid #e2e8f0", paddingLeft: "2px" }}>
              {[
                { id: "overview", label: "Overview" },
                { id: "matrix", label: "Pricing Matrix", count: "2,345" },
                { id: "addons", label: "Add-on Services", count: "24" },
                { id: "history", label: "History", count: "3 versions" },
              ].map((tab) => {
                const isActive = tableDetailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTableDetailTab(tab.id as "overview" | "matrix" | "addons" | "history")}
                    style={{
                      border: 0,
                      background: "transparent",
                      padding: "8px 0 10px",
                      borderBottom: isActive ? "2px solid #F33431" : "2px solid transparent",
                      color: isActive ? "#F33431" : "#64748b",
                      fontWeight: isActive ? 700 : 500,
                      fontSize: "12px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <span>{tab.label}</span>
                    {tab.count && (
                      <span
                        style={{
                          background: isActive && tab.id === "addons" ? "#fee2e2" : "#f1f5f9",
                          color: isActive && tab.id === "addons" ? "#F33431" : "#64748b",
                          borderRadius: "10px",
                          padding: "1px 6px",
                          fontSize: "9.5px",
                          fontWeight: 700,
                        }}
                      >
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* ========================================================= */}
            {/* TAB 1: OVERVIEW (Screenshots 1 & 2) */}
            {/* ========================================================= */}
            {tableDetailTab === "overview" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Quick Actions Card */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Quick Actions</h3>
                    <p style={{ margin: "3px 0 0", fontSize: "12px", color: "#64748b" }}>Manage your pricing table efficiently. Jump to any section or perform common actions.</p>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <button
                      type="button"
                      onClick={() => setTableDetailTab("matrix")}
                      style={{ border: 0, background: "transparent", color: "#0f172a", fontSize: "12.5px", fontWeight: 600, cursor: "pointer" }}
                    >
                      Edit Pricing
                    </button>
                    <button
                      type="button"
                      onClick={() => setTableDetailTab("addons")}
                      style={{ border: 0, background: "transparent", color: "#0f172a", fontSize: "12.5px", fontWeight: 600, cursor: "pointer" }}
                    >
                      Manage Add-ons
                    </button>
                    <button
                      type="button"
                      style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "8px", padding: "6px 14px", fontSize: "12px", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}
                    >
                      <Upload size={13} color="#64748b" /> Export
                    </button>
                  </div>
                </div>

                {/* 2x2 Grid of Enclosed Information Cards */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  {/* Card 1: Customer Information */}
                  <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                    <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Customer Information</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px", marginTop: "4px" }}>
                      {[
                        { label: "Client Name", value: "Harvey Norman — Bondi" },
                        { label: "Business Name", value: "Harvey Norman Pty Ltd" },
                        { label: "Business Type", value: "Corporation" },
                        { label: "Region", value: "Sydney Metro" },
                        { label: "Assigned Manager", value: "Liam Carter" },
                        { label: "Contract Start", value: "January 15, 2026" },
                      ].map((item, idx) => (
                        <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: idx < 5 ? "1px solid #f8fafc" : "none" }}>
                          <span style={{ color: "#64748b", fontWeight: 400 }}>{item.label}</span>
                          <span style={{ color: "#0f172a", fontWeight: 600 }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card 2: Financial Summary */}
                  <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                    <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Financial Summary</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px", marginTop: "4px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid #f8fafc" }}>
                        <span style={{ color: "#64748b", fontWeight: 400 }}>Payment Method</span>
                        <span style={{ color: "#0f172a", fontWeight: 600 }}>Bank Transfer</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid #f8fafc" }}>
                        <span style={{ color: "#64748b", fontWeight: 400 }}>Invoice Terms</span>
                        <span style={{ color: "#0f172a", fontWeight: 600 }}>Net 30</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid #f8fafc" }}>
                        <span style={{ color: "#64748b", fontWeight: 400 }}>Discount</span>
                        <span style={{ color: "#16a34a", fontWeight: 700 }}>5%</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid #f8fafc" }}>
                        <span style={{ color: "#64748b", fontWeight: 400 }}>Currency</span>
                        <span style={{ color: "#0f172a", fontWeight: 600 }}>AUD ($)</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid #f8fafc" }}>
                        <span style={{ color: "#64748b", fontWeight: 400 }}>Portal Access</span>
                        <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Enabled</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0" }}>
                        <span style={{ color: "#64748b", fontWeight: 400 }}>API Access</span>
                        <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Enabled</span>
                      </div>
                    </div>
                  </div>

                  {/* Card 3: Pricing Snapshot */}
                  <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                    <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Pricing Snapshot</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "12px", marginTop: "4px" }}>
                      {[
                        { label: "Base Delivery", value: "$85.00" },
                        { label: "2-Man Delivery", value: "$145.00" },
                        { label: "Heavy Item", value: "$25.00" },
                        { label: "Extra Stop", value: "$20.00" },
                        { label: "Waiting Time", value: "$2/min" },
                        { label: "Weekend Surcharge", value: "+25%" },
                      ].map((item, idx) => (
                        <div key={idx} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 0", borderBottom: "1px solid #f8fafc" }}>
                          <span style={{ color: "#64748b", fontWeight: 400 }}>{item.label}</span>
                          <span style={{ color: "#0f172a", fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px" }}>{item.value}</span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setTableDetailTab("matrix")}
                      style={{
                        marginTop: "8px",
                        padding: "9px",
                        border: "1px solid #fee2e2",
                        borderRadius: "8px",
                        background: "#ffffff",
                        color: "#F33431",
                        fontWeight: 700,
                        fontSize: "12px",
                        cursor: "pointer",
                        width: "100%",
                      }}
                    >
                      View Complete Pricing Table
                    </button>
                  </div>

                  {/* Card 4: Recent Activity */}
                  <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                    <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Recent Activity</h4>
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px", fontSize: "12px", marginTop: "6px" }}>
                      {[
                        { title: "Updated Zone 3 pricing", sub: "Liam Carter · 2 hours ago", bg: "#dbeafe" },
                        { title: "Published Version 3.2", sub: "Liam Carter · 3 hours ago", bg: "#dcfce7" },
                        { title: "Added Extra Labour service", sub: "Sarah Mitchell · 3 days ago", bg: "#fef3c7" },
                        { title: "Removed White Glove Delivery", sub: "Sarah Mitchell · 23 days ago", bg: "#cffafe" },
                      ].map((act, idx) => (
                        <div key={idx} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <div style={{ width: "32px", height: "32px", borderRadius: "50%", background: act.bg, flexShrink: 0 }} />
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <span style={{ fontWeight: 600, color: "#0f172a", fontSize: "12px" }}>{act.title}</span>
                            <span style={{ color: "#94a3b8", fontSize: "10.5px" }}>{act.sub}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Add-on Services Preview Card */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Add-on Services Preview</h4>
                      <span style={{ background: "#eff6ff", color: "#3b82f6", borderRadius: "10px", padding: "2px 8px", fontSize: "10.5px", fontWeight: 700 }}>6 of 24 shown</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setTableDetailTab("addons")}
                      style={{ border: 0, background: "transparent", color: "#3b82f6", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
                    >
                      View All
                    </button>
                  </div>

                  <div style={{ overflowX: "auto" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11.5px" }}>
                      <thead>
                        <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.4px" }}>
                          <th style={{ padding: "8px 12px", width: "30px" }}></th>
                          <th style={{ padding: "8px 12px" }}>SERVICE NAME</th>
                          <th style={{ padding: "8px 12px" }}>CATEGORY</th>
                          <th style={{ padding: "8px 12px" }}>UOM</th>
                          <th style={{ padding: "8px 12px" }}>PRICE</th>
                          <th style={{ padding: "8px 12px" }}>STATUS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          { name: "Packing", cat: "Heavy Items", uom: "Hour", price: "$50.00", status: "Active", isDraft: false },
                          { name: "Furniture Assembly", cat: "", uom: "Item", price: "$75.00", status: "Active", isDraft: false },
                          { name: "TV Installation", cat: "", uom: "Unit", price: "$120.00", status: "Active", isDraft: false },
                          { name: "Insurance", cat: "", uom: "Job", price: "$200.00", status: "Active", isDraft: false },
                          { name: "Piano Moving", cat: "", uom: "Item", price: "$350.00", status: "Active", isDraft: false },
                          { name: "Extra Labour", cat: "", uom: "Hour", price: "$65.00", status: "Draft", isDraft: true },
                        ].map((srv, idx) => (
                          <tr key={idx} style={{ borderBottom: "1px solid #f8fafc" }}>
                            <td style={{ padding: "10px 12px" }}>
                              <div style={{ width: "14px", height: "14px", borderRadius: "3px", background: "#f1f5f9" }} />
                            </td>
                            <td style={{ padding: "10px 12px", fontWeight: 600, color: "#0f172a" }}>{srv.name}</td>
                            <td style={{ padding: "10px 12px" }}>
                              {srv.cat ? (
                                <span style={{ background: "#f1f5f9", color: "#475569", borderRadius: "5px", padding: "2px 7px", fontSize: "10px", fontWeight: 600 }}>
                                  {srv.cat}
                                </span>
                              ) : null}
                            </td>
                            <td style={{ padding: "10px 12px", color: "#64748b" }}>{srv.uom}</td>
                            <td style={{ padding: "10px 12px", fontWeight: 700, color: "#0f172a", fontFamily: "'JetBrains Mono', monospace" }}>{srv.price}</td>
                            <td style={{ padding: "10px 12px" }}>
                              <span
                                style={{
                                  background: srv.isDraft ? "#fffbeb" : "#dcfce7",
                                  color: srv.isDraft ? "#d97706" : "#15803d",
                                  borderRadius: "10px",
                                  padding: "2px 8px",
                                  fontSize: "10px",
                                  fontWeight: 700,
                                }}
                              >
                                ● {srv.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Bottom Sticky Action Bar */}
                <div style={{ position: "fixed", bottom: 0, left: "260px", right: 0, background: "#ffffff", borderTop: "1px solid #e2e8f0", padding: "12px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 -2px 10px rgba(0,0,0,0.04)", zIndex: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12px" }}>
                    <span style={{ color: "#16a34a", fontWeight: 600 }}>● All changes saved</span>
                    <span style={{ color: "#cbd5e1" }}>|</span>
                    <span style={{ color: "#64748b" }}>12 cells modified</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <button type="button" onClick={() => setSelectedTable(null)} style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "12px", fontWeight: 600, cursor: "pointer", padding: "6px 12px" }}>
                      Cancel
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "8px", padding: "6px 14px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                      Save Draft
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "8px", padding: "6px 14px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                      Save Pricing
                    </button>
                    <button type="button" style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "8px", padding: "6px 18px", fontSize: "12px", fontWeight: 700, cursor: "pointer", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                      Publish Pricing
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 2: PRICING MATRIX (Screenshots 3 & 4) */}
            {/* ========================================================= */}
            {tableDetailTab === "matrix" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Filter Toolbar */}
                <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "10px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 12px", width: "160px" }}>
                      <Search size={13} color="#94a3b8" />
                      <input type="text" placeholder="Search suburb..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11.5px", width: "100%", color: "#0f172a" }} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 12px", width: "100px" }}>
                      <MapPin size={13} color="#94a3b8" />
                      <input type="text" placeholder="Postcode" style={{ border: 0, background: "transparent", outline: "none", fontSize: "11.5px", width: "100%", color: "#0f172a" }} />
                    </div>
                    {[
                      { label: "All Zones", options: ["All Zones", "Zone 1", "Zone 2", "Zone 3", "Zone 4"] },
                      { label: "All Run Days", options: ["All Run Days", "Mon - Fri", "Mon - Sat", "Mon - Sun"] },
                      { label: "All Services", options: ["All Services", "Standard Delivery", "2-Man Delivery", "Express"] },
                    ].map((f, idx) => (
                      <div key={idx} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "6px" }}>
                        <select style={{ border: 0, background: "transparent", fontSize: "11.5px", fontWeight: 500, color: "#334155", outline: "none", cursor: "pointer", appearance: "none" }}>
                          {f.options.map((opt) => (
                            <option key={opt} value={opt}>{opt}</option>
                          ))}
                        </select>
                        <ChevronDown size={12} color="#64748b" />
                      </div>
                    ))}
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#64748b", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <RotateCcw size={12} /> Reset
                    </button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button type="button" style={{ border: "1px solid #fee2e2", background: "#ffffff", color: "#F33431", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      ⚡ Bulk Update
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <Download size={12} /> Import
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <Upload size={12} /> Export
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <RotateCcw size={12} /> Refresh
                    </button>
                  </div>
                </div>

                {/* Suburb Header and 2-Column Matrix */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>Delivery Pricing Matrix</h3>
                    <span style={{ background: "#fee2e2", color: "#F33431", borderRadius: "10px", padding: "2px 8px", fontSize: "10.5px", fontWeight: 700 }}>1,245 rows</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, cursor: "pointer" }}>
                      Advanced Filter
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, cursor: "pointer" }}>
                      Columns
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, cursor: "pointer" }}>
                      Sort
                    </button>
                  </div>
                </div>

                {/* Two Column Layout: Suburb Matrix Table + Right Sidebar */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 240px", gap: "20px", alignItems: "start", background: "#ffffff" }}>
                  {/* Left Side: Suburb Table */}
                  <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden", background: "#ffffff" }}>
                    <div style={{ overflowX: "hidden", overflowY: "auto", maxHeight: "520px" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                        <thead style={{ position: "sticky", top: 0, zIndex: 2, background: "#f8fafc" }}>
                          <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.4px" }}>
                            <th style={{ padding: "10px 6px 10px 12px", width: "26px", background: "#f8fafc" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>SUBURB</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>POSTCODE</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>ZONE</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>RUN DAYS</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>0-0.5 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>0.5-1 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>1-2 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>2-3 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>3-4 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>4-5 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>5-6 CBM</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { suburb: "Bondi Beach", pc: "2026", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "85.00", c2: "120.00", c3: "165.00", c4: "210.00", c5: "255.00", c6: "295.00", c7: "340.00" },
                            { suburb: "Surry Hills", pc: "2010", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sat", c1: "80.00", c2: "115.00", c3: "160.00", c4: "205.00", c5: "250.00", c6: "290.00", c7: "335.00" },
                            { suburb: "Parramatta", pc: "2150", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "95.00", c2: "135.00", c3: "185.00", c4: "235.00", c5: "285.00", c6: "330.00", c7: "380.00" },
                            { suburb: "Chatswood", pc: "2067", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "88.00", c2: "125.00", c3: "170.00", c4: "215.00", c5: "260.00", c6: "300.00", c7: "345.00" },
                            { suburb: "Manly", pc: "2095", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Sat", c1: "100.00", c2: "140.00", c3: "190.00", c4: "240.00", c5: "290.00", c6: "335.00", c7: "385.00" },
                            { suburb: "Liverpool", pc: "2170", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Fri", c1: "115.00", c2: "160.00", c3: "215.00", c4: "270.00", c5: "325.00", c6: "375.00", c7: "430.00" },
                            { suburb: "Penrith", pc: "2750", zone: "Zone 4", zBg: "#ecfdf5", zColor: "#059669", run: "Mon - Sat", c1: "135.00", c2: "185.00", c3: "245.00", c4: "305.00", c5: "365.00", c6: "420.00", c7: "480.00" },
                            { suburb: "Cronulla", pc: "2230", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sun", c1: "110.00", c2: "155.00", c3: "210.00", c4: "265.00", c5: "320.00", c6: "370.00", c7: "425.00" },
                            { suburb: "Hornsby", pc: "2077", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "98.00", c2: "138.00", c3: "188.00", c4: "238.00", c5: "288.00", c6: "333.00", c7: "383.00" },
                            { suburb: "Blacktown", pc: "2148", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sat", c1: "112.00", c2: "157.00", c3: "212.00", c4: "267.00", c5: "322.00", c6: "372.00", c7: "427.00" },
                            { suburb: "Penrith", pc: "2750", zone: "Zone 4", zBg: "#ecfdf5", zColor: "#059669", run: "Mon - Sat", c1: "135.00", c2: "185.00", c3: "245.00", c4: "305.00", c5: "365.00", c6: "420.00", c7: "480.00" },
                            { suburb: "Cronulla", pc: "2230", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sun", c1: "110.00", c2: "155.00", c3: "210.00", c4: "265.00", c5: "320.00", c6: "370.00", c7: "425.00" },
                            { suburb: "Hornsby", pc: "2077", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "98.00", c2: "138.00", c3: "188.00", c4: "238.00", c5: "288.00", c6: "333.00", c7: "383.00" },
                            { suburb: "Blacktown", pc: "2148", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sat", c1: "112.00", c2: "157.00", c3: "212.00", c4: "267.00", c5: "322.00", c6: "372.00", c7: "427.00" },
                            { suburb: "Bondi Beach", pc: "2026", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "85.00", c2: "120.00", c3: "165.00", c4: "210.00", c5: "255.00", c6: "295.00", c7: "340.00" },
                            { suburb: "Surry Hills", pc: "2010", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sat", c1: "80.00", c2: "115.00", c3: "160.00", c4: "205.00", c5: "250.00", c6: "290.00", c7: "335.00" },
                            { suburb: "Parramatta", pc: "2150", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "95.00", c2: "135.00", c3: "185.00", c4: "235.00", c5: "285.00", c6: "330.00", c7: "380.00" },
                            { suburb: "Chatswood", pc: "2067", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "88.00", c2: "125.00", c3: "170.00", c4: "215.00", c5: "260.00", c6: "300.00", c7: "345.00" },
                            { suburb: "Manly", pc: "2095", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Sat", c1: "100.00", c2: "140.00", c3: "190.00", c4: "240.00", c5: "290.00", c6: "335.00", c7: "385.00" },
                            { suburb: "Liverpool", pc: "2170", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Fri", c1: "115.00", c2: "160.00", c3: "215.00", c4: "270.00", c5: "325.00", c6: "375.00", c7: "430.00" },
                          ].map((row, idx) => (
                            <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
                              <td style={{ padding: "9px 6px 9px 12px", whiteSpace: "nowrap" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></td>
                              <td style={{ padding: "9px 6px", fontWeight: 600, fontSize: "12px", color: "#0f172a", whiteSpace: "nowrap" }}>{row.suburb}</td>
                              <td style={{ padding: "9px 6px", color: "#64748b", fontSize: "11px", whiteSpace: "nowrap" }}>{row.pc}</td>
                              <td style={{ padding: "9px 6px", whiteSpace: "nowrap" }}>
                                <span style={{ background: row.zBg, color: row.zColor, borderRadius: "5px", padding: "2px 7px", fontSize: "9.5px", fontWeight: 700 }}>
                                  {row.zone}
                                </span>
                              </td>
                              <td style={{ padding: "9px 6px", color: "#64748b", fontSize: "11px", whiteSpace: "nowrap" }}>{row.run}</td>
                              {[row.c1, row.c2, row.c3, row.c4, row.c5, row.c6, row.c7].map((val, cIdx) => (
                                <td key={cIdx} style={{ padding: "8px 6px", whiteSpace: "nowrap" }}>
                                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", fontWeight: 500, lineHeight: "19.5px", color: "#0f172a", display: "inline-block" }}>
                                    {val}
                                  </span>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <div style={{ padding: "10px 16px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                      <div>Showing <b>1-20</b> of <b>184</b> suburbs · <span style={{ color: "#d97706", fontWeight: 600 }}>3 unsaved changes</span></div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                          <ChevronLeft size={12} />
                        </button>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "10.5px", display: "grid", placeItems: "center" }}>1</span>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", color: "#475569", fontWeight: 600, fontSize: "10.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>2</span>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", color: "#475569", fontWeight: 600, fontSize: "10.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>3</span>
                        <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>...</span>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", color: "#475569", fontWeight: 600, fontSize: "10.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>10</span>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#334155", cursor: "pointer", display: "grid", placeItems: "center" }}>
                          <ChevronRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Pricing Categories + Pricing Summary (Screenshots 3 & 4) */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", background: "#ffffff" }}>
                    {/* PRICING CATEGORIES */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px", marginBottom: "4px" }}>
                        PRICING CATEGORIES
                      </div>
                      {[
                        { name: "Delivery Pricing", count: "1,245", active: true },
                        { name: "Heavy Item Charges", count: "186", active: false },
                        { name: "Storage Pricing", count: "324", active: false },
                        { name: "Insurance", count: "98", active: false },
                        { name: "Regional Charges", count: "267", active: false },
                        { name: "Packing Services", count: "142", active: false },
                        { name: "Misc Charges", count: "83", active: false },
                      ].map((cat, i) => (
                        <div
                          key={i}
                          style={{
                            background: cat.active ? "#fff1f2" : "#ffffff",
                            border: cat.active ? "1px solid #fecdd3" : "1px solid #f1f5f9",
                            borderRadius: "7px",
                            padding: "8px 12px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            fontSize: "12px",
                            color: cat.active ? "#F33431" : "#334155",
                            fontWeight: cat.active ? 700 : 500,
                            cursor: "pointer",
                          }}
                        >
                          <span>{cat.name}</span>
                          <span style={{ fontSize: "11px", color: cat.active ? "#F33431" : "#94a3b8", fontWeight: 600 }}>{cat.count}</span>
                        </div>
                      ))}
                    </div>

                    {/* PRICING SUMMARY */}
                    <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "14px 16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                      <div style={{ fontSize: "11px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px" }}>PRICING SUMMARY</div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", fontSize: "11.5px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#64748b" }}>Total Rows</span>
                          <b style={{ color: "#0f172a", fontSize: "12px" }}>2,345</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#64748b" }}>Current Category</span>
                          <b style={{ color: "#F33431", fontSize: "12px" }}>Delivery</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#64748b" }}>Last Saved</span>
                          <span style={{ color: "#0f172a", fontSize: "11.5px", fontWeight: 600 }}>2 min ago</span>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between" }}>
                          <span style={{ color: "#64748b" }}>Modified Cells</span>
                          <b style={{ color: "#ea580c", fontSize: "12px" }}>12</b>
                        </div>
                        <div style={{ marginTop: "4px", color: "#d97706", fontSize: "11px", fontWeight: 600 }}>
                          ● Unsaved changes
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sticky Matrix Action Bar */}
                <div style={{ position: "fixed", bottom: 0, left: "260px", right: 0, background: "#ffffff", borderTop: "1px solid #e2e8f0", padding: "12px 28px", display: "flex", justifyContent: "space-between", alignItems: "center", boxShadow: "0 -2px 10px rgba(0,0,0,0.04)", zIndex: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "6px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <Undo2 size={12} /> Undo
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "6px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <Repeat size={12} /> Redo
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "6px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <Clipboard size={12} /> Duplicate
                    </button>
                    <button type="button" style={{ border: "1px solid #F33431", background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "5px 12px", fontSize: "11.5px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      + Add Row
                    </button>
                    <button type="button" style={{ border: "1px solid #fee2e2", background: "#ffffff", color: "#ef4444", borderRadius: "6px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 600, cursor: "pointer" }}>
                      Delete
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "6px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, cursor: "pointer" }}>
                      Copy
                    </button>
                    <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "6px", padding: "5px 10px", fontSize: "11.5px", fontWeight: 500, cursor: "pointer" }}>
                      Paste
                    </button>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ color: "#16a34a", fontSize: "11.5px", fontWeight: 600 }}>● Saved 2 min ago</span>
                    <button type="button" onClick={() => setSelectedTable(null)} style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                      Cancel
                    </button>
                    <button type="button" style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "8px", padding: "6px 18px", fontSize: "12px", fontWeight: 700, cursor: "pointer", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                      Publish Pricing
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 3: ADD-ON SERVICES (Screenshots) */}
            {/* ========================================================= */}
            {tableDetailTab === "addons" && (
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#0f172a" }}>Add-on Services</h3>
                    <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#64748b" }}>Manage additional services for this pricing table.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddServiceDrawerOpen(true)}
                    style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "8px", padding: "8px 16px", fontSize: "12px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)" }}
                  >
                    + Add Service
                  </button>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #f1f5f9", paddingBottom: "12px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>+ Service List</span>
                  <span style={{ background: "#f1f5f9", color: "#64748b", borderRadius: "12px", padding: "2px 8px", fontSize: "10px", fontWeight: 600 }}>2 services</span>
                </div>

                <div style={{ overflowX: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "12px" }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "10px", fontWeight: 700, letterSpacing: "0.5px" }}>
                        <th style={{ padding: "10px 14px" }}>SERVICE NAME</th>
                        <th style={{ padding: "10px 14px" }}>CATEGORY</th>
                        <th style={{ padding: "10px 14px" }}>UOM</th>
                        <th style={{ padding: "10px 14px" }}>PRICE</th>
                        <th style={{ padding: "10px 14px" }}>STATUS</th>
                        <th style={{ padding: "10px 14px", textAlign: "center" }}>ACTIONS</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: "1px solid #f8fafc" }}>
                        <td style={{ padding: "14px", fontWeight: 700, color: "#0f172a" }}>Piano Move Surcharge</td>
                        <td style={{ padding: "14px" }}>
                          <span style={{ background: "#f1f5f9", color: "#334155", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: 600 }}>Heavy Items</span>
                        </td>
                        <td style={{ padding: "14px" }}>
                          <span style={{ background: "#eff6ff", color: "#3b82f6", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: 600 }}>Fixed Per Job</span>
                        </td>
                        <td style={{ padding: "14px", fontWeight: 700, color: "#0f172a", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px" }}>$250.00</td>
                        <td style={{ padding: "14px" }}>
                          <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Active</span>
                        </td>
                        <td style={{ padding: "14px", textAlign: "center" }}>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer" }}><MoreVertical size={14} /></button>
                        </td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f8fafc" }}>
                        <td style={{ padding: "14px", fontWeight: 700, color: "#0f172a" }}>Saturday Delivery Surcharge</td>
                        <td style={{ padding: "14px" }}>
                          <span style={{ background: "#f1f5f9", color: "#334155", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: 600 }}>Delivery</span>
                        </td>
                        <td style={{ padding: "14px" }}>
                          <span style={{ background: "#fffbeb", color: "#d97706", borderRadius: "6px", padding: "3px 8px", fontSize: "10px", fontWeight: 600 }}>Percent Per CBM</span>
                        </td>
                        <td style={{ padding: "14px", fontWeight: 700, color: "#0f172a", fontFamily: "'JetBrains Mono', monospace", fontSize: "13px" }}>15%</td>
                        <td style={{ padding: "14px" }}>
                          <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Active</span>
                        </td>
                        <td style={{ padding: "14px", textAlign: "center" }}>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer" }}><MoreVertical size={14} /></button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ========================================================= */}
            {/* TAB 4: HISTORY (Screenshots 1, 2, 3) */}
            {/* ========================================================= */}
            {tableDetailTab === "history" && (
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {/* Sub-tab Pill Selector */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <button
                    type="button"
                    onClick={() => setHistorySubTab("versions")}
                    style={{
                      background: historySubTab === "versions" ? "#F33431" : "#ffffff",
                      color: historySubTab === "versions" ? "#ffffff" : "#475569",
                      border: historySubTab === "versions" ? "1px solid #F33431" : "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "7px 14px",
                      fontSize: "12px",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <Clock size={13} color={historySubTab === "versions" ? "#ffffff" : "#64748b"} /> Version History
                  </button>
                  <button
                    type="button"
                    onClick={() => setHistorySubTab("activity")}
                    style={{
                      background: historySubTab === "activity" ? "#F33431" : "#ffffff",
                      color: historySubTab === "activity" ? "#ffffff" : "#475569",
                      border: historySubTab === "activity" ? "1px solid #F33431" : "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "7px 14px",
                      fontSize: "12px",
                      fontWeight: 600,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <ClipboardList size={13} color={historySubTab === "activity" ? "#ffffff" : "#64748b"} /> Activity Log
                  </button>
                </div>

                {/* SUB-VIEW 1: VERSION HISTORY (Screenshot 2) */}
                {historySubTab === "versions" && (
                  <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "18px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Version History</h3>
                        <span style={{ background: "#fee2e2", color: "#F33431", borderRadius: "10px", padding: "2px 8px", fontSize: "10.5px", fontWeight: 700 }}>3 versions</span>
                      </div>
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                        <Filter size={13} /> Filter
                      </button>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                      {/* Version 3.2 — Current */}
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                            <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#F33431", color: "#ffffff", display: "grid", placeItems: "center", fontWeight: 800, fontSize: "12.5px", flexShrink: 0 }}>
                              V3
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <span style={{ fontWeight: 800, fontSize: "13.5px", color: "#0f172a" }}>Version 3.2 — Current</span>
                                <span style={{ background: "#dcfce7", color: "#15803d", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Published</span>
                              </div>
                              <span style={{ color: "#64748b", fontSize: "11px", marginTop: "2px" }}>July 8, 2026 at 10:30 AM · Liam Carter · 1,245 rows updated</span>
                            </div>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <button type="button" disabled style={{ border: "1px solid #e2e8f0", background: "#f8fafc", color: "#94a3b8", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, cursor: "not-allowed" }}>
                              Restore
                            </button>
                            <button type="button" style={{ border: "1px solid #fee2e2", background: "#ffffff", color: "#F33431", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>
                              Compare
                            </button>
                          </div>
                        </div>

                        <div style={{ background: "#f8fafc", borderLeft: "3px solid #F33431", borderRadius: "0 8px 8px 0", padding: "10px 14px", fontSize: "12px", color: "#334155" }}>
                          Updated Zone 3 pricing for Liverpool, Blacktown, and Cronulla. Added 12 new CBM slabs.
                        </div>
                      </div>

                      {/* Version 2.1 */}
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                            <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", display: "grid", placeItems: "center", fontWeight: 800, fontSize: "12.5px", flexShrink: 0 }}>
                              V2
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <span style={{ fontWeight: 800, fontSize: "13.5px", color: "#0f172a" }}>Version 2.1</span>
                                <span style={{ background: "#f1f5f9", color: "#64748b", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Archived</span>
                              </div>
                              <span style={{ color: "#64748b", fontSize: "11px", marginTop: "2px" }}>June 15, 2026 at 2:15 PM · Sarah Mitchell · 1,198 rows</span>
                            </div>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, cursor: "pointer" }}>
                              Restore
                            </button>
                            <button type="button" style={{ border: "1px solid #fee2e2", background: "#ffffff", color: "#F33431", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>
                              Compare
                            </button>
                          </div>
                        </div>

                        <div style={{ background: "#f8fafc", borderLeft: "3px solid #F33431", borderRadius: "0 8px 8px 0", padding: "10px 14px", fontSize: "12px", color: "#334155" }}>
                          Added Piano Moving and TV Installation services. Updated weekend surcharge rates.
                        </div>
                      </div>

                      {/* Version 1.0 */}
                      <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "16px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                            <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", display: "grid", placeItems: "center", fontWeight: 800, fontSize: "12.5px", flexShrink: 0 }}>
                              V1
                            </div>
                            <div style={{ display: "flex", flexDirection: "column" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                <span style={{ fontWeight: 800, fontSize: "13.5px", color: "#0f172a" }}>Version 1.0</span>
                                <span style={{ background: "#f1f5f9", color: "#64748b", borderRadius: "10px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>● Archived</span>
                              </div>
                              <span style={{ color: "#64748b", fontSize: "11px", marginTop: "2px" }}>January 15, 2026 at 9:00 AM · Liam Carter · 856 rows</span>
                            </div>
                          </div>

                          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, cursor: "pointer" }}>
                              Restore
                            </button>
                            <button type="button" style={{ border: "1px solid #fee2e2", background: "#ffffff", color: "#F33431", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>
                              Compare
                            </button>
                          </div>
                        </div>

                        <div style={{ background: "#f8fafc", borderLeft: "3px solid #F33431", borderRadius: "0 8px 8px 0", padding: "10px 14px", fontSize: "12px", color: "#334155" }}>
                          Initial pricing table created for Harvey Norman — Bondi contract.
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SUB-VIEW 2: ACTIVITY LOG (Screenshots 1 & 3) */}
                {historySubTab === "activity" && (
                  <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px", boxShadow: "0 1px 3px rgba(0,0,0,0.02)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Activity Log</h3>
                        <span style={{ background: "#fee2e2", color: "#F33431", borderRadius: "10px", padding: "2px 8px", fontSize: "10.5px", fontWeight: 700 }}>Recent activity</span>
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 12px", width: "200px" }}>
                          <Search size={13} color="#94a3b8" />
                          <input type="text" placeholder="Search activity..." style={{ border: 0, background: "transparent", outline: "none", fontSize: "11.5px", width: "100%", color: "#0f172a" }} />
                        </div>

                        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "5px 10px", fontSize: "11.5px", display: "flex", alignItems: "center", gap: "6px" }}>
                          <select style={{ border: 0, background: "transparent", fontSize: "11.5px", fontWeight: 500, color: "#334155", outline: "none", cursor: "pointer", appearance: "none" }}>
                            <option value="All Action">All Action</option>
                            <option value="Edit">Edit</option>
                            <option value="Publish">Publish</option>
                            <option value="Create">Create</option>
                            <option value="Delete">Delete</option>
                          </select>
                          <ChevronDown size={12} color="#64748b" />
                        </div>

                        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "8px", padding: "5px 12px", fontSize: "11.5px", fontWeight: 500, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                          <Upload size={12} color="#64748b" /> Export
                        </button>
                      </div>
                    </div>

                    <div style={{ overflowX: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11.5px" }}>
                        <thead>
                          <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.4px" }}>
                            <th style={{ padding: "10px 12px" }}>DATE & TIME</th>
                            <th style={{ padding: "10px 12px" }}>USER</th>
                            <th style={{ padding: "10px 12px" }}>ACTION</th>
                            <th style={{ padding: "10px 12px" }}>MODULE</th>
                            <th style={{ padding: "10px 12px" }}>DESCRIPTION</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { time: "2026-07-08 10:30", initials: "LC", name: "Liam Carter", role: "Super Admin", uBg: "#2563eb", action: "Edit", aBg: "#eff6ff", aColor: "#2563eb", module: "Pricing Matrix", desc: "Updated pricing for 12 rows in Zone 3 (Liverpool, Blacktown, Cronulla)" },
                            { time: "2026-07-08 09:15", initials: "LC", name: "Liam Carter", role: "Super Admin", uBg: "#2563eb", action: "Publish", aBg: "#f5f3ff", aColor: "#7c3aed", module: "Version Control", desc: "Published Version 3.2 pricing table" },
                            { time: "2026-07-05 14:22", initials: "SM", name: "Sarah Mitchell", role: "Pricing Team", uBg: "#059669", action: "Create", aBg: "#ecfdf5", aColor: "#059669", module: "Add-on Services", desc: "Added new service: Extra Labour ($65/hour)" },
                            { time: "2026-06-28 11:45", initials: "NB", name: "Noah Bennett", role: "Operations", uBg: "#d97706", action: "Edit", aBg: "#eff6ff", aColor: "#2563eb", module: "Pricing Matrix", desc: "Modified weekend surcharge rates across all zones" },
                            { time: "2026-06-15 16:30", initials: "SM", name: "Sarah Mitchell", role: "Pricing Team", uBg: "#059669", action: "Delete", aBg: "#fef2f2", aColor: "#dc2626", module: "Add-on Services", desc: "Removed discontinued service: White Glove Delivery" },
                            { time: "2026-06-15 14:15", initials: "SM", name: "Sarah Mitchell", role: "Pricing Team", uBg: "#059669", action: "Create", aBg: "#ecfdf5", aColor: "#059669", module: "Add-on Services", desc: "Added Piano Moving and TV Installation services" },
                            { time: "2026-01-15 09:00", initials: "LC", name: "Liam Carter", role: "Super Admin", uBg: "#2563eb", action: "Create", aBg: "#ecfdf5", aColor: "#059669", module: "Pricing Table", desc: "Initial pricing table created for Harvey Norman — Bondi contract" },
                          ].map((row, idx) => (
                            <tr key={idx} style={{ borderBottom: "1px solid #f8fafc" }}>
                              <td style={{ padding: "12px 12px", color: "#0f172a", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", whiteSpace: "nowrap" }}>
                                {row.time}
                              </td>
                              <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                  <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: row.uBg, color: "#ffffff", display: "grid", placeItems: "center", fontSize: "10px", fontWeight: 700, flexShrink: 0 }}>
                                    {row.initials}
                                  </div>
                                  <div style={{ display: "flex", flexDirection: "column" }}>
                                    <span style={{ fontWeight: 600, color: "#0f172a", fontSize: "11.5px" }}>{row.name}</span>
                                    <span style={{ color: "#94a3b8", fontSize: "10px" }}>{row.role}</span>
                                  </div>
                                </div>
                              </td>
                              <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                                <span style={{ background: row.aBg, color: row.aColor, borderRadius: "6px", padding: "2px 8px", fontSize: "10px", fontWeight: 700 }}>
                                  {row.action}
                                </span>
                              </td>
                              <td style={{ padding: "12px 12px", color: "#475569", fontSize: "11.5px", whiteSpace: "nowrap" }}>
                                {row.module}
                              </td>
                              <td style={{ padding: "12px 12px", color: "#334155", fontSize: "11.5px" }}>
                                {row.desc}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Slide-over Drawer: Add Add-on Service (Screenshots 4 & 5) */}
            {isAddServiceDrawerOpen && (
              <>
                {/* Backdrop */}
                <div
                  onClick={() => setIsAddServiceDrawerOpen(false)}
                  style={{
                    position: "fixed",
                    inset: 0,
                    background: "rgba(15, 23, 42, 0.4)",
                    backdropFilter: "blur(2px)",
                    zIndex: 998,
                  }}
                />

                {/* Drawer Container */}
                <div
                  style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    bottom: 0,
                    width: "560px",
                    maxWidth: "90vw",
                    background: "#ffffff",
                    boxShadow: "-6px 0 28px rgba(0,0,0,0.15)",
                    zIndex: 999,
                    display: "flex",
                    flexDirection: "column",
                    overflowY: "auto",
                  }}
                >
                  {/* Drawer Header */}
                  <div style={{ padding: "20px 24px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <div style={{ width: "34px", height: "34px", borderRadius: "8px", background: "#fef2f2", border: "1px solid #fee2e2", color: "#F33431", display: "grid", placeItems: "center", flexShrink: 0 }}>
                        <Plus size={18} strokeWidth={2.5} />
                      </div>
                      <div>
                        <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 800, color: "#0f172a" }}>Add Add-on Service</h3>
                        <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Create a new pricing service.</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsAddServiceDrawerOpen(false)}
                      style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", display: "grid", placeItems: "center", padding: "4px" }}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Drawer Body - 4 Numbered Steps */}
                  <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px", flex: 1 }}>
                    {/* Section 1: Basic Information */}
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>1</span>
                        <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Basic Information</h4>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Service Name *</label>
                        <input
                          type="text"
                          placeholder="e.g. Assembly, Packing, Fuel Levy"
                          style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", outline: "none", color: "#0f172a", background: "#ffffff" }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Description</label>
                        <textarea
                          rows={3}
                          placeholder="Brief description of this service..."
                          style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", outline: "none", color: "#0f172a", resize: "vertical", background: "#ffffff" }}
                        />
                      </div>

                      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", alignItems: "center" }}>
                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Category *</label>
                          <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                            <select style={{ border: 0, background: "transparent", fontSize: "12px", color: "#64748b", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                              <option value="">Select category...</option>
                              <option value="Heavy Items">Heavy Items</option>
                              <option value="Delivery">Delivery</option>
                              <option value="Storage">Storage</option>
                              <option value="Insurance">Insurance</option>
                            </select>
                            <ChevronDown size={14} color="#64748b" />
                          </div>
                        </div>

                        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                          <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Status</label>
                          <div
                            onClick={() => setServiceStatusActive(!serviceStatusActive)}
                            style={{
                              border: "1px solid #e2e8f0",
                              borderRadius: "8px",
                              padding: "6px 12px",
                              display: "flex",
                              alignItems: "center",
                              gap: "8px",
                              cursor: "pointer",
                              userSelect: "none",
                              background: "#ffffff",
                            }}
                          >
                            <div
                              style={{
                                width: "28px",
                                height: "16px",
                                borderRadius: "10px",
                                background: serviceStatusActive ? "#F33431" : "#cbd5e1",
                                position: "relative",
                                transition: "background 0.2s",
                              }}
                            >
                              <div
                                style={{
                                  width: "12px",
                                  height: "12px",
                                  borderRadius: "50%",
                                  background: "#ffffff",
                                  position: "absolute",
                                  top: "2px",
                                  left: serviceStatusActive ? "14px" : "2px",
                                  transition: "left 0.2s",
                                }}
                              />
                            </div>
                            <span style={{ fontSize: "12px", fontWeight: 600, color: "#0f172a" }}>Active</span>
                          </div>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Reference *</label>
                        <input
                          type="text"
                          placeholder=""
                          style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", outline: "none", color: "#0f172a", background: "#ffffff" }}
                        />
                      </div>
                    </div>

                    {/* Section 2: Pricing Configuration */}
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>2</span>
                        <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Pricing Configuration</h4>
                      </div>
                      <p style={{ margin: 0, fontSize: "11.5px", color: "#64748b" }}>This section defines how the service price will be calculated.</p>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Unit of Measurement (UOM) *</label>
                        <div style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#ffffff" }}>
                          <select style={{ border: 0, background: "transparent", fontSize: "12px", color: "#64748b", outline: "none", width: "100%", cursor: "pointer", appearance: "none" }}>
                            <option value="">Select unit of measurement...</option>
                            <option value="Fixed Per Job">Fixed Per Job</option>
                            <option value="Percent Per CBM">Percent Per CBM</option>
                            <option value="Hourly Rate">Hourly Rate</option>
                            <option value="Per Item">Per Item</option>
                          </select>
                          <ChevronDown size={14} color="#64748b" />
                        </div>
                        <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>Selecting a UOM will dynamically show the relevant pricing fields below.</span>
                      </div>
                    </div>

                    {/* Section 3: Pricing Details */}
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>3</span>
                        <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Pricing Details</h4>
                      </div>

                      <div style={{ padding: "28px 20px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
                        <CreditCard size={28} color="#94a3b8" strokeWidth={1.5} />
                        <span style={{ fontWeight: 700, fontSize: "12.5px", color: "#0f172a" }}>Select a Unit of Measurement first</span>
                        <span style={{ fontSize: "11px", color: "#94a3b8" }}>Pricing fields will appear automatically based on the selected UOM type.</span>
                      </div>
                    </div>

                    {/* Section 4: Additional Settings */}
                    <div style={{ border: "1px solid #e2e8f0", borderRadius: "12px", padding: "18px 20px", display: "flex", flexDirection: "column", gap: "14px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#fee2e2", color: "#F33431", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>4</span>
                          <h4 style={{ margin: 0, fontSize: "13.5px", fontWeight: 700, color: "#0f172a" }}>Additional Settings</h4>
                        </div>
                        <span style={{ background: "#f1f5f9", color: "#64748b", borderRadius: "5px", padding: "2px 7px", fontSize: "10px", fontWeight: 600 }}>Optional</span>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Display Order</label>
                        <input
                          type="number"
                          defaultValue={1}
                          style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", outline: "none", color: "#0f172a", width: "100%", background: "#ffffff" }}
                        />
                      </div>

                      {/* GST Applicable Checkbox Card */}
                      <div
                        onClick={() => setGstApplicable(!gstApplicable)}
                        style={{
                          border: "1px solid #e2e8f0",
                          borderRadius: "10px",
                          padding: "12px 14px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          cursor: "pointer",
                          background: gstApplicable ? "#fafbfc" : "#ffffff",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <ClipboardList size={16} color="#64748b" />
                          <div style={{ display: "flex", flexDirection: "column" }}>
                            <span style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>GST Applicable</span>
                            <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>Add 10% GST to the calculated price</span>
                          </div>
                        </div>
                        <input
                          type="checkbox"
                          checked={gstApplicable}
                          onChange={(e) => setGstApplicable(e.target.checked)}
                          style={{ width: "16px", height: "16px", cursor: "pointer", accentColor: "#F33431" }}
                        />
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Applicable For</label>
                        <input
                          type="text"
                          placeholder="Select booking types..."
                          style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", outline: "none", color: "#0f172a", background: "#ffffff" }}
                        />
                        <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>Leave empty to apply to all booking types.</span>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        <label style={{ fontSize: "11.5px", fontWeight: 600, color: "#334155" }}>Internal Notes</label>
                        <textarea
                          rows={2}
                          placeholder="Notes visible only to internal team..."
                          style={{ border: "1px solid #e2e8f0", borderRadius: "8px", padding: "8px 12px", fontSize: "12px", outline: "none", color: "#0f172a", resize: "vertical", background: "#ffffff" }}
                        />
                        <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>These notes won&apos;t be visible to customers.</span>
                      </div>
                    </div>
                  </div>

                  {/* Drawer Footer */}
                  <div style={{ padding: "16px 24px", borderTop: "1px solid #e2e8f0", background: "#ffffff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "11px", color: "#ef4444" }}>* Required fields</span>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <button
                        type="button"
                        onClick={() => setIsAddServiceDrawerOpen(false)}
                        style={{ border: 0, background: "transparent", color: "#64748b", fontSize: "12px", fontWeight: 600, cursor: "pointer", padding: "6px 12px" }}
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "8px", padding: "6px 14px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}
                      >
                        Save Draft
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsAddServiceDrawerOpen(false)}
                        style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "8px", padding: "6px 16px", fontSize: "12px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)" }}
                      >
                        <Check size={13} strokeWidth={2.8} /> Save Service
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </main>
        )}

        {/* ========================================================================= */}
        {/* TAB 4: PRICING TEMPLATES DASHBOARD (Exact Match Screenshots 1, 2, 3, 4) */}
        {/* ========================================================================= */}
        {activeTab === "templates" && selectedTemplate ? (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* 1. Header Card (Image 3) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "18px 24px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
              {/* Left: Icon + Title + Metadata */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#fef2f2", border: "1px solid #fee2e2", display: "grid", placeItems: "center", flexShrink: 0 }}>
                  <KpiFileIcon size={26} color="#ef4444" />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#0f172a" }}>{selectedTemplate}</h2>
                    <span style={{ background: "#ecfdf5", border: "1px solid #d1fae5", color: "#059669", borderRadius: "6px", padding: "2px 8px", fontSize: "10px", fontWeight: 800 }}>ACTIVE</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: "16px", marginTop: "6px", fontSize: "11px", color: "#64748b" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><Tag size={12} color="#94a3b8" /> v2.4</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><MapPin size={12} color="#94a3b8" /> Melbourne Metro</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}><DollarSign size={12} color="#94a3b8" /> Fixed Rate</span>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <Clock size={12} color="#94a3b8" /> Created from <b style={{ color: "#F33431", marginLeft: "4px" }}>PT-2026-00412</b>
                    </span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginTop: "4px" }}>
                    Last updated <b style={{ color: "#475569" }}>Jul 18, 2026 · 2:45 PM</b> · by <b style={{ color: "#475569" }}>Sarah M.</b>
                  </div>
                </div>
              </div>

              {/* Right: Actions */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 14px", fontSize: "11px", fontWeight: 600, color: "#334155", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                  <Save size={12} color="#64748b" /> Save Draft
                </button>
                <button type="button" style={{ background: "#F33431", border: "1px solid #F33431", borderRadius: "8px", padding: "7px 16px", fontSize: "11px", fontWeight: 700, color: "#ffffff", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                  <Check size={13} color="#ffffff" strokeWidth={2.8} /> Publish
                </button>
                <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 14px", fontSize: "11px", fontWeight: 600, color: "#334155", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                  <Upload size={12} color="#64748b" /> Export
                </button>
                <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "7px 10px", color: "#64748b", cursor: "pointer", display: "grid", placeItems: "center" }}>
                  <MoreHorizontal size={14} />
                </button>
              </div>
            </div>

            {/* 2. Main Content Card (Images 4 & 5) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", gap: "16px", minHeight: "450px" }}>
              {/* Top Tabs */}
              <div style={{ borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", gap: "24px" }}>
                  <button
                    type="button"
                    onClick={() => setTemplateDetailTab("matrix")}
                    style={{
                      border: 0,
                      background: "transparent",
                      borderBottom: templateDetailTab === "matrix" ? "2px solid #F33431" : "2px solid transparent",
                      padding: "8px 4px 12px",
                      fontSize: "12.5px",
                      fontWeight: templateDetailTab === "matrix" ? 700 : 600,
                      color: templateDetailTab === "matrix" ? "#F33431" : "#64748b",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Menu size={14} color={templateDetailTab === "matrix" ? "#F33431" : "#64748b"} /> Pricing Matrix
                  </button>
                  <button
                    type="button"
                    onClick={() => setTemplateDetailTab("addons")}
                    style={{
                      border: 0,
                      background: "transparent",
                      borderBottom: templateDetailTab === "addons" ? "2px solid #F33431" : "2px solid transparent",
                      padding: "8px 4px 12px",
                      fontSize: "12.5px",
                      fontWeight: templateDetailTab === "addons" ? 700 : 600,
                      color: templateDetailTab === "addons" ? "#F33431" : "#64748b",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Plus size={14} color={templateDetailTab === "addons" ? "#F33431" : "#64748b"} /> Add-on Services
                    <span style={{ background: "#f1f5f9", borderRadius: "10px", padding: "1px 7px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>18</span>
                  </button>
                </div>

                {templateDetailTab === "addons" && (
                  <button
                    type="button"
                    style={{
                      background: "#F33431",
                      color: "#ffffff",
                      border: 0,
                      borderRadius: "8px",
                      padding: "7px 14px",
                      fontSize: "11.5px",
                      fontWeight: 700,
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                      cursor: "pointer",
                      boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)",
                    }}
                  >
                    <Plus size={13} color="#ffffff" strokeWidth={3} /> Add Service
                  </button>
                )}
              </div>

              {templateDetailTab === "addons" ? (
                /* ADD-ON SERVICES TAB CONTENT (Exact Match Screenshot) */
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {/* Sub-Header Pill Badge */}
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "4px" }}>
                    <div style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center", fontSize: "13px", fontWeight: 800 }}>
                      +
                    </div>
                    <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Service List</b>
                    <span style={{ background: "#f1f5f9", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>2 services</span>
                  </div>

                  {/* Add-on Services Table */}
                  <div style={{ border: "1px solid #f1f5f9", borderRadius: "10px", overflow: "hidden" }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11.5px" }}>
                      <thead>
                        <tr style={{ background: "#f8fafc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "10px", fontWeight: 700, letterSpacing: "0.4px" }}>
                          <th style={{ padding: "12px 16px" }}>SERVICE NAME</th>
                          <th style={{ padding: "12px 16px" }}>CATEGORY</th>
                          <th style={{ padding: "12px 16px" }}>UOM</th>
                          <th style={{ padding: "12px 16px" }}>PRICE</th>
                          <th style={{ padding: "12px 16px" }}>STATUS</th>
                          <th style={{ padding: "12px 16px", textAlign: "center" }}>ACTIONS</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                          <td style={{ padding: "14px 16px", fontWeight: 700, color: "#0f172a" }}>Piano Move Surcharge</td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{ background: "#f1f5f9", borderRadius: "6px", padding: "3px 8px", fontSize: "9.5px", fontWeight: 600, color: "#475569" }}>Heavy Items</span>
                          </td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{ background: "#f5f3ff", color: "#6366f1", borderRadius: "6px", padding: "3px 8px", fontSize: "9.5px", fontWeight: 700 }}>Fixed Per Job</span>
                          </td>
                          <td style={{ padding: "14px 16px", fontWeight: 800, color: "#0f172a", fontSize: "13px" }}>$250.00</td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{ background: "#ecfdf5", border: "1px solid #d1fae5", color: "#059669", borderRadius: "10px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>● Active</span>
                          </td>
                          <td style={{ padding: "14px 16px", textAlign: "center" }}>
                            <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer" }}>
                              <MoreHorizontal size={14} />
                            </button>
                          </td>
                        </tr>
                        <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                          <td style={{ padding: "14px 16px", fontWeight: 700, color: "#0f172a" }}>Saturday Delivery Surcharge</td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{ background: "#f1f5f9", borderRadius: "6px", padding: "3px 8px", fontSize: "9.5px", fontWeight: 600, color: "#475569" }}>Delivery</span>
                          </td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{ background: "#fffbeb", color: "#d97706", borderRadius: "6px", padding: "3px 8px", fontSize: "9.5px", fontWeight: 700 }}>Percent Per CBM</span>
                          </td>
                          <td style={{ padding: "14px 16px", fontWeight: 800, color: "#0f172a", fontSize: "13px" }}>15%</td>
                          <td style={{ padding: "14px 16px" }}>
                            <span style={{ background: "#ecfdf5", border: "1px solid #d1fae5", color: "#059669", borderRadius: "10px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>● Active</span>
                          </td>
                          <td style={{ padding: "14px 16px", textAlign: "center" }}>
                            <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer" }}>
                              <MoreHorizontal size={14} />
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                /* PRICING MATRIX TAB CONTENT (Exact Match Screenshot 4 & 5) */
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>

                {/* Filter Row & Actions Toolbar (Image 3) */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", flex: 1 }}>
                    <div style={{ position: "relative", minWidth: "200px" }}>
                      <Search size={13} color="#94a3b8" style={{ position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)" }} />
                      <input
                        type="text"
                        placeholder="Search suburb or postcode..."
                        style={{ width: "100%", padding: "7px 10px 7px 30px", fontSize: "11px", border: "1px solid #e2e8f0", borderRadius: "8px", background: "#ffffff", outline: "none" }}
                      />
                    </div>
                    <div style={{ position: "relative" }}>
                      <select style={{ padding: "7px 26px 7px 10px", fontSize: "11px", border: "1px solid #e2e8f0", borderRadius: "8px", background: "#ffffff", color: "#64748b", appearance: "none", outline: "none", cursor: "pointer" }}>
                        <option>All Zones</option>
                        <option>Zone 1</option>
                        <option>Zone 2</option>
                        <option>Zone 3</option>
                        <option>Zone 4</option>
                      </select>
                      <ChevronDown size={12} color="#94a3b8" style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                    </div>
                    <div style={{ position: "relative" }}>
                      <select style={{ padding: "7px 26px 7px 10px", fontSize: "11px", border: "1px solid #e2e8f0", borderRadius: "8px", background: "#ffffff", color: "#64748b", appearance: "none", outline: "none", cursor: "pointer" }}>
                        <option>All Run Days</option>
                        <option>Mon - Sun</option>
                        <option>Mon - Sat</option>
                        <option>Mon - Fri</option>
                      </select>
                      <ChevronDown size={12} color="#94a3b8" style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                    </div>
                    <div style={{ position: "relative" }}>
                      <select style={{ padding: "7px 26px 7px 10px", fontSize: "11px", border: "1px solid #e2e8f0", borderRadius: "8px", background: "#ffffff", color: "#64748b", appearance: "none", outline: "none", cursor: "pointer" }}>
                        <option>All Statuses</option>
                        <option>Active</option>
                        <option>Draft</option>
                      </select>
                      <ChevronDown size={12} color="#94a3b8" style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                    </div>
                    <div style={{ position: "relative" }}>
                      <select style={{ padding: "7px 26px 7px 10px", fontSize: "11px", border: "1px solid #e2e8f0", borderRadius: "8px", background: "#ffffff", color: "#64748b", appearance: "none", outline: "none", cursor: "pointer" }}>
                        <option>All Pricing Types</option>
                        <option>Fixed</option>
                        <option>Variable</option>
                      </select>
                      <ChevronDown size={12} color="#94a3b8" style={{ position: "absolute", right: "8px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                    </div>
                    <button type="button" style={{ border: 0, background: "transparent", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                      <Undo2 size={12} color="#64748b" strokeWidth={2.2} /> Reset
                    </button>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: 500, color: "#334155", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                      <RotateCw size={12} color="#475569" strokeWidth={2.2} /> Bulk Update
                    </button>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: 500, color: "#334155", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                      <Download size={12} color="#475569" /> Import
                    </button>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", fontWeight: 500, color: "#334155", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
                      <Upload size={12} color="#475569" /> Export
                    </button>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", color: "#475569", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <RefreshCw size={13} color="#475569" />
                    </button>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", color: "#475569", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <SlidersVerticalEqualizer size={13} color="#475569" />
                    </button>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", color: "#475569", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <Clipboard size={13} color="#475569" />
                    </button>
                    <button type="button" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", color: "#475569", cursor: "pointer", display: "grid", placeItems: "center" }}>
                      <ListSortArrowIcon size={13} color="#475569" />
                    </button>
                  </div>
                </div>

                {/* Two Column Layout: Table on Left + Categories & Summary on Right (Exact Figma 1:1 Implementation) */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 250px", gap: "24px", alignItems: "start", background: "#ffffff" }}>
                  {/* Left Side: Suburb Matrix Table (Vertical Scroll Only, Fixed Horizontal, All 20 Rows) */}
                  <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", overflow: "hidden", background: "#ffffff" }}>
                    <div
                      style={{
                        overflowX: "hidden",
                        overflowY: "auto",
                        maxHeight: "520px",
                        scrollbarWidth: "thin",
                        scrollbarColor: "#cbd5e1 #f8fafc",
                      }}
                    >
                      <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                        <thead style={{ position: "sticky", top: 0, zIndex: 2, background: "#f8fafc" }}>
                          <tr style={{ borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, letterSpacing: "0.4px" }}>
                            <th style={{ padding: "10px 6px 10px 12px", width: "26px", background: "#f8fafc" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>SUBURB</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>POSTCODE</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>ZONE</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>RUN DAYS</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>0-0.5 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>0.5-1 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>1-2 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>2-3 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>3-4 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>4-5 CBM</th>
                            <th style={{ padding: "10px 6px", background: "#f8fafc", whiteSpace: "nowrap" }}>5-6 CBM</th>
                          </tr>
                        </thead>
                        <tbody>
                          {[
                            { suburb: "Bondi Beach", pc: "2026", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "85.00", c2: "120.00", c3: "165.00", c4: "210.00", c5: "255.00", c6: "295.00", c7: "340.00" },
                            { suburb: "Surry Hills", pc: "2010", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sat", c1: "80.00", c2: "115.00", c3: "160.00", c4: "205.00", c5: "250.00", c6: "290.00", c7: "335.00" },
                            { suburb: "Parramatta", pc: "2150", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "95.00", c2: "135.00", c3: "185.00", c4: "235.00", c5: "285.00", c6: "330.00", c7: "380.00" },
                            { suburb: "Chatswood", pc: "2067", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "88.00", c2: "125.00", c3: "170.00", c4: "215.00", c5: "260.00", c6: "300.00", c7: "345.00" },
                            { suburb: "Manly", pc: "2095", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Sat", c1: "100.00", c2: "140.00", c3: "190.00", c4: "240.00", c5: "290.00", c6: "335.00", c7: "385.00" },
                            { suburb: "Liverpool", pc: "2170", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Fri", c1: "115.00", c2: "160.00", c3: "215.00", c4: "270.00", c5: "325.00", c6: "375.00", c7: "430.00" },
                            { suburb: "Penrith", pc: "2750", zone: "Zone 4", zBg: "#ecfdf5", zColor: "#059669", run: "Mon - Sat", c1: "135.00", c2: "185.00", c3: "245.00", c4: "305.00", c5: "365.00", c6: "420.00", c7: "480.00" },
                            { suburb: "Cronulla", pc: "2230", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sun", c1: "110.00", c2: "155.00", c3: "210.00", c4: "265.00", c5: "320.00", c6: "370.00", c7: "425.00" },
                            { suburb: "Hornsby", pc: "2077", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "98.00", c2: "138.00", c3: "188.00", c4: "238.00", c5: "288.00", c6: "333.00", c7: "383.00" },
                            { suburb: "Blacktown", pc: "2148", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sat", c1: "112.00", c2: "157.00", c3: "212.00", c4: "267.00", c5: "322.00", c6: "372.00", c7: "427.00" },
                            { suburb: "Penrith", pc: "2750", zone: "Zone 4", zBg: "#ecfdf5", zColor: "#059669", run: "Mon - Sat", c1: "135.00", c2: "185.00", c3: "245.00", c4: "305.00", c5: "365.00", c6: "420.00", c7: "480.00" },
                            { suburb: "Cronulla", pc: "2230", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sun", c1: "110.00", c2: "155.00", c3: "210.00", c4: "265.00", c5: "320.00", c6: "370.00", c7: "425.00" },
                            { suburb: "Hornsby", pc: "2077", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "98.00", c2: "138.00", c3: "188.00", c4: "238.00", c5: "288.00", c6: "333.00", c7: "383.00" },
                            { suburb: "Blacktown", pc: "2148", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Sat", c1: "112.00", c2: "157.00", c3: "212.00", c4: "267.00", c5: "322.00", c6: "372.00", c7: "427.00" },
                            { suburb: "Bondi Beach", pc: "2026", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "85.00", c2: "120.00", c3: "165.00", c4: "210.00", c5: "255.00", c6: "295.00", c7: "340.00" },
                            { suburb: "Surry Hills", pc: "2010", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sat", c1: "80.00", c2: "115.00", c3: "160.00", c4: "205.00", c5: "250.00", c6: "290.00", c7: "335.00" },
                            { suburb: "Parramatta", pc: "2150", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Fri", c1: "95.00", c2: "135.00", c3: "185.00", c4: "235.00", c5: "285.00", c6: "330.00", c7: "380.00" },
                            { suburb: "Chatswood", pc: "2067", zone: "Zone 1", zBg: "#eff6ff", zColor: "#3b82f6", run: "Mon - Sun", c1: "88.00", c2: "125.00", c3: "170.00", c4: "215.00", c5: "260.00", c6: "300.00", c7: "345.00" },
                            { suburb: "Manly", pc: "2095", zone: "Zone 2", zBg: "#fffbeb", zColor: "#d97706", run: "Mon - Sat", c1: "100.00", c2: "140.00", c3: "190.00", c4: "240.00", c5: "290.00", c6: "335.00", c7: "385.00" },
                            { suburb: "Liverpool", pc: "2170", zone: "Zone 3", zBg: "#fff1f2", zColor: "#e11d48", run: "Mon - Fri", c1: "115.00", c2: "160.00", c3: "215.00", c4: "270.00", c5: "325.00", c6: "375.00", c7: "430.00" },
                          ].map((row, idx) => (
                            <tr key={idx} style={{ borderBottom: "1px solid #f1f5f9" }}>
                              <td style={{ padding: "9px 6px 9px 12px", whiteSpace: "nowrap" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></td>
                              <td style={{ padding: "9px 6px", fontWeight: 600, fontSize: "12px", color: "#0f172a", whiteSpace: "nowrap" }}>{row.suburb}</td>
                              <td style={{ padding: "9px 6px", color: "#64748b", fontSize: "11px", whiteSpace: "nowrap" }}>{row.pc}</td>
                              <td style={{ padding: "9px 6px", whiteSpace: "nowrap" }}>
                                <span style={{ background: row.zBg, color: row.zColor, borderRadius: "5px", padding: "2px 7px", fontSize: "9.5px", fontWeight: 700 }}>
                                  {row.zone}
                                </span>
                              </td>
                              <td style={{ padding: "9px 6px", color: "#64748b", fontSize: "11px", whiteSpace: "nowrap" }}>{row.run}</td>
                              {[row.c1, row.c2, row.c3, row.c4, row.c5, row.c6, row.c7].map((val, cIdx) => (
                                <td key={cIdx} style={{ padding: "8px 6px", whiteSpace: "nowrap" }}>
                                  <span
                                    style={{
                                      fontFamily: "'JetBrains Mono', monospace",
                                      fontSize: "13px",
                                      fontWeight: 500,
                                      lineHeight: "19.5px",
                                      color: "#0f172a",
                                      display: "inline-block",
                                    }}
                                  >
                                    {val}
                                  </span>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {/* Table Footer */}
                    <div style={{ padding: "10px 16px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px", color: "#64748b" }}>
                      <div>Showing <b>1-20</b> of <b>184</b> suburbs · <span style={{ color: "#d97706", fontWeight: 600 }}>3 unsaved changes</span></div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                          <ChevronLeft size={12} />
                        </button>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "10.5px", display: "grid", placeItems: "center" }}>1</span>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", color: "#475569", fontWeight: 600, fontSize: "10.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>2</span>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", color: "#475569", fontWeight: 600, fontSize: "10.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>3</span>
                        <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>...</span>
                        <span style={{ width: "22px", height: "22px", borderRadius: "5px", color: "#475569", fontWeight: 600, fontSize: "10.5px", display: "grid", placeItems: "center", cursor: "pointer" }}>10</span>
                        <button type="button" style={{ border: 0, background: "transparent", color: "#334155", cursor: "pointer", display: "grid", placeItems: "center" }}>
                          <ChevronRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Pricing Categories + Summary (100% Exact Figma Tokens) */}
                  <div style={{ display: "flex", flexDirection: "column", gap: "16px", background: "#ffffff" }}>
                    {/* PRICING CATEGORIES */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          lineHeight: "16px",
                          letterSpacing: "0.6px",
                          color: "#334155",
                          marginBottom: "2px",
                        }}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#F33431" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" />
                          <circle cx="7.5" cy="7.5" r="1.5" fill="#F33431" stroke="none" />
                        </svg>
                        PRICING CATEGORIES
                      </div>
                      
                      {/* Active: Delivery Pricing */}
                      <div
                        style={{
                          background: "#F33431",
                          color: "#ffffff",
                          borderRadius: "8px",
                          padding: "10px 14px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          cursor: "pointer",
                          boxShadow: "0 1px 3px rgba(243, 52, 49, 0.25)",
                        }}
                      >
                        <span style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 600, fontSize: "12px", lineHeight: "16px", letterSpacing: "0px" }}>
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                            <path d="m16 3 4 4-4 4" />
                            <path d="M20 7H4" />
                            <path d="m8 21-4-4 4-4" />
                            <path d="M4 17h16" />
                          </svg>
                          Delivery Pricing
                        </span>
                        <span style={{ background: "rgba(255,255,255,0.22)", color: "#ffffff", borderRadius: "4px", padding: "2px 8px", fontSize: "10px", fontWeight: 600 }}>Active</span>
                      </div>

                      {/* Inactive Category Items as Individual White Bordered Cards */}
                      {[
                        {
                          name: "Heavy Items",
                          count: "12 items",
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
                              <line x1="12" y1="9" x2="12" y2="13" />
                              <line x1="12" y1="17" x2="12.01" y2="17" />
                            </svg>
                          ),
                        },
                        {
                          name: "Insurance",
                          count: "4 tiers",
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                              <path d="m9 12 2 2 4-4" />
                            </svg>
                          ),
                        },
                        {
                          name: "Storage",
                          count: "6 rates",
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <rect width="20" height="5" x="2" y="3" rx="1" />
                              <path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8" />
                              <path d="M10 12h4" />
                            </svg>
                          ),
                        },
                        {
                          name: "Packing",
                          count: "8 services",
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                              <path d="m3.3 7 8.7 5 8.7-5" />
                              <path d="M12 22V12" />
                            </svg>
                          ),
                        },
                        {
                          name: "Regional Charges",
                          count: "5 zones",
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                          ),
                        },
                        {
                          name: "Misc Charges",
                          count: "9 items",
                          icon: (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="12" r="1.5" fill="#475569" />
                              <circle cx="19" cy="12" r="1.5" fill="#475569" />
                              <circle cx="5" cy="12" r="1.5" fill="#475569" />
                            </svg>
                          ),
                        },
                      ].map((cat, i) => (
                        <div
                          key={i}
                          style={{
                            background: "#ffffff",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            padding: "10px 14px",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            fontSize: "12px",
                            lineHeight: "16px",
                            letterSpacing: "0px",
                            color: "#334155",
                            fontWeight: 600,
                            cursor: "pointer",
                            boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                            transition: "all 0.15s ease",
                          }}
                        >
                          <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            {cat.icon} {cat.name}
                          </span>
                          <span style={{ fontSize: "11px", color: "#8593a6", fontWeight: 500 }}>{cat.count}</span>
                        </div>
                      ))}
                    </div>

                    {/* SUMMARY (Enclosed Card) */}
                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid #e2e8f0",
                        borderRadius: "14px",
                        padding: "16px 18px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                        boxShadow: "0 1px 2px rgba(0,0,0,0.02)",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          lineHeight: "16px",
                          letterSpacing: "0.6px",
                          color: "#334155",
                        }}
                      >
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F33431" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="13" width="4.5" height="8" rx="1.5" />
                          <rect x="9.75" y="8" width="4.5" height="13" rx="1.5" />
                          <rect x="16.5" y="3" width="4.5" height="18" rx="1.5" />
                        </svg>
                        SUMMARY
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ color: "#64748b", fontWeight: 500 }}>Total Rows</span>
                          <b style={{ color: "#0f172a", fontSize: "14px", fontWeight: 800 }}>184</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ color: "#64748b", fontWeight: 500 }}>Current Category</span>
                          <b style={{ color: "#F33431", fontWeight: 600, fontSize: "12px" }}>Delivery Pricing</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ color: "#64748b", fontWeight: 500 }}>Modified Cells</span>
                          <b style={{ color: "#ea580c", fontSize: "14px", fontWeight: 700 }}>3</b>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ color: "#64748b", fontWeight: 500 }}>Unsaved Changes</span>
                          <b style={{ color: "#d97706", display: "flex", alignItems: "center", gap: "5px", fontSize: "12px", fontWeight: 600 }}>● Yes</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      ) : activeTab === "templates" && (
          <main style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
            {/* Subheader Intro (Screenshot 2) */}
            <div>
              <h2 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f172a" }}>Pricing Templates</h2>
              <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>Manage reusable pricing templates used while creating customer pricing tables.</p>
            </div>

            {/* Alert / Info Card (Exact Match Screenshot 2) */}
            <div
              style={{
                background: "#fff5f5",
                border: "1px solid #fee2e2",
                borderRadius: "12px",
                padding: "12px 18px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "8px",
                    background: "#F33431",
                    color: "#ffffff",
                    display: "grid",
                    placeItems: "center",
                    flexShrink: 0,
                  }}
                >
                  <Info size={16} color="#ffffff" strokeWidth={2.5} />
                </div>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: "#0f172a" }}>
                    Templates are created from existing Pricing Tables
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
                    Use the <b style={{ color: "#F33431" }}>&quot;Save as Template&quot;</b> button on any Pricing Table to create a new template. This module is used only to manage and edit existing templates.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab("tables")}
                style={{
                  border: 0,
                  background: "transparent",
                  color: "#F33431",
                  fontSize: "11.5px",
                  fontWeight: 700,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  whiteSpace: "nowrap",
                }}
              >
                Go to Pricing Tables &rarr;
              </button>
            </div>

            {/* 4 KPI Stat Cards Grid (Exact Match User Screenshots) */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "12px" }}>
              {/* Card 1: Total Templates */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#fef2f2", border: "1px solid #fee2e2", display: "grid", placeItems: "center" }}>
                    <KpiFileIcon size={28} color="#ef4444" />
                  </div>
                  <span style={{ background: "#ecfdf5", border: "1px solid #d1fae5", color: "#059669", borderRadius: "10px", padding: "1px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                    +3 this week
                  </span>
                </div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "10px", lineHeight: 1.1 }}>24</div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Total Templates</div>
              </div>

              {/* Card 2: Active Templates */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#ecfdf5", border: "1px solid #d1fae5", display: "grid", placeItems: "center" }}>
                  <KpiShieldIcon size={28} color="#059669" />
                </div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "10px", lineHeight: 1.1 }}>18</div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Active Templates</div>
              </div>

              {/* Card 3: Recently Updated */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#fffbeb", border: "1px solid #fef3c7", display: "grid", placeItems: "center" }}>
                  <KpiClockIcon size={28} color="#d97706" />
                </div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "10px", lineHeight: 1.1 }}>6</div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Recently Updated</div>
              </div>

              {/* Card 4: Used By Customers */}
              <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#f5f3ff", border: "1px solid #ede9fe", display: "grid", placeItems: "center" }}>
                  <KpiUsersIcon size={28} color="#6366f1" />
                </div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "10px", lineHeight: 1.1 }}>142</div>
                <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>Used By Customers</div>
              </div>
            </div>

            {/* Filters Section Card (Exact Match Screenshot 3) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px 20px", boxShadow: "0 2px 8px rgba(0,0,0,0.02)", display: "flex", flexDirection: "column", gap: "14px" }}>
              {/* Header */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                    <Filter size={13} color="#F33431" />
                  </div>
                  <b style={{ fontSize: "12.5px", color: "#0f172a" }}>Filters</b>
                  <span style={{ background: "#f1f5f9", borderRadius: "10px", padding: "1px 8px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>2 active</span>
                </div>
                <ChevronDown size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
              </div>

              {/* 5 Filter Controls Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>Search Template</label>
                  <input
                    type="text"
                    placeholder="Search by name, region, or type..."
                    style={{ width: "100%", padding: "7px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11px", color: "#0f172a", outline: "none" }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>Region</label>
                  <div style={{ position: "relative" }}>
                    <select style={{ width: "100%", padding: "7px 28px 7px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11px", color: "#0f172a", outline: "none", appearance: "none" }}>
                      <option value=""></option>
                      <option value="Melbourne Metro">Melbourne Metro</option>
                      <option value="Sydney Metro">Sydney Metro</option>
                      <option value="Brisbane Metro">Brisbane Metro</option>
                      <option value="Perth Metro">Perth Metro</option>
                      <option value="National">National</option>
                      <option value="Regional VIC">Regional VIC</option>
                    </select>
                    <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>Pricing Type</label>
                  <div style={{ position: "relative" }}>
                    <select style={{ width: "100%", padding: "7px 28px 7px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11px", color: "#0f172a", outline: "none", appearance: "none" }}>
                      <option value=""></option>
                      <option value="Fixed Rate">Fixed Rate</option>
                      <option value="Hourly Rate">Hourly Rate</option>
                      <option value="Distance Based">Distance Based</option>
                      <option value="Volume Based">Volume Based</option>
                      <option value="Hybrid">Hybrid</option>
                    </select>
                    <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>Status</label>
                  <div style={{ position: "relative" }}>
                    <select style={{ width: "100%", padding: "7px 28px 7px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11px", color: "#0f172a", outline: "none", appearance: "none" }}>
                      <option value=""></option>
                      <option value="Active">Active</option>
                      <option value="Draft">Draft</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                    <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                  </div>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "9.5px", fontWeight: 700, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: "5px" }}>Last Updated</label>
                  <div style={{ position: "relative" }}>
                    <select style={{ width: "100%", padding: "7px 28px 7px 12px", borderRadius: "8px", border: "1px solid #e2e8f0", background: "#ffffff", fontSize: "11px", color: "#0f172a", outline: "none", appearance: "none" }}>
                      <option value=""></option>
                      <option value="7days">Last 7 days</option>
                      <option value="30days">Last 30 days</option>
                      <option value="thisYear">This Year</option>
                    </select>
                    <ChevronDown size={14} color="#94a3b8" style={{ position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} />
                  </div>
                </div>
              </div>

              {/* Filter Footer */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "4px" }}>
                <span style={{ fontSize: "11.5px", color: "#64748b" }}>
                  Showing <b style={{ color: "#0f172a" }}>8</b> of <b style={{ color: "#0f172a" }}>24</b> templates
                </span>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "6px 16px", fontSize: "11.5px", fontWeight: 600, color: "#475569", cursor: "pointer" }}>
                    Reset
                  </button>
                  <button type="button" style={{ border: 0, background: "#F33431", color: "#ffffff", borderRadius: "6px", padding: "6px 20px", fontSize: "11.5px", fontWeight: 700, cursor: "pointer", boxShadow: "0 2px 6px rgba(243, 52, 49, 0.25)" }}>
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {/* All Templates Table Container (Exact Match Screenshot 4) */}
            <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 4px 14px rgba(0,0,0,0.03)" }}>
              {/* Header Action Bar */}
              <div style={{ padding: "14px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#fef2f2", color: "#F33431", display: "grid", placeItems: "center" }}>
                    <FileText size={14} color="#F33431" />
                  </div>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>All Templates</b>
                </div>
                <div style={{ display: "flex", gap: "8px" }}>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#475569", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Download size={13} color="#475569" /> Import
                  </button>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#475569", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <Upload size={13} color="#475569" /> Export
                  </button>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 14px", fontSize: "11.5px", fontWeight: 600, color: "#475569", cursor: "pointer", display: "flex", alignItems: "center", gap: "6px" }}>
                    <RefreshCw size={13} color="#475569" /> Refresh
                  </button>
                </div>
              </div>

              <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "11px" }}>
                <thead>
                  <tr style={{ background: "#fafbfc", borderBottom: "1px solid #e2e8f0", color: "#64748b", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>
                    <th style={{ padding: "10px 10px 10px 16px", width: "24px" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>TEMPLATE NAME ⇅</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>PRICING TYPE</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>REGION</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>VERSION</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>CATEGORIES</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>USED BY</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>LAST UPDATED</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>UPDATED BY</th>
                    <th style={{ padding: "10px 12px", whiteSpace: "nowrap" }}>STATUS</th>
                    <th style={{ padding: "10px 12px", textAlign: "center", whiteSpace: "nowrap" }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { id: "TPL-0001", name: "Melbourne Metro Standard", type: "Fixed Rate", region: "Melbourne Metro", ver: "v2.4", tags: ["Delivery", "Heavy Items", "Insurance"], used: "38 customers", date: "Jul 18, 2026", user: "SM", userName: "Sarah M.", uBg: "#fca5a5", status: "Active" },
                    { id: "TPL-0002", name: "Sydney CBD Premium", type: "Fixed Rate", region: "Sydney Metro", ver: "v1.8", tags: ["Delivery", "Storage"], used: "24 customers", date: "Jul 15, 2026", user: "AD", userName: "Alex D.", uBg: "#fb923c", status: "Active" },
                    { id: "TPL-0003", name: "Brisbane Hourly Standard", type: "Hourly Rate", region: "Brisbane Metro", ver: "v3.1", tags: ["Delivery", "Packing"], used: "19 customers", date: "Jul 12, 2026", user: "JK", userName: "John K.", uBg: "#f59e0b", status: "Active" },
                    { id: "TPL-0004", name: "Perth Regional Rates", type: "Distance Based", region: "Perth Metro", ver: "v1.2", tags: ["Delivery", "Regional"], used: "12 customers", date: "Jul 10, 2026", user: "SM", userName: "Sarah M.", uBg: "#fca5a5", status: "Active" },
                    { id: "TPL-0005", name: "Interstate Volume Pricing", type: "Volume Based", region: "National", ver: "v2.0", tags: ["Delivery", "Storage", "Insurance"], used: "31 customers", date: "Jul 8, 2026", user: "A", userName: "Admin", uBg: "#ef4444", status: "Active" },
                    { id: "TPL-0006", name: "Melbourne Premium Express", type: "Hybrid", region: "Melbourne Metro", ver: "v1.5", tags: ["Delivery", "Heavy Items"], used: "8 customers", date: "Jul 5, 2026", user: "AD", userName: "Alex D.", uBg: "#fb923c", status: "Active" },
                    { id: "TPL-0007", name: "VIC Regional Special", type: "Fixed Rate", region: "Regional VIC", ver: "v0.9", tags: ["Delivery", "Regional"], used: "0 customers", date: "Jul 3, 2026", user: "JK", userName: "John K.", uBg: "#f59e0b", status: "Draft" },
                    { id: "TPL-0008", name: "Sydney Hourly Basic", type: "Hourly Rate", region: "Sydney Metro", ver: "v1.0", tags: ["Delivery"], used: "10 customers", date: "Jun 28, 2026", user: "SM", userName: "Sarah M.", uBg: "#fca5a5", status: "Active" },
                  ].map((row) => (
                    <tr key={row.id} style={{ borderBottom: "1px solid #f1f5f9" }}>
                      <td style={{ padding: "12px 10px 12px 16px", whiteSpace: "nowrap" }}><input type="checkbox" style={{ borderRadius: "3px" }} /></td>
                      <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                          <div style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#fef2f2", border: "1px solid #fee2e2", color: "#F33431", display: "grid", placeItems: "center", flexShrink: 0 }}>
                            <FileText size={13} color="#F33431" />
                          </div>
                          <div>
                            <div style={{ fontWeight: 700, color: "#0f172a", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.name}</div>
                            <div style={{ fontSize: "9.5px", color: "#94a3b8", fontWeight: 500, whiteSpace: "nowrap" }}>{row.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                        <span style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#475569", borderRadius: "8px", padding: "3px 8px", fontSize: "9.5px", fontWeight: 600 }}>
                          {row.type}
                        </span>
                      </td>
                      <td style={{ padding: "12px 12px", color: "#334155", fontSize: "11.5px", whiteSpace: "nowrap" }}>{row.region}</td>
                      <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                        <span style={{ background: "#eff6ff", border: "1px solid #dbeafe", color: "#3b82f6", borderRadius: "8px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700 }}>
                          {row.ver}
                        </span>
                      </td>
                      <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", gap: "4px", flexWrap: "nowrap" }}>
                          {row.tags.map((tag) => (
                            <span key={tag} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#64748b", borderRadius: "6px", padding: "2px 6px", fontSize: "9px", fontWeight: 600 }}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td style={{ padding: "12px 12px", color: "#334155", fontSize: "11px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <Users size={12} color="#64748b" />
                          <span>{row.used}</span>
                        </div>
                      </td>
                      <td style={{ padding: "12px 12px", color: "#64748b", fontSize: "11px", whiteSpace: "nowrap" }}>{row.date}</td>
                      <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                          <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fee2e2", color: "#ef4444", fontSize: "8.5px", fontWeight: 800, display: "grid", placeItems: "center", flexShrink: 0 }}>
                            {row.user}
                          </div>
                          <span style={{ fontSize: "11px", color: "#334155", fontWeight: 600 }}>{row.userName}</span>
                        </div>
                      </td>
                      <td style={{ padding: "12px 12px", whiteSpace: "nowrap" }}>
                        <span style={{ background: row.status === "Active" ? "#ecfdf5" : "#f1f5f9", border: row.status === "Active" ? "1px solid #d1fae5" : "1px solid #e2e8f0", color: row.status === "Active" ? "#059669" : "#64748b", borderRadius: "10px", padding: "2px 8px", fontSize: "9.5px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "4px" }}>
                          ● {row.status}
                        </span>
                      </td>
                      <td style={{ padding: "12px 12px", textAlign: "center", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
                          <button type="button" onClick={() => setSelectedTemplate(row.name)} title="View Details" style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", display: "grid", placeItems: "center" }}><Eye size={13} /></button>
                          <button type="button" onClick={() => setSelectedTemplate(row.name)} title="Edit" style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", display: "grid", placeItems: "center" }}><Edit3 size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", display: "grid", placeItems: "center" }}><Copy size={13} /></button>
                          <button type="button" style={{ border: 0, background: "transparent", color: "#64748b", cursor: "pointer", display: "grid", placeItems: "center" }}><Trash2 size={13} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination Footer (Screenshot 4) */}
              <div style={{ padding: "14px 20px", background: "#ffffff", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11.5px", color: "#64748b" }}>
                <div>Page <b>1</b> of <b>3</b> · <b>24</b> total templates</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center", width: "24px", height: "24px" }}>
                    <ChevronLeft size={13} color="#94a3b8" />
                  </button>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#F33431", color: "#ffffff", fontWeight: 700, fontSize: "11px", display: "grid", placeItems: "center" }}>1</span>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", color: "#475569", fontWeight: 600, fontSize: "11px", display: "grid", placeItems: "center", cursor: "pointer" }}>2</span>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", color: "#475569", fontWeight: 600, fontSize: "11px", display: "grid", placeItems: "center", cursor: "pointer" }}>3</span>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#334155", cursor: "pointer", display: "grid", placeItems: "center", width: "24px", height: "24px" }}>
                    <ChevronRight size={13} color="#334155" />
                  </button>
                </div>
              </div>
            </div>
          </main>
        )}
      </div>

      {/* Add Location Modal (Exact 1:1 Match with User Uploaded Screenshot) */}
      {isAddLocationModalOpen && (
        <>
          {/* Backdrop */}
          <div
            onClick={() => setIsAddLocationModalOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(15, 23, 42, 0.4)",
              backdropFilter: "blur(2px)",
              zIndex: 1000,
            }}
          />

          {/* Modal Card */}
          <div
            style={{
              position: "fixed",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "480px",
              maxWidth: "92vw",
              background: "#ffffff",
              borderRadius: "16px",
              boxShadow: "0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1)",
              zIndex: 1001,
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
            }}
          >
            {/* Modal Header */}
            <div style={{ padding: "20px 24px 16px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <h3 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#0f172a" }}>Add Location</h3>
                <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Warehouses, stores, or delivery points.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddLocationModalOpen(false)}
                style={{
                  border: 0,
                  background: "transparent",
                  cursor: "pointer",
                  padding: "4px",
                  color: "#64748b",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body */}
            <div style={{ padding: "16px 24px 20px", display: "flex", flexDirection: "column", gap: "12px", overflowY: "auto", maxHeight: "75vh" }}>
              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                  Location Name <span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. Melbourne DC"
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "12px",
                    outline: "none",
                    color: "#0f172a",
                    background: "#ffffff",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                  Address 1<span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "12px",
                    outline: "none",
                    color: "#0f172a",
                    background: "#ffffff",
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                  Address 2<span style={{ color: "#ef4444" }}>*</span>
                </label>
                <input
                  type="text"
                  style={{
                    width: "100%",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                    padding: "8px 12px",
                    fontSize: "12px",
                    outline: "none",
                    color: "#0f172a",
                    background: "#ffffff",
                  }}
                />
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    State
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    Suburb
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    Postal Code
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    Location Code
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    Note
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: "11px", fontWeight: 600, color: "#334155", marginBottom: "5px" }}>
                    SOP
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      border: "1px solid #e2e8f0",
                      borderRadius: "8px",
                      padding: "8px 12px",
                      fontSize: "12px",
                      outline: "none",
                      color: "#0f172a",
                      background: "#ffffff",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div
              style={{
                borderTop: "1px solid #f1f5f9",
                padding: "14px 24px",
                display: "flex",
                justifyContent: "flex-end",
                gap: "10px",
                background: "#ffffff",
              }}
            >
              <button
                type="button"
                onClick={() => setIsAddLocationModalOpen(false)}
                style={{
                  border: "1px solid #e2e8f0",
                  background: "#ffffff",
                  borderRadius: "8px",
                  padding: "7px 18px",
                  fontSize: "11.5px",
                  fontWeight: 600,
                  color: "#0f172a",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => setIsAddLocationModalOpen(false)}
                style={{
                  border: 0,
                  background: "#F33431",
                  color: "#ffffff",
                  borderRadius: "8px",
                  padding: "7px 20px",
                  fontSize: "11.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                  boxShadow: "0 2px 6px rgba(243, 52, 49, 0.3)",
                }}
              >
                Save Location
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
