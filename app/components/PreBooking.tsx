"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CircleAlert,
  ClipboardList,
  Clock,
  Clock3,
  Copy,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  Globe2,
  History,
  Info,
  Keyboard,
  Languages,
  LayoutDashboard,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  Monitor,
  Navigation,
  Paperclip,
  Pointer,
  Phone,
  Plus,
  RotateCw,
  Search,
  Send,
  Settings,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Smile,
  Star,
  Store,
  Target,
  Trash2,
  Upload,
  User,
  UsersRound,
  X,
  Zap,
} from "lucide-react";



import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const bookingTabs = [
  "New Booking",
  "Confirmation Pending",
  "Stock Verification Pending",
  "On Hold",
  "Confirmed",
  "Delivery in progress",
  "Failed Delivery",
  "Delivered",
];

const bookings = [
  ["MMS-10421", "SC", "Sarah Chen", "+61 412 884 221", "Jun 26, 2026", "Sydney North", "James Doyle", "$1,840"],
  ["MMS-10420", "MR", "Marcus Rivera", "+61 402 119 778", "Jun 27, 2026", "Melbourne CBD", "Ava Mitchell", "$2,240"],
  ["MMS-10419", "PS", "Priya Subramanian", "+61 433 700 015", "Jun 28, 2026", "Brisbane South", "James Doyle", "$980"],
  ["MMS-10418", "OH", "Olivia Hartwell", "+61 421 552 003", "Jun 29, 2026", "Perth East", "Liam Park", "$3,120"],
  ["MMS-10417", "TN", "Theo Nakamura", "+61 411 226 094", "Jun 29, 2026", "Sydney West", "Ava Mitchell", "$1,490"],
  ["MMS-10416", "EV", "Elena Voss", "+61 488 904 712", "Jun 30, 2026", "Adelaide", "James Doyle", "$760"],
  ["MMS-10415", "DO", "David Okonkwo", "+61 405 884 619", "Jul 01, 2026", "Melbourne North", "Liam Park", "$2,980"],
  ["MMS-10414", "HL", "Hana Lindqvist", "+61 432 011 248", "Jul 02, 2026", "Sydney East", "Ava Mitchell", "$1,490"],
];

function slug(v: string) {
  return v.toLowerCase().replaceAll(" ", "-");
}

export default function PreBooking({ view = "dashboard" }: { view?: string }) {
  return (
    <div className="pb-app">
      <PbSidebar />
      <div className="pb-content">
        <PbHeader crumb={view} />
        {view === "dashboard" ? (
          <PbDashboard />
        ) : view === "qc" ? (
          <QcRules />
        ) : view === "history" ? (
          <ConfirmationHistory />
        ) : view === "sms" ? (
          <InboundSms />
        ) : view === "templates" ? (
          <SmsTemplates />
        ) : (
          <Bookings status={view} />
        )}
      </div>
    </div>
  );
}

function PbSidebar() {
  const path = usePathname();
  const bookingActive = path.includes("/bookings");
  const links: { name: string; href: string; Icon: React.ElementType }[] = [
    { name: "Dashboard", href: "/dashboard/pre-booking", Icon: LayoutDashboard },
    { name: "Bookings", href: "/dashboard/pre-booking/bookings/new", Icon: ClipboardList },
    { name: "QC Rule", href: "/dashboard/pre-booking/qc-rules", Icon: SlidersHorizontal },
    { name: "Confirmation History", href: "/dashboard/pre-booking/confirmation-history", Icon: History },
    { name: "Inbound SMS", href: "/dashboard/pre-booking/inbound-sms", Icon: MessageSquare },
    { name: "SMS Templates", href: "/dashboard/pre-booking/sms-templates", Icon: FileText },
  ];


  return (
    <aside className="pb-side">
      <Link href="/dashboard" className="pb-side-brand">
        <Image src="/logo.png" alt="Move My Stuff" width={142} height={25} priority style={{ objectFit: "contain" }} />
        <b>PRE-BOOKING MANAGEMENT</b>
      </Link>
      <nav className="pb-side-nav">
        {links.map(({ name, href, Icon }) => {
          const isActive = path === href || (name === "Bookings" && bookingActive);
          return (
            <div key={name} className="pb-nav-item">
              <Link
                href={href}
                className={`pb-nav-link ${isActive ? "active" : ""}`}
              >
                <Icon size={18} className="pb-nav-icon" />
                <span>{name}</span>
                {name === "Bookings" && <ChevronRight size={16} className="pb-nav-chevron" />}
              </Link>
              {name === "Bookings" && bookingActive && (
                <div className="pb-subnav">
                  {bookingTabs.map((x) => (
                    <Link
                      key={x}
                      className={path.endsWith("/" + slug(x)) ? "selected" : ""}
                      href={`/dashboard/pre-booking/bookings/${slug(x)}`}
                    >
                      {x}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </nav>
    </aside>
  );
}


function PbHeader({ crumb }: { crumb: string }) {
  const router = useRouter();
  const dashboard = crumb === "dashboard";
  const text = dashboard
    ? "Dashboard"
    : crumb === "qc"
    ? "QC Rules"
    : crumb === "history"
    ? "Confirmation History"
    : crumb === "sms"
    ? "Inbound SMS"
    : crumb === "templates"
    ? "SMS Templates"
    : crumb;

  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  return (
    <header className="pb-header">
      <div>
        <Link href="/dashboard" className="pb-header-title-link">
          <h1>Pre-Booking Management</h1>
        </Link>
        <p>
          <Link href="/dashboard" className="pb-header-breadcrumb-link">
            Operation Module
          </Link>{" "}
          / <b>{text}</b>
        </p>
      </div>

      <div>
        <label onClick={() => setShortcutsOpen(true)} style={{ cursor: "pointer" }}>
          <Search size={17} />
          <input placeholder="Search bookings, customers, IDs..." />
          <kbd
            onClick={(e) => {
              e.stopPropagation();
              setShortcutsOpen(true);
            }}
            style={{ cursor: "pointer", userSelect: "none" }}
            title="Click for Keyboard Shortcuts (⌘K)"
          >
            ⌘ K
          </kbd>

        </label>
        <button className="stores" type="button" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <Store size={15} style={{ color: "#64748b" }} /> All stores
        </button>

        <button className="pb-bell" type="button">
          <Bell size={16} color="#64748b" />
          <span className="pb-bell-dot" />
        </button>
        <button className="pb-user" type="button">
          <span className="pb-avatar-circle">JD</span>
          <div>
            <b>James Doyle</b>
            <small>OPERATIONS</small>
          </div>
        </button>

        <button className="pb-logout" type="button" onClick={() => router.push("/")}>
          Logout
        </button>
      </div>

      {/* Keyboard Shortcuts Modal */}
      {shortcutsOpen && (
        <div className="sms-modal-backdrop" onClick={() => setShortcutsOpen(false)}>
          <div className="sms-modal-content kbd-shortcuts-modal" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="sms-modal-header">
              <div className="sms-modal-header-left">
                <div className="sms-modal-icon-badge" style={{ background: "#fee2e2" }}>
                  <Keyboard size={20} style={{ color: "#ef4444" }} />
                </div>
                <h3>Keyboard Shortcuts</h3>
              </div>
              <button type="button" className="sms-modal-close" onClick={() => setShortcutsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="kbd-modal-body">
              {/* 2-Column Grid */}
              <div className="kbd-grid-2">
                {/* Column 1: NAVIGATION */}
                <div className="kbd-col">
                  <div className="kbd-col-header">
                    <Navigation size={13} style={{ color: "#64748b" }} /> NAVIGATION
                  </div>
                  <div className="kbd-rows-list">
                    <div className="kbd-row-card">
                      <span>Global Search</span>
                      <kbd className="kbd-pill">/</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>New Booking</span>
                      <kbd className="kbd-pill">N</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>Open Filters</span>
                      <kbd className="kbd-pill">F</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>Show Shortcuts</span>
                      <kbd className="kbd-pill">?</kbd>
                    </div>
                  </div>
                </div>

                {/* Column 2: ACTIONS */}
                <div className="kbd-col">
                  <div className="kbd-col-header">
                    <Pointer size={13} style={{ color: "#64748b" }} /> ACTIONS
                  </div>
                  <div className="kbd-rows-list">
                    <div className="kbd-row-card">
                      <span>Edit Booking</span>
                      <kbd className="kbd-pill">E</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>Confirm</span>
                      <kbd className="kbd-pill">C</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>Select Row</span>
                      <kbd className="kbd-pill">Space</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>Open Details</span>
                      <kbd className="kbd-pill">Enter</kbd>
                    </div>
                    <div className="kbd-row-card">
                      <span>Save Draft</span>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <kbd className="kbd-pill">Ctrl</kbd>
                        <kbd className="kbd-pill">S</kbd>
                      </div>
                    </div>
                    <div className="kbd-row-card">
                      <span>Submit Booking</span>
                      <div style={{ display: "flex", gap: "4px" }}>
                        <kbd className="kbd-pill">Ctrl</kbd>
                        <kbd className="kbd-pill">Enter</kbd>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom PRO TIPS Section */}
              <div className="kbd-pro-tips-card">
                <span className="kbd-pro-tips-header">PRO TIPS</span>
                <div className="kbd-pro-tips-list">
                  <div className="kbd-pro-tip-item">
                    <CheckCircle2 size={15} style={{ color: "#10b981", flexShrink: 0 }} />
                    <span>
                      Use <kbd className="kbd-pill inline">Shift</kbd> + <kbd className="kbd-pill inline">↑</kbd>{" "}
                      <kbd className="kbd-pill inline">↓</kbd> to multi-select rows
                    </span>
                  </div>
                  <div className="kbd-pro-tip-item">
                    <CheckCircle2 size={15} style={{ color: "#10b981", flexShrink: 0 }} />
                    <span>
                      Press <kbd className="kbd-pill inline">Esc</kbd> to close modals and drawers
                    </span>
                  </div>
                  <div className="kbd-pro-tip-item">
                    <CheckCircle2 size={15} style={{ color: "#10b981", flexShrink: 0 }} />
                    <span>
                      Type directly in search box after pressing <kbd className="kbd-pill inline">/</kbd>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}


function TablePagination({
  currentPage,
  totalPages,
  onPageChange,
  variant = "standard",
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  variant?: "standard" | "partner";
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (variant === "partner") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          style={{
            border: "1px solid #fee2e2",
            outline: "none",
            background: "#ffffff",
            borderRadius: "20px",
            padding: "5px 12px",
            fontSize: "11.5px",
            fontWeight: 600,
            color: currentPage === 1 ? "#94a3b8" : "#64748b",
            cursor: currentPage === 1 ? "default" : "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            opacity: currentPage === 1 ? 0.6 : 1,
            transition: "all 0.15s ease",
          }}
        >
          ‹ Prev
        </button>
        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              outline: "none",
              background: currentPage === p ? "#F33431" : "#ffffff",
              color: currentPage === p ? "#ffffff" : "#0f172a",
              border: currentPage === p ? 0 : "1px solid #fee2e2",
              fontSize: "11.5px",
              fontWeight: 700,
              display: "grid",
              placeItems: "center",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
          >
            {p}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          style={{
            border: "1px solid #fee2e2",
            outline: "none",
            background: "#ffffff",
            borderRadius: "20px",
            padding: "5px 12px",
            fontSize: "11.5px",
            fontWeight: 600,
            color: currentPage === totalPages ? "#94a3b8" : "#0f172a",
            cursor: currentPage === totalPages ? "default" : "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "4px",
            opacity: currentPage === totalPages ? 0.6 : 1,
            transition: "all 0.15s ease",
          }}
        >
          Next ›
        </button>
      </div>
    );
  }

  return (
    <div className="table-pagination">
      <button
        type="button"
        className="page-nav prev"
        aria-label="Previous Page"
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
        disabled={currentPage === 1}
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          className={`page-num ${currentPage === p ? "active" : ""}`}
          onClick={() => onPageChange(p)}
        >
          {p}
        </button>
      ))}
      <button
        type="button"
        className="page-nav next"
        aria-label="Next Page"
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
        disabled={currentPage === totalPages}
      >
        ›
      </button>
    </div>
  );
}

function PbDashboard() {

  const [range, setRange] = useState("Today");
  const [partnerRange, setPartnerRange] = useState("Day");
  const [partnerPage, setPartnerPage] = useState(1);
  const ranges = ["Today", "7 Days", "30 Days"];

  return (
    <main className="pb-page pb-dashboard">
      {/* Title & Reporting Period Toggle */}
      <div className="pb-title">
        <div>
          <h2>Operations overview</h2>
          <p>Pulse on inquiries, quotes and confirmations across the funnel.</p>
        </div>
        <nav aria-label="Reporting period" style={{ background: "#ffffff", border: "1px solid #fee2e2", borderRadius: "30px", padding: "3px 4px", display: "inline-flex", alignItems: "center", gap: "2px" }}>
          {ranges.map((item) => (
            <button
              className={range === item ? "active" : ""}
              key={item}
              type="button"
              onClick={() => setRange(item)}
              style={{
                border: 0,
                outline: "none",
                background: range === item ? "#F33431" : "transparent",
                color: range === item ? "#ffffff" : "#64748b",
                fontWeight: range === item ? 700 : 600,
                padding: "5px 14px",
                borderRadius: "20px",
                fontSize: "12px",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {item}
            </button>
          ))}
        </nav>
      </div>

      {/* 4 Top KPI Stat Cards */}
      <div className="pb-stat-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "20px" }}>
        {[
          { label: "NEW BOOKING REQUESTS", val: "184", sub: "+12 vs yesterday", Icon: Mail },
          { label: "QUOTE → CONFIRMED", val: "76%", sub: "+4.2% this week", Icon: Clock },
          { label: "AVG. CONFIRMATION TIME", val: "5.4 hrs", sub: "−18 min", Icon: Clock3 },
          { label: "PENDING FOLLOW-UPS", val: "21", sub: "Action required", Icon: CircleAlert },
        ].map((item) => (
          <article
            key={item.label}
            style={{
              position: "relative",
              background: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: "20px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            <ArrowUpRight size={15} style={{ position: "absolute", top: "18px", right: "18px", color: "#94a3b8" }} />

            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "#f1f5f9",
                display: "grid",
                placeItems: "center",
                color: "#64748b",
                marginBottom: "8px",
              }}
            >
              <item.Icon size={18} />
            </div>
            <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>
              {item.label}
            </small>
            <strong style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a", lineHeight: 1.1 }}>
              {item.val}
            </strong>
            <p style={{ fontSize: "11.5px", color: "#64748b", margin: 0 }}>{item.sub}</p>
          </article>
        ))}
      </div>

      {/* Middle Grid (Pipeline, Source, Issues, Donut Mix) */}
      <div className="pb-grid" style={{ gridTemplateColumns: "1.8fr 1fr", gap: "20px", marginBottom: "20px" }}>
        {/* Booking Pipeline Status */}
        <Panel title="Booking Pipeline Status" sub="Live distribution of inquiries across stages">
          <Bars />
        </Panel>

        {/* Bookings by Source */}
        <Panel title="Bookings by Source" sub="Where requests originate">
          <MiniRows
            rows={[
              { label: "Website", value: "81", Icon: Globe2 },
              { label: "Phone Calls", value: "47", Icon: Phone },
              { label: "Email", value: "34", Icon: Mail },
              { label: "Referral", value: "22", Icon: UsersRound },
            ]}
          />
        </Panel>

        {/* Pending Issues / Hold Reasons */}
        <Panel title="Pending Issues / Hold Reasons" sub="Bookings blocked and reasons">
          <MiniRows
            variant="issues"
            rows={[
              { label: "Pricing clarification", value: "9" },
              { label: "Schedule conflict", value: "6" },
              { label: "Customer note pending", value: "4" },
              { label: "Service area issue", value: "2" },
            ]}
          />
        </Panel>

        {/* Confirmation Channel Mix */}
        <Panel title="Confirmation Channel Mix" sub="How customers confirm their bookings">
          <div style={{ display: "flex", alignItems: "center", gap: "20px", paddingTop: "8px" }}>
            <div style={{ position: "relative", width: "110px", height: "110px", flexShrink: 0 }}>
              <svg width="110" height="110" viewBox="0 0 120 120">
                {/* Base background ring */}
                <circle cx="60" cy="60" r="46" fill="none" stroke="#fdece6" strokeWidth="15" />

                {/* 4 Cardinal Segment Groups (Top, Right, Bottom, Left) */}
                {[0, 90, 180, 270].map((deg) => (
                  <g key={deg} transform={`rotate(${deg} 60 60)`}>
                    {/* Left Red Segment */}
                    <path
                      d="M 39.10 10.75 A 53.5 53.5 0 0 1 55.34 6.70 L 56.64 21.65 A 38.5 38.5 0 0 0 44.96 24.56 Z"
                      fill="#F33431"
                    />
                    {/* Left Dark Divider Line */}
                    <path
                      d="M 55.34 6.70 A 53.5 53.5 0 0 1 57.20 6.26 L 57.99 21.32 A 38.5 38.5 0 0 0 56.64 21.65 Z"
                      fill="#660e11"
                    />
                    {/* Right Dark Divider Line */}
                    <path
                      d="M 62.80 6.26 A 53.5 53.5 0 0 1 64.66 6.70 L 63.36 21.65 A 38.5 38.5 0 0 0 62.01 21.32 Z"
                      fill="#660e11"
                    />
                    {/* Right Red Segment */}
                    <path
                      d="M 64.66 6.70 A 53.5 53.5 0 0 1 80.90 10.75 L 75.04 24.56 A 38.5 38.5 0 0 0 63.36 21.65 Z"
                      fill="#F33431"
                    />
                  </g>
                ))}
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                }}
              >
                <strong style={{ fontSize: "16px", fontWeight: 900, color: "#0f172a", lineHeight: 1.1, letterSpacing: "-0.5px" }}>
                  100%
                </strong>
                <small style={{ fontSize: "8.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "1.2px", marginTop: "2px" }}>
                  CONFIRMED
                </small>
              </div>
            </div>

            <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "10px" }}>
              {[
                { label: "SMS", val: "62%", color: "#F33431", Icon: MessageSquare },
                { label: "Email", val: "18%", color: "#b91c1c", Icon: Mail },
                { label: "Phone Call", val: "9%", color: "#f97316", Icon: Phone },
                { label: "Manual Follow-up", val: "11%", color: "#fca5a5", Icon: UsersRound },
              ].map((item) => (
                <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "#475569" }}>
                    <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: item.color, flexShrink: 0 }} />
                    <item.Icon size={14} style={{ color: "#64748b", flexShrink: 0 }} />
                    {item.label}
                  </span>
                  <b style={{ color: "#0f172a" }}>{item.val}</b>
                </div>
              ))}

            </div>
          </div>
        </Panel>
      </div>

      {/* Bookings by Business Partner Table */}
      <section className="pb-panel partner-table" style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" }}>
        <div className="partner-heading" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Bookings by Business Partner</h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Volume across retail partners</p>
          </div>
          <nav style={{ background: "#ffffff", border: "1px solid #fee2e2", borderRadius: "30px", padding: "3px 4px", display: "inline-flex", alignItems: "center", gap: "2px" }}>
            {["Day", "Week", "Month"].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setPartnerRange(item)}
                style={{
                  border: 0,
                  outline: "none",
                  background: partnerRange === item ? "#F33431" : "transparent",
                  color: partnerRange === item ? "#ffffff" : "#64748b",
                  fontWeight: partnerRange === item ? 700 : 600,
                  padding: "5px 14px",
                  borderRadius: "20px",
                  fontSize: "12px",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {item}
              </button>
            ))}
          </nav>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
              <th style={{ textAlign: "left", padding: "12px 10px", fontSize: "11px", color: "#94a3b8", fontWeight: 700 }}>BUSINESS</th>
              <th style={{ textAlign: "right", padding: "12px 10px", fontSize: "11px", color: "#94a3b8", fontWeight: 700 }}>TODAY</th>
              <th style={{ textAlign: "right", padding: "12px 10px", fontSize: "11px", color: "#94a3b8", fontWeight: 700 }}>THIS WEEK</th>
              <th style={{ textAlign: "right", padding: "12px 10px", fontSize: "11px", color: "#94a3b8", fontWeight: 700 }}>THIS MONTH</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["HN", "Harvey Norman", "38", "241", "968"],
              ["NS", "Nick Scali", "29", "196", "812"],
              ["FF", "Fantastic Furniture", "24", "163", "701"],
              ["AF", "Amart Furniture", "18", "112", "498"],
              ["I", "IKEA", "15", "94", "405"],
            ].map((x) => (
              <tr key={x[1]} style={{ borderBottom: "1px solid #f8fafc" }}>
                <td style={{ padding: "14px 10px", display: "flex", alignItems: "center", gap: "12px" }}>
                  <div
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: "#e2e8f0",
                      color: "#475569",
                      fontSize: "11px",
                      fontWeight: 700,
                      display: "grid",
                      placeItems: "center",
                    }}
                  >
                    {x[0]}
                  </div>
                  <b style={{ color: "#1e293b", fontSize: "13px" }}>{x[1]}</b>
                </td>
                <td style={{ textAlign: "right", padding: "14px 10px", fontWeight: 700, color: "#1e293b" }}>{x[2]}</td>
                <td style={{ textAlign: "right", padding: "14px 10px", color: "#64748b" }}>{x[3]}</td>
                <td style={{ textAlign: "right", padding: "14px 10px", color: "#64748b" }}>{x[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #f1f5f9" }}>
          <span style={{ fontSize: "12px", color: "#64748b" }}>Showing {partnerPage === 1 ? "1–5" : "6–6"} of 6 partners</span>
          <TablePagination
            currentPage={partnerPage}
            totalPages={2}
            onPageChange={setPartnerPage}
            variant="partner"
          />
        </footer>
      </section>
    </main>
  );
}

function Panel({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <section className="pb-panel" style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" }}>
      <h3 style={{ margin: 0, fontSize: "14px", fontWeight: 700, color: "#0f172a" }}>{title}</h3>
      <p style={{ margin: "4px 0 16px", fontSize: "11.5px", color: "#64748b" }}>{sub}</p>
      {children}
    </section>
  );
}

function Bars() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
      {[
        ["Inquiry Received", "42", "25%", "#F33431"],
        ["Quote Sent", "58", "38%", "#F33431"],
        ["Awaiting Confirmation", "140", "85%", "#F33431"],
        ["Follow-up Required", "19", "14%", "#fee2e2"],
        ["Cancelled", "11", "8%", "#f1f5f9"],
      ].map(([label, val, w, fill]) => (
        <div key={label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#334155" }}>
            <span style={{ fontWeight: 500 }}>{label}</span>
            <b style={{ color: "#0f172a", fontWeight: 700 }}>{val}</b>
          </div>
          <div style={{ height: "6px", width: "100%", background: "#f1f5f9", borderRadius: "4px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: w, background: fill, borderRadius: "4px" }} />
          </div>
        </div>
      ))}
    </div>
  );
}

type DashboardRow = { label: string; value: string; Icon?: React.ElementType };

function MiniRows({
  rows,
  variant = "sources",
}: {
  rows: DashboardRow[];
  variant?: "sources" | "issues" | "channels";
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
      {rows.map(({ label, value, Icon }) => (
        <div
          key={label}
          style={{
            background: "#ffffff",
            border: "1px solid #e2e8f0",
            borderRadius: "14px",
            padding: "10px 14px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "12.5px",
          }}
        >
          <span style={{ display: "flex", alignItems: "center", gap: "8px", color: "#334155", fontWeight: 500 }}>
            {variant === "issues" ? (
              <span style={{ color: "#ef4444", fontSize: "16px", lineHeight: 1 }}>•</span>
            ) : Icon ? (
              <Icon size={15} style={{ color: "#64748b" }} />
            ) : (
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#F33431" }} />
            )}
            {label}
          </span>
          {variant === "issues" ? (
            <span
              style={{
                width: "22px",
                height: "22px",
                borderRadius: "50%",
                background: "#fee2e2",
                color: "#dc2626",
                fontSize: "11px",
                fontWeight: 700,
                display: "grid",
                placeItems: "center",
              }}
            >
              {value}
            </span>
          ) : (
            <b style={{ color: "#0f172a", fontWeight: 700 }}>{value}</b>
          )}
        </div>
      ))}
    </div>
  );
}






function Bookings({ status }: { status: string }) {
  const [bookingPage, setBookingPage] = useState(1);
  const label =
    status === "new" ? "New" : status === "delivery-in-progress" ? "In Progress" : status.replaceAll("-", " ");

  return (
    <main className="pb-page">
      <section className="booking-table">
        <div className="book-actions">
          <button type="button">
            <Filter size={14} /> Client
          </button>
          <button type="button">
            <Filter size={14} /> Status
          </button>
          <button type="button">
            <CalendarDays size={14} /> Date Range
          </button>
          <button type="button">
            <Filter size={14} /> Assigned To
          </button>
          <span />
          <button type="button">↻ Refresh</button>
          <button type="button">⇧ Import</button>
          <button type="button">⇩ Export</button>
        </div>
        <table>
          <thead>
            <tr>
              <th>□</th>
              <th>BOOKING ID</th>
              <th>CUSTOMER ↕</th>
              <th>PHONE</th>
              <th>MOVE DATE ↕</th>
              <th>REGION</th>
              <th>STATUS</th>
              <th>ASSIGNED</th>
              <th>VALUE ↕</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {bookings.map((r) => (
              <tr key={r[0]}>
                <td>□</td>
                <td>
                  <b>{r[0]}</b>
                </td>
                <td>
                  <i>{r[1]}</i>
                  {r[2]}
                </td>
                <td>{r[3]}</td>
                <td>{r[4]}</td>
                <td>{r[5]}</td>
                <td>
                  <span className={`status ${slug(label)}`}>● &nbsp;{label}</span>
                </td>
                <td>{r[6]}</td>
                <td>
                  <b>{r[7]}</b>
                </td>
                <td>▢ &nbsp; ✎</td>
              </tr>
            ))}
          </tbody>
        </table>
        <footer className="table-footer">
          <div className="table-footer-left">
            <span>Show</span>
            <div className="per-page-select-wrapper">
              <select defaultValue="8">
                <option value="8">8</option>
                <option value="16">16</option>
                <option value="24">24</option>
                <option value="50">50</option>
              </select>
              <ChevronDown size={14} className="select-arrow" />
            </div>
            <span>per page</span>
            <span className="showing-text">
              Showing <b>8</b> of 8 bookings
            </span>
          </div>
          <TablePagination
            currentPage={bookingPage}
            totalPages={3}
            onPageChange={setBookingPage}
          />
        </footer>
      </section>
    </main>
  );
}



const mockQcRulesList = [
  {
    id: "ID #0009",
    name: "Base Price Range Check (Copy)",
    type: "isBetween",
    typeBg: "#e0e7ff",
    typeColor: "#4338ca",
    refField: "Base Price",
    config: "Between 30 and 80",
    comments: "Flag bookings outside normal price range",
    active: true,
  },
  {
    id: "ID #0001",
    name: "Base Price Range Check",
    type: "isBetween",
    typeBg: "#e0e7ff",
    typeColor: "#4338ca",
    refField: "Base Price",
    config: "Between 30 and 80",
    comments: "Flag bookings outside normal price range",
    active: true,
  },
  {
    id: "ID #0002",
    name: "Customer Reference Required",
    type: "isBlank",
    typeBg: "#f1f5f9",
    typeColor: "#475569",
    refField: "Customer Ref",
    config: "is blank",
    comments: "Ensure PO number is provided",
    active: true,
  },
  {
    id: "ID #0003",
    name: "Heavy Item Weight Alert",
    type: "isMoreThan",
    typeBg: "#fef3c7",
    typeColor: "#d97706",
    refField: "Highest Item Weight",
    config: "> 100",
    comments: "Requires special handling",
    active: true,
  },
  {
    id: "ID #0004",
    name: "King Bed Detection",
    type: "contains",
    typeBg: "#f3e8ff",
    typeColor: "#9333ea",
    refField: "Items List",
    config: 'contains "King Bed"',
    comments: "Large item surcharge applies",
    active: true,
  },
  {
    id: "ID #0005",
    name: "Removal Service Match",
    type: "isLike",
    typeBg: "#fce7f3",
    typeColor: "#db2777",
    refField: "Vehicle Type",
    config: 'like "Removal"',
    comments: "Standard removal vehicle",
    active: false,
  },
  {
    id: "ID #0006",
    name: "Helper Count Exact",
    type: "isEqualTo",
    typeBg: "#d1fae5",
    typeColor: "#047857",
    refField: "No Of Helpers",
    config: "= 3",
    comments: "Standard crew size",
    active: true,
  },
  {
    id: "ID #0007",
    name: "Low CBM Threshold",
    type: "isLessThan",
    typeBg: "#e0f2fe",
    typeColor: "#0284c7",
    refField: "CBM",
    config: "< 2",
    comments: "Small load - consider consolidation",
    active: false,
  },
  {
    id: "ID #0008",
    name: "Bedroom Count Check",
    type: "isEqualTo",
    typeBg: "#d1fae5",
    typeColor: "#047857",
    refField: "Bedrooms",
    config: "= 4",
    comments: "Large home move",
    active: true,
  },
];

function QcRules() {
  const [qcPage, setQcPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [rulesState, setRulesState] = useState(mockQcRulesList);

  // Create QC Rule Drawer State
  const [createRuleOpen, setCreateRuleOpen] = useState(false);
  const [isClosingRule, setIsClosingRule] = useState(false);
  const [ruleName, setRuleName] = useState("");
  const [ruleBusiness, setRuleBusiness] = useState("");
  const [ruleType, setRuleType] = useState("");
  const [refField, setRefField] = useState("");
  const [comments, setComments] = useState("");
  const [ruleStatusActive, setRuleStatusActive] = useState(true);

  const handleOpenRuleDrawer = () => {
    setIsClosingRule(false);
    setCreateRuleOpen(true);
  };

  const handleCloseRuleDrawer = () => {
    setIsClosingRule(true);
    setTimeout(() => {
      setCreateRuleOpen(false);
      setIsClosingRule(false);
    }, 500);
  };

  const toggleRuleActive = (index: number) => {
    setRulesState((prev) =>
      prev.map((r, i) => (i === index ? { ...r, active: !r.active } : r))
    );
  };

  return (
    <main className="pb-page sms-page-container">
      {/* Title & Action Buttons */}
      <div className="screen-title" style={{ marginBottom: "16px" }}>
        <div>
          <h2>QC Rules</h2>
          <p>Configure Quality Check rules for the Pre-Booking Management Module.</p>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button type="button" className="sms-btn-reset" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <RotateCw size={14} /> Refresh
          </button>
          <button type="button" className="sms-btn-reset" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Upload size={14} /> Import
          </button>
          <button type="button" className="sms-btn-reset" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Download size={14} /> Export
          </button>
          <button
            type="button"
            className="sms-btn-apply"
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "10px" }}
            onClick={handleOpenRuleDrawer}
          >
            <Plus size={16} /> Create Rule
          </button>
        </div>
      </div>

      {/* Filters Panel */}
      <section className="sms-filter-panel">
        <div className="sms-filter-top" onClick={() => setFiltersOpen(!filtersOpen)}>
          <div className="sms-filter-title">
            <Filter size={15} style={{ color: "#F33431" }} /> Filters <span className="sms-badge">4 active</span>
          </div>
          {filtersOpen ? <ChevronUp size={16} style={{ color: "#64748b" }} /> : <ChevronDown size={16} style={{ color: "#64748b" }} />}
        </div>

        {filtersOpen && (
          <>
            <div className="sms-filter-grid" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
              <div className="sms-filter-group">
                <label>Business</label>
                <select defaultValue="All Business">
                  <option value="All Business">All Business</option>
                  <option value="Move My Stuff AU">Move My Stuff AU</option>
                  <option value="Global">Global</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Rule Type</label>
                <select defaultValue="All Types">
                  <option value="All Types">All Types</option>
                  <option value="isBetween">isBetween</option>
                  <option value="isBlank">isBlank</option>
                  <option value="contains">contains</option>
                  <option value="isEqualTo">isEqualTo</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Status</label>
                <select defaultValue="Active">
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                  <option value="All">All</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Search Rule</label>
                <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
                  <Search size={14} style={{ position: "absolute", left: "10px", color: "#94a3b8" }} />
                  <input
                    placeholder="Search by name, reference, or comment..."
                    style={{
                      height: "36px",
                      border: "1px solid #cbd5e1",
                      borderRadius: "10px",
                      paddingLeft: "32px",
                      paddingRight: "10px",
                      fontSize: "12px",
                      outline: "none",
                      width: "100%",
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="sms-filter-bottom">
              <span className="showing-text" style={{ margin: 0 }}>
                Showing <b>8</b> of <b>24</b> rules
              </span>
              <div className="sms-filter-actions">
                <button type="button" className="sms-btn-reset" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <RotateCw size={13} /> Reset Filters
                </button>
                <button type="button" className="sms-btn-apply" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  <Filter size={13} /> Apply
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* QC Rules Table Card */}
      <section className="qc-table template-table" style={{ background: "#fff", border: "1px solid #e0e5eb", borderRadius: "20px" }}>
        <div style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #edf0f3" }}>
          <h3 style={{ margin: 0, padding: 0, fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
            <div className="sms-modal-icon-badge" style={{ width: "26px", height: "26px", background: "#fee2e2", borderRadius: "8px" }}>
              <FileText size={14} style={{ color: "#F33431" }} />
            </div>
            QC Rules
          </h3>
          <div style={{ display: "flex", gap: "8px" }}>
            <button type="button" className="sms-icon-btn" title="Refresh">
              <RotateCw size={14} />
            </button>
            <button type="button" className="sms-icon-btn" title="Filter View">
              <SlidersHorizontal size={14} />
            </button>
          </div>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ width: "36px" }}><input type="checkbox" /></th>
              <th>RULE NAME</th>
              <th>RULE TYPE</th>
              <th>REFERENCE FIELD</th>
              <th>CONFIGURATION</th>
              <th>COMMENTS</th>
              <th>STATUS</th>
              <th style={{ textAlign: "right", paddingRight: "20px" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {rulesState.map((r, i) => (
              <tr key={r.id}>
                <td><input type="checkbox" /></td>
                <td>
                  <b style={{ display: "block", color: "#1e293b", fontSize: "13px" }}>{r.name}</b>
                  <small style={{ color: "#94a3b8", fontSize: "10.5px" }}>{r.id}</small>
                </td>
                <td>
                  <span
                    className="sms-tag-badge"
                    style={{ background: r.typeBg, color: r.typeColor, fontSize: "11px", fontWeight: 700, padding: "3px 10px" }}
                  >
                    {r.type}
                  </span>
                </td>
                <td style={{ fontWeight: 600, color: "#334155" }}>{r.refField}</td>
                <td style={{ color: "#475569" }}>{r.config}</td>
                <td style={{ color: "#64748b", fontSize: "12px" }}>{r.comments}</td>
                <td>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <label className="sms-switch" style={{ transform: "scale(0.85)" }}>
                      <input
                        type="checkbox"
                        checked={r.active}
                        onChange={() => toggleRuleActive(i)}
                      />
                      <span className="sms-slider" />
                    </label>
                    <span
                      style={{
                        fontSize: "12px",
                        fontWeight: 700,
                        color: r.active ? "#10b981" : "#94a3b8",
                      }}
                    >
                      {r.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>
                <td style={{ textAlign: "right", paddingRight: "20px" }}>
                  <div style={{ display: "inline-flex", gap: "8px", color: "#64748b" }}>
                    <Edit3 size={14} style={{ cursor: "pointer" }} />
                    <Copy size={14} style={{ cursor: "pointer" }} />
                    <Trash2 size={14} style={{ cursor: "pointer", color: "#94a3b8" }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <footer className="table-footer">
          <div className="showing-text" style={{ margin: 0 }}>
            Page <b>{qcPage}</b> of <b>3</b> · <b>24</b> total rules
          </div>
          <TablePagination
            currentPage={qcPage}
            totalPages={3}
            onPageChange={setQcPage}
          />
        </footer>
      </section>

      {/* Create QC Rule Slide-Over Drawer with smooth closing animation */}
      {createRuleOpen && (
        <div className={`sms-modal-backdrop ${isClosingRule ? "closing" : ""}`} onClick={handleCloseRuleDrawer}>
          <div className={`qc-drawer-content ${isClosingRule ? "closing" : ""}`} onClick={(e) => e.stopPropagation()}>
            {/* Drawer Header */}
            <div className="sms-modal-header" style={{ padding: "20px 24px" }}>
              <div>
                <h3>Create QC Rule</h3>
                <p>Configure the rule parameters below</p>
              </div>
              <button type="button" className="sms-modal-close" onClick={handleCloseRuleDrawer}>
                <X size={18} />
              </button>
            </div>

            {/* Drawer Body Form */}
            <div className="qc-drawer-body">
              {/* Rule Name */}
              <div className="sms-modal-field">
                <label>
                  Rule Name <span className="red-asterisk">*</span>
                </label>
                <input
                  type="text"
                  value={ruleName}
                  onChange={(e) => setRuleName(e.target.value)}
                  placeholder="e.g. Base Price Range Check"
                />
              </div>

              {/* Business & Rule Type (2-Column Row) */}
              <div className="sms-modal-grid-2">
                <div className="sms-modal-field">
                  <label>
                    Business <span className="red-asterisk">*</span>
                  </label>
                  <select value={ruleBusiness} onChange={(e) => setRuleBusiness(e.target.value)}>
                    <option value="">Select...</option>
                    <option value="Move My Stuff AU">Move My Stuff AU</option>
                    <option value="Global">Global</option>
                    <option value="Move My Stuff NZ">Move My Stuff NZ</option>
                  </select>
                </div>
                <div className="sms-modal-field">
                  <label>
                    Rule Type <span className="red-asterisk">*</span>
                  </label>
                  <select value={ruleType} onChange={(e) => setRuleType(e.target.value)}>
                    <option value="">Select...</option>
                    <option value="isBetween">isBetween</option>
                    <option value="isBlank">isBlank</option>
                    <option value="isMoreThan">isMoreThan</option>
                    <option value="contains">contains</option>
                    <option value="isLike">isLike</option>
                    <option value="isEqualTo">isEqualTo</option>
                    <option value="isLessThan">isLessThan</option>
                  </select>
                </div>
              </div>

              {/* Reference Field */}
              <div className="sms-modal-field">
                <label>
                  Reference Field <span className="red-asterisk">*</span>
                </label>
                <select value={refField} onChange={(e) => setRefField(e.target.value)}>
                  <option value="">Select reference field...</option>
                  <option value="Base Price">Base Price</option>
                  <option value="Customer Ref">Customer Ref</option>
                  <option value="Highest Item Weight">Highest Item Weight</option>
                  <option value="Items List">Items List</option>
                  <option value="Vehicle Type">Vehicle Type</option>
                  <option value="No Of Helpers">No Of Helpers</option>
                  <option value="CBM">CBM</option>
                  <option value="Bedrooms">Bedrooms</option>
                </select>
              </div>

              {/* Divider Label */}
              <div className="qc-divider-text">RULE PARAMETERS</div>

              {/* Comments */}
              <div className="sms-modal-field">
                <label>Comments</label>
                <textarea
                  rows={3}
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  placeholder="Add optional comments about this rule..."
                  style={{
                    border: "1px solid #cbd5e1",
                    borderRadius: "12px",
                    padding: "12px 14px",
                    fontSize: "13px",
                    outline: "none",
                    resize: "none",
                  }}
                />
              </div>

              {/* Status Toggle Card */}
              <div className="sms-status-toggle-card">
                <div>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>Status</b>
                  <small style={{ fontSize: "11.5px", color: "#64748b", display: "block" }}>
                    Toggle to activate this rule
                  </small>
                </div>
                <label className="sms-switch">
                  <input
                    type="checkbox"
                    checked={ruleStatusActive}
                    onChange={(e) => setRuleStatusActive(e.target.checked)}
                  />
                  <span className="sms-slider" />
                </label>
              </div>

              {/* LIVE RULE PREVIEW Card */}
              <div className="qc-live-preview-card">
                <div className="qc-live-preview-header">
                  <Target size={14} style={{ color: "#ef4444" }} /> LIVE RULE PREVIEW
                </div>
                <p className="qc-live-preview-body">
                  {ruleName
                    ? `Rule "${ruleName}" will check if ${refField || "field"} ${ruleType || "condition"}.`
                    : "Configure the rule to see a live preview here."}
                </p>
              </div>
            </div>

            {/* Drawer Footer */}
            <div className="sms-modal-footer" style={{ justifyContent: "space-between", padding: "16px 24px" }}>
              <button type="button" className="sms-modal-btn-cancel" onClick={handleCloseRuleDrawer}>
                Cancel
              </button>
              <div style={{ display: "flex", gap: "10px" }}>
                <button type="button" className="sms-modal-btn-cancel" onClick={handleCloseRuleDrawer}>
                  Save & New
                </button>
                <button type="button" className="sms-modal-btn-send" onClick={handleCloseRuleDrawer}>
                  Save Rule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </main>
  );
}





function ConfirmationHistory() {
  const [open, setOpen] = useState(false);

  return (
    <main className="pb-page">
      <div className="history-title">
        <h2>‹ &nbsp; Confirmed bookings</h2>
        <p>Read-only history of every confirmed move across all stores.</p>
      </div>
      <section className="history-table">
        <input placeholder="Search booking ID, customer, phone or address..." />
        <table>
          <thead>
            <tr>
              <th>Booking ID</th>
              <th>Customer</th>
              <th>PHONE</th>
              <th>Move date</th>
              <th>REGION</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((r, i) => (
              <tr key={r[0]} onClick={() => setOpen(true)}>
                <td>{r[0]}</td>
                <td>
                  <b>{i === 0 ? "Daniel Foley" : r[2]}</b>
                  <small>{i === 0 ? "IKEA" : "Harvey Norman"}</small>
                </td>
                <td>{r[3]}</td>
                <td>{r[4]}</td>
                <td>{r[5]}</td>
                <td>
                  <span className="confirmed">◉ Confirmed</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {open && <BookingDrawer close={() => setOpen(false)} />}
    </main>
  );
}

function BookingDrawer({ close }: { close: () => void }) {
  return (
    <div className="drawer-wrap">
      <aside className="booking-drawer">
        <button type="button" onClick={close}>
          <X />
        </button>
        <small>
          MMS-10394 &nbsp; <b>◉ Confirmed</b>
        </small>
        <h2>Daniel Foley</h2>
        <p>IKEA · Melbourne North</p>
        <section>
          <h4>▧ &nbsp; BOOKING INFORMATION</h4>
          <div className="two-col">
            {[
              ["BOOKING ID", "MMS-10394"],
              ["CLIENT", "IKEA"],
              ["CUSTOMER", "Daniel Foley"],
              ["PHONE", "+61 412 003 558"],
              ["MOVE DATE", "Jul 12, 2026"],
              ["ASSIGNED STAFF", "Ava Mitchell"],
              ["REGION", "Melbourne North"],
              ["VALUE", "$1,640"],
            ].map((x) => (
              <p key={x[0]}>
                <small>{x[0]}</small>
                {x[1]}
              </p>
            ))}
          </div>
        </section>
        <section>
          <h4>✓ &nbsp; CONFIRMATION DETAILS</h4>
          <article>
            <b>☎ &nbsp; Confirmed by call</b>
            <p>by Ava Mitchell</p>
            <hr />
            DATE &nbsp; 27 June 2026 <span>TIME &nbsp; 1:05 pm</span>
          </article>
        </section>
        <section>
          <h4>♙ &nbsp; CUSTOMER INFORMATION</h4>
          <p>Daniel Foley &nbsp; +61 412 003 558</p>
          <p>daniel.f@work.com</p>
          <p>⌖ &nbsp; 62 Lygon St, Brunswick VIC 3056</p>
        </section>
        <section>
          <h4>◇ &nbsp; ITEM INFORMATION</h4>
          <article>
            Office desk (sit-stand) &nbsp; ×1
            <hr />
            Ergonomic chairs &nbsp; ×4
            <hr />
            Filing cabinets &nbsp; ×3
          </article>
        </section>
      </aside>
    </div>
  );
}

const mockConversations = [
  {
    id: "EW",
    name: "Emma Wilson",
    initials: "EW",
    bg: "#6366f1",
    time: "10:42 AM",
    booking: "#BK-2020-00481",
    region: "Melbourne",
    unread: true,
    snippet: "Hi, I need to reschedule my move for next week. Can you h...",
    tags: [
      { text: "HIGH", bg: "#fee2e2", color: "#dc2626" },
      { text: "Reschedule", bg: "#f1f5f9", color: "#475569" },
      { text: "Priority", bg: "#f1f5f9", color: "#475569" },
    ],
    phone: "+61 412 345 678",
    client: "Move My Stuff AU",
    moveDate: "Jul 22, 2026",
    pickup: "15 Oxford St, Sydney",
    delivery: "42 King St, Melbourne",
    assigned: "Sarah M.",
    status: "Confirmed",
    confirmation: "Completed",
    messages: [
      { sender: "customer", text: "Hi, I need to reschedule my move for next week. Can you help?", time: "10:42 AM" },
    ],
  },
  {
    id: "JC",
    name: "James Chen",
    initials: "JC",
    bg: "#0d9488",
    time: "10:18 AM",
    booking: "#BK-2026-00479",
    region: "Sydney",
    unread: true,
    snippet: "There was damage to my dining table during the move. This...",
    tags: [
      { text: "HIGH", bg: "#fee2e2", color: "#dc2626" },
      { text: "Complaint", bg: "#fee2e2", color: "#dc2626" },
      { text: "Damage", bg: "#fee2e2", color: "#dc2626" },
    ],
    phone: "+61 423 555 123",
    client: "Move My Stuff AU",
    moveDate: "Jul 14, 2026",
    pickup: "15 Oxford St, Sydney",
    delivery: "42 King St, Melbourne",
    assigned: "Sarah M.",
    status: "Confirmed",
    confirmation: "Completed",
    messages: [
      { sender: "customer", text: "There was damage to my dining table during the move. This is unacceptable!", time: "10:18 AM" },
      { sender: "customer", text: "I need this resolved immediately.", time: "10:19 AM" },
    ],
  },
  {
    id: "SM",
    name: "Sophia Martinez",
    initials: "SM",
    bg: "#d97706",
    time: "9:54 AM",
    booking: "#BK-2026-00475",
    region: "Brisbane",
    unread: false,
    snippet: "Thanks! I'll confirm the time tomorrow morning.",
    tags: [
      { text: "MEDIUM", bg: "#fef3c7", color: "#d97706" },
      { text: "Confirmation", bg: "#f1f5f9", color: "#475569" },
    ],
    phone: "+61 402 119 778",
    client: "Move My Stuff AU",
    moveDate: "Jul 18, 2026",
    pickup: "50 Queen St, Brisbane",
    delivery: "12 Beach Rd, Gold Coast",
    assigned: "James Doyle",
    status: "Confirmed",
    confirmation: "Pending",
    messages: [
      { sender: "customer", text: "Thanks! I'll confirm the time tomorrow morning.", time: "9:54 AM" },
    ],
  },
  {
    id: "LO",
    name: "Liam O’Brien",
    initials: "LO",
    bg: "#8b5cf6",
    time: "9:21 AM",
    booking: "#BK-2026-00470",
    region: "Perth",
    unread: false,
    snippet: "Can I add an extra box to the inventory?",
    tags: [
      { text: "LOW", bg: "#dcfce7", color: "#16a34a" },
      { text: "Query", bg: "#f1f5f9", color: "#475569" },
    ],
    phone: "+61 433 700 015",
    client: "Move My Stuff AU",
    moveDate: "Jul 20, 2026",
    pickup: "8 St Georges Tce, Perth",
    delivery: "14 Marine Tce, Fremantle",
    assigned: "Liam Park",
    status: "Confirmed",
    confirmation: "Completed",
    messages: [
      { sender: "customer", text: "Can I add an extra box to the inventory?", time: "9:21 AM" },
    ],
  },
  {
    id: "OT",
    name: "Olivia Taylor",
    initials: "OT",
    bg: "#f97316",
    time: "Yesterday",
    booking: "#BK-2020-00465",
    region: "Melbourne",
    unread: false,
    snippet: "Perfect, thank you so much!",
    tags: [
      { text: "MEDIUM", bg: "#fef3c7", color: "#d97706" },
      { text: "Reachable", bg: "#f1f5f9", color: "#475569" },
    ],
    phone: "+61 421 552 003",
    client: "Move My Stuff AU",
    moveDate: "Jul 10, 2026",
    pickup: "22 Chapel St, Melbourne",
    delivery: "5 Barkly St, St Kilda",
    assigned: "Ava Mitchell",
    status: "Confirmed",
    confirmation: "Completed",
    messages: [
      { sender: "customer", text: "Perfect, thank you so much!", time: "Yesterday" },
    ],
  },
  {
    id: "NP",
    name: "Noah Patel",
    initials: "NP",
    bg: "#0284c7",
    time: "Yesterday",
    booking: "#BK-2026-00460",
    region: "Sydney",
    unread: false,
    snippet: "I want to cancel my booking and get a full refund.",
    tags: [
      { text: "HIGH", bg: "#fee2e2", color: "#dc2626" },
      { text: "Cancel", bg: "#fee2e2", color: "#dc2626" },
      { text: "Refund", bg: "#fee2e2", color: "#dc2626" },
    ],
    phone: "+61 411 226 094",
    client: "Move My Stuff AU",
    moveDate: "Jul 08, 2026",
    pickup: "10 Anzac Pde, Sydney",
    delivery: "4 Military Rd, Mosman",
    assigned: "James Doyle",
    status: "On Hold",
    confirmation: "Pending",
    messages: [
      { sender: "customer", text: "I want to cancel my booking and get a full refund.", time: "Yesterday" },
    ],
  },
  {
    id: "AN",
    name: "Ava Nguyen",
    initials: "AN",
    bg: "#ec4899",
    time: "Yesterday",
    booking: "#BK-2026-00455",
    region: "Melbourne",
    unread: false,
    snippet: "What time should I expect the team?",
    tags: [
      { text: "LOW", bg: "#dcfce7", color: "#16a34a" },
      { text: "Info", bg: "#f1f5f9", color: "#475569" },
    ],
    phone: "+61 488 904 712",
    client: "Move My Stuff AU",
    moveDate: "Jul 05, 2026",
    pickup: "3 Lygon St, Carlton",
    delivery: "19 Brunswick St, Fitzroy",
    assigned: "Ava Mitchell",
    status: "Confirmed",
    confirmation: "Completed",
    messages: [
      { sender: "customer", text: "What time should I expect the team?", time: "Yesterday" },
    ],
  },
  {
    id: "EB",
    name: "Ethan Brown",
    initials: "EB",
    bg: "#ef4444",
    time: "Yesterday",
    booking: "#BK-2026-00450",
    region: "Brisbane",
    unread: false,
    snippet: "Invoice received, making payment today.",
    tags: [
      { text: "LOW", bg: "#dcfce7", color: "#16a34a" },
      { text: "Payment", bg: "#f1f5f9", color: "#475569" },
    ],
    phone: "+61 405 884 619",
    client: "Move My Stuff AU",
    moveDate: "Jul 01, 2026",
    pickup: "77 Edward St, Brisbane",
    delivery: "12 Adelaide St, Brisbane",
    assigned: "Liam Park",
    status: "Confirmed",
    confirmation: "Completed",
    messages: [
      { sender: "customer", text: "Invoice received, making payment today.", time: "Yesterday" },
    ],
  },
];

const mockUnmappedMessages = [
  {
    id: 1,
    phone: "+61 412 345 678",
    time: "2 min ago",
    snippet: '"Hi, I need to reschedule my move for next week."',
    fullMessage: "Hi, I need to reschedule my move for next week. Can you help?",
    match: "98% match",
    matchColor: "#16a34a",
    sender: "Unknown Sender",
    suggestions: [
      { id: "BK-2026-00481", name: "Emma Wilson", route: "Melbourne → Sydney", date: "Jul 22, 2026", match: "98% match", matchClass: "green" },
      { id: "BK-2026-00392", name: "Emma Wilson", route: "Melbourne → Brisbane", date: "Jun 15, 2026", match: "72% match", matchClass: "amber" },
      { id: "BK-2026-00218", name: "E. Wilson", route: "Melbourne", date: "May 28, 2026", match: "45% match", matchClass: "grey" },
    ],
  },
  {
    id: 2,
    phone: "+61 499 888 777",
    time: "8 min ago",
    snippet: '"Is my booking still confirmed for Friday?"',
    fullMessage: "Is my booking still confirmed for Friday?",
    match: "85% match",
    matchColor: "#16a34a",
    sender: "Unknown Sender",
    suggestions: [
      { id: "BK-2026-00475", name: "Sophia Martinez", route: "Brisbane → Gold Coast", date: "Jul 18, 2026", match: "85% match", matchClass: "green" },
    ],
  },
  {
    id: 3,
    phone: "+61 422 111 333",
    time: "15 min ago",
    snippet: '"Can I get a quote for a 3-bedroom house move?"',
    fullMessage: "Can I get a quote for a 3-bedroom house move?",
    match: "62% match",
    matchColor: "#d97706",
    sender: "Unknown Sender",
    suggestions: [
      { id: "BK-2026-00470", name: "Liam O’Brien", route: "Perth → Fremantle", date: "Jul 20, 2026", match: "62% match", matchClass: "amber" },
    ],
  },
  {
    id: 4,
    phone: "+61 433 222 444",
    time: "22 min ago",
    snippet: '"Wrong number? I didn\'t book anything."',
    fullMessage: "Wrong number? I didn't book anything.",
    match: "0% match",
    matchColor: "#dc2626",
    sender: "Unknown Sender",
    suggestions: [],
  },
  {
    id: 5,
    phone: "+61 444 333 555",
    time: "35 min ago",
    snippet: '"When will the team arrive tomorrow?"',
    fullMessage: "When will the team arrive tomorrow?",
    match: "78% match",
    matchColor: "#d97706",
    sender: "Unknown Sender",
    suggestions: [
      { id: "BK-2026-00460", name: "Noah Patel", route: "Sydney → Mosman", date: "Jul 08, 2026", match: "78% match", matchClass: "amber" },
    ],
  },
];

function InboundSms() {
  const [activeNavTab, setActiveNavTab] = useState<"conversations" | "mapping" | "timeline">("conversations");
  const [selectedConvId, setSelectedConvId] = useState("JC");
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [quickPill, setQuickPill] = useState("Unread");
  const [replyTab, setReplyTab] = useState<"reply" | "note" | "schedule">("reply");
  const [replyText, setReplyText] = useState("");

  // Manual Mapping State
  const [selectedUnmappedId, setSelectedUnmappedId] = useState(1);
  const [selectedSugId, setSelectedSugId] = useState("BK-2026-00481");

  const selectedConv = mockConversations.find((c) => c.id === selectedConvId) || mockConversations[1];
  const selectedUnmapped = mockUnmappedMessages.find((m) => m.id === selectedUnmappedId) || mockUnmappedMessages[0];

  return (
    <main className="pb-page sms-page-container">
      {/* Top Header Navigation Bar */}
      <header className="sms-nav-header">
        <nav className="sms-nav-tabs">
          <button
            type="button"
            className={`sms-nav-tab ${activeNavTab === "conversations" ? "active" : ""}`}
            onClick={() => setActiveNavTab("conversations")}
          >
            <MessageSquare size={16} /> Conversations <span className="sms-badge">248</span>
          </button>
          <button
            type="button"
            className={`sms-nav-tab ${activeNavTab === "mapping" ? "active" : ""}`}
            onClick={() => setActiveNavTab("mapping")}
          >
            <Link2 size={16} /> Manual Mapping <span className="sms-badge">12</span>
          </button>
          <button
            type="button"
            className={`sms-nav-tab ${activeNavTab === "timeline" ? "active" : ""}`}
            onClick={() => setActiveNavTab("timeline")}
          >
            <Clock size={16} /> Communication Timeline
          </button>
        </nav>
        <div className="sms-header-actions">
          <button type="button" className="sms-icon-btn" title="Refresh">
            <RotateCw size={14} />
          </button>
          <button type="button" className="sms-icon-btn" title="Settings">
            <Settings size={14} />
          </button>
        </div>
      </header>

      {/* RENDER VIEW BASED ON TAB */}
      {activeNavTab === "timeline" ? (
        /* CUSTOMER COMMUNICATION TIMELINE VIEW (NEW SCREENSHOT) */
        <section className="timeline-container">
          <header className="timeline-header-bar">
            <div>
              <h2>Customer Communication Timeline</h2>
              <p>Complete communication history for Booking <b>#BK-2026-00481</b></p>
            </div>
            <div className="timeline-header-controls">
              <select defaultValue="BK-2026-00481">
                <option value="BK-2026-00481">Booking #BK-2026-00481</option>
                <option value="BK-2026-00479">Booking #BK-2026-00479</option>
                <option value="BK-2026-00475">Booking #BK-2026-00475</option>
              </select>
              <button type="button" className="sms-btn-reset" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                ⇩ Export
              </button>
            </div>
          </header>

          {/* 5 Channel Metric Cards Row */}
          <div className="timeline-cards-grid">
            <div className="timeline-card-item" style={{ background: "#fff0f0", color: "#dc2626" }}>
              <div className="timeline-card-top">
                <MessageSquare size={16} /> SMS
              </div>
              <div className="timeline-card-num">14</div>
            </div>
            <div className="timeline-card-item" style={{ background: "#f0f3ff", color: "#4338ca" }}>
              <div className="timeline-card-top">
                <Mail size={16} /> Email
              </div>
              <div className="timeline-card-num">6</div>
            </div>
            <div className="timeline-card-item" style={{ background: "#f0fdf4", color: "#16a34a" }}>
              <div className="timeline-card-top">
                <Phone size={16} /> Calls
              </div>
              <div className="timeline-card-num">3</div>
            </div>
            <div className="timeline-card-item" style={{ background: "#fffbeb", color: "#d97706" }}>
              <div className="timeline-card-top">
                <CheckCircle2 size={16} /> Confirmations
              </div>
              <div className="timeline-card-num">4</div>
            </div>
            <div className="timeline-card-item" style={{ background: "#f8fafc", color: "#475569" }}>
              <div className="timeline-card-top">
                <FileText size={16} /> Internal Notes
              </div>
              <div className="timeline-card-num">8</div>
            </div>
          </div>

          {/* Vertical Stream Timeline Tree */}
          <div className="timeline-stream-box">
            {/* Item 1 */}
            <div className="timeline-node-item">
              <div className="timeline-node-icon" style={{ background: "#fee2e2", color: "#F33431" }}>
                <MessageSquare size={14} />
              </div>
              <div className="timeline-node-content">
                <div className="timeline-node-main">
                  <div className="timeline-node-title-row">
                    <span className="timeline-node-title">Incoming SMS</span>
                    <span className="timeline-node-badge" style={{ background: "#fee2e2", color: "#dc2626" }}>
                      INBOUND
                    </span>
                  </div>
                  <div className="timeline-node-body">
                    &ldquo;Hi, I need to reschedule my move for next week. Can you help?&rdquo;
                  </div>
                  <div className="timeline-node-subtext">From Emma Wilson · +61 412 345 678</div>
                </div>
                <div className="timeline-node-time">Today, 10:42 AM</div>
              </div>
            </div>

            {/* Item 2 */}
            <div className="timeline-node-item">
              <div className="timeline-node-icon" style={{ background: "#ffedd5", color: "#ea580c" }}>
                <MessageSquare size={14} />
              </div>
              <div className="timeline-node-content">
                <div className="timeline-node-main">
                  <div className="timeline-node-title-row">
                    <span className="timeline-node-title">Outgoing SMS</span>
                    <span className="timeline-node-badge" style={{ background: "#e0e7ff", color: "#4338ca" }}>
                      DELIVERED
                    </span>
                  </div>
                  <div className="timeline-node-body">
                    &ldquo;Hi Emma, sure! I can help reschedule. What new date works best for you?&rdquo;
                  </div>
                  <div className="timeline-node-subtext">Sent by Alex D. · Auto-mapped to #BK-2026-00481</div>
                </div>
                <div className="timeline-node-time">Today, 10:45 AM</div>
              </div>
            </div>

            {/* Item 3 */}
            <div className="timeline-node-item">
              <div className="timeline-node-icon" style={{ background: "#fef3c7", color: "#d97706" }}>
                <FileText size={14} />
              </div>
              <div className="timeline-node-content">
                <div className="timeline-node-main">
                  <div className="timeline-node-title-row">
                    <span className="timeline-node-title">Internal Note</span>
                    <span className="timeline-node-badge" style={{ background: "#fef3c7", color: "#d97706" }}>
                      PRIVATE
                    </span>
                  </div>
                  <div className="timeline-node-body">
                    Customer wants to move from Jul 22 → Jul 29. Need to check truck availability with ops team.
                  </div>
                  <div className="timeline-node-subtext">By Alex D. · @Sarah M.</div>
                </div>
                <div className="timeline-node-time">Today, 10:47 AM</div>
              </div>
            </div>

            {/* Item 4 */}
            <div className="timeline-node-item">
              <div className="timeline-node-icon" style={{ background: "#e0e7ff", color: "#4338ca" }}>
                <Mail size={14} />
              </div>
              <div className="timeline-node-content">
                <div className="timeline-node-main">
                  <div className="timeline-node-title-row">
                    <span className="timeline-node-title">Email Sent</span>
                    <span className="timeline-node-badge" style={{ background: "#e0e7ff", color: "#4338ca" }}>
                      READ
                    </span>
                  </div>
                  <div className="timeline-node-body">
                    Reschedule Confirmation - Booking #BK-2026-00481
                  </div>
                  <div className="timeline-node-subtext">
                    To emma.wilson@email.com · Template: Reschedule Confirmation
                  </div>
                </div>
                <div className="timeline-node-time">Today, 10:52 AM</div>
              </div>
            </div>

            {/* Item 5 */}
            <div className="timeline-node-item">
              <div className="timeline-node-icon" style={{ background: "#dcfce7", color: "#16a34a" }}>
                <Phone size={14} />
              </div>
              <div className="timeline-node-content">
                <div className="timeline-node-main">
                  <div className="timeline-node-title-row">
                    <span className="timeline-node-title">Phone Call</span>
                    <span className="timeline-node-badge" style={{ background: "#dcfce7", color: "#16a34a" }}>
                      COMPLETED
                    </span>
                  </div>
                  <div className="timeline-node-body">
                    Outbound call to customer · Duration: 4m 22s
                  </div>
                  <div className="timeline-node-subtext">By Sarah M. · Discussed new pickup time</div>
                </div>
                <div className="timeline-node-time">Today, 11:15 AM</div>
              </div>
            </div>

            {/* Item 6 */}
            <div className="timeline-node-item">
              <div className="timeline-node-icon" style={{ background: "#ccfbf1", color: "#0d9488" }}>
                <CheckCircle2 size={14} />
              </div>
              <div className="timeline-node-content">
                <div className="timeline-node-main">
                  <div className="timeline-node-title-row">
                    <span className="timeline-node-title">Confirmation Attempt</span>
                    <span className="timeline-node-badge" style={{ background: "#dcfce7", color: "#16a34a" }}>
                      CONFIRMED
                    </span>
                  </div>
                  <div className="timeline-node-body">
                    Customer confirmed new date via SMS: &ldquo;Yes, July 29 works perfectly!&rdquo;
                  </div>
                  <div className="timeline-node-subtext">Auto-logged · Booking updated</div>
                </div>
                <div className="timeline-node-time">Today, 11:32 AM</div>
              </div>
            </div>
          </div>
        </section>

      ) : activeNavTab === "mapping" ? (
        /* MANUAL MAPPING QUEUE VIEW (IMAGE 5) */
        <section className="mapping-queue-container">
          <header className="mapping-queue-header">
            <div>
              <h2>Manual Mapping Queue</h2>
              <p>SMS from unknown numbers that need to be mapped to a booking</p>
            </div>
            <span className="sms-badge">• 12 pending</span>
          </header>

          <div className="mapping-grid">
            {/* Left Unmapped Messages List */}
            <div className="mapping-left-list">
              <div className="mapping-list-title">Unmapped Messages</div>
              {mockUnmappedMessages.map((m) => (
                <div
                  key={m.id}
                  className={`mapping-item-card ${selectedUnmappedId === m.id ? "selected" : ""}`}
                  onClick={() => {
                    setSelectedUnmappedId(m.id);
                    if (m.suggestions.length > 0) setSelectedSugId(m.suggestions[0].id);
                  }}
                >
                  <div className="mapping-item-top">
                    <span>{m.phone}</span>
                    <small>{m.time}</small>
                  </div>
                  <p className="mapping-item-msg">{m.snippet}</p>
                  <span className="mapping-match-tag" style={{ color: m.matchColor }}>
                    {m.match}
                  </span>
                </div>
              ))}
            </div>

            {/* Right Mapping Workspace */}
            <div className="mapping-right-workspace">
              <div className="mapping-sender-box">
                <div className="mapping-sender-left">
                  <div className="sms-avatar" style={{ background: "#a855f7" }}>
                    <User size={18} />
                  </div>
                  <div>
                    <strong style={{ fontSize: "14px", color: "#1e293b" }}>{selectedUnmapped.sender}</strong>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
                      {selectedUnmapped.phone} · Received {selectedUnmapped.time}
                    </div>
                  </div>
                </div>
                <span className="sms-badge" style={{ background: "#fee2e2", color: "#dc2626" }}>
                  UNMAPPED
                </span>
              </div>

              <div className="mapping-msg-card">
                <label>MESSAGE</label>
                <p>&ldquo;{selectedUnmapped.fullMessage}&rdquo;</p>
              </div>

              <div className="mapping-suggestions-box">
                <div className="sms-section-title">
                  <SlidersHorizontal size={14} /> SYSTEM SUGGESTIONS <small style={{ fontWeight: 400 }}>(matched by mobile + region)</small>
                </div>
                {selectedUnmapped.suggestions.length > 0 ? (
                  selectedUnmapped.suggestions.map((sug) => (
                    <div
                      key={sug.id}
                      className={`mapping-suggestion-card ${selectedSugId === sug.id ? "selected" : ""}`}
                      onClick={() => setSelectedSugId(sug.id)}
                    >
                      <div className="mapping-sug-info">
                        <b>Booking #{sug.id}</b>
                        <p>{sug.name} · {sug.route} · {sug.date}</p>
                      </div>
                      <span className="mapping-match-tag" style={{ color: sug.matchClass === "green" ? "#16a34a" : "#d97706" }}>
                        {sug.match}
                      </span>
                    </div>
                  ))
                ) : (
                  <p style={{ fontSize: "12px", color: "#94a3b8", margin: 0 }}>No automated suggestions found.</p>
                )}
              </div>

              <div className="mapping-action-btns">
                <button type="button" className="sms-btn-apply" style={{ padding: "10px 20px" }}>
                  Map Conversation
                </button>
                <button type="button" className="sms-btn-reset" style={{ padding: "10px 16px" }}>
                  Create New Customer
                </button>
                <button type="button" className="sms-btn-reset" style={{ padding: "10px 16px" }}>
                  Mark Spam
                </button>
                <button type="button" style={{ border: 0, background: "none", color: "#64748b", fontSize: "12px", cursor: "pointer", marginLeft: "auto" }}>
                  Ignore
                </button>
              </div>
            </div>
          </div>
        </section>
      ) : (

        /* CONVERSATIONS INBOUND SMS VIEW (IMAGE 2, 3, 4) */
        <>
          {/* Filter Bar Panel */}
          <section className="sms-filter-panel">
            <div className="sms-filter-top" onClick={() => setFiltersOpen(!filtersOpen)}>
              <div className="sms-filter-title">
                <Filter size={15} style={{ color: "#F33431" }} /> Filters <span className="sms-badge">6 active</span>
              </div>
              {filtersOpen ? <ChevronUp size={16} style={{ color: "#64748b" }} /> : <ChevronDown size={16} style={{ color: "#64748b" }} />}
            </div>

            {filtersOpen && (
              <>
                <div className="sms-filter-grid">
                  {[
                    ["Date Range", ["All Time", "Today", "This Week", "This Month"]],
                    ["Client", ["All Clients", "Move My Stuff AU", "Harvey Norman", "IKEA"]],
                    ["Region", ["All Regions", "Sydney", "Melbourne", "Brisbane", "Perth"]],
                    ["Assigned To", ["All Staff", "Sarah M.", "Ava Mitchell", "James Doyle"]],
                    ["Priority", ["All Priorities", "High Priority", "Medium Priority", "Low Priority"]],
                    ["Status", ["All Statuses", "Unread", "Replied", "Awaiting Reply"]],
                  ].map(([label, opts]) => (
                    <div key={label as string} className="sms-filter-group">
                      <label>{label as string}</label>
                      <select defaultValue={(opts as string[])[0]}>
                        {(opts as string[]).map((o) => (
                          <option key={o} value={o}>
                            {o}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>

                <div className="sms-filter-bottom">
                  <div className="sms-quick-pills">
                    <span>QUICK:</span>
                    {["Unread", "Replied", "Awaiting Reply", "Auto Mapped", "Manual Mapping", "High Priority"].map((pill) => (
                      <button
                        key={pill}
                        type="button"
                        className={`sms-pill-btn ${quickPill === pill ? "active" : ""}`}
                        onClick={() => setQuickPill(pill)}
                      >
                        {pill}
                      </button>
                    ))}
                  </div>
                  <div className="sms-filter-actions">
                    <button type="button" className="sms-btn-reset">
                      Reset
                    </button>
                    <button type="button" className="sms-btn-apply">
                      Apply
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* Search Bar & Counter */}
          <section className="sms-search-bar">
            <div className="sms-search-input">
              <Search size={15} style={{ color: "#94a3b8" }} />
              <input placeholder="Search customer, booking ID, or mobile number..." />
            </div>
            <div className="sms-search-stats">
              248 conversations · <b>42 unread</b>
            </div>
          </section>

          {/* 3-Column Main Grid */}
          <section className="sms-main-grid">
            {/* Column 1: Conversations List (Scrollable - Emma Wilson / James Chen column) */}
            <div className="sms-conv-list">
              {mockConversations.map((c) => (
                <div
                  key={c.id}
                  className={`sms-conv-item ${selectedConvId === c.id ? "selected" : ""}`}
                  onClick={() => setSelectedConvId(c.id)}
                >
                  <div className="sms-avatar" style={{ background: c.bg }}>
                    {c.initials}
                  </div>
                  <div className="sms-conv-info">
                    <div className="sms-conv-top">
                      <span className="sms-conv-name">
                        {c.name} {c.unread && <span className="sms-unread-dot" />}
                      </span>
                      <span className="sms-conv-time">{c.time}</span>
                    </div>
                    <div className="sms-conv-meta">
                      {c.booking} · {c.region}
                    </div>
                    <p className="sms-conv-snippet">{c.snippet}</p>
                    <div className="sms-conv-tags">
                      {c.tags.map((t, idx) => (
                        <span
                          key={idx}
                          className="sms-tag-badge"
                          style={{ background: t.bg, color: t.color }}
                        >
                          {t.text}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Column 2: Chat Workspace */}
            <div className="sms-chat-workspace">
              <div className="sms-chat-header">
                <div className="sms-chat-user">
                  <div className="sms-avatar" style={{ background: selectedConv.bg }}>
                    {selectedConv.initials}
                  </div>
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <strong style={{ fontSize: "14px", color: "#1e293b" }}>{selectedConv.name}</strong>
                      <span className="sms-tag-badge" style={{ background: "#fee2e2", color: "#dc2626" }}>
                        HIGH
                      </span>
                      {selectedConv.unread && (
                        <span className="sms-tag-badge" style={{ background: "#e0e7ff", color: "#4338ca" }}>
                          Unread
                        </span>
                      )}
                    </div>
                    <div className="sms-chat-meta">
                      {selectedConv.phone} · {selectedConv.booking} · {selectedConv.region}
                    </div>
                  </div>
                </div>
                <div className="sms-chat-actions">
                  <button type="button" className="sms-icon-btn" title="Open Details">
                    <ExternalLink size={14} />
                  </button>
                  <button type="button" className="sms-icon-btn" title="Star">
                    <Star size={14} />
                  </button>
                  <button type="button" className="sms-icon-btn" title="Share">
                    <Share2 size={14} />
                  </button>
                  <button type="button" className="sms-icon-btn" title="Delete">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <div className="sms-chat-body">
                <span className="sms-date-pill">Today</span>
                {selectedConv.messages.map((msg, idx) => (
                  <div key={idx} className="sms-bubble incoming">
                    <div>{msg.text}</div>
                    <div className="sms-bubble-time">{msg.time}</div>
                  </div>
                ))}
              </div>

              <div className="sms-reply-box">
                <div className="sms-reply-tabs">
                  <button
                    type="button"
                    className={`sms-reply-tab ${replyTab === "reply" ? "active" : ""}`}
                    onClick={() => setReplyTab("reply")}
                  >
                    Reply
                  </button>
                  <button
                    type="button"
                    className={`sms-reply-tab ${replyTab === "note" ? "active" : ""}`}
                    onClick={() => setReplyTab("note")}
                  >
                    Internal Note
                  </button>
                  <button
                    type="button"
                    className={`sms-reply-tab ${replyTab === "schedule" ? "active" : ""}`}
                    onClick={() => setReplyTab("schedule")}
                  >
                    Schedule
                  </button>
                  <span className="sms-reply-auto-priority">
                    Auto-priority detected: <b>Reschedule</b>
                  </span>
                </div>

                <textarea
                  className="sms-reply-textarea"
                  placeholder="Type your message..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                />

                <div className="sms-reply-bottom">
                  <div className="sms-reply-tools">
                    <SlidersHorizontal size={15} />
                    <Share2 size={15} />
                    <Paperclip size={15} />
                    <Smile size={15} />
                  </div>
                  <div className="sms-send-group">
                    <span className="sms-char-count">{replyText.length}/160</span>
                    <button type="button" className="sms-btn-send">
                      Send SMS <Send size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Customer Information Sidebar (Scrollable - Image 4) */}
            <div className="sms-customer-sidebar">
              <section>
                <div className="sms-section-title">
                  <User size={14} /> CUSTOMER INFORMATION
                </div>
                <div className="sms-info-list">
                  <div className="sms-info-row">
                    <span>Name</span>
                    <b>{selectedConv.name}</b>
                  </div>
                  <div className="sms-info-row">
                    <span>Mobile</span>
                    <b>{selectedConv.phone}</b>
                  </div>
                  <div className="sms-info-row">
                    <span>Booking ID</span>
                    <b className="red">{selectedConv.booking}</b>
                  </div>
                  <div className="sms-info-row">
                    <span>Client</span>
                    <b>{selectedConv.client}</b>
                  </div>
                  <div className="sms-info-row">
                    <span>Move Date</span>
                    <b>{selectedConv.moveDate}</b>
                  </div>
                  <div className="sms-info-row" style={{ flexDirection: "column", gap: "2px", marginTop: "4px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <MapPin size={12} style={{ color: "#16a34a" }} /> PICKUP
                    </span>
                    <b style={{ paddingLeft: "16px" }}>{selectedConv.pickup}</b>
                  </div>
                  <div className="sms-info-row" style={{ flexDirection: "column", gap: "2px", marginTop: "4px" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <MapPin size={12} style={{ color: "#F33431" }} /> DELIVERY
                    </span>
                    <b style={{ paddingLeft: "16px" }}>{selectedConv.delivery}</b>
                  </div>
                  <div className="sms-info-row" style={{ marginTop: "4px" }}>
                    <span>Assigned</span>
                    <b>{selectedConv.assigned}</b>
                  </div>
                  <div className="sms-info-row">
                    <span>Booking Status</span>
                    <span className="status confirmed">{selectedConv.status}</span>
                  </div>
                  <div className="sms-info-row">
                    <span>Confirmation</span>
                    <span className="status confirmed">{selectedConv.confirmation}</span>
                  </div>
                </div>
              </section>

              <section>
                <div className="sms-section-title">
                  <SlidersHorizontal size={14} /> QUICK ACTIONS
                </div>
                <div className="sms-quick-grid">
                  <button type="button" className="sms-quick-btn">
                    <ExternalLink size={16} /> Open Booking
                  </button>
                  <button type="button" className="sms-quick-btn">
                    <Check size={16} /> Confirmation
                  </button>
                  <button type="button" className="sms-quick-btn">
                    <Edit3 size={16} /> Add Note
                  </button>
                  <button type="button" className="sms-quick-btn">
                    <CheckCircle2 size={16} /> Close
                  </button>
                </div>
              </section>

              <section>
                <div className="sms-section-title">
                  <Clock size={14} /> ACTIVITY
                </div>
                <div className="sms-activity-feed">
                  <div className="sms-activity-item">
                    <strong>• Auto-priority set to High</strong>
                    <p>Keyword &ldquo;Reschedule&rdquo; detected · 10:42 AM</p>
                  </div>
                  <div className="sms-activity-item">
                    <strong>• Auto-mapped to {selectedConv.booking}</strong>
                    <p>Mobile match · 10:42 AM</p>
                  </div>
                  <div className="sms-activity-item">
                    <strong>• Assigned to {selectedConv.assigned}</strong>
                    <p>Round-robin · 10:42 AM</p>
                  </div>
                  <div className="sms-activity-item">
                    <strong>• SMS received via Twilio</strong>
                    <p>SID: SM9a8b...7c2a · 10:42 AM</p>
                  </div>
                </div>
              </section>
            </div>
          </section>
        </>
      )}
    </main>
  );
}


const mockSmsTemplates = [
  {
    name: "Driver Assigned Notification",
    id: "ID #TPL-0002",
    category: "Driver Assigned",
    catBg: "#fef3c7",
    catColor: "#d97706",
    client: "Move My Stuff AU",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Admin",
    avatarInitials: "A",
    avatarBg: "#ef4444",
    updated: "Jul 14, 2026",
    usedIn: ["Jobs Management", "Automation"],
  },
  {
    name: "Tracking Link SMS",
    id: "ID #TPL-0003",
    category: "Tracking Link",
    catBg: "#e0e7ff",
    catColor: "#4338ca",
    client: "Global",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Alex D.",
    avatarInitials: "AD",
    avatarBg: "#ef4444",
    updated: "Jul 13, 2026",
    usedIn: ["Live Tracking"],
  },
  {
    name: "Delivery Completed",
    id: "ID #TPL-0004",
    category: "Delivery Completed",
    catBg: "#fee2e2",
    catColor: "#dc2626",
    client: "Move My Stuff AU",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Sarah M.",
    avatarInitials: "SM",
    avatarBg: "#ef4444",
    updated: "Jul 12, 2026",
    usedIn: ["Automation", "Feedback"],
  },
  {
    name: "Feedback Request",
    id: "ID #TPL-0005",
    category: "Feedback Request",
    catBg: "#f3e8ff",
    catColor: "#7e22ce",
    client: "Global",
    language: "English",
    status: "Pending Approval",
    statusBg: "#fef3c7",
    statusColor: "#d97706",
    createdBy: "John K.",
    avatarInitials: "JK",
    avatarBg: "#ef4444",
    updated: "Jul 11, 2026",
    usedIn: ["Post-Delivery"],
  },
  {
    name: "Payment Reminder",
    id: "ID #TPL-0006",
    category: "Payment Reminder",
    catBg: "#fee2e2",
    catColor: "#dc2626",
    client: "Move My Stuff NZ",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Admin",
    avatarInitials: "A",
    avatarBg: "#ef4444",
    updated: "Jul 10, 2026",
    usedIn: ["Payments"],
  },
  {
    name: "Reschedule Confirmation",
    id: "ID #TPL-0007",
    category: "Reschedule",
    catBg: "#ffedd5",
    catColor: "#c2410c",
    client: "Global",
    language: "English",
    status: "Draft",
    statusBg: "#f1f5f9",
    statusColor: "#475569",
    createdBy: "Sarah M.",
    avatarInitials: "SM",
    avatarBg: "#ef4444",
    updated: "Jul 9, 2026",
    usedIn: ["—"],
  },
  {
    name: "Failed Delivery Alert",
    id: "ID #TPL-0008",
    category: "Failed Delivery",
    catBg: "#fee2e2",
    catColor: "#dc2626",
    client: "Move My Stuff AU",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Alex D.",
    avatarInitials: "AD",
    avatarBg: "#ef4444",
    updated: "Jul 8, 2026",
    usedIn: ["Automation"],
  },
  {
    name: "Driver En Route",
    id: "ID #TPL-0009",
    category: "Driver En Route",
    catBg: "#fef3c7",
    catColor: "#d97706",
    client: "Global",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Admin",
    avatarInitials: "A",
    avatarBg: "#ef4444",
    updated: "Jul 7, 2026",
    usedIn: ["Live Tracking", "Automation"],
  },
  {
    name: "Booking Created Welcome",
    id: "ID #TPL-0010",
    category: "Booking Created",
    catBg: "#dbeafe",
    catColor: "#1d4ed8",
    client: "Move My Stuff AU",
    language: "English",
    status: "Approved",
    statusBg: "#dcfce7",
    statusColor: "#16a34a",
    createdBy: "Sarah M.",
    avatarInitials: "SM",
    avatarBg: "#ef4444",
    updated: "Jul 6, 2026",
    usedIn: ["Booking Creation"],
  },
  {
    name: "Invoice Notification",
    id: "ID #TPL-0011",
    category: "Invoice",
    catBg: "#fee2e2",
    catColor: "#dc2626",
    client: "Global",
    language: "English",
    status: "Rejected",
    statusBg: "#fee2e2",
    statusColor: "#dc2626",
    createdBy: "John K.",
    avatarInitials: "JK",
    avatarBg: "#ef4444",
    updated: "Jul 5, 2026",
    usedIn: ["Payments"],
  },
  {
    name: "Arabic Booking Confirmation",
    id: "ID #TPL-0012",
    category: "Confirmation Reminder",
    catBg: "#d1fae5",
    catColor: "#047857",
    client: "Move My Stuff AU",
    language: "Arabic",
    status: "Archived",
    statusBg: "#f1f5f9",
    statusColor: "#475569",
    createdBy: "Admin",
    avatarInitials: "A",
    avatarBg: "#ef4444",
    updated: "Jul 4, 2026",
    usedIn: ["—"],
  },
];

function SmsTemplates() {
  const [tplPage, setTplPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(true);

  // Test SMS Modal State
  const [testSmsOpen, setTestSmsOpen] = useState(false);
  const [testMobile, setTestMobile] = useState("+61 412 345 678");
  const [testTemplate, setTestTemplate] = useState("Reschedule Confirmation");
  const [testBooking, setTestBooking] = useState("BK-2026-00481");
  const [smsSentSuccess, setSmsSentSuccess] = useState(true);

  // Create SMS Template Modal State
  const [createTplOpen, setCreateTplOpen] = useState(false);
  const [createTab, setCreateTab] = useState("general");
  const [templateName, setTemplateName] = useState("");
  const [tplCategory, setTplCategory] = useState("");
  const [tplLanguage, setTplLanguage] = useState("");
  const [tplClient, setTplClient] = useState("");
  const [tplRegion, setTplRegion] = useState("");
  const [tplDescription, setTplDescription] = useState("");
  const [tplStatusActive, setTplStatusActive] = useState(true);

  // Message Editor Tab State
  const [smsMessage, setSmsMessage] = useState(
    "Hi {{CustomerName}}, your booking {{BookingID}} is confirmed for {{MoveDate}}. Pickup: {{PickupAddress}}. Track: {{TrackingLink}}"
  );
  const [previewDevice, setPreviewDevice] = useState<"mobile" | "desktop">("mobile");

  // Automation Tab State
  const [autoSendTiming, setAutoSendTiming] = useState("immediately");
  const [retryCount, setRetryCount] = useState(3);
  const [retryInterval, setRetryInterval] = useState(15);
  const [maxAttempts, setMaxAttempts] = useState(5);



  return (
    <main className="pb-page sms-page-container">
      {/* Title & Action Buttons */}
      <div className="screen-title" style={{ marginBottom: "16px" }}>
        <div>
          <h2>SMS Templates</h2>
          <p>Manage reusable SMS templates used across the booking lifecycle</p>
        </div>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button
            type="button"
            className="sms-btn-reset"
            style={{ display: "flex", alignItems: "center", gap: "6px" }}
            onClick={() => setTestSmsOpen(true)}
          >
            <Smartphone size={15} /> Test SMS
          </button>
          <button type="button" className="sms-btn-reset" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Upload size={15} /> Import
          </button>
          <button type="button" className="sms-btn-reset" style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <Download size={15} /> Export
          </button>
          <button
            type="button"
            className="sms-btn-apply"
            style={{ display: "flex", alignItems: "center", gap: "6px", padding: "8px 16px", borderRadius: "10px" }}
            onClick={() => setCreateTplOpen(true)}
          >
            <Plus size={16} /> Create Template
          </button>
        </div>
      </div>

      {/* Filters Card */}
      <section className="sms-filter-panel">
        <div className="sms-filter-top" onClick={() => setFiltersOpen(!filtersOpen)}>
          <div className="sms-filter-title">
            <Filter size={15} style={{ color: "#F33431" }} /> Filters <span className="sms-badge">3 active</span>
          </div>
          {filtersOpen ? <ChevronUp size={16} style={{ color: "#64748b" }} /> : <ChevronDown size={16} style={{ color: "#64748b" }} />}
        </div>

        {filtersOpen && (
          <>
            <div className="sms-filter-grid" style={{ gridTemplateColumns: "repeat(6, 1fr)" }}>
              <div className="sms-filter-group">
                <label>Category</label>
                <select defaultValue="All Categories">
                  <option value="All Categories">All Categories</option>
                  <option value="Driver Assigned">Driver Assigned</option>
                  <option value="Tracking Link">Tracking Link</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Client</label>
                <select defaultValue="All Clients">
                  <option value="All Clients">All Clients</option>
                  <option value="Move My Stuff AU">Move My Stuff AU</option>
                  <option value="Global">Global</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Language</label>
                <select defaultValue="All Languages">
                  <option value="All Languages">All Languages</option>
                  <option value="English">English</option>
                  <option value="Arabic">Arabic</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Status</label>
                <select defaultValue="All Statuses">
                  <option value="All Statuses">All Statuses</option>
                  <option value="Approved">Approved</option>
                  <option value="Pending Approval">Pending Approval</option>
                  <option value="Draft">Draft</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Created By</label>
                <select defaultValue="All Staff">
                  <option value="All Staff">All Staff</option>
                  <option value="Admin">Admin</option>
                  <option value="Alex D.">Alex D.</option>
                </select>
              </div>
              <div className="sms-filter-group">
                <label>Search</label>
                <input
                  placeholder="Search templates..."
                  style={{
                    height: "36px",
                    border: "1px solid #cbd5e1",
                    borderRadius: "10px",
                    padding: "0 10px",
                    fontSize: "12px",
                    outline: "none",
                  }}
                />
              </div>
            </div>

            <div className="sms-filter-bottom">
              <span className="showing-text" style={{ margin: 0 }}>
                Showing <b>12</b> of <b>48</b> templates
              </span>
              <div className="sms-filter-actions">
                <button type="button" className="sms-btn-reset">
                  Reset
                </button>
                <button type="button" className="sms-btn-apply">
                  Apply
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Templates Table Card */}
      <section className="qc-table template-table" style={{ background: "#fff", border: "1px solid #e0e5eb", borderRadius: "20px" }}>
        <div style={{ padding: "16px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #edf0f3" }}>
          <h3 style={{ margin: 0, padding: 0, fontSize: "14px", display: "flex", alignItems: "center", gap: "8px", fontWeight: 700 }}>
            <SlidersHorizontal size={15} style={{ color: "#F33431" }} /> All Templates
          </h3>
          <button type="button" className="sms-icon-btn" title="Refresh">
            <RotateCw size={14} />
          </button>
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={{ width: "36px" }}><input type="checkbox" /></th>
              <th>TEMPLATE NAME</th>
              <th>CATEGORY</th>
              <th>CLIENT</th>
              <th>LANGUAGE</th>
              <th>STATUS</th>
              <th>CREATED BY</th>
              <th>UPDATED</th>
              <th>USED IN</th>
              <th style={{ textAlign: "right", paddingRight: "20px" }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {mockSmsTemplates.map((r) => (
              <tr key={r.id}>
                <td><input type="checkbox" /></td>
                <td>
                  <b style={{ display: "block", color: "#1e293b" }}>{r.name}</b>
                  <small style={{ color: "#94a3b8", fontSize: "10.5px" }}>{r.id}</small>
                </td>
                <td>
                  <span
                    className="sms-tag-badge"
                    style={{ background: r.catBg, color: r.catColor, fontSize: "10.5px", padding: "3px 8px" }}
                  >
                    {r.category}
                  </span>
                </td>
                <td>{r.client}</td>
                <td>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <Languages size={13} style={{ color: "#64748b" }} /> {r.language}
                  </span>
                </td>
                <td>
                  <span
                    className="sms-tag-badge"
                    style={{ background: r.statusBg, color: r.statusColor, fontSize: "10.5px", padding: "3px 8px" }}
                  >
                    {r.status}
                  </span>
                </td>
                <td>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                    <span
                      className="sms-avatar"
                      style={{ width: "22px", height: "22px", fontSize: "9px", background: r.avatarBg }}
                    >
                      {r.avatarInitials}
                    </span>
                    {r.createdBy}
                  </span>
                </td>
                <td>{r.updated}</td>
                <td>
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap" }}>
                    {r.usedIn.map((tag, idx) => (
                      <span
                        key={idx}
                        className="sms-tag-badge"
                        style={{ background: "#f1f5f9", color: "#475569", fontSize: "9.5px" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </td>
                <td style={{ textAlign: "right", paddingRight: "20px" }}>
                  <div style={{ display: "inline-flex", gap: "8px", color: "#64748b" }}>
                    <Eye size={14} style={{ cursor: "pointer" }} />
                    <Edit3 size={14} style={{ cursor: "pointer" }} />
                    <Copy size={14} style={{ cursor: "pointer" }} />
                    <Trash2 size={14} style={{ cursor: "pointer", color: "#F33431" }} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <footer className="table-footer">
          <div className="showing-text" style={{ margin: 0 }}>
            Page <b>1</b> of <b>4</b> · <b>48</b> total templates
          </div>
          <TablePagination
            currentPage={tplPage}
            totalPages={4}
            onPageChange={setTplPage}
          />
        </footer>
      </section>

      {/* Test SMS Modal */}
      {testSmsOpen && (
        <div className="sms-modal-backdrop" onClick={() => setTestSmsOpen(false)}>
          <div className="sms-modal-content" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="sms-modal-header">
              <div className="sms-modal-header-left">
                <div className="sms-modal-icon-badge">
                  <Smartphone size={20} style={{ color: "#3b82f6" }} />
                </div>
                <div>
                  <h3>Test SMS</h3>
                  <p>Send a test SMS with sample variable values</p>
                </div>
              </div>
              <button type="button" className="sms-modal-close" onClick={() => setTestSmsOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Body Form */}
            <div className="sms-modal-body">
              {/* Row 1: 2 Columns */}
              <div className="sms-modal-grid-2">
                <div className="sms-modal-field">
                  <label>
                    Mobile Number <span className="red-asterisk">*</span>
                  </label>
                  <input
                    type="text"
                    value={testMobile}
                    onChange={(e) => setTestMobile(e.target.value)}
                    placeholder="+61 412 345 678"
                  />
                </div>
                <div className="sms-modal-field">
                  <label>
                    Select Template <span className="red-asterisk">*</span>
                  </label>
                  <select value={testTemplate} onChange={(e) => setTestTemplate(e.target.value)}>
                    <option value="Reschedule Confirmation">Reschedule Confirmation</option>
                    <option value="Driver Assigned Notification">Driver Assigned Notification</option>
                    <option value="Tracking Link SMS">Tracking Link SMS</option>
                    <option value="Delivery Completed">Delivery Completed</option>
                  </select>
                </div>
              </div>

              {/* Row 2: 1 Column */}
              <div className="sms-modal-field">
                <label>Select Booking (for sample variables)</label>
                <select value={testBooking} onChange={(e) => setTestBooking(e.target.value)}>
                  <option value="BK-2026-00481">Booking #BK-2026-00481 (Emma Wilson)</option>
                  <option value="BK-2026-00475">Booking #BK-2026-00475 (Alex Johnson)</option>
                </select>
              </div>

              {/* Card 1: PREVIEW WITH VARIABLES */}
              <div className="sms-modal-preview-card">
                <div className="sms-modal-preview-title">
                  <Share2 size={14} style={{ color: "#ef4444" }} /> PREVIEW WITH VARIABLES
                </div>
                <div className="sms-modal-preview-box">
                  Hi <b className="highlight-var">Emma</b>, your booking{" "}
                  <b className="highlight-var">#BK-2026-00481</b> is confirmed for{" "}
                  <b className="highlight-var">Jul 22, 2026</b>. Pickup:{" "}
                  <b className="highlight-var">24 Collins St, Melbourne</b>. Track your move:{" "}
                  <a className="highlight-link" href="#track">
                    track.ms/481
                  </a>
                </div>
              </div>

              {/* Card 2: SMS Delivered Successfully Alert */}
              {smsSentSuccess && (
                <div className="sms-modal-success-alert">
                  <div className="sms-modal-success-title">
                    <CheckCircle2 size={18} style={{ color: "#059669" }} />
                    <span>SMS Delivered Successfully</span>
                  </div>
                  <div className="sms-modal-success-grid">
                    <div>
                      <div>
                        <b>SID:</b> <span>SM9a8b7c6d5e4f</span>
                      </div>
                      <div>
                        <b>Segments:</b> <span>1</span>
                      </div>
                    </div>
                    <div>
                      <div>
                        <b>Status:</b> <span>Delivered</span>
                      </div>
                      <div>
                        <b>Time:</b> <span>1.2s</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Buttons */}
            <div className="sms-modal-footer">
              <button type="button" className="sms-modal-btn-cancel" onClick={() => setTestSmsOpen(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="sms-modal-btn-send"
                onClick={() => setSmsSentSuccess(true)}
              >
                <AlertTriangle size={15} /> Send Test SMS
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create SMS Template Modal */}
      {createTplOpen && (
        <div className="sms-modal-backdrop" onClick={() => setCreateTplOpen(false)}>
          <div className="sms-modal-content sms-create-modal" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="sms-modal-header">
              <div className="sms-modal-header-left">
                <div className="sms-modal-icon-badge" style={{ background: "#fee2e2" }}>
                  <FileText size={20} style={{ color: "#F33431" }} />
                </div>
                <div>
                  <h3>Create SMS Template</h3>
                  <p>Build reusable SMS templates with variables and automation</p>
                </div>
              </div>
              <button type="button" className="sms-modal-close" onClick={() => setCreateTplOpen(false)}>
                <X size={18} />
              </button>
            </div>

            {/* Navigation Sub-Tabs */}
            <div className="sms-create-tabs">
              <button
                type="button"
                className={`sms-create-tab ${createTab === "general" ? "active" : ""}`}
                onClick={() => setCreateTab("general")}
              >
                <Info size={15} /> General
              </button>
              <button
                type="button"
                className={`sms-create-tab ${createTab === "editor" ? "active" : ""}`}
                onClick={() => setCreateTab("editor")}
              >
                <Edit3 size={15} /> Message Editor
              </button>
              <button
                type="button"
                className={`sms-create-tab ${createTab === "automation" ? "active" : ""}`}
                onClick={() => setCreateTab("automation")}
              >
                <Zap size={15} /> Automation
              </button>
              <button
                type="button"
                className={`sms-create-tab ${createTab === "approval" ? "active" : ""}`}
                onClick={() => setCreateTab("approval")}
              >
                <ShieldCheck size={15} /> Approval
              </button>
              <button
                type="button"
                className={`sms-create-tab ${createTab === "history" ? "active" : ""}`}
                onClick={() => setCreateTab("history")}
              >
                <Clock size={15} /> Version History
              </button>
            </div>

            {/* Body 2-Column Split Layout */}
            {createTab === "general" && (
              /* TAB 1: GENERAL (Picture 1) */
              <div className="sms-create-body">
                {/* Left Column (60%) */}
                <div className="sms-create-left">
                  <div className="sms-modal-field">
                    <label>
                      Template Name <span className="red-asterisk">*</span>
                    </label>
                    <input
                      type="text"
                      value={templateName}
                      onChange={(e) => setTemplateName(e.target.value)}
                      placeholder="e.g. Booking Confirmation Reminder"
                    />
                  </div>

                  <div className="sms-modal-grid-2">
                    <div className="sms-modal-field">
                      <label>
                        Category <span className="red-asterisk">*</span>
                      </label>
                      <select value={tplCategory} onChange={(e) => setTplCategory(e.target.value)}>
                        <option value="">Select Category</option>
                        <option value="Driver Assigned">Driver Assigned</option>
                        <option value="Tracking Link">Tracking Link</option>
                        <option value="Delivery Completed">Delivery Completed</option>
                        <option value="Reschedule">Reschedule</option>
                      </select>
                    </div>
                    <div className="sms-modal-field">
                      <label>
                        Language <span className="red-asterisk">*</span>
                      </label>
                      <select value={tplLanguage} onChange={(e) => setTplLanguage(e.target.value)}>
                        <option value="">Select Language</option>
                        <option value="English">English</option>
                        <option value="Arabic">Arabic</option>
                        <option value="Spanish">Spanish</option>
                      </select>
                    </div>
                  </div>

                  <div className="sms-modal-grid-2">
                    <div className="sms-modal-field">
                      <label>
                        Client <span className="red-asterisk">*</span>
                      </label>
                      <select value={tplClient} onChange={(e) => setTplClient(e.target.value)}>
                        <option value="">Select Client</option>
                        <option value="Move My Stuff AU">Move My Stuff AU</option>
                        <option value="Global">Global</option>
                        <option value="Move My Stuff NZ">Move My Stuff NZ</option>
                      </select>
                    </div>
                    <div className="sms-modal-field">
                      <label>Region</label>
                      <select value={tplRegion} onChange={(e) => setTplRegion(e.target.value)}>
                        <option value="">Select Region</option>
                        <option value="All Regions">All Regions</option>
                        <option value="Victoria">Victoria</option>
                        <option value="NSW">NSW</option>
                      </select>
                    </div>
                  </div>

                  <div className="sms-modal-field">
                    <label>Description</label>
                    <textarea
                      rows={4}
                      value={tplDescription}
                      onChange={(e) => setTplDescription(e.target.value)}
                      placeholder="Brief description of when this template is used..."
                      style={{
                        border: "1px solid #cbd5e1",
                        borderRadius: "12px",
                        padding: "12px 14px",
                        fontSize: "13px",
                        outline: "none",
                        resize: "none",
                      }}
                    />
                  </div>

                  <div className="sms-status-toggle-card">
                    <div>
                      <b>Status</b>
                      <small>Only Approved templates can be used in automations</small>
                    </div>
                    <label className="sms-switch">
                      <input
                        type="checkbox"
                        checked={tplStatusActive}
                        onChange={(e) => setTplStatusActive(e.target.checked)}
                      />
                      <span className="sms-slider" />
                    </label>
                  </div>
                </div>

                {/* Right Column (40%) */}
                <div className="sms-create-right">
                  <div className="sms-guidelines-card">
                    <div className="sms-guidelines-header">
                      <Info size={15} style={{ color: "#ef4444" }} /> TEMPLATE GUIDELINES
                    </div>
                    <ul className="sms-guidelines-list">
                      <li>
                        Use <code className="var-code">{"{{VariableName}}"}</code> for dynamic content
                      </li>
                      <li>Standard SMS: 160 characters (1 SMS)</li>
                      <li>Unicode content: 70 characters (1 SMS)</li>
                      <li>Multi-part SMS: up to 612 characters (4 SMS)</li>
                      <li>Avoid special characters for cost efficiency</li>
                    </ul>
                  </div>

                  <div className="sms-integration-card">
                    <div className="sms-integration-header">
                      <Zap size={15} style={{ color: "#ef4444" }} /> INTEGRATION POINTS
                    </div>
                    <div className="sms-tags-wrap">
                      {[
                        "Inbound SMS",
                        "AI Confirmation",
                        "Booking Creation",
                        "Status Updates",
                        "Live Tracking",
                        "Jobs Management",
                        "Feedback",
                        "Payments",
                      ].map((tag) => (
                        <span key={tag} className="sms-int-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="sms-approval-card">
                    <div className="sms-approval-header">
                      <ShieldCheck size={15} style={{ color: "#ef4444" }} /> APPROVAL WORKFLOW
                    </div>
                    <div className="sms-approval-stepper">
                      <div className="sms-step-item active">
                        <div className="sms-step-circle green">✓</div>
                        <span>Draft</span>
                      </div>
                      <div className="sms-step-line" />
                      <div className="sms-step-item active">
                        <div className="sms-step-circle yellow">🕒</div>
                        <span>Pending</span>
                      </div>
                      <div className="sms-step-line" />
                      <div className="sms-step-item">
                        <div className="sms-step-circle grey">✓</div>
                        <span>Approved</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {createTab === "editor" && (
              /* TAB 2: MESSAGE EDITOR (Picture 2) */
              <div className="sms-create-body">
                {/* Left Column */}
                <div className="sms-create-left">
                  {/* INSERT VARIABLE Card */}
                  <div className="sms-modal-preview-card" style={{ background: "#fafafa" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div className="sms-modal-preview-title">
                        <Share2 size={13} style={{ color: "#ef4444" }} /> INSERT VARIABLE
                      </div>
                      <span style={{ fontSize: "11px", color: "#94a3b8" }}>Click to insert</span>
                    </div>
                    <div className="sms-tags-wrap" style={{ gap: "8px", marginTop: "4px" }}>
                      {[
                        "{{CustomerName}}",
                        "{{BookingID}}",
                        "{{MoveDate}}",
                        "{{PickupAddress}}",
                        "{{DeliveryAddress}}",
                        "{{TrackingLink}}",
                        "{{ConfirmationLink}}",
                        "{{DriverName}}",
                        "{{ETA}}",
                        "{{SupportPhone}}",
                      ].map((v) => (
                        <button
                          key={v}
                          type="button"
                          className="sms-var-badge-btn"
                          onClick={() => setSmsMessage((prev) => prev + " " + v)}
                        >
                          + {v}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* SMS Message Textarea */}
                  <div className="sms-modal-field">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <label>
                        SMS Message <span className="red-asterisk">*</span>
                      </label>
                      <span style={{ fontSize: "11.5px", color: "#059669", fontWeight: 700 }}>
                        {smsMessage.length} / 160 <span style={{ color: "#64748b" }}>1 SMS</span>
                      </span>
                    </div>
                    <textarea
                      rows={6}
                      value={smsMessage}
                      onChange={(e) => setSmsMessage(e.target.value)}
                      placeholder="Hi {{CustomerName}}, your booking {{BookingID}} is confirmed for {{MoveDate}}..."
                      style={{
                        border: "1px solid #cbd5e1",
                        borderRadius: "14px",
                        padding: "14px",
                        fontSize: "13px",
                        color: "#334155",
                        outline: "none",
                        fontFamily: "monospace",
                        lineHeight: "1.5",
                      }}
                    />
                  </div>

                  {/* 3 Stat Cards Row */}
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
                    <div className="sms-stat-card">
                      <small>CHARACTERS</small>
                      <strong>{smsMessage.length}</strong>
                    </div>
                    <div className="sms-stat-card">
                      <small>SMS PARTS</small>
                      <strong>{Math.ceil(smsMessage.length / 160) || 1}</strong>
                    </div>
                    <div className="sms-stat-card">
                      <small>VARIABLES</small>
                      <strong style={{ color: "#ef4444" }}>
                        {(smsMessage.match(/\{\{.*?\}\}/g) || []).length}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Right Column (LIVE PREVIEW Phone Frame) */}
                <div className="sms-create-right" style={{ alignItems: "center" }}>
                  <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "11.5px", fontWeight: 800, color: "#475569", letterSpacing: "0.5px" }}>
                      LIVE PREVIEW
                    </span>
                    <div style={{ display: "flex", gap: "4px", background: "#f1f5f9", padding: "3px", borderRadius: "8px" }}>
                      <button
                        type="button"
                        className={`sms-toggle-btn ${previewDevice === "mobile" ? "active" : ""}`}
                        onClick={() => setPreviewDevice("mobile")}
                      >
                        <Smartphone size={13} /> Mobile
                      </button>
                      <button
                        type="button"
                        className={`sms-toggle-btn ${previewDevice === "desktop" ? "active" : ""}`}
                        onClick={() => setPreviewDevice("desktop")}
                      >
                        <Monitor size={13} /> Desktop
                      </button>
                    </div>
                  </div>

                  {/* Smartphone Frame Mockup */}
                  <div className="phone-mockup-frame">
                    <div className="phone-notch">
                      <span>9:41</span>
                      <div className="phone-icons">📶 🔋 100%</div>
                    </div>
                    <div className="phone-chat-header">
                      <div className="phone-avatar">MS</div>
                      <div>
                        <b>Move My Stuff</b>
                        <small>SMS · Business</small>
                      </div>
                    </div>
                    <div className="phone-chat-body">
                      <div className="phone-time-stamp">Today 9:41 AM</div>
                      <div className="phone-bubble">
                        {smsMessage
                          .replace(/\{\{CustomerName\}\}/g, "Emma Wilson")
                          .replace(/\{\{BookingID\}\}/g, "BK-2026-00481")
                          .replace(/\{\{MoveDate\}\}/g, "Jul 22, 2026")
                          .replace(/\{\{PickupAddress\}\}/g, "24 Collins St, Melbourne")
                          .replace(/\{\{TrackingLink\}\}/g, "track.ms/481") || "Your test template message..."}
                        <span className="phone-msg-time">9:41 AM</span>
                      </div>
                    </div>
                    <div className="phone-input-bar">
                      <span>Text Message</span>
                      <button type="button" className="phone-alert-btn">
                        <AlertTriangle size={12} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {createTab === "automation" && (
              /* TAB 3: AUTOMATION (Picture 3) */
              <div className="sms-create-body">
                {/* Left Column (Auto-send Timing) */}
                <div className="sms-create-left">
                  <div className="sms-auto-timing-header" style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                    <div className="sms-modal-icon-badge" style={{ width: "32px", height: "32px", background: "#fee2e2" }}>
                      <Clock size={16} style={{ color: "#ef4444" }} />
                    </div>
                    <div>
                      <b style={{ fontSize: "14px", color: "#0f172a" }}>Auto-send Timing</b>
                      <small style={{ display: "block", color: "#64748b", fontSize: "12px" }}>
                        When should this SMS be sent automatically?
                      </small>
                    </div>
                  </div>

                  <div className="sms-radio-list">
                    {[
                      { id: "immediately", label: "Immediately", desc: "Send as soon as trigger fires" },
                      { id: "1day", label: "1 Day Before", desc: "Send 24 hours before scheduled event" },
                      { id: "2hours", label: "2 Hours Before", desc: "Send 2 hours before scheduled event" },
                      { id: "after", label: "After Delivery", desc: "Send after delivery is completed" },
                      { id: "manual", label: "Manual Only", desc: "Send only when operator triggers" },
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`sms-radio-card ${autoSendTiming === opt.id ? "selected" : ""}`}
                        onClick={() => setAutoSendTiming(opt.id)}
                      >
                        <input
                          type="radio"
                          name="autoSendTiming"
                          checked={autoSendTiming === opt.id}
                          onChange={() => setAutoSendTiming(opt.id)}
                        />
                        <div>
                          <b>{opt.label}</b>
                          <small>{opt.desc}</small>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Right Column (Trigger Event & Retry Rules) */}
                <div className="sms-create-right">
                  {/* Card 1: Trigger Event */}
                  <div className="sms-modal-preview-card" style={{ background: "#ffffff" }}>
                    <div className="sms-modal-header-left" style={{ gap: "10px" }}>
                      <div className="sms-modal-icon-badge" style={{ width: "30px", height: "30px", background: "#e0e7ff" }}>
                        <Zap size={15} style={{ color: "#4338ca" }} />
                      </div>
                      <div>
                        <b style={{ fontSize: "13.5px", color: "#0f172a" }}>Trigger Event</b>
                        <small style={{ display: "block", color: "#64748b", fontSize: "11.5px" }}>
                          What event should fire this template?
                        </small>
                      </div>
                    </div>
                    <select
                      defaultValue="Booking Confirmation"
                      style={{
                        height: "40px",
                        border: "1px solid #cbd5e1",
                        borderRadius: "10px",
                        padding: "0 12px",
                        fontSize: "13px",
                        marginTop: "8px",
                        width: "100%",
                      }}
                    >
                      <option value="Booking Confirmation">Booking Confirmation</option>
                      <option value="Driver Assignment">Driver Assignment</option>
                      <option value="Status Change">Status Change</option>
                    </select>
                  </div>

                  {/* Card 2: Retry Rules */}
                  <div className="sms-modal-preview-card" style={{ background: "#ffffff" }}>
                    <div className="sms-guidelines-header" style={{ color: "#475569" }}>
                      <RotateCw size={14} style={{ color: "#d97706" }} /> RETRY RULES
                    </div>
                    <div className="sms-modal-grid-3" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "10px" }}>
                      <div className="sms-modal-field">
                        <label style={{ fontSize: "11px", color: "#64748b" }}>Retry Count</label>
                        <input
                          type="number"
                          value={retryCount}
                          onChange={(e) => setRetryCount(Number(e.target.value))}
                          style={{ height: "36px", fontSize: "13px", textAlign: "center" }}
                        />
                      </div>
                      <div className="sms-modal-field">
                        <label style={{ fontSize: "11px", color: "#64748b" }}>Interval (min)</label>
                        <input
                          type="number"
                          value={retryInterval}
                          onChange={(e) => setRetryInterval(Number(e.target.value))}
                          style={{ height: "36px", fontSize: "13px", textAlign: "center" }}
                        />
                      </div>
                      <div className="sms-modal-field">
                        <label style={{ fontSize: "11px", color: "#64748b" }}>Max Attempts</label>
                        <input
                          type="number"
                          value={maxAttempts}
                          onChange={(e) => setMaxAttempts(Number(e.target.value))}
                          style={{ height: "36px", fontSize: "13px", textAlign: "center" }}
                        />
                      </div>
                    </div>

                    {/* Mint Green Alert */}
                    <div className="sms-modal-success-alert" style={{ marginTop: "8px", padding: "12px 14px" }}>
                      <div className="sms-modal-success-title" style={{ fontSize: "13px" }}>
                        <CheckCircle2 size={16} style={{ color: "#059669" }} /> Automation Active
                      </div>
                      <p style={{ margin: 0, fontSize: "11.5px", color: "#047857" }}>
                        Template will be automatically sent when trigger event occurs.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {createTab === "approval" && (
              /* TAB 4: APPROVAL (Picture 4) */
              <div className="sms-create-body" style={{ gridTemplateColumns: "1fr" }}>
                {/* Top Card: Current Status & Stepper */}
                <div className="sms-modal-preview-card" style={{ background: "#ffffff", padding: "20px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div className="sms-modal-header-left">
                      <div className="sms-modal-icon-badge" style={{ background: "#fef3c7" }}>
                        <Clock size={18} style={{ color: "#d97706" }} />
                      </div>
                      <div>
                        <b style={{ fontSize: "14px", color: "#0f172a" }}>Current Status</b>
                        <small style={{ display: "block", color: "#64748b", fontSize: "12px" }}>
                          Template approval workflow
                        </small>
                      </div>
                    </div>
                    <span className="sms-tag-badge" style={{ background: "#fef3c7", color: "#d97706", fontSize: "11.5px", padding: "4px 10px" }}>
                      Pending Approval
                    </span>
                  </div>

                  {/* Horizontal Progress Stepper */}
                  <div className="sms-approval-stepper" style={{ margin: "24px 40px 10px" }}>
                    <div className="sms-step-item active">
                      <div className="sms-step-circle green">✓</div>
                      <b>Draft</b>
                      <small style={{ color: "#94a3b8", fontSize: "10px" }}>Jul 14, 10:20 AM</small>
                    </div>
                    <div className="sms-step-line green" style={{ background: "#10b981" }} />
                    <div className="sms-step-item active">
                      <div className="sms-step-circle yellow">🕒</div>
                      <b>Pending</b>
                      <small style={{ color: "#94a3b8", fontSize: "10px" }}>Awaiting review</small>
                    </div>
                    <div className="sms-step-line" />
                    <div className="sms-step-item">
                      <div className="sms-step-circle grey">✓</div>
                      <b>Approved</b>
                      <small style={{ color: "#94a3b8", fontSize: "10px" }}>—</small>
                    </div>
                  </div>
                </div>

                {/* Bottom 2 Columns */}
                <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "20px" }}>
                  {/* Left Box: Approver & Notes */}
                  <div className="sms-modal-preview-card" style={{ background: "#ffffff" }}>
                    <div className="sms-modal-field">
                      <label>Approver</label>
                      <select defaultValue="Alex Doyle (Operations Manager)">
                        <option value="Alex Doyle (Operations Manager)">Alex Doyle (Operations Manager)</option>
                        <option value="Sarah Mitchell (Ops Lead)">Sarah Mitchell (Ops Lead)</option>
                      </select>
                    </div>
                    <div className="sms-modal-field">
                      <label>Notes for Approver</label>
                      <textarea
                        rows={3}
                        placeholder="Add context for the reviewer..."
                        style={{
                          border: "1px solid #cbd5e1",
                          borderRadius: "10px",
                          padding: "10px",
                          fontSize: "12.5px",
                          outline: "none",
                        }}
                      />
                    </div>
                  </div>

                  {/* Right Box: QUICK ACTIONS */}
                  <div className="sms-modal-preview-card" style={{ background: "#ffffff" }}>
                    <span style={{ fontSize: "11px", fontWeight: 800, color: "#475569", letterSpacing: "0.5px" }}>
                      QUICK ACTIONS
                    </span>
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "6px" }}>
                      <button
                        type="button"
                        className="sms-modal-btn-send"
                        style={{ width: "100%", justifyContent: "center", height: "40px" }}
                      >
                        <ChevronRight size={14} /> Submit for Approval
                      </button>
                      <button
                        type="button"
                        style={{
                          width: "100%",
                          height: "40px",
                          background: "#dcfce7",
                          border: "1px solid #a7f3d0",
                          borderRadius: "10px",
                          color: "#16a34a",
                          fontWeight: 700,
                          fontSize: "13px",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                        }}
                      >

                        <Check size={14} /> Approve Template
                      </button>
                      <button
                        type="button"
                        className="sms-modal-btn-cancel"
                        style={{ width: "100%", justifyContent: "center", height: "40px" }}
                      >
                        <X size={14} /> Reject Template
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

            {createTab === "history" && (
              /* TAB 5: VERSION HISTORY (Picture 5) */
              <div className="sms-create-body" style={{ gridTemplateColumns: "1fr" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "0 10px" }}>
                  <Clock size={16} style={{ color: "#ef4444" }} />
                  <b style={{ fontSize: "14px", color: "#0f172a" }}>Version History</b>
                  <span className="sms-tag-badge" style={{ background: "#f1f5f9", color: "#475569", fontSize: "11px" }}>
                    4 versions
                  </span>
                </div>

                <div className="sms-modal-preview-card" style={{ background: "#ffffff", padding: "20px 24px" }}>
                  <div className="timeline-stream-box" style={{ padding: 0 }}>
                    {/* Node 1 */}
                    <div className="timeline-node-item">
                      <div className="timeline-node-icon" style={{ background: "#fee2e2", color: "#F33431", fontSize: "11px", fontWeight: 800 }}>
                        v4
                      </div>
                      <div className="timeline-node-content">
                        <div className="timeline-node-main">
                          <div className="timeline-node-title-row">
                            <span className="timeline-node-title">Version 4.0 · Current</span>
                            <span className="timeline-node-badge" style={{ background: "#fee2e2", color: "#dc2626" }}>
                              LIVE
                            </span>
                          </div>
                          <div className="timeline-node-body">Updated message with new tracking URL format</div>
                          <div className="timeline-node-subtext">Modified by Sarah M. · Jul 15, 2026 · 2:45 PM</div>
                        </div>
                        <button type="button" className="sms-modal-btn-cancel" style={{ height: "32px", fontSize: "12px" }}>
                          View Diff
                        </button>
                      </div>
                    </div>

                    {/* Node 2 */}
                    <div className="timeline-node-item">
                      <div className="timeline-node-icon" style={{ background: "#f1f5f9", color: "#64748b", fontSize: "11px", fontWeight: 800 }}>
                        v3
                      </div>
                      <div className="timeline-node-content">
                        <div className="timeline-node-main">
                          <div className="timeline-node-title-row">
                            <span className="timeline-node-title">Version 3.0</span>
                          </div>
                          <div className="timeline-node-body">Added {"{{DriverName}}"} variable</div>
                          <div className="timeline-node-subtext">Modified by Alex D. · Jul 12, 2026 · 11:20 AM</div>
                        </div>
                        <button type="button" className="sms-modal-btn-cancel" style={{ height: "32px", fontSize: "12px", color: "#ef4444", borderColor: "#fee2e2", background: "#fff5f5" }}>
                          Restore
                        </button>
                      </div>
                    </div>

                    {/* Node 3 */}
                    <div className="timeline-node-item">
                      <div className="timeline-node-icon" style={{ background: "#f1f5f9", color: "#64748b", fontSize: "11px", fontWeight: 800 }}>
                        v2
                      </div>
                      <div className="timeline-node-content">
                        <div className="timeline-node-main">
                          <div className="timeline-node-title-row">
                            <span className="timeline-node-title">Version 2.0</span>
                          </div>
                          <div className="timeline-node-body">Updated category to &ldquo;Driver En Route&rdquo;</div>
                          <div className="timeline-node-subtext">Modified by Sarah M. · Jul 10, 2026 · 9:15 AM</div>
                        </div>
                        <button type="button" className="sms-modal-btn-cancel" style={{ height: "32px", fontSize: "12px", color: "#ef4444", borderColor: "#fee2e2", background: "#fff5f5" }}>
                          Restore
                        </button>
                      </div>
                    </div>

                    {/* Node 4 */}
                    <div className="timeline-node-item">
                      <div className="timeline-node-icon" style={{ background: "#f1f5f9", color: "#64748b", fontSize: "11px", fontWeight: 800 }}>
                        v1
                      </div>
                      <div className="timeline-node-content">
                        <div className="timeline-node-main">
                          <div className="timeline-node-title-row">
                            <span className="timeline-node-title">Version 1.0 · Initial</span>
                          </div>
                          <div className="timeline-node-body">Template created</div>
                          <div className="timeline-node-subtext">Created by Admin · Jul 8, 2026 · 3:30 PM</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}


            {/* Footer */}
            <div className="sms-modal-footer" style={{ justifyContent: "space-between" }}>
              <button type="button" className="sms-modal-btn-cancel" onClick={() => setCreateTplOpen(false)}>
                Cancel
              </button>
              <div style={{ display: "flex", gap: "12px" }}>
                <button type="button" className="sms-modal-btn-cancel" onClick={() => setCreateTplOpen(false)}>
                  Save as Draft
                </button>
                <button type="button" className="sms-modal-btn-send" onClick={() => setCreateTplOpen(false)}>
                  Save Template
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}





