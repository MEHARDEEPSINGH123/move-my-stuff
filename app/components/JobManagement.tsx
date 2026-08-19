"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  ClipboardList,
  UsersRound,
  MapPin,
  Radio,
  Bell,
  Calendar,
  CalendarClock,
  Timer,
  Gauge,
  FileText,
  Clock,
  ArrowUpRight,
  ArrowLeft,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Truck,
  AlertTriangle,
  Flame,
  Mail,
  Download,
  Upload,
  Plus,
  PlusCircle,
  Send,
  Route as RouteIcon,
  RotateCw,
  CheckCircle2,
  Check,
  X,
  Phone,
  MessageSquare,
  Navigation,
  UserCheck,
  Pause,
  LogOut,
  Sparkles,
  Zap,
  Box,
  Layers,
  SlidersHorizontal,
  Star,
  Activity,
  Compass,
  Battery,
  Fuel,
  Grid,
  List,
  Eye,
  MoreHorizontal,
  RefreshCw,
  LayoutGrid,
  ListFilter,
  Paperclip,
  Pin,
  Tag,
  Maximize2,
  PenTool,
  User,
  ImageIcon,
  Edit3,
  Copy,
  Info,
  XCircle,
  AlertCircle,
  Home,
  Briefcase,
  Award,
  Inbox,
  ShoppingBag,
  GitMerge,
  ExternalLink,
  Save,
  CreditCard,
  Banknote,
  Package,
  History,
} from "lucide-react";

type JobTabType = "dashboard" | "jobs" | "bulk" | "map" | "tracking";

export default function JobManagement() {
  const [activeTab, setActiveTab] = useState<JobTabType>("dashboard");

  return (
    <div className="pb-layout" style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      {/* JOB MANAGEMENT SIDEBAR */}
      <aside style={{ width: "260px", height: "100vh", position: "sticky", top: 0, background: "#ffffff", borderRight: "1px solid #e2e8f0", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "20px", flexShrink: 0, overflowY: "auto" }}>
        {/* Brand Header */}
        <Link href="/dashboard" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textDecoration: "none" }}>
          <Image src="/logo.png" alt="Move My Stuff" width={142} height={25} priority style={{ objectFit: "contain" }} />
          <b style={{ fontSize: "10px", fontWeight: 800, color: "#F33431", letterSpacing: "1.5px", textAlign: "center" }}>
            JOB MANAGEMENT
          </b>
        </Link>

        <nav style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
          {[
            { id: "dashboard" as const, label: "Dashboard", Icon: LayoutDashboard },
            { id: "jobs" as const, label: "Jobs", Icon: ClipboardList },
            { id: "bulk" as const, label: "Bulk Job Assignment", Icon: UsersRound },
            { id: "map" as const, label: "Map Assignment", Icon: MapPin },
            { id: "tracking" as const, label: "Live Tracking", Icon: Radio },
          ].map(({ id, label, Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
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
                <Icon size={18} style={{ color: isActive ? "#F33431" : "#64748b", flexShrink: 0 }} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="pb-content" style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* HEADER BAR */}
        <header style={{ height: "64px", background: "#ffffff", borderBottom: "1px solid #e2e8f0", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <Link href="/dashboard" className="pb-header-title-link">
              <h1 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>Job Management</h1>
            </Link>
            <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>
              <Link href="/dashboard" className="pb-header-breadcrumb-link">
                Operation Module
              </Link>{" "}
              /{" "}
              <b style={{ color: "#F33431" }}>
                {activeTab === "dashboard"
                  ? "Dashboard"
                  : activeTab === "jobs"
                  ? "Jobs"
                  : activeTab === "bulk"
                  ? "Bulk Job Assignment"
                  : activeTab === "map"
                  ? "Map Assignment"
                  : "Live Tracking"}
              </b>
            </p>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <button
              type="button"
              className="pb-bell"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                background: "#fff",
                display: "grid",
                placeItems: "center",
                cursor: "pointer",
                position: "relative",
              }}
            >
              <Bell size={16} color="#64748b" />
              <span style={{ position: "absolute", top: "6px", right: "6px", width: "7px", height: "7px", borderRadius: "50%", background: "#F33431" }} />
            </button>

            <div
              className="pb-user"
              style={{
                height: "36px",
                border: "1px solid #fee2e2",
                background: "#fff",
                borderRadius: "20px",
                padding: "3px 12px 3px 4px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "#F33431",
                  color: "#fff",
                  fontSize: "11px",
                  fontWeight: 800,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                JD
              </div>
              <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
                <b style={{ fontSize: "11.5px", fontWeight: 700, color: "#0f172a" }}>James Doyle</b>
                <small style={{ fontSize: "8px", fontWeight: 600, color: "#94a3b8", letterSpacing: "0.5px" }}>OPERATIONS</small>
              </div>
            </div>
          </div>
        </header>

        {/* TAB VIEWS RENDER */}
        {activeTab === "dashboard" && <JobDashboardTab />}
        {activeTab === "jobs" && <JobListTab />}
        {activeTab === "bulk" && <BulkJobAssignmentTab />}
        {activeTab === "map" && <MapAssignmentTab />}
        {activeTab === "tracking" && <LiveTrackingTab />}
      </div>
    </div>
  );
}

{/* SCREEN 1: OPERATIONS OVERVIEW DASHBOARD */}
function JobDashboardTab() {
  const [timeFilter, setTimeFilter] = useState("Today");

  return (
    <main className="pb-page" style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Operations Overview Title + Date Pills */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "16px", fontWeight: 700, color: "#0f172a" }}>Operations overview</h2>
          <p style={{ margin: "2px 0 0", fontSize: "12px", color: "#64748b" }}>Live snapshot of dispatch, delivery and field performance.</p>
        </div>

        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "4px", display: "flex", gap: "4px" }}>
          {["Today", "7 Days", "30 Days"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTimeFilter(item)}
              style={{
                border: 0,
                background: timeFilter === item ? "#F33431" : "transparent",
                color: timeFilter === item ? "#ffffff" : "#475569",
                fontWeight: timeFilter === item ? 700 : 600,
                padding: "6px 16px",
                borderRadius: "16px",
                fontSize: "12px",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* 4 Top KPI Metric Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        {/* Card 1 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <ArrowUpRight size={16} style={{ position: "absolute", top: "20px", right: "20px", color: "#94a3b8" }} />
          <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center", marginBottom: "12px" }}>
            <Calendar size={16} />
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px", display: "block" }}>JOBS SCHEDULED TODAY</small>
          <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>312</div>
          <small style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", display: "block" }}>+22 vs yesterday</small>
        </div>

        {/* Card 2 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <ArrowUpRight size={16} style={{ position: "absolute", top: "20px", right: "20px", color: "#94a3b8" }} />
          <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center", marginBottom: "12px" }}>
            <Gauge size={16} />
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px", display: "block" }}>ON-TIME COMPLETION</small>
          <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>91%</div>
          <small style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", display: "block" }}>+3.2% this week</small>
        </div>

        {/* Card 3 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <ArrowUpRight size={16} style={{ position: "absolute", top: "20px", right: "20px", color: "#94a3b8" }} />
          <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center", marginBottom: "12px" }}>
            <FileText size={16} />
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px", display: "block" }}>POD COMPLIANCE</small>
          <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>97%</div>
          <small style={{ fontSize: "11px", color: "#64748b", marginTop: "4px", display: "block" }}>+1.1% this week</small>
        </div>

        {/* Card 4 - Red Warning Card */}
        <div style={{ background: "#fff0f0", border: "1px solid #ffe4e4", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <ArrowUpRight size={16} style={{ position: "absolute", top: "20px", right: "20px", color: "#ef4444" }} />
          <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#ef4444", color: "#ffffff", display: "grid", placeItems: "center", marginBottom: "12px" }}>
            <Clock size={16} />
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#ef4444", letterSpacing: "0.5px", display: "block" }}>UNASSIGNED JOBS</small>
          <div style={{ fontSize: "28px", fontWeight: 800, color: "#991b1b", marginTop: "4px" }}>14</div>
          <small style={{ fontSize: "11px", color: "#ef4444", fontWeight: 600, marginTop: "4px", display: "block" }}>Action required</small>
        </div>
      </div>

      {/* Middle Row: Jobs by Status & Jobs by Region */}
      <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "20px" }}>
        {/* Left Box: Jobs by Status */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Jobs by Status</h3>
            <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Live distribution of active jobs</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              { label: "In Progress", count: "118", width: "70%", color: "#ef4444" },
              { label: "On Board for Delivery", count: "36", width: "25%", color: "#ef4444" },
              { label: "Completed", count: "142", width: "85%", color: "#ef4444" },
              { label: "Failed Delivery", count: "9", width: "8%", color: "#fca5a5" },
              { label: "Rescheduled / Disputed", count: "7", width: "6%", color: "#fca5a5" },
            ].map(({ label, count, width, color }) => (
              <div key={label} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#334155", fontWeight: 600 }}>
                  <span>{label}</span>
                  <b>{count}</b>
                </div>
                <div style={{ height: "6px", background: "#f8fafc", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width, background: color, borderRadius: "3px" }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Box: Jobs by Region */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Jobs by Region</h3>
            <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Regional distribution</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {[
              { region: "VIC", count: "124" },
              { region: "NSW", count: "98" },
              { region: "WA", count: "52" },
              { region: "QLD", count: "38" },
            ].map(({ region, count }) => (
              <div key={region} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fafbfc", border: "1px solid #f1f5f9", padding: "10px 14px", borderRadius: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
                    <MapPin size={13} />
                  </div>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>{region}</b>
                </div>
                <b style={{ fontSize: "14px", color: "#0f172a" }}>{count}</b>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Open Issues & Active Drivers */}
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "20px" }}>
        {/* Open Issues by Severity */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Open Issues by Severity</h3>
            <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Current operational risks</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { tag: "HIGH", tagBg: "#ef4444", tagColor: "#fff", label: "Damage / Payment Issue", count: "5" },
              { tag: "MEDIUM", tagBg: "#fff5f5", tagColor: "#ef4444", label: "Delay", count: "11" },
              { tag: "LOW", tagBg: "#fff5f5", tagColor: "#ef4444", label: "Minor Note", count: "8" },
            ].map(({ tag, tagBg, tagColor, label, count }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fafbfc", border: "1px solid #f1f5f9", padding: "10px 14px", borderRadius: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ background: tagBg, color: tagColor, border: tagColor === "#fff" ? 0 : "1px solid #ffe4e4", fontSize: "10px", fontWeight: 800, padding: "2px 8px", borderRadius: "10px" }}>
                    {tag}
                  </span>
                  <span style={{ fontSize: "12.5px", fontWeight: 600, color: "#334155" }}>{label}</span>
                </div>
                <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#fff0f0", color: "#ef4444", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Active Drivers on Road (1:1 Matching User Screenshot) */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Active Drivers on Road</h3>
            <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Live field activity</p>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {[
              { region: "VIC", count: "22" },
              { region: "NSW", count: "18" },
              { region: "WA", count: "9" },
              { region: "QLD", count: "7" },
            ].map(({ region, count }) => (
              <div key={region} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "#fafbfc", border: "1px solid #f1f5f9", padding: "10px 14px", borderRadius: "12px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <div style={{ position: "relative", width: "28px", height: "28px", borderRadius: "50%", background: "#fff5f5", color: "#F33431", display: "grid", placeItems: "center" }}>
                    <Truck size={13} />
                    <span style={{ position: "absolute", top: "-1px", right: "-1px", width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", border: "1.5px solid #fff" }} />
                  </div>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>{region}</b>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} />
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>{count}</b>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>active</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Collection Status Full-Width Card (1:1 Matching 2nd User Screenshot) */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>Payment Collection Status</h3>
            <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Today&apos;s completed jobs</p>
          </div>

          <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "30px", padding: "3px 4px", display: "flex", alignItems: "center", gap: "2px", fontSize: "11px" }}>
            <span style={{ background: "#F33431", color: "#fff", fontWeight: 700, padding: "4px 12px", borderRadius: "16px", cursor: "pointer" }}>Day</span>
            <span style={{ color: "#64748b", fontWeight: 600, padding: "4px 10px", borderRadius: "16px", cursor: "pointer" }}>Week</span>
            <span style={{ color: "#64748b", fontWeight: 600, padding: "4px 10px", borderRadius: "16px", cursor: "pointer" }}>Month</span>
          </div>
        </div>

        {/* Table Headers */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", fontSize: "10.5px", fontWeight: 700, color: "#64748b", letterSpacing: "0.5px", borderBottom: "1px solid #f1f5f9", paddingBottom: "8px" }}>
          <span>METHOD</span>
          <span style={{ textAlign: "center" }}>COLLECTED</span>
          <span style={{ textAlign: "center" }}>PENDING</span>
          <span style={{ textAlign: "right" }}>VALUE PENDING</span>
        </div>

        {/* Table Rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {[
            { method: "Credit Card", Icon: CreditCard, collected: "88", pending: "3", value: "$612" },
            { method: "Cash (COD)", Icon: Banknote, collected: "31", pending: "6", value: "$1,340" },
            { method: "Credit Invoice", Icon: FileText, collected: "23", pending: "0", value: "$0" },
          ].map(({ method, Icon, collected, pending, value }) => (
            <div key={method} style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", alignItems: "center", padding: "4px 0" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fff5f5", color: "#F33431", display: "grid", placeItems: "center" }}>
                  <Icon size={13} />
                </div>
                <b style={{ fontSize: "13px", color: "#0f172a" }}>{method}</b>
              </div>
              <b style={{ textAlign: "center", fontSize: "13px", color: "#0f172a" }}>{collected}</b>
              <span style={{ textAlign: "center", fontSize: "13px", color: "#475569" }}>{pending}</span>
              <b style={{ textAlign: "right", fontSize: "13px", color: "#F33431" }}>{value}</b>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}/* JOB DETAIL VIEW (Pictures 2-5 Match 1:1 Pixel-Perfect) */
function JobDetailView({ jobId, onBack }: { jobId: string; onBack: () => void }) {
  const [commentText, setCommentText] = useState("");

  return (
    <main className="pb-page" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px", background: "#f8fafc", minHeight: "100vh" }}>
      {/* Top Header / Breadcrumb / Actions Bar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <button
            type="button"
            onClick={onBack}
            style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", width: "32px", height: "32px", display: "grid", placeItems: "center", cursor: "pointer", color: "#334155" }}
          >
            <ArrowLeft size={16} />
          </button>
          <div>
            <div style={{ fontSize: "11px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px" }}>
              <span>Operation Module</span> &gt; <span style={{ cursor: "pointer" }} onClick={onBack}>New Jobs</span> &gt; <b style={{ color: "#0f172a" }}>Job Detail</b>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "2px" }}>
              <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#0f172a" }}>{jobId || "#JOB-104824"}</h2>
              <span style={{ background: "#eff6ff", color: "#2563eb", fontSize: "10px", fontWeight: 800, padding: "2px 8px", borderRadius: "6px" }}>SCHEDULED</span>
              <span style={{ background: "#fef2f2", color: "#ef4444", fontSize: "10px", fontWeight: 800, padding: "2px 8px", borderRadius: "6px" }}>URGENT</span>
              <span style={{ fontSize: "11px", color: "#64748b" }}>- Thu, 30 Jul 2026</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          <button type="button" onClick={onBack} style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#334155", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Save size={13} color="#475569" /> Save
          </button>
          <button type="button" style={{ border: "1.5px solid #d97706", background: "#fffbeb", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#d97706", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Send size={13} color="#d97706" /> Release Job
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#334155", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <FileText size={13} color="#475569" /> Generate Invoice
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#334155", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Copy size={13} color="#475569" /> Multiple Invoice
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#334155", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Eye size={13} color="#475569" /> View Invoice
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", padding: "6px 12px", fontSize: "11px", color: "#334155", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Mail size={13} color="#475569" /> Send Email
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "8px", width: "32px", height: "32px", display: "grid", placeItems: "center", cursor: "pointer", color: "#64748b" }}>
            <MoreHorizontal size={16} />
          </button>
        </div>
      </div>

      {/* Main Grid Content (Left 65% + Right 35%) */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "16px" }}>
        {/* LEFT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Customer Header Card (Exact Picture Match with Title & Links) */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#ef4444", fontSize: "12px", fontWeight: 800 }}>
                <User size={15} color="#ef4444" /> CUSTOMER SUMMARY
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "3px 8px", fontSize: "10.5px", color: "#64748b", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                  <Phone size={11} color="#64748b" /> Call
                </button>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "6px", padding: "3px 8px", fontSize: "10.5px", color: "#64748b", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                  <Mail size={11} color="#64748b" /> Email
                </button>
                <span style={{ color: "#ef4444", fontSize: "11px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "2px" }}>
                  View Details <ChevronRight size={13} color="#ef4444" />
                </span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div style={{ width: "42px", height: "42px", borderRadius: "10px", background: "#2563eb", color: "#ffffff", fontSize: "16px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                  JC
                </div>
                <div>
                  <small style={{ color: "#94a3b8", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>NAME</small>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <b style={{ fontSize: "14px", color: "#0f172a" }}>John Carter</b>
                    <span style={{ background: "#f1f5f9", color: "#64748b", fontSize: "9.5px", fontWeight: 700, padding: "1px 6px", borderRadius: "4px" }}>VIP • Since 2022</span>
                  </div>
                </div>
              </div>

              <div>
                <small style={{ color: "#94a3b8", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>MOBILE</small>
                <b style={{ display: "block", fontSize: "12px", color: "#0f172a" }}>+1 555 0142</b>
                <span style={{ fontSize: "9.5px", color: "#94a3b8" }}>Preferred contact</span>
              </div>

              <div>
                <small style={{ color: "#94a3b8", fontSize: "9.5px", fontWeight: 700, textTransform: "uppercase" }}>EMAIL</small>
                <b style={{ display: "block", fontSize: "12px", color: "#0f172a" }}>john.carter@email.com</b>
                <span style={{ fontSize: "9.5px", color: "#94a3b8" }}>Alpha Logistics</span>
              </div>
            </div>
          </section>

          {/* PICKUP & DELIVERY Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#ef4444", fontSize: "12px", fontWeight: 800 }}>
              <MapPin size={15} color="#ef4444" /> PICKUP & DELIVERY
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              {/* Pickup Box */}
              <div style={{ background: "#f0f9ff", border: "1px solid #bae6fd", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#0284c7", fontSize: "11px", fontWeight: 800, display: "flex", alignItems: "center", gap: "4px" }}>
                    <MapPin size={13} color="#0284c7" /> PICKUP
                  </span>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#0284c7", fontSize: "10.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}>
                    <Edit3 size={11} color="#0284c7" /> Edit
                  </button>
                </div>
                <b style={{ fontSize: "12px", color: "#0f172a" }}>221B Baker Street</b>
                <span style={{ fontSize: "10.5px", color: "#64748b" }}>London, NW1 6XE · Floor 3, Apt 3B</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px", borderTop: "1px solid #e0f2fe", fontSize: "10px", color: "#64748b" }}>
                  <span>Contact: <b>John Carter</b></span>
                  <span>Phone: <b>+1 555 0142</b></span>
                </div>
                <span style={{ fontSize: "10px", color: "#ef4444", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                  <Calendar size={12} color="#ef4444" /> Scheduled: 30 Jul · 10:00 AM
                </span>
              </div>

              {/* Delivery Box */}
              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "12px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#16a34a", fontSize: "11px", fontWeight: 800, display: "flex", alignItems: "center", gap: "4px" }}>
                    <Navigation size={13} color="#16a34a" /> DELIVERY
                  </span>
                  <button type="button" style={{ border: 0, background: "transparent", color: "#16a34a", fontSize: "10.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}>
                    <Edit3 size={11} color="#16a34a" /> Edit
                  </button>
                </div>
                <b style={{ fontSize: "12px", color: "#0f172a" }}>14 Rose Avenue</b>
                <span style={{ fontSize: "10.5px", color: "#64748b" }}>Manchester, M1 4GH · Ground Floor</span>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px", borderTop: "1px solid #dcfce7", fontSize: "10px", color: "#64748b" }}>
                  <span>Contact: <b>John Carter</b></span>
                  <span>Phone: <b>+1 555 0142</b></span>
                </div>
                <span style={{ fontSize: "10px", color: "#ef4444", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                  <Calendar size={12} color="#ef4444" /> Scheduled: 30 Jul · 02:00 PM
                </span>
              </div>
            </div>
          </section>

          {/* BOOKING DETAILS Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "14px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <Calendar size={15} color="#ef4444" /> BOOKING DETAILS
              </span>
              <button type="button" style={{ border: 0, background: "transparent", color: "#ef4444", fontSize: "11px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}>
                <Edit3 size={11} color="#ef4444" /> Edit
              </button>
            </div>

            {/* Booking Information Sub-section */}
            <div>
              <h4 style={{ margin: "0 0 8px", fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase" }}>BOOKING INFORMATION</h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
                {[
                  { label: "JOB DATE", val: "30 Jul 2026" },
                  { label: "BOOKING DATE", val: "28 Jul 2026" },
                  { label: "PRICE TYPE", val: "Hourly" },
                  { label: "RING TIME", val: "10:00" },
                  { label: "RING TIME END", val: "12:00" },
                  { label: "TRAVEL TIME", val: "45 min" },
                  { label: "EST. DURATION", val: "3h 20m" },
                  { label: "MIN. BOOKING", val: "2 hours" },
                  { label: "HELPERS", val: "2" },
                  { label: "MOVE TYPE", val: "Residential" },
                  { label: "CUSTOMER REF", val: "AL-7721" },
                  { label: "INTERNAL REF", val: "INT-0091" },
                ].map((item) => (
                  <div key={item.label} style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px" }}>
                    <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700, display: "block" }}>{item.label}</small>
                    <b style={{ color: "#0f172a", fontSize: "11px" }}>{item.val}</b>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Sub-section */}
            <div>
              <h4 style={{ margin: "0 0 8px", fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase" }}>PRICING</h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px" }}>
                {[
                  { label: "PAYMENT METHOD", val: "Card", color: "#0f172a" },
                  { label: "PRICE / HOUR", val: "£85.00", color: "#0f172a" },
                  { label: "ORIGINAL PRICE", val: "£320.00", color: "#0f172a" },
                  { label: "JOB PRICE", val: "£295.00", color: "#ef4444" },
                  { label: "FUEL CHARGE", val: "£25.00", color: "#0f172a" },
                  { label: "RUBBISH FEE", val: "£0.00", color: "#0f172a" },
                  { label: "DISCOUNT", val: "-£25.00", color: "#16a34a" },
                  { label: "OVERRIDE REASON", val: "VIP discount", color: "#0f172a" },
                ].map((item) => (
                  <div key={item.label} style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px" }}>
                    <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700, display: "block" }}>{item.label}</small>
                    <b style={{ color: item.color, fontSize: "11px" }}>{item.val}</b>
                  </div>
                ))}
              </div>
            </div>

            {/* Scheduling Sub-section */}
            <div>
              <h4 style={{ margin: "0 0 8px", fontSize: "10px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase" }}>SCHEDULING</h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {[
                  { label: "DELIVERY TIME", val: "02:00 PM" },
                  { label: "TIME WINDOW", val: "10:00 - 12:00" },
                  { label: "EST. COMPLETION", val: "01:20 PM" },
                ].map((item) => (
                  <div key={item.label} style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px" }}>
                    <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700, display: "block" }}>{item.label}</small>
                    <b style={{ color: "#0f172a", fontSize: "11px" }}>{item.val}</b>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SERVICES Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <Package size={15} color="#ef4444" /> SERVICES
              </span>
              <span style={{ fontSize: "10px", color: "#64748b", background: "#f1f5f9", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>5 selected</span>
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {["Packing", "Insurance", "Disassembly", "Storage", "Pre Call"].map((s) => (
                <span key={s} style={{ background: "#ef4444", color: "#ffffff", fontSize: "10.5px", fontWeight: 700, padding: "5px 12px", borderRadius: "8px" }}>
                  {s}
                </span>
              ))}
              {["Assembly", "Unwrap", "Rubbish Removal", "Upstairs Fee"].map((s) => (
                <span key={s} style={{ border: "1px solid #cbd5e1", background: "#ffffff", color: "#64748b", fontSize: "10.5px", fontWeight: 600, padding: "5px 12px", borderRadius: "8px" }}>
                  {s}
                </span>
              ))}
            </div>
          </section>

          {/* COMMENTS TIMELINE Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <MessageSquare size={15} color="#ef4444" /> COMMENTS TIMELINE
              </span>
              <div style={{ display: "flex", gap: "8px", fontSize: "10px", color: "#64748b" }}>
                <span style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}><Paperclip size={11} color="#64748b" /> Attach</span>
                <span style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}><Tag size={11} color="#64748b" /> Mention</span>
                <span style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}><Pin size={11} color="#64748b" /> Pin</span>
              </div>
            </div>

            {/* Comments List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#ef4444", color: "#fff", fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>SM</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <b style={{ fontSize: "11px", color: "#0f172a" }}>Sarah Mitchell</b>
                    <span style={{ background: "#eff6ff", color: "#2563eb", fontSize: "8.5px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px" }}>Dispatcher</span>
                    <span style={{ color: "#94a3b8", fontSize: "9.5px" }}>• 2 hours ago</span>
                    <span style={{ background: "#fffbeb", color: "#d97706", fontSize: "8.5px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px", marginLeft: "auto", display: "flex", alignItems: "center", gap: "2px" }}><Pin size={10} color="#d97706" /> Pinned</span>
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#334155" }}>Customer requested early pickup if possible. Please prioritise assignment — VIP client.</p>
                </div>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#2563eb", color: "#fff", fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>JC</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <b style={{ fontSize: "11px", color: "#0f172a" }}>John Carter</b>
                    <span style={{ background: "#f0fdf4", color: "#16a34a", fontSize: "8.5px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px" }}>Customer</span>
                    <span style={{ color: "#94a3b8", fontSize: "9.5px" }}>• 3 hours ago</span>
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#334155" }}>Please handle the antique vase with extra care — fragile item in the living room.</p>
                </div>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#334155", color: "#fff", fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>MT</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <b style={{ fontSize: "11px", color: "#0f172a" }}>Mike Thompson</b>
                    <span style={{ background: "#f3e8ff", color: "#9333ea", fontSize: "8.5px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px" }}>Driver</span>
                    <span style={{ color: "#94a3b8", fontSize: "9.5px" }}>• 4 hours ago</span>
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#334155" }}>Confirmed route — estimated 45 min travel. Will call 30 min before arrival.</p>
                </div>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px", display: "flex", gap: "10px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#64748b", color: "#fff", fontSize: "9.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                  <RotateCw size={12} color="#ffffff" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <b style={{ fontSize: "11px", color: "#0f172a" }}>System</b>
                    <span style={{ background: "#f1f5f9", color: "#64748b", fontSize: "8.5px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px" }}>Auto</span>
                    <span style={{ color: "#94a3b8", fontSize: "9.5px" }}>• 5 hours ago</span>
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "11px", color: "#334155" }}>Job created and added to the dispatch queue.</p>
                </div>
              </div>
            </div>

            {/* Comment Input */}
            <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "6px", background: "#ef4444", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>SM</div>
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: "6px" }}>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment... (⌘+Enter to post)"
                  style={{ width: "100%", height: "60px", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "8px", fontSize: "11px", outline: "none", resize: "none" }}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", gap: "8px", color: "#94a3b8" }}>
                    <Paperclip size={13} color="#94a3b8" style={{ cursor: "pointer" }} />
                    <ImageIcon size={13} color="#94a3b8" style={{ cursor: "pointer" }} />
                    <Tag size={13} color="#94a3b8" style={{ cursor: "pointer" }} />
                  </div>
                  <button type="button" style={{ border: 0, background: "#ef4444", color: "#fff", borderRadius: "6px", padding: "5px 14px", fontSize: "11px", fontWeight: 800, cursor: "pointer" }}>
                    Post Comment
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* JOB TIMELINE Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <Activity size={15} color="#ef4444" /> JOB TIMELINE
              </span>
              <span style={{ fontSize: "10px", color: "#64748b", background: "#f1f5f9", padding: "2px 8px", borderRadius: "6px", fontWeight: 700 }}>3 of 11 events</span>
            </div>

            {/* Stages Bar */}
            <div style={{ display: "flex", borderBottom: "2px solid #f1f5f9", paddingBottom: "6px", fontSize: "10px", color: "#94a3b8", fontWeight: 700, justifyContent: "space-between" }}>
              <span style={{ color: "#ef4444", borderBottom: "2px solid #ef4444", marginBottom: "-8px", paddingBottom: "6px" }}>Booking</span>
              <span>Assignment</span>
              <span>In Transit</span>
              <span>Pickup</span>
              <span>Delivery</span>
              <span>Complete</span>
            </div>

            {/* Events Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "4px" }}>
              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={16} color="#16a34a" />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#0f172a" }}>Booking Confirmed</b>
                  <small style={{ color: "#64748b", fontSize: "9px" }}>28 Jul · 09:14 · System</small>
                </div>
              </div>

              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={16} color="#16a34a" />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#0f172a" }}>Job Created</b>
                  <small style={{ color: "#64748b", fontSize: "9px" }}>28 Jul · 09:15 · Sarah M.</small>
                </div>
              </div>

              <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={16} color="#16a34a" />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#0f172a" }}>Customer Updated</b>
                  <small style={{ color: "#64748b", fontSize: "9px" }}>29 Jul · 11:02 · John C.</small>
                </div>
              </div>

              <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "8px" }}>
                <RotateCw size={16} color="#d97706" />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#d97706" }}>Driver Assignment</b>
                  <small style={{ color: "#d97706", fontSize: "9px" }}>Pending — action required</small>
                </div>
              </div>

              {["Vehicle Assigned", "Job Released", "Driver Started Job", "Arrived at Pickup", "Pickup Completed", "Arrived at Delivery", "Delivery Completed", "Invoice Generated"].map((evt) => (
                <div key={evt} style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", gap: "8px", opacity: 0.6 }}>
                  <div style={{ width: "16px", height: "16px", borderRadius: "50%", border: "1px solid #cbd5e1", display: "grid", placeItems: "center" }} />
                  <div>
                    <b style={{ display: "block", fontSize: "10.5px", color: "#64748b" }}>{evt}</b>
                    <small style={{ color: "#94a3b8", fontSize: "8.5px" }}>Waiting</small>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SYSTEM ACTIVITY LOG Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <History size={15} color="#ef4444" /> SYSTEM ACTIVITY LOG
              </span>
              <button type="button" style={{ border: 0, background: "transparent", color: "#ef4444", fontSize: "10.5px", fontWeight: 700, cursor: "pointer" }}>
                View All
              </button>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <User size={14} color="#3b82f6" />
                  <div>
                    <span style={{ fontSize: "11px", color: "#0f172a" }}><b>Sarah Mitchell</b> updated Customer Info</span>
                    <small style={{ display: "block", color: "#94a3b8", fontSize: "9px" }}>Today · 10:42 AM</small>
                  </div>
                </div>
                <span style={{ fontSize: "10px", color: "#64748b", fontFamily: "monospace" }}>+1 555 0142</span>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <RotateCw size={14} color="#8b5cf6" />
                  <div>
                    <span style={{ fontSize: "11px", color: "#0f172a" }}><b>System</b> changed Status</span>
                    <small style={{ display: "block", color: "#94a3b8", fontSize: "9px" }}>Today · 09:15 AM</small>
                  </div>
                </div>
                <span style={{ fontSize: "10px", color: "#d97706", fontWeight: 700 }}>Unassigned</span>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <span style={{ color: "#16a34a", fontWeight: 800 }}>£</span>
                  <div>
                    <span style={{ fontSize: "11px", color: "#0f172a" }}><b>Sarah Mitchell</b> added Payment</span>
                    <small style={{ display: "block", color: "#94a3b8", fontSize: "9px" }}>Yesterday · 04:22 PM</small>
                  </div>
                </div>
                <span style={{ fontSize: "10px", color: "#16a34a", fontWeight: 700 }}>£295.00</span>
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "8px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <FileText size={14} color="#f59e0b" />
                  <div>
                    <span style={{ fontSize: "11px", color: "#0f172a" }}><b>System</b> generated Invoice #INV-8821</span>
                    <small style={{ display: "block", color: "#94a3b8", fontSize: "9px" }}>28 Jul · 03:16 AM</small>
                  </div>
                </div>
                <span style={{ fontSize: "10px", color: "#2563eb", fontWeight: 700 }}>Created</span>
              </div>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* ASSIGNMENT SUMMARY Card (Exact Match with Red Save Button) */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <UserCheck size={15} color="#ef4444" /> ASSIGNMENT
              </span>
              <button type="button" onClick={onBack} style={{ border: 0, background: "#ef4444", color: "#ffffff", borderRadius: "6px", padding: "4px 12px", fontSize: "11px", fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", boxShadow: "0 2px 4px rgba(239,68,68,0.2)" }}>
                <Save size={12} color="#ffffff" /> Save
              </button>
            </div>

            <div style={{ border: "2px dashed #fde68a", background: "#fffbeb", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <User size={15} color="#d97706" />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#0f172a" }}>Driver</b>
                  <span style={{ fontSize: "10px", color: "#94a3b8" }}>Not assigned</span>
                </div>
              </div>
              <span style={{ border: "1px solid #fde68a", color: "#d97706", fontSize: "9px", fontWeight: 800, padding: "2px 6px", borderRadius: "4px" }}>REQUIRED</span>
            </div>

            <div style={{ border: "2px dashed #fde68a", background: "#fffbeb", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Truck size={15} color="#d97706" />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#0f172a" }}>Vehicle</b>
                  <span style={{ fontSize: "10px", color: "#94a3b8" }}>Not assigned</span>
                </div>
              </div>
              <span style={{ border: "1px solid #fde68a", color: "#d97706", fontSize: "9px", fontWeight: 800, padding: "2px 6px", borderRadius: "4px" }}>REQUIRED</span>
            </div>

            <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px", display: "flex", alignItems: "center", gap: "8px" }}>
              <UsersRound size={15} color="#64748b" />
              <div>
                <b style={{ display: "block", fontSize: "11px", color: "#0f172a" }}>Helpers</b>
                <span style={{ fontSize: "10px", color: "#64748b" }}>0 of 2 assigned</span>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "6px", paddingTop: "6px", borderTop: "1px solid #f1f5f9", fontSize: "11px" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Duration</span>
                <b style={{ color: "#0f172a" }}>3h 20m</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Salary</span>
                <b style={{ color: "#94a3b8" }}>—</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Settlement</span>
                <b style={{ color: "#94a3b8" }}>—</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Capacity</span>
                <b style={{ color: "#94a3b8" }}>— / — CBM</b>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "#64748b" }}>Shift</span>
                <b style={{ color: "#94a3b8" }}>—</b>
              </div>
            </div>
          </section>

          {/* PAYMENT Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <CreditCard size={15} color="#ef4444" /> PAYMENT
              </span>
              <span style={{ background: "#dcfce7", color: "#16a34a", fontSize: "9.5px", fontWeight: 800, padding: "2px 8px", borderRadius: "6px" }}>PAID</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "10.5px" }}>
              <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700 }}>CHARGES</small>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Labour</span><b>£272.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Fuel</span><b>£25.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Toll Charges</span><b>£8.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Other Charges</span><b>£15.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a" }}><span>Discount</span><b>-£25.00</b></div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "10.5px", paddingTop: "6px", borderTop: "1px solid #f1f5f9" }}>
              <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700 }}>PAYMENTS</small>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Cash</span><b>£0.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Card</span><b>£295.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Credit Account</span><b>£0.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Transfer to Driver</span><b>£0.00</b></div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "11px", paddingTop: "6px", borderTop: "1px solid #f1f5f9" }}>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Job Total</span><b>£295.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between", color: "#16a34a" }}><span>Paid Amount</span><b>£295.00</b></div>
              <div style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Outstanding</span><b>£0.00</b></div>
            </div>
          </section>

          {/* ATTACHMENTS Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <Paperclip size={15} color="#ef4444" /> ATTACHMENTS
              </span>
              <button type="button" style={{ border: 0, background: "transparent", color: "#ef4444", fontSize: "10.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "3px" }}>
                <Upload size={12} color="#ef4444" /> Upload
              </button>
            </div>

            <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700 }}>CUSTOMER IMAGES (2)</small>
            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ width: "64px", height: "64px", borderRadius: "8px", background: "#eff6ff", border: "1px solid #bfdbfe", display: "grid", placeItems: "center", color: "#2563eb" }}>
                <ImageIcon size={20} />
              </div>
              <div style={{ width: "64px", height: "64px", borderRadius: "8px", background: "#f0fdf4", border: "1px solid #bbf7d0", display: "grid", placeItems: "center", color: "#16a34a" }}>
                <ImageIcon size={20} />
              </div>
              <div style={{ width: "64px", height: "64px", borderRadius: "8px", border: "2px dashed #cbd5e1", display: "grid", placeItems: "center", color: "#94a3b8", cursor: "pointer" }}>
                <Plus size={18} />
              </div>
            </div>

            <small style={{ color: "#94a3b8", fontSize: "9px", fontWeight: 700, marginTop: "4px" }}>DOCUMENTS</small>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "6px 8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <FileText size={14} color="#ef4444" />
                  <div>
                    <b style={{ display: "block", fontSize: "10.5px", color: "#0f172a" }}>waiver_form.pdf</b>
                    <small style={{ color: "#94a3b8", fontSize: "8.5px" }}>Waiver · 246 KB · Sarah M.</small>
                  </div>
                </div>
                <Download size={13} color="#64748b" style={{ cursor: "pointer" }} />
              </div>

              <div style={{ background: "#f8fafc", border: "1px solid #f1f5f9", borderRadius: "8px", padding: "6px 8px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <FileText size={14} color="#2563eb" />
                  <div>
                    <b style={{ display: "block", fontSize: "10.5px", color: "#0f172a" }}>inventory_sheet.xlsx</b>
                    <small style={{ color: "#94a3b8", fontSize: "8.5px" }}>Inventory · 124 KB · John C.</small>
                  </div>
                </div>
                <Download size={13} color="#64748b" style={{ cursor: "pointer" }} />
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", paddingTop: "4px", fontSize: "9.5px" }}>
              <div style={{ background: "#f8fafc", padding: "6px", borderRadius: "6px", textAlign: "center" }}><span style={{ color: "#94a3b8" }}>PICKUP IMAGES</span><b style={{ display: "block", color: "#64748b" }}>Pending</b></div>
              <div style={{ background: "#f8fafc", padding: "6px", borderRadius: "6px", textAlign: "center" }}><span style={{ color: "#94a3b8" }}>DELIVERY IMAGES</span><b style={{ display: "block", color: "#64748b" }}>Pending</b></div>
            </div>
          </section>

          {/* SIGNATURE Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
                <PenTool size={15} color="#ef4444" /> SIGNATURE
              </span>
              <div style={{ display: "flex", gap: "6px", color: "#64748b" }}>
                <RotateCw size={12} style={{ cursor: "pointer" }} />
                <Maximize2 size={12} style={{ cursor: "pointer" }} />
                <Download size={12} style={{ cursor: "pointer" }} />
              </div>
            </div>

            <div style={{ border: "1.5px dashed #cbd5e1", background: "#f8fafc", borderRadius: "10px", height: "80px", display: "grid", placeItems: "center", color: "#94a3b8", fontSize: "10.5px" }}>
              <div style={{ textAlign: "center" }}>
                <PenTool size={18} style={{ margin: "0 auto 4px", display: "block" }} />
                <span>Signature captured on job completion</span>
              </div>
            </div>
          </section>

          {/* RATING & FEEDBACK Card */}
          <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "16px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <span style={{ color: "#ef4444", fontSize: "12px", fontWeight: 800, display: "flex", alignItems: "center", gap: "6px" }}>
              <Star size={15} color="#ef4444" /> RATING & FEEDBACK
            </span>

            <div style={{ textAlign: "center", padding: "10px 0" }}>
              <div style={{ display: "flex", justifyContent: "center", gap: "4px", color: "#e2e8f0" }}>
                {[1, 2, 3, 4, 5].map((st) => (
                  <Star key={st} size={18} />
                ))}
              </div>
              <small style={{ color: "#94a3b8", fontSize: "10px", marginTop: "4px", display: "block" }}>Rating available after job completion</small>
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: "6px", borderTop: "1px solid #f1f5f9", fontSize: "10px" }}>
              <div><span style={{ color: "#94a3b8" }}>RECOMMENDED</span><b style={{ display: "block", color: "#64748b" }}>—</b></div>
              <div><span style={{ color: "#94a3b8" }}>WOULD USE AGAIN</span><b style={{ display: "block", color: "#64748b" }}>—</b></div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

{/* SCREEN 2: JOBS LIST TAB */}
function JobListTab() {
  const [jobSubTab, setJobSubTab] = useState<"new" | "assigned">("new");
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  if (selectedJobId) {
    return <JobDetailView jobId={selectedJobId} onBack={() => setSelectedJobId(null)} />;
  }

  const newJobsData = [
    { id: "#JOB-2481", time: "30 Jul · 08:14", cust: "John Carter", phone: "+1 555 0142", init: "JC", bg: "#3b82f6", pickup: "221B Baker St", pickSub: "London · NW1", del: "14 Rose Ave", delSub: "Manchester · M1", type: "Residential", cbm: "12.4", weight: "820 kg", priority: "High", pBg: "#fff5f5", pColor: "#ef4444", biz: "Alpha Logistics", zone: "Zone A", status: "Unassigned" },
    { id: "#JOB-2480", time: "30 Jul · 07:52", cust: "Maria Lopez", phone: "+1 555 0198", init: "ML", bg: "#ec4899", pickup: "88 Park Lane", pickSub: "London · W1K", del: "12 Elm Road", delSub: "Birmingham · B1", type: "Office", cbm: "28.7", weight: "1,450 kg", priority: "Urgent", pBg: "#fef2f2", pColor: "#dc2626", biz: "Beta Movers", zone: "Zone B", status: "Unassigned" },
    { id: "#JOB-2479", time: "30 Jul · 07:30", cust: "Ahmed Khan", phone: "+1 555 0177", init: "AK", bg: "#10b981", pickup: "5 Kingsway", pickSub: "London · WC2B", del: "9 Oak Street", delSub: "Leeds · LS1", type: "Commercial", cbm: "6.2", weight: "340 kg", priority: "Medium", pBg: "#fffbeb", pColor: "#d97706", biz: "Alpha Logistics", zone: "Zone A", status: "Unassigned" },
    { id: "#JOB-2478", time: "30 Jul · 07:05", cust: "Sophie Patel", phone: "+1 555 0133", init: "SP", bg: "#8b5cf6", pickup: "17 River Rd", pickSub: "Bristol · BS1", del: "4 Hill Crescent", delSub: "Bath · BA1", type: "Residential", cbm: "4.8", weight: "210 kg", priority: "Low", pBg: "#f0fdf4", pColor: "#16a34a", biz: "Gamma Relocations", zone: "Zone C", status: "Unassigned" },
    { id: "#JOB-2477", time: "30 Jul · 06:48", cust: "David Wilson", phone: "+1 555 0166", init: "DW", bg: "#f59e0b", pickup: "33 High Street", pickSub: "Oxford · OX1", del: "77 Station Rd", delSub: "Cambridge · CB1", type: "Office", cbm: "18.5", weight: "960 kg", priority: "High", pBg: "#fff5f5", pColor: "#ef4444", biz: "Beta Movers", zone: "Zone B", status: "Unassigned" },
  ];

  const assignedJobsData = [
    {
      id: "#JOB-2465",
      time: "08:00",
      cust: "Emma Roberts",
      custInit: "EM",
      custBg: "#2563eb",
      pickup: "221B Baker St",
      del: "14 Rose Ave",
      driver: "Mike Thompson",
      driverInit: "MT",
      driverBg: "#334155",
      vehicle: "UK-24-AB-1122",
      helpers: [
        { init: "AL", bg: "#ec4899" },
        { init: "BN", bg: "#10b981" },
      ],
      duration: "3h 20m",
      cbm: "12.4",
      status: "In Transit",
      statusBg: "#eff6ff",
      statusColor: "#2563eb",
    },
    {
      id: "#JOB-2462",
      time: "09:30",
      cust: "Robert Harris",
      custInit: "RH",
      custBg: "#f59e0b",
      pickup: "88 Park Lane",
      del: "12 Elm Road",
      driver: "James Carter",
      driverInit: "JC",
      driverBg: "#334155",
      vehicle: "UK-24-CD-3344",
      helpers: [{ init: "KP", bg: "#8b5cf6" }],
      duration: "2h 45m",
      cbm: "28.7",
      status: "On Site",
      statusBg: "#f3e8ff",
      statusColor: "#9333ea",
    },
    {
      id: "#JOB-2458",
      time: "10:15",
      cust: "Laura Thompson",
      custInit: "LT",
      custBg: "#10b981",
      pickup: "5 Kingsway",
      del: "9 Oak Street",
      driver: "Peter Davies",
      driverInit: "PD",
      driverBg: "#334155",
      vehicle: "UK-24-EF-5566",
      helpers: [
        { init: "SN", bg: "#3b82f6" },
        { init: "TK", bg: "#ec4899" },
        { init: "+2", bg: "#64748b" },
      ],
      duration: "4h 10m",
      cbm: "34.2",
      status: "Scheduled",
      statusBg: "#f1f5f9",
      statusColor: "#475569",
    },
    {
      id: "#JOB-2455",
      time: "07:45",
      cust: "Grace Mitchell",
      custInit: "GM",
      custBg: "#ec4899",
      pickup: "17 River Rd",
      del: "4 Hill Crescent",
      driver: "Simon Walker",
      driverInit: "SW",
      driverBg: "#334155",
      vehicle: "UK-24-GH-7788",
      helpers: [{ init: "JR", bg: "#06b6d4" }],
      duration: "5h 30m",
      cbm: "18.5",
      status: "Delayed",
      statusBg: "#fef2f2",
      statusColor: "#ef4444",
    },
    {
      id: "#JOB-2450",
      time: "08:30",
      cust: "Nathan Brown",
      custInit: "NB",
      custBg: "#8b5cf6",
      pickup: "33 High Street",
      del: "77 Station Rd",
      driver: "Thomas Oliver",
      driverInit: "TO",
      driverBg: "#334155",
      vehicle: "UK-24-IJ-9900",
      helpers: [
        { init: "CK", bg: "#3b82f6" },
        { init: "LM", bg: "#f59e0b" },
      ],
      duration: "—",
      cbm: "22.1",
      status: "Completed",
      statusBg: "#dcfce7",
      statusColor: "#15803d",
    },
  ];

  return (
    <main className="pb-page" style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "16px", background: "#f8fafc" }}>
      {/* Title & Filter Pills */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <h2 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#0f172a" }}>Job Management</h2>
          <p style={{ margin: "2px 0 0", fontSize: "11.5px", color: "#64748b" }}>Dispatch queue - Manage driver & vehicle assignments</p>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <div style={{ background: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "3px", display: "flex", gap: "2px" }}>
            {["Today", "7 Days", "30 Days"].map((item, idx) => (
              <button
                key={item}
                type="button"
                style={{
                  border: 0,
                  background: idx === 0 ? "#f8fafc" : "transparent",
                  color: idx === 0 ? "#0f172a" : "#64748b",
                  fontWeight: idx === 0 ? 800 : 600,
                  padding: "5px 12px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  cursor: "pointer",
                  boxShadow: idx === 0 ? "0 1px 3px rgba(0,0,0,0.05)" : "none",
                }}
              >
                {item}
              </button>
            ))}
          </div>

          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "5px 12px", fontSize: "11px", color: "#334155", fontWeight: 700, display: "flex", alignItems: "center", gap: "5px", cursor: "pointer" }}>
            <Download size={13} /> Export
          </button>
        </div>
      </div>

      {/* Sub Tabs: New Jobs vs Assigned Jobs */}
      <div style={{ borderBottom: "1px solid #e2e8f0", display: "flex", gap: "24px" }}>
        <button
          type="button"
          onClick={() => setJobSubTab("new")}
          style={{
            border: 0,
            background: "transparent",
            borderBottom: jobSubTab === "new" ? "3px solid #F33431" : "3px solid transparent",
            padding: "10px 4px",
            fontSize: "14px",
            fontWeight: 800,
            color: jobSubTab === "new" ? "#F33431" : "#64748b",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <Inbox size={15} /> New Jobs <span style={{ background: jobSubTab === "new" ? "#fee2e2" : "#f1f5f9", color: jobSubTab === "new" ? "#F33431" : "#64748b", fontSize: "10px", fontWeight: 800, padding: "2px 7px", borderRadius: "10px" }}>248</span>
        </button>

        <button
          type="button"
          onClick={() => setJobSubTab("assigned")}
          style={{
            border: 0,
            background: "transparent",
            borderBottom: jobSubTab === "assigned" ? "3px solid #F33431" : "3px solid transparent",
            padding: "10px 4px",
            fontSize: "14px",
            fontWeight: 800,
            color: jobSubTab === "assigned" ? "#F33431" : "#64748b",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            cursor: "pointer",
          }}
        >
          <ClipboardList size={15} /> Assigned Jobs <span style={{ background: jobSubTab === "assigned" ? "#fee2e2" : "#f1f5f9", color: jobSubTab === "assigned" ? "#F33431" : "#64748b", fontSize: "10px", fontWeight: 800, padding: "2px 7px", borderRadius: "10px" }}>612</span>
        </button>
      </div>

      {/* KPI METRIC CARDS ROW */}
      {jobSubTab === "new" ? (
        /* 5 KPI Cards for New Jobs (Picture 1 & 2 Match) */
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "12px" }}>
          {/* Card 1: Total New Jobs (Inbox Tray Icon - Image 3 Match) */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px", position: "relative" }}>
            <span style={{ position: "absolute", top: "12px", right: "12px", background: "#ecfdf5", color: "#10b981", fontSize: "9.5px", fontWeight: 800, padding: "2px 6px", borderRadius: "6px" }}>+12%</span>
            <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#eff6ff", color: "#2563eb", display: "grid", placeItems: "center", marginBottom: "6px" }}>
              <Inbox size={14} />
            </div>
            <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.4px", display: "block" }}>TOTAL NEW JOBS</small>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>248</div>
          </div>

          {/* Card 2: Urgent Jobs */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px", position: "relative" }}>
            <span style={{ position: "absolute", top: "12px", right: "12px", background: "#fef2f2", color: "#dc2626", fontSize: "9.5px", fontWeight: 800, padding: "2px 6px", borderRadius: "6px" }}>Critical</span>
            <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fff5f5", color: "#F33431", display: "grid", placeItems: "center", marginBottom: "6px" }}>
              <Flame size={13} />
            </div>
            <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.4px", display: "block" }}>URGENT JOBS</small>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>18</div>
          </div>

          {/* Card 3: High Priority */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px", position: "relative" }}>
            <span style={{ position: "absolute", top: "12px", right: "12px", background: "#fffbeb", color: "#d97706", fontSize: "9.5px", fontWeight: 800, padding: "2px 6px", borderRadius: "6px" }}>+5</span>
            <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fffbeb", color: "#d97706", display: "grid", placeItems: "center", marginBottom: "6px" }}>
              <AlertTriangle size={13} />
            </div>
            <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.4px", display: "block" }}>HIGH PRIORITY</small>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>42</div>
          </div>

          {/* Card 4: Jobs Due Today (Calendar Clock Icon - Image 4 Match) */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px", position: "relative" }}>
            <span style={{ position: "absolute", top: "12px", right: "12px", background: "#f3e8ff", color: "#9333ea", fontSize: "9.5px", fontWeight: 800, padding: "2px 6px", borderRadius: "6px" }}>Today</span>
            <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#f3e8ff", color: "#9333ea", display: "grid", placeItems: "center", marginBottom: "6px" }}>
              <CalendarClock size={14} />
            </div>
            <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.4px", display: "block" }}>JOBS DUE TODAY</small>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>67</div>
          </div>

          {/* Card 5: Delayed Assignment (Stopwatch / Timer Icon - Image 5 Match) */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "14px", position: "relative" }}>
            <span style={{ position: "absolute", top: "12px", right: "12px", background: "#fff5f5", color: "#F33431", fontSize: "9.5px", fontWeight: 800, padding: "2px 6px", borderRadius: "6px" }}>Action</span>
            <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fff5f5", color: "#F33431", display: "grid", placeItems: "center", marginBottom: "6px" }}>
              <Timer size={14} />
            </div>
            <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.4px", display: "block" }}>DELAYED ASSIGNMENT</small>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", marginTop: "2px" }}>9</div>
          </div>
        </div>
      ) : (
        /* 8 KPI Cards for Assigned Jobs (Picture 2 Match) */
        <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: "8px" }}>
          {[
            { title: "ASSIGNED", num: "612", bg: "#eff6ff", color: "#2563eb", icon: ClipboardList },
            { title: "VEHICLES", num: "48", bg: "#f0fdf4", color: "#16a34a", icon: Truck },
            { title: "DRIVERS", num: "52", bg: "#f3e8ff", color: "#9333ea", icon: UsersRound },
            { title: "COMPLETED", num: "184", bg: "#f0fdf4", color: "#16a34a", icon: CheckCircle2 },
            { title: "DELAYED", num: "7", bg: "#fef2f2", color: "#ef4444", icon: AlertCircle },
            { title: "CBM TODAY", num: "1,284", bg: "#e0f2fe", color: "#0284c7", icon: Box },
            { title: "REVENUE", num: "£42.8k", bg: "#ecfdf5", color: "#10b981", icon: Zap },
            { title: "FLEET UTIL", num: "78%", bg: "#f3e8ff", color: "#9333ea", icon: Gauge },
          ].map(({ title, num, bg, color, icon: Icon }) => (
            <div key={title} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: bg, color: color, display: "grid", placeItems: "center" }}>
                <Icon size={12} />
              </div>
              <small style={{ fontSize: "8.5px", fontWeight: 800, color: "#94a3b8", marginTop: "8px", display: "block", letterSpacing: "0.3px" }}>{title}</small>
              <b style={{ fontSize: "16px", color: "#0f172a", display: "block", lineHeight: "1.2", marginTop: "2px" }}>{num}</b>
            </div>
          ))}
        </div>
      )}

      {/* FILTER BAR (1:1 Matching User's Hand-Drawn Grid Structure) */}
      {jobSubTab === "new" ? (
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
          {/* Unified 6-Column CSS Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "10px" }}>
            {/* --- ROW 1 --- */}
            {/* Search (Spans 2 columns: Column 1 & 2) */}
            <div style={{ gridColumn: "span 2", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "7px 12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Search size={13} color="#94a3b8" />
              <input placeholder="Search by Job ID, Customer, Address..." style={{ border: 0, background: "transparent", width: "100%", fontSize: "11px", outline: "none", color: "#334155", fontWeight: 500 }} />
            </div>

            {/* All Business (Column 3) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Business</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* All Regions (Column 4) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Regions</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* All Zones (Column 5) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Zones</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* All Move Types (Column 6) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Move Types</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* --- ROW 2 --- */}
            {/* All Customers (Column 1 - Directly under first half of Search) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Customers</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* All Priorities (Column 2 - Directly under second half of Search) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Priorities</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* dd-mm-yyyy Date 1 (Column 3 - Directly under All Business) */}
            <div style={{ gridColumn: "span 1", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "7px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 500 }}>dd-mm-yyyy</span>
              <Calendar size={13} color="#94a3b8" />
            </div>

            {/* dd-mm-yyyy Date 2 (Column 4 - Directly under All Regions) */}
            <div style={{ gridColumn: "span 1", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "7px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 500 }}>dd-mm-yyyy</span>
              <Calendar size={13} color="#94a3b8" />
            </div>

            {/* All Time Slots (Column 5 - Directly under All Zones) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>All Time Slots</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* CBM Range (Column 6 - Directly under All Move Types) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>CBM Range</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* --- ROW 3 --- */}
            {/* Weight Range (Column 1 - Directly under All Customers) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>Weight Range</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>

            {/* Bulk Job Assignment (Column 2 - Directly under All Priorities) */}
            <div style={{ gridColumn: "span 1", border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#64748b", fontWeight: 500, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>Bulk Job Assignment</span>
              <ChevronDown size={13} color="#94a3b8" />
            </div>
          </div>

          {/* Clear Filters & Count Info */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px", fontSize: "11px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f1f5f9", borderRadius: "6px", padding: "4px 10px", color: "#334155", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                ✕ Clear Filters
              </button>
              <span style={{ color: "#64748b" }}>Showing <b>248</b> of <b>248</b> new jobs</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#64748b" }}>
              <span>Rows per page</span>
              <div style={{ border: "1px solid #cbd5e1", borderRadius: "6px", width: "36px", height: "24px", background: "#ffffff" }} />
            </div>
          </div>
        </div>
      ) : (
        /* Comprehensive Filter Bar for Assigned Jobs (Strict 5-Column Vertical Alignment) */
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
          {/* Row 1: 5 Equal Columns */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px" }}>
            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "7px 12px", display: "flex", alignItems: "center", gap: "8px" }}>
              <Search size={13} color="#64748b" />
              <input placeholder="Search by Job ID, Customer, Address..." style={{ border: 0, background: "transparent", width: "100%", fontSize: "11px", outline: "none", color: "#1e293b", fontWeight: 500 }} />
            </div>

            {["All Status", "All Drivers", "All Vehicles", "All Teams"].map((f) => (
              <div key={f} style={{ border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#334155", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
                <span>{f}</span>
                <ChevronDown size={13} color="#64748b" />
              </div>
            ))}
          </div>

          {/* Row 2: 5 Equal Columns */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px" }}>
            {["All Businesses", "All Regions", "All Zones", "All Move Types"].map((f) => (
              <div key={f} style={{ border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#334155", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
                <span>{f}</span>
                <ChevronDown size={13} color="#64748b" />
              </div>
            ))}

            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "7px 12px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 500 }}>dd-mm-yyyy</span>
              <Calendar size={13} color="#64748b" />
            </div>
          </div>

          {/* Row 3: 5 Equal Columns */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: "10px" }}>
            <div style={{ border: "1px solid #e2e8f0", borderRadius: "10px", background: "#f8fafc", padding: "7px 12px", fontSize: "11px", color: "#334155", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <span>Rows 25</span>
              <ChevronDown size={13} color="#64748b" />
            </div>
          </div>

          {/* Clear Filters & Count Info */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px", fontSize: "11px" }}>
            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <button type="button" style={{ border: "1px solid #cbd5e1", background: "#f1f5f9", borderRadius: "6px", padding: "4px 10px", color: "#334155", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                ✕ Clear Filters
              </button>
              <span style={{ color: "#64748b" }}>Showing <b>248</b> of <b>248</b> new jobs</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#64748b" }}>
              <span>Rows per page</span>
              <div style={{ border: "1px solid #e2e8f0", borderRadius: "6px", width: "32px", height: "24px", background: "#ffffff" }} />
            </div>
          </div>
        </div>
      )}

      {/* DATA TABLE */}
      {jobSubTab === "new" ? (
        /* New Jobs Data Table (Picture 1 Match) */
        <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px" }}>
              <thead>
                <tr style={{ textAlign: "left", color: "#94a3b8", borderBottom: "1px solid #f1f5f9", fontSize: "9.5px", fontWeight: 800 }}>
                  <th style={{ padding: "8px 6px" }}><input type="checkbox" style={{ accentColor: "#ef4444" }} /></th>
                  <th style={{ padding: "8px 6px" }}>JOB ID</th>
                  <th style={{ padding: "8px 6px" }}>BOOKING TIME</th>
                  <th style={{ padding: "8px 6px" }}>CUSTOMER</th>
                  <th style={{ padding: "8px 6px" }}>PICKUP</th>
                  <th style={{ padding: "8px 6px" }}>DELIVERY</th>
                  <th style={{ padding: "8px 6px" }}>MOVE TYPE</th>
                  <th style={{ padding: "8px 6px" }}>CBM</th>
                  <th style={{ padding: "8px 6px" }}>WEIGHT</th>
                  <th style={{ padding: "8px 6px" }}>PRIORITY</th>
                  <th style={{ padding: "8px 6px" }}>BUSINESS</th>
                  <th style={{ padding: "8px 6px" }}>ZONE</th>
                  <th style={{ padding: "8px 6px" }}>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {newJobsData.map((row) => (
                  <tr key={row.id} onClick={() => setSelectedJobId(row.id)} style={{ borderBottom: "1px solid #f8fafc", cursor: "pointer" }}>
                    <td style={{ padding: "10px 6px" }} onClick={(e) => e.stopPropagation()}><input type="checkbox" style={{ accentColor: "#ef4444" }} /></td>
                    <td style={{ padding: "10px 6px", color: "#ef4444", fontWeight: 800 }}>{row.id}</td>
                    <td style={{ padding: "10px 6px", color: "#64748b" }}>{row.time}</td>
                    <td style={{ padding: "10px 6px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ width: "22px", height: "22px", borderRadius: "6px", background: row.bg, color: "#ffffff", fontSize: "9px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                          {row.init}
                        </span>
                        <div>
                          <b style={{ display: "block", color: "#0f172a", fontSize: "11px" }}>{row.cust}</b>
                          <small style={{ color: "#94a3b8", fontSize: "9px" }}>{row.phone}</small>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: "10px 6px" }}>
                      <b style={{ display: "block", color: "#1e293b", fontSize: "10.5px" }}>{row.pickup}</b>
                      <small style={{ color: "#94a3b8", fontSize: "9px" }}>{row.pickSub}</small>
                    </td>
                    <td style={{ padding: "10px 6px" }}>
                      <b style={{ display: "block", color: "#1e293b", fontSize: "10.5px" }}>{row.del}</b>
                      <small style={{ color: "#94a3b8", fontSize: "9px" }}>{row.delSub}</small>
                    </td>
                    <td style={{ padding: "10px 6px", color: "#475569" }}>{row.type}</td>
                    <td style={{ padding: "10px 6px", fontWeight: 800, color: "#0f172a" }}>{row.cbm}</td>
                    <td style={{ padding: "10px 6px", color: "#64748b" }}>{row.weight}</td>
                    <td style={{ padding: "10px 6px" }}>
                      <span style={{ background: row.pBg, color: row.pColor, fontSize: "9px", fontWeight: 800, padding: "2px 7px", borderRadius: "8px" }}>
                        {row.priority}
                      </span>
                    </td>
                    <td style={{ padding: "10px 6px", color: "#475569" }}>{row.biz}</td>
                    <td style={{ padding: "10px 6px", color: "#64748b" }}>{row.zone}</td>
                    <td style={{ padding: "10px 6px" }}>
                      <span style={{ background: "#fff5f5", color: "#d97706", fontSize: "9px", fontWeight: 800, padding: "2px 8px", borderRadius: "8px" }}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px", borderTop: "1px solid #f1f5f9", fontSize: "11px", color: "#64748b" }}>
            <div>
              Page <b>1</b> of <b>10</b> · 248 jobs
            </div>
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                <ChevronLeft size={13} color="#94a3b8" />
              </button>
              <button type="button" style={{ border: 0, background: "#ef4444", borderRadius: "8px", width: "26px", height: "26px", color: "#fff", fontSize: "11.5px", fontWeight: 800, cursor: "pointer", boxShadow: "0 2px 6px rgba(239,68,68,0.3)" }}>1</button>
              <button type="button" style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: "8px", width: "26px", height: "26px", color: "#2563eb", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>2</button>
              <button type="button" style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: "8px", width: "26px", height: "26px", color: "#2563eb", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>3</button>
              <span style={{ color: "#94a3b8", fontSize: "11px", padding: "0 2px" }}>...</span>
              <button type="button" style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "0 8px", height: "26px", color: "#2563eb", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>10</button>
              <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                <ChevronRight size={13} color="#94a3b8" />
              </button>
            </div>
          </div>
        </section>
      ) : (
        /* Assigned Jobs Data Table (Picture 2 Match) */
        <section style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)", display: "flex", flexDirection: "column", gap: "12px" }}>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "10.5px" }}>
              <thead>
                <tr style={{ textAlign: "left", color: "#94a3b8", borderBottom: "1px solid #f1f5f9", fontSize: "9.5px", fontWeight: 800 }}>
                  <th style={{ padding: "8px 6px" }}><input type="checkbox" style={{ accentColor: "#ef4444" }} /></th>
                  <th style={{ padding: "8px 6px" }}>JOB ID</th>
                  <th style={{ padding: "8px 6px" }}>TIME</th>
                  <th style={{ padding: "8px 6px" }}>CUSTOMER</th>
                  <th style={{ padding: "8px 6px" }}>PICKUP</th>
                  <th style={{ padding: "8px 6px" }}>DELIVERY</th>
                  <th style={{ padding: "8px 6px" }}>DRIVER</th>
                  <th style={{ padding: "8px 6px" }}>VEHICLE</th>
                  <th style={{ padding: "8px 6px" }}>HELPERS</th>
                  <th style={{ padding: "8px 6px" }}>DURATION</th>
                  <th style={{ padding: "8px 6px" }}>CBM</th>
                  <th style={{ padding: "8px 6px" }}>STATUS</th>
                </tr>
              </thead>
              <tbody>
                {assignedJobsData.map((row) => (
                  <tr key={row.id} onClick={() => setSelectedJobId(row.id)} style={{ borderBottom: "1px solid #f8fafc", cursor: "pointer" }}>
                    <td style={{ padding: "10px 6px" }} onClick={(e) => e.stopPropagation()}><input type="checkbox" style={{ accentColor: "#ef4444" }} /></td>
                    <td style={{ padding: "10px 6px", color: "#ef4444", fontWeight: 800 }}>{row.id}</td>
                    <td style={{ padding: "10px 6px", color: "#64748b" }}>{row.time}</td>
                    <td style={{ padding: "10px 6px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ width: "22px", height: "22px", borderRadius: "6px", background: row.custBg, color: "#ffffff", fontSize: "9px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                          {row.custInit}
                        </span>
                        <b style={{ color: "#0f172a", fontSize: "11px" }}>{row.cust}</b>
                      </div>
                    </td>
                    <td style={{ padding: "10px 6px", color: "#334155" }}>{row.pickup}</td>
                    <td style={{ padding: "10px 6px", color: "#334155" }}>{row.del}</td>
                    <td style={{ padding: "10px 6px" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <span style={{ width: "22px", height: "22px", borderRadius: "6px", background: row.driverBg, color: "#ffffff", fontSize: "9px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                          {row.driverInit}
                        </span>
                        <b style={{ color: "#0f172a", fontSize: "11px" }}>{row.driver}</b>
                      </div>
                    </td>
                    <td style={{ padding: "10px 6px", color: "#475569" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                        <Truck size={12} color="#94a3b8" /> {row.vehicle}
                      </div>
                    </td>
                    <td style={{ padding: "10px 6px" }}>
                      <div style={{ display: "flex", gap: "3px" }}>
                        {row.helpers.map((h, i) => (
                          <span key={i} style={{ width: "20px", height: "20px", borderRadius: "50%", background: h.bg, color: "#ffffff", fontSize: "8.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                            {h.init}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ padding: "10px 6px", color: "#475569", fontWeight: 600 }}>{row.duration}</td>
                    <td style={{ padding: "10px 6px", fontWeight: 800, color: "#0f172a" }}>{row.cbm}</td>
                    <td style={{ padding: "10px 6px" }}>
                      <span style={{ background: row.statusBg, color: row.statusColor, fontSize: "9px", fontWeight: 800, padding: "2px 8px", borderRadius: "10px" }}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer Pagination */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px", borderTop: "1px solid #f1f5f9", fontSize: "11px", color: "#64748b" }}>
            <div>
              Page <b>1</b> of <b>25</b> · 612 jobs
            </div>
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                <ChevronLeft size={13} color="#94a3b8" />
              </button>
              <button type="button" style={{ border: 0, background: "#ef4444", borderRadius: "8px", width: "26px", height: "26px", color: "#fff", fontSize: "11.5px", fontWeight: 800, cursor: "pointer", boxShadow: "0 2px 6px rgba(239,68,68,0.3)" }}>1</button>
              <button type="button" style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: "8px", width: "26px", height: "26px", color: "#2563eb", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>2</button>
              <button type="button" style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: "8px", width: "26px", height: "26px", color: "#2563eb", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>3</button>
              <span style={{ color: "#94a3b8", fontSize: "11px", padding: "0 2px" }}>...</span>
              <button type="button" style={{ border: "1.5px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "0 8px", height: "26px", color: "#2563eb", fontSize: "11.5px", fontWeight: 700, cursor: "pointer" }}>25</button>
              <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer", display: "grid", placeItems: "center" }}>
                <ChevronRight size={13} color="#94a3b8" />
              </button>
            </div>
          </div>
        </section>
      )}
    </main>
  );
}

{/* SCREEN 3: BULK JOB ASSIGNMENT TAB (Pictures 1-5 Exact 1:1 Pixel-Perfect Match) */}
function BulkJobAssignmentTab() {
  const [selectedTab, setSelectedTab] = useState("All");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // SELECT PICKUP & DROP-OFF AREAS MODAL STATE (Picture Match)
  const [isAreaModalOpen, setIsAreaModalOpen] = useState(false);
  const [selectedPickups, setSelectedPickups] = useState<string[]>(["Parramatta"]);
  const [selectedDropoffs, setSelectedDropoffs] = useState<string[]>(["Bondi"]);
  const [pickupSearch, setPickupSearch] = useState("");
  const [dropoffSearch, setDropoffSearch] = useState("");

  const allPickupLocations = ["Parramatta", "Chatswood", "Mosman", "Warehouse", "Ultimo", "North Sydney", "Blacktown"];
  const allDropoffLocations = ["Bondi", "CBD", "Newtown", "Manly", "Surry Hills", "Ryde", "Castle Hill"];

  const [confirmedJobs, setConfirmedJobs] = useState([
    { id: "#JB-10284", cust: "Harrison Residence", custSub: "Residential · 3BR", pick: "Parramatta", pickTime: "08:30", del: "Bondi", delTime: "11:00", zone: "East", zoneBg: "#eff6ff", zoneColor: "#2563eb", cbm: "14.2", weight: "680kg", time: "Morning", priority: "Urgent", pColor: "#ef4444", status: "Partial", statusBg: "#fffbeb", statusColor: "#d97706", assignedInit: "DM", assignedName: "D. Miller", assignedBg: "#ef4444", isSelected: true, rowBg: "#fff5f5" },
    { id: "#JB-10285", cust: "Northwave Legal", custSub: "Commercial · Office", pick: "Chatswood", pickTime: "09:00", del: "CBD", delTime: "10:30", zone: "North", zoneBg: "#f5f3ff", zoneColor: "#7c3aed", cbm: "8.6", weight: "420kg", time: "Morning", priority: "Normal", pColor: "#10b981", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: false, rowBg: "#ffffff" },
    { id: "#JB-10286", cust: "Steinway & Sons", custSub: "Specialty · Piano", pick: "Mosman", pickTime: "10:15", del: "Newtown", delTime: "12:30", zone: "North", zoneBg: "#f5f3ff", zoneColor: "#7c3aed", cbm: "2.1", weight: "480kg", time: "Morning", priority: "Urgent", pColor: "#ef4444", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: true, rowBg: "#fff5f5" },
    { id: "#JB-10287", cust: "Coastal Furniture Co.", custSub: "Delivery · Furniture", pick: "Warehouse", pickTime: "13:00", del: "Manly", delTime: "14:30", zone: "East", zoneBg: "#eff6ff", zoneColor: "#2563eb", cbm: "6.4", weight: "310kg", time: "Afternoon", priority: "High", pColor: "#d97706", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: true, rowBg: "#fff5f5" },
    { id: "#JB-10288", cust: "Apartments High-rise", custSub: "Residential · High-rise", pick: "Ultimo", pickTime: "14:00", del: "Surry Hills", delTime: "15:30", zone: "Central", zoneBg: "#fef2f2", zoneColor: "#ef4444", cbm: "18.9", weight: "920kg", time: "Afternoon", priority: "Normal", pColor: "#10b981", status: "Assigned", statusBg: "#dcfce7", statusColor: "#15803d", assignedInit: "JK", assignedName: "J. Kumar", assignedBg: "#10b981", isSelected: false, rowBg: "#ffffff" },
    { id: "#JB-10289", cust: "TechHub Offices", custSub: "Commercial · IT", pick: "Macquarie Park", pickTime: "15:30", del: "Pyrmont", delTime: "17:00", zone: "North", zoneBg: "#f5f3ff", zoneColor: "#7c3aed", cbm: "11.2", weight: "540kg", time: "Afternoon", priority: "High", pColor: "#d97706", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: false, rowBg: "#ffffff" },
    { id: "#JB-10290", cust: "O'Connell Family", custSub: "Residential · 4BR", pick: "Ryde", pickTime: "16:00", del: "Cronulla", delTime: "19:00", zone: "South", zoneBg: "#f0fdf4", zoneColor: "#16a34a", cbm: "22.4", weight: "1,120kg", time: "Evening", priority: "Normal", pColor: "#10b981", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: false, rowBg: "#ffffff" },
    { id: "#JB-10291", cust: "Art Gallery NSW", custSub: "Specialty · Fragile", pick: "Domain", pickTime: "16:00", del: "Paddington", delTime: "19:30", zone: "Central", zoneBg: "#fef2f2", zoneColor: "#ef4444", cbm: "4.8", weight: "240kg", time: "Evening", priority: "Urgent", pColor: "#ef4444", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: false, rowBg: "#ffffff" },
    { id: "#JB-10292", cust: "Harbour Storage", custSub: "Storage · Bulk", pick: "Alexandria", pickTime: "20:00", del: "Depot C", delTime: "21:00", zone: "South", zoneBg: "#f0fdf4", zoneColor: "#16a34a", cbm: "32.0", weight: "1,640kg", time: "Night", priority: "Normal", pColor: "#10b981", status: "Assigned", statusBg: "#dcfce7", statusColor: "#15803d", assignedInit: "MP", assignedName: "M. Pham", assignedBg: "#2563eb", isSelected: false, rowBg: "#ffffff" },
    { id: "#JB-10293", cust: "Westfield Fitout", custSub: "Commercial · Heavy", pick: "Parramatta", pickTime: "21:30", del: "Bankstown", delTime: "23:00", zone: "West", zoneBg: "#fffbeb", zoneColor: "#d97706", cbm: "48.5", weight: "2,400kg", time: "Night", priority: "High", pColor: "#d97706", status: "Unassigned", statusBg: "#f1f5f9", statusColor: "#64748b", assignedInit: null, assignedName: "—", assignedBg: null, isSelected: false, rowBg: "#ffffff" },
  ]);

  const toggleRowSelect = (id: string) => {
    setConfirmedJobs((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              isSelected: !r.isSelected,
              rowBg: !r.isSelected ? "#fff5f5" : "#ffffff",
            }
          : r
      )
    );
  };

  const availableTrucksData = [
    {
      id: "MP",
      name: "Marcus Pham",
      status: "Available",
      statusColor: "#10b981",
      statusBg: "#ecfdf5",
      avatarBg: "#10b981",
      truck: "TK-4021 · Pantechnicon · 60 CBM",
      used: 35,
      total: 60,
      freePct: "40% free",
      zone: "East",
      shift: "Morning",
      jobsToday: "2 today",
      tags: ["Furniture", "Fragile", "Interstate"],
      rating: "4.9",
    },
    {
      id: "AT",
      name: "Anh Tran",
      status: "Recommended",
      statusColor: "#2563eb",
      statusBg: "#eff6ff",
      avatarBg: "#2563eb",
      truck: "TK-3088 · Large Truck · 45 CBM",
      used: 20,
      total: 45,
      freePct: "55% free",
      zone: "North",
      shift: "Morning",
      jobsToday: "1 today",
      tags: ["Piano", "Fragile", "Heavy"],
      rating: "4.8",
    },
    {
      id: "JK",
      name: "Jordan K.",
      status: "Available",
      statusColor: "#10b981",
      statusBg: "#ecfdf5",
      avatarBg: "#f59e0b",
      truck: "TK-2156 · Medium · 30 CBM",
      used: 11,
      total: 30,
      freePct: "62% free",
      zone: "Central",
      shift: "Morning",
      jobsToday: "1 today",
      tags: ["Office", "Furniture"],
      rating: "4.7",
    },
    {
      id: "AT2",
      name: "Anh Tran",
      status: "Recommended",
      statusColor: "#2563eb",
      statusBg: "#eff6ff",
      avatarBg: "#2563eb",
      truck: "TK-3088 · Large Truck · 45 CBM",
      used: 20,
      total: 45,
      freePct: "55% free",
      zone: "East",
      shift: "Morning",
      jobsToday: "2 today",
      tags: ["Furniture", "Fragile", "Interstate"],
      rating: "4.9",
    },
    {
      id: "JK2",
      name: "Jordan K.",
      status: "Available",
      statusColor: "#10b981",
      statusBg: "#ecfdf5",
      avatarBg: "#f59e0b",
      truck: "TK-2156 · Medium · 30 CBM",
      used: 11,
      total: 30,
      freePct: "62% free",
      zone: "North",
      shift: "Morning",
      jobsToday: "1 today",
      tags: ["Piano", "Fragile", "Heavy"],
      rating: "4.8",
    },
    {
      id: "AT3",
      name: "Anh Tran",
      status: "Recommended",
      statusColor: "#2563eb",
      statusBg: "#eff6ff",
      avatarBg: "#2563eb",
      truck: "TK-3088 · Large Truck · 45 CBM",
      used: 20,
      total: 45,
      freePct: "55% free",
      zone: "North",
      shift: "Morning",
      jobsToday: "1 today",
      tags: ["Piano", "Fragile", "Heavy"],
      rating: "4.8",
    },
  ];

  return (
    <main className="pb-page" style={{ padding: "14px 18px", display: "flex", flexDirection: "column", gap: "12px", background: "#f8fafc", zoom: 0.9 }}>
      {/* 1. TOP FILTER CONTROLS BAR (11 Dropdowns - Picture 1 Match) */}
      <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "8px 12px", display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
        {[
          { label: "Date", val: "Thu 30 Jul" },
          { label: "Time Slot", val: "All Slots" },
          { label: "Business", val: "All Business" },
          { label: "Zone", val: "All Zones" },
          { label: "Depot", val: "All Depots" },
          { label: "Vehicle", val: "All Types" },
          { label: "Capacity", val: "Any" },
          { label: "Driver Skill", val: "All Skill" },
          { label: "Job Type", val: "All Types" },
          { label: "Status", val: "All" },
        ].map((item) => (
          <div key={item.label} style={{ border: "1px solid #cbd5e1", borderRadius: "8px", background: "#ffffff", padding: "4px 8px", fontSize: "10.5px", color: "#334155", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
            <span style={{ color: "#64748b", fontWeight: 500 }}>{item.label}</span>
            <b>{item.val}</b>
            <ChevronDown size={11} color="#94a3b8" />
          </div>
        ))}
        <button type="button" style={{ border: 0, background: "transparent", fontSize: "10.5px", color: "#ef4444", fontWeight: 700, cursor: "pointer", marginLeft: "auto", display: "flex", alignItems: "center", gap: "4px" }}>
          Clear <span style={{ fontSize: "11px" }}>✕</span>
        </button>
      </div>

      {/* 2. 8 KPI STAT CARDS ROW (Picture 1 Match) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: "8px" }}>
        {[
          { title: "CONFIRMED JOBS", num: "487", sub: "+52 vs yesterday", badge: "+12%", bBg: "#ecfdf5", bColor: "#10b981", icon: CheckCircle2 },
          { title: "ASSIGNED JOBS", num: "312", sub: "64% completion", badge: "On track", bBg: "#ecfdf5", bColor: "#10b981", icon: UserCheck },
          { title: "PENDING", num: "175", sub: "23 urgent", badge: "Action", bBg: "#fffbeb", bColor: "#d97706", icon: Clock },
          { title: "AVAILABLE DRIVERS", num: "64", sub: "of 89 on shift", badge: "Live", bBg: "#eff6ff", bColor: "#2563eb", icon: UsersRound },
          { title: "AVAILABLE TRUCKS", num: "58", sub: "12 in maintenance", badge: "Ready", bBg: "#f3e8ff", bColor: "#9333ea", icon: Truck },
          { title: "REMAINING CAP.", num: "1,248 CBM", sub: "42% of total", badge: "Free", bBg: "#f1f5f9", bColor: "#475569", icon: Box },
          { title: "TOTAL CBM", num: "2,148 m³", sub: "Across 487 jobs", badge: "Today", bBg: "#fff5f5", bColor: "#ef4444", icon: Flame },
          { title: "TODAY'S REVENUE", num: "$42,810", sub: "Avg $87.90 / job", badge: "+$8.2k", bBg: "#ecfdf5", bColor: "#10b981", icon: Zap },
        ].map(({ title, num, sub, badge, bBg, bColor, icon: Icon }) => (
          <div key={title} style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "10px", boxShadow: "0 2px 6px rgba(0,0,0,0.02)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
                <Icon size={11} />
              </div>
              <span style={{ background: bBg, color: bColor, fontSize: "8.5px", fontWeight: 800, padding: "1px 5px", borderRadius: "4px" }}>{badge}</span>
            </div>
            <small style={{ fontSize: "8.5px", fontWeight: 800, color: "#94a3b8", marginTop: "6px", display: "block", letterSpacing: "0.3px" }}>{title}</small>
            <b style={{ fontSize: "16px", color: "#0f172a", display: "block", lineHeight: "1.2", marginTop: "1px" }}>{num}</b>
            <small style={{ fontSize: "8.5px", color: "#64748b", fontWeight: 500 }}>{sub}</small>
          </div>
        ))}
      </div>

      {/* 3. TWO-COLUMN SPLIT WORKSPACE */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
        {/* LEFT COLUMN: Confirmed Jobs Table (With Horizontal Scroll & Red Checkboxes - Picture 3 & 4 Match) */}
        <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <h3 style={{ margin: 0, fontSize: "14.5px", fontWeight: 800, color: "#0f172a" }}>Confirmed Jobs</h3>
                <span style={{ background: "#fee2e2", color: "#ef4444", fontSize: "9.5px", fontWeight: 800, padding: "2px 7px", borderRadius: "10px" }}>487 Jobs</span>
              </div>
              <small style={{ fontSize: "10px", color: "#64748b" }}>Select jobs and assign to a driver on the right</small>
            </div>
            <div style={{ display: "flex", gap: "4px" }}>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f8fafc", borderRadius: "6px", width: "26px", height: "26px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <SlidersHorizontal size={12} color="#475569" />
              </button>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f8fafc", borderRadius: "6px", width: "26px", height: "26px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <Layers size={12} color="#475569" />
              </button>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f8fafc", borderRadius: "6px", width: "26px", height: "26px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <MoreHorizontal size={12} color="#475569" />
              </button>
            </div>
          </div>

          {/* Status Tabs Bar */}
          <div style={{ display: "flex", gap: "12px", borderBottom: "1px solid #f1f5f9", fontSize: "11px", fontWeight: 700, color: "#64748b", paddingBottom: "4px" }}>
            {[
              { id: "All", label: "All 487" },
              { id: "Unassigned", label: "Unassigned 175" },
              { id: "Assigned", label: "Assigned 312" },
              { id: "Urgent", label: "Urgent 23" },
              { id: "Delayed", label: "Delayed 7" },
              { id: "Bulk", label: "Bulk Selected 0" },
            ].map((tab) => (
              <span
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                style={{
                  color: selectedTab === tab.id ? "#ef4444" : "#64748b",
                  borderBottom: selectedTab === tab.id ? "2px solid #ef4444" : "2px solid transparent",
                  paddingBottom: "5px",
                  cursor: "pointer",
                }}
              >
                {tab.label}
              </span>
            ))}
          </div>

          {/* Search & Filter Inputs Bar (Two Rows - Picture Match) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {/* Row 1: Search + Area, Priority, CBM, Time */}
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <div style={{ flex: 1, minWidth: "150px", background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "4px 8px", display: "flex", alignItems: "center", gap: "5px" }}>
                <Search size={11} color="#94a3b8" />
                <input placeholder="Search job ID, customer..." style={{ border: 0, background: "transparent", width: "100%", fontSize: "10px", outline: "none" }} />
              </div>

              {[
                { id: "area", label: "Area:", val: "All" },
                { id: "priority", label: "Priority:", val: "All" },
                { id: "cbm", label: "CBM:", val: "Any" },
                { id: "time", label: "Time:", val: "All" },
              ].map((f) => (
                <div
                  key={f.id}
                  onClick={() => f.id === "area" && setIsAreaModalOpen(true)}
                  style={{
                    border: "1px solid #cbd5e1",
                    borderRadius: "8px",
                    background: "#ffffff",
                    padding: "4px 10px",
                    fontSize: "9.5px",
                    color: "#475569",
                    fontWeight: 600,
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span>{f.label}</span>
                  <b style={{ color: "#0f172a" }}>{f.val}</b>
                  <ChevronDown size={11} color="#94a3b8" />
                </div>
              ))}
            </div>

            {/* Row 2: Business, Job Type, Customer */}
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              {[
                { label: "Business" },
                { label: "Job Type" },
                { label: "Customer" },
              ].map((f, idx) => (
                <div key={idx} style={{ border: "1px solid #cbd5e1", borderRadius: "8px", background: "#ffffff", padding: "4px 10px", fontSize: "9.5px", color: "#475569", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer", whiteSpace: "nowrap" }}>
                  <span>{f.label}</span>
                  <ChevronDown size={11} color="#94a3b8" />
                </div>
              ))}
            </div>
          </div>

          {/* Table Container (With BOTH Vertical & Horizontal Scroll - Picture 3 Match) */}
          <div style={{ maxHeight: "390px", overflowY: "auto", overflowX: "auto" }}>
            <table style={{ width: "100%", minWidth: "750px", borderCollapse: "collapse", fontSize: "10px" }}>
              <thead style={{ position: "sticky", top: 0, background: "#ffffff", zIndex: 5 }}>
                <tr style={{ textAlign: "left", color: "#94a3b8", borderBottom: "1px solid #f1f5f9", fontSize: "9px", fontWeight: 800 }}>
                  <th style={{ padding: "7px 5px" }}><input type="checkbox" style={{ accentColor: "#ef4444" }} /></th>
                  <th style={{ padding: "7px 5px" }}>JOB ID</th>
                  <th style={{ padding: "7px 5px" }}>CUSTOMER</th>
                  <th style={{ padding: "7px 5px" }}>PICKUP</th>
                  <th style={{ padding: "7px 5px" }}>DELIVERY</th>
                  <th style={{ padding: "7px 5px" }}>ZONE</th>
                  <th style={{ padding: "7px 5px" }}>CBM</th>
                  <th style={{ padding: "7px 5px" }}>WEIGHT</th>
                  <th style={{ padding: "7px 5px" }}>TIME</th>
                  <th style={{ padding: "7px 5px" }}>PRIORITY</th>
                  <th style={{ padding: "7px 5px" }}>STATUS</th>
                  <th style={{ padding: "7px 5px" }}>ASSIGNED TO</th>
                </tr>
              </thead>
              <tbody>
                {confirmedJobs.map((row) => (
                  <tr key={row.id} style={{ borderBottom: "1px solid #f8fafc", background: row.rowBg }}>
                    {/* CUSTOM RED TICK CHECKBOX (Picture 4 Match) */}
                    <td style={{ padding: "7px 5px" }}>
                      <div
                        onClick={() => toggleRowSelect(row.id)}
                        style={{
                          width: "15px",
                          height: "15px",
                          borderRadius: "4px",
                          border: row.isSelected ? "none" : "1.5px solid #cbd5e1",
                          background: row.isSelected ? "#ef4444" : "#ffffff",
                          display: "grid",
                          placeItems: "center",
                          cursor: "pointer",
                        }}
                      >
                        {row.isSelected && <Check size={11} color="#ffffff" strokeWidth={3.5} />}
                      </div>
                    </td>
                    <td style={{ padding: "7px 5px", color: "#ef4444", fontWeight: 800 }}>{row.id}</td>
                    <td style={{ padding: "7px 5px" }}>
                      <b style={{ display: "block", color: "#0f172a", fontSize: "10.5px" }}>{row.cust}</b>
                      <small style={{ color: "#94a3b8", fontSize: "8.5px" }}>{row.custSub}</small>
                    </td>
                    <td style={{ padding: "7px 5px" }}>
                      <b style={{ display: "block", color: "#334155", fontSize: "10px" }}>{row.pick}</b>
                      <small style={{ color: "#94a3b8", fontSize: "8.5px" }}>{row.pickTime}</small>
                    </td>
                    <td style={{ padding: "7px 5px" }}>
                      <b style={{ display: "block", color: "#334155", fontSize: "10px" }}>{row.del}</b>
                      <small style={{ color: "#94a3b8", fontSize: "8.5px" }}>{row.delTime}</small>
                    </td>
                    <td style={{ padding: "7px 5px" }}>
                      <span style={{ background: row.zoneBg, color: row.zoneColor, fontSize: "9px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px" }}>{row.zone}</span>
                    </td>
                    <td style={{ padding: "7px 5px", fontWeight: 800, color: "#0f172a" }}>{row.cbm}</td>
                    <td style={{ padding: "7px 5px", color: "#64748b" }}>{row.weight}</td>
                    <td style={{ padding: "7px 5px", color: "#64748b" }}>{row.time}</td>
                    <td style={{ padding: "7px 5px" }}>
                      <span style={{ color: row.pColor, fontWeight: 800 }}>• {row.priority}</span>
                    </td>
                    <td style={{ padding: "7px 5px" }}>
                      <span style={{ background: row.statusBg, color: row.statusColor, fontSize: "9px", fontWeight: 700, padding: "1.5px 6px", borderRadius: "4px" }}>{row.status}</span>
                    </td>
                    <td style={{ padding: "7px 5px" }}>
                      {row.assignedInit ? (
                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: row.assignedBg || "#ef4444", color: "#fff", fontSize: "8.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                            {row.assignedInit}
                          </span>
                          <span style={{ fontSize: "10px", fontWeight: 700, color: "#334155" }}>{row.assignedName}</span>
                        </div>
                      ) : (
                        <span style={{ color: "#94a3b8" }}>—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer Pagination */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px", borderTop: "1px solid #f1f5f9", fontSize: "10.5px", color: "#64748b" }}>
            <div>
              Rows per page <input defaultValue="25" style={{ width: "30px", border: "1px solid #cbd5e1", borderRadius: "4px", padding: "1px 3px", fontSize: "9.5px", textAlign: "center" }} /> 1–25 of 487 jobs
            </div>
            <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", fontSize: "10px", cursor: "pointer" }}>&lt;</button>
              <button type="button" style={{ border: 0, background: "#ef4444", borderRadius: "5px", width: "22px", height: "22px", color: "#fff", fontSize: "10px", fontWeight: 800, cursor: "pointer" }}>1</button>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", color: "#475569", fontSize: "10px", cursor: "pointer" }}>2</button>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", color: "#475569", fontSize: "10px", cursor: "pointer" }}>3</button>
              <span>...</span>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", color: "#475569", fontSize: "10px", cursor: "pointer" }}>20</button>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", fontSize: "10px", cursor: "pointer" }}>&gt;</button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Recommended AI & Available Drivers/Trucks */}
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          {/* TOP CONTAINER: Recommended Drivers AI (Pictures 1 & 2 Match) */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "7px", background: "#ef4444", color: "#fff", display: "grid", placeItems: "center" }}>
                  <Sparkles size={13} />
                </div>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                    <b style={{ fontSize: "13px", color: "#0f172a", fontWeight: 800 }}>Recommended Drivers</b>
                    <span style={{ background: "#f3e8ff", color: "#8b5cf6", fontSize: "9px", fontWeight: 800, padding: "1px 4px", borderRadius: "4px" }}>AI</span>
                  </div>
                  <small style={{ fontSize: "9px", color: "#94a3b8" }}>Skill & capacity based recommendation · Updated 12s ago</small>
                </div>
              </div>
              <div style={{ display: "flex", gap: "5px" }}>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "7px", padding: "3px 8px", fontSize: "10px", color: "#475569", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px" }}>
                  <RefreshCw size={10} /> Re-rank
                </button>
                <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", borderRadius: "7px", width: "26px", height: "26px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <SlidersHorizontal size={12} color="#475569" />
                </button>
              </div>
            </div>

            {/* 3 Driver Cards Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
              {/* Card 1: Best Match */}
              <div style={{ border: "2px solid #ef4444", background: "#ffffff", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <span style={{ background: "#ef4444", color: "#ffffff", fontSize: "8px", fontWeight: 800, padding: "1.5px 5px", borderRadius: "4px", width: "max-content" }}>
                  ★ Best Match
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#10b981", color: "#ffffff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                    MP
                  </div>
                  <div>
                    <b style={{ fontSize: "11px", color: "#0f172a", display: "block" }}>Marcus Pham</b>
                    <small style={{ fontSize: "8.5px", color: "#64748b" }}>Truck #TK-4021</small>
                  </div>
                  <b style={{ fontSize: "13px", color: "#ef4444", marginLeft: "auto", fontWeight: 900 }}>98%</b>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5px", fontSize: "8.5px", color: "#475569" }}>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> Furniture specialist</div>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> Only 4.2 km away</div>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> 40% free capacity</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <span style={{ background: "#e6f4ea", color: "#137333", fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "10px" }}>Online</span>
                    <span style={{ background: "#e0f2fe", color: "#0369a1", fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "10px" }}>Idle</span>
                  </div>
                  <button type="button" style={{ border: 0, background: "#ef4444", color: "#ffffff", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 800, cursor: "pointer" }}>
                    + Assign
                  </button>
                </div>
              </div>

              {/* Card 2 */}
              <div style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#2563eb", color: "#ffffff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                    AT
                  </div>
                  <div>
                    <b style={{ fontSize: "11px", color: "#0f172a", display: "block" }}>Anh Tran</b>
                    <small style={{ fontSize: "8.5px", color: "#64748b" }}>Truck #TK-3088</small>
                  </div>
                  <b style={{ fontSize: "13px", color: "#2563eb", marginLeft: "auto", fontWeight: 900 }}>91%</b>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5px", fontSize: "8.5px", color: "#475569" }}>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> Piano & fragile</div>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> 6.1 km away</div>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> 55% free capacity</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <span style={{ background: "#e6f4ea", color: "#137333", fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "10px" }}>Online</span>
                    <span style={{ background: "#fef3c7", color: "#b45309", fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "10px" }}>Busy</span>
                  </div>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", color: "#334155", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 700, cursor: "pointer" }}>
                    + Assign
                  </button>
                </div>
              </div>

              {/* Card 3 */}
              <div style={{ border: "1px solid #e2e8f0", background: "#ffffff", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#f59e0b", color: "#ffffff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>
                    JK
                  </div>
                  <div>
                    <b style={{ fontSize: "11px", color: "#0f172a", display: "block" }}>Jordan K.</b>
                    <small style={{ fontSize: "8.5px", color: "#64748b" }}>Truck #TK-2156</small>
                  </div>
                  <b style={{ fontSize: "13px", color: "#d97706", marginLeft: "auto", fontWeight: 900 }}>84%</b>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5px", fontSize: "8.5px", color: "#475569" }}>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> Office specialist</div>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> 8.4 km away</div>
                  <div><span style={{ color: "#10b981", fontWeight: 800 }}>✓</span> 62% free capacity</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "auto" }}>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <span style={{ background: "#e6f4ea", color: "#137333", fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "10px" }}>Online</span>
                    <span style={{ background: "#e0f2fe", color: "#0369a1", fontSize: "9px", fontWeight: 700, padding: "2px 6px", borderRadius: "10px" }}>Idle</span>
                  </div>
                  <button type="button" style={{ border: "1px solid #cbd5e1", background: "#ffffff", color: "#334155", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 700, cursor: "pointer" }}>
                    + Assign
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BOTTOM CONTAINER: Available Drivers & Trucks (Internal Scrollbar - Fixed Window Height) */}
          <div style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px", display: "flex", flexDirection: "column", gap: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
            {/* Sub-header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "24px", height: "24px", borderRadius: "7px", background: "#ef4444", color: "#ffffff", display: "grid", placeItems: "center" }}>
                  <UsersRound size={13} />
                </div>
                <div>
                  <b style={{ fontSize: "13.5px", color: "#0f172a", fontWeight: 800, display: "block" }}>Available Drivers & Trucks</b>
                  <small style={{ fontSize: "9px", color: "#64748b" }}>58 trucks · 64 drivers on shift</small>
                </div>
              </div>

              <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "7px", padding: "3px 6px", display: "flex", alignItems: "center", gap: "5px", width: "140px" }}>
                  <Search size={11} color="#94a3b8" />
                  <input placeholder="Search driver or truck..." style={{ border: 0, background: "transparent", width: "100%", fontSize: "9.5px", outline: "none" }} />
                </div>

                <div style={{ border: "1px solid #cbd5e1", borderRadius: "7px", background: "#ffffff", padding: "3px 8px", fontSize: "9.5px", color: "#334155", fontWeight: 600, display: "flex", alignItems: "center", gap: "3px", cursor: "pointer" }}>
                  Sort: <b>Available Capacity</b> <ChevronDown size={11} color="#94a3b8" />
                </div>

                <div style={{ display: "flex", border: "1px solid #cbd5e1", borderRadius: "7px", overflow: "hidden" }}>
                  <button type="button" onClick={() => setViewMode("grid")} style={{ border: 0, background: viewMode === "grid" ? "#f1f5f9" : "#fff", padding: "4px 6px", cursor: "pointer" }}>
                    <LayoutGrid size={12} color={viewMode === "grid" ? "#0f172a" : "#94a3b8"} />
                  </button>
                  <button type="button" onClick={() => setViewMode("list")} style={{ border: 0, background: viewMode === "list" ? "#f1f5f9" : "#fff", padding: "4px 6px", cursor: "pointer" }}>
                    <ListFilter size={12} color={viewMode === "list" ? "#0f172a" : "#94a3b8"} />
                  </button>
                </div>
              </div>
            </div>

            {/* Legend Row */}
            <div style={{ display: "flex", gap: "10px", fontSize: "9.5px", color: "#64748b" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> Available</span>
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2563eb" }} /> Recommended</span>
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#f59e0b" }} /> Nearly Full</span>
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#94a3b8" }} /> Offline</span>
              <span style={{ display: "flex", alignItems: "center", gap: "3px" }}><span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444" }} /> Unavailable</span>
            </div>

            {/* SCROLLABLE GRID CONTAINER (Fixes Window Height, Prevents Page Scroll) */}
            <div style={{ maxHeight: "250px", overflowY: "auto", paddingRight: "4px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {availableTrucksData.map((item) => (
                  <div key={item.id} style={{ border: `1.5px solid ${item.statusColor}`, background: "#ffffff", borderRadius: "12px", padding: "10px", display: "flex", flexDirection: "column", gap: "6px" }}>
                    {/* Top Profile Header */}
                    <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: item.avatarBg, color: "#ffffff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", position: "relative" }}>
                        {item.name.split(" ").map((n) => n[0]).join("")}
                        <span style={{ position: "absolute", bottom: 0, right: 0, width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", border: "1.5px solid #fff" }} />
                      </div>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                          <b style={{ fontSize: "11.5px", color: "#0f172a" }}>{item.name}</b>
                          <span style={{ background: item.statusBg, color: item.statusColor, fontSize: "8.5px", fontWeight: 800, padding: "1px 4px", borderRadius: "4px" }}>
                            {item.status}
                          </span>
                        </div>
                        <small style={{ fontSize: "8.5px", color: "#64748b" }}>{item.truck}</small>
                      </div>
                    </div>

                    {/* Capacity Bar */}
                    <div>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "9px", color: "#475569", marginBottom: "2px" }}>
                        <span>Capacity used</span>
                        <b style={{ color: "#0f172a" }}>{item.used} / {item.total} CBM <span style={{ color: "#10b981" }}>({item.freePct})</span></b>
                      </div>
                      <div style={{ height: "5px", width: "100%", background: "#f1f5f9", borderRadius: "3px", overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${(item.used / item.total) * 100}%`, background: "#10b981", borderRadius: "3px" }} />
                      </div>
                    </div>

                    {/* Metadata Grid */}
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "8.5px", color: "#64748b", background: "#f8fafc", padding: "3px 6px", borderRadius: "5px" }}>
                      <div>Zone: <b style={{ color: "#0f172a" }}>{item.zone}</b></div>
                      <div>Shift: <b style={{ color: "#0f172a" }}>{item.shift}</b></div>
                      <div>Jobs: <b style={{ color: "#0f172a" }}>{item.jobsToday}</b></div>
                    </div>

                    {/* Skill Badges */}
                    <div style={{ display: "flex", gap: "3px" }}>
                      {item.tags.map((t) => (
                        <span key={t} style={{ background: "#f1f5f9", color: "#475569", fontSize: "8.5px", fontWeight: 700, padding: "1.5px 5px", borderRadius: "4px" }}>
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons Row (Picture 1 Match: Red + Assign, 4 Icon buttons, Star Rating) */}
                    <div style={{ display: "flex", alignItems: "center", gap: "3px", marginTop: "2px" }}>
                      <button type="button" style={{ border: 0, background: "#ef4444", color: "#ffffff", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: "3px", boxShadow: "0 2px 4px rgba(239,68,68,0.2)" }}>
                        + Assign
                      </button>
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", width: "22px", height: "22px", borderRadius: "5px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                        <ListFilter size={11} color="#475569" />
                      </button>
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", width: "22px", height: "22px", borderRadius: "5px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                        <GitMerge size={11} color="#475569" />
                      </button>
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", width: "22px", height: "22px", borderRadius: "5px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                        <Phone size={11} color="#475569" />
                      </button>
                      <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", width: "22px", height: "22px", borderRadius: "5px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                        <Info size={11} color="#475569" />
                      </button>
                      <div style={{ marginLeft: "auto", fontSize: "9.5px", fontWeight: 800, color: "#334155", display: "flex", alignItems: "center", gap: "2px" }}>
                        <Star size={10} color="#f59e0b" fill="#f59e0b" /> {item.rating}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Footer */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "6px", borderTop: "1px solid #f1f5f9", fontSize: "10.5px", color: "#64748b" }}>
              <div>
                Drivers per page <input defaultValue="" style={{ width: "28px", border: "1px solid #cbd5e1", borderRadius: "4px", padding: "1px 3px", fontSize: "9px" }} /> 1–6 of 58 trucks
              </div>
              <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", fontSize: "10px", cursor: "pointer" }}>&lt;</button>
                <button type="button" style={{ border: 0, background: "#ef4444", borderRadius: "5px", width: "22px", height: "22px", color: "#fff", fontSize: "10px", fontWeight: 800, cursor: "pointer" }}>1</button>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", color: "#475569", fontSize: "10px", cursor: "pointer" }}>2</button>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", color: "#475569", fontSize: "10px", cursor: "pointer" }}>3</button>
                <span>...</span>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", color: "#475569", fontSize: "10px", cursor: "pointer" }}>10</button>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "5px", width: "22px", height: "22px", fontSize: "10px", cursor: "pointer" }}>&gt;</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* SELECT PICKUP & DROP-OFF AREAS MODAL (Picture Match) */}
      {isAreaModalOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(15, 23, 42, 0.45)",
            backdropFilter: "blur(4px)",
            zIndex: 9999,
            display: "grid",
            placeItems: "center",
            padding: "20px",
          }}
          onClick={() => setIsAreaModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "680px",
              background: "#ffffff",
              borderRadius: "16px",
              boxShadow: "0 20px 40px rgba(0,0,0,0.15)",
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              border: "1px solid #e2e8f0",
            }}
          >
            {/* Header */}
            <div style={{ padding: "18px 24px 14px", display: "flex", justifyContent: "space-between", alignItems: "flex-start", borderBottom: "1px solid #f1f5f9" }}>
              <div>
                <b style={{ fontSize: "16px", color: "#0f172a", fontWeight: 800, display: "block" }}>Select Pickup & Drop-off Areas</b>
                <small style={{ fontSize: "11px", color: "#64748b" }}>Filter jobs based on pickup and delivery locations.</small>
              </div>
              <button
                type="button"
                onClick={() => setIsAreaModalOpen(false)}
                style={{
                  border: "1px solid #e2e8f0",
                  background: "#f8fafc",
                  borderRadius: "50%",
                  width: "28px",
                  height: "28px",
                  display: "grid",
                  placeItems: "center",
                  cursor: "pointer",
                  color: "#64748b",
                  fontSize: "13px",
                  fontWeight: 700,
                }}
              >
                ✕
              </button>
            </div>

            {/* Split Columns Body */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #f1f5f9" }}>
              {/* Left Column: Pickup Areas */}
              <div style={{ padding: "16px", borderRight: "1px solid #f1f5f9", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <b style={{ fontSize: "12px", color: "#0f172a", fontWeight: 800 }}>Pickup Areas</b>
                  <span style={{ fontSize: "10.5px", color: "#64748b" }}>{selectedPickups.length} selected</span>
                </div>

                <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "6px 10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Search size={13} color="#94a3b8" />
                  <input
                    value={pickupSearch}
                    onChange={(e) => setPickupSearch(e.target.value)}
                    placeholder="Search pickup location..."
                    style={{ border: 0, background: "transparent", width: "100%", fontSize: "11px", outline: "none" }}
                  />
                </div>

                <div style={{ maxHeight: "220px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
                  {allPickupLocations
                    .filter((loc) => loc.toLowerCase().includes(pickupSearch.toLowerCase()))
                    .map((loc) => {
                      const isSel = selectedPickups.includes(loc);
                      return (
                        <div
                          key={loc}
                          onClick={() => {
                            setSelectedPickups((prev) =>
                              isSel ? prev.filter((p) => p !== loc) : [...prev, loc]
                            );
                          }}
                          style={{
                            padding: "8px 12px",
                            borderRadius: "8px",
                            background: isSel ? "#eff6ff" : "transparent",
                            color: isSel ? "#2563eb" : "#334155",
                            fontWeight: isSel ? 700 : 500,
                            fontSize: "12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <div
                            style={{
                              width: "16px",
                              height: "16px",
                              borderRadius: "50%",
                              border: isSel ? "none" : "1.5px solid #cbd5e1",
                              background: isSel ? "#2563eb" : "#ffffff",
                              display: "grid",
                              placeItems: "center",
                            }}
                          >
                            {isSel && <Check size={10} color="#ffffff" strokeWidth={3.5} />}
                          </div>
                          <span>{loc}</span>
                        </div>
                      );
                    })}
                </div>
              </div>

              {/* Right Column: Drop-off Areas */}
              <div style={{ padding: "16px", display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <b style={{ fontSize: "12px", color: "#0f172a", fontWeight: 800 }}>Drop-off Areas</b>
                  <span style={{ fontSize: "10.5px", color: "#64748b" }}>{selectedDropoffs.length} selected</span>
                </div>

                <div style={{ background: "#f8fafc", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "6px 10px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Search size={13} color="#94a3b8" />
                  <input
                    value={dropoffSearch}
                    onChange={(e) => setDropoffSearch(e.target.value)}
                    placeholder="Search drop-off location..."
                    style={{ border: 0, background: "transparent", width: "100%", fontSize: "11px", outline: "none" }}
                  />
                </div>

                <div style={{ maxHeight: "220px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "4px" }}>
                  {allDropoffLocations
                    .filter((loc) => loc.toLowerCase().includes(dropoffSearch.toLowerCase()))
                    .map((loc) => {
                      const isSel = selectedDropoffs.includes(loc);
                      return (
                        <div
                          key={loc}
                          onClick={() => {
                            setSelectedDropoffs((prev) =>
                              isSel ? prev.filter((d) => d !== loc) : [...prev, loc]
                            );
                          }}
                          style={{
                            padding: "8px 12px",
                            borderRadius: "8px",
                            background: isSel ? "#eff6ff" : "transparent",
                            color: isSel ? "#2563eb" : "#334155",
                            fontWeight: isSel ? 700 : 500,
                            fontSize: "12px",
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            cursor: "pointer",
                          }}
                        >
                          <div
                            style={{
                              width: "16px",
                              height: "16px",
                              borderRadius: "50%",
                              border: isSel ? "none" : "1.5px solid #cbd5e1",
                              background: isSel ? "#2563eb" : "#ffffff",
                              display: "grid",
                              placeItems: "center",
                            }}
                          >
                            {isSel && <Check size={10} color="#ffffff" strokeWidth={3.5} />}
                          </div>
                          <span>{loc}</span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>

            {/* Footer Summary & Action Buttons */}
            <div style={{ padding: "14px 20px", background: "#ffffff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#94a3b8", display: "block", letterSpacing: "0.5px" }}>SELECTED FILTERS</small>
                <div style={{ fontSize: "11px", color: "#334155", marginTop: "2px" }}>
                  Pickup: <b>{selectedPickups.length} selected</b> <span style={{ color: "#cbd5e1", margin: "0 4px" }}>|</span> Drop-off: <b>{selectedDropoffs.length} selected</b> <span style={{ color: "#cbd5e1", margin: "0 4px" }}>|</span> Time: <b>All</b>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedPickups([]);
                    setSelectedDropoffs([]);
                  }}
                  style={{
                    border: "1px solid #cbd5e1",
                    background: "#f8fafc",
                    color: "#475569",
                    borderRadius: "8px",
                    padding: "7px 16px",
                    fontSize: "11.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={() => setIsAreaModalOpen(false)}
                  style={{
                    border: 0,
                    background: "#ef4444",
                    color: "#ffffff",
                    borderRadius: "8px",
                    padding: "7px 20px",
                    fontSize: "11.5px",
                    fontWeight: 800,
                    cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(239,68,68,0.3)",
                  }}
                >
                  Apply Filter
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

{/* SCREEN 4: MAP ASSIGNMENT TAB */}
function MapAssignmentTab() {
  const [selectedJob, setSelectedJob] = useState<string | null>(null);

  const jobPins = [
    { id: "8 CBM", cbm: "8 CBM", color: "#10b981", left: 325, top: 290, glow: "rgba(16, 185, 129, 0.6)" },
    { id: "12 CBM", cbm: "12 CBM", color: "#06b6d4", left: 395, top: 350, glow: "rgba(6, 182, 212, 0.6)" },
    { id: "16 CBM", cbm: "16 CBM", color: "#94a3b8", left: 350, top: 400, glow: "rgba(148, 163, 184, 0.6)" },
    { id: "22 CBM", cbm: "22 CBM", color: "#f59e0b", left: 575, top: 240, glow: "rgba(245, 158, 11, 0.6)" },
    { id: "45 CBM", cbm: "45 CBM", color: "#2563eb", left: 670, top: 220, glow: "rgba(37, 99, 235, 0.6)" },
    { id: "18 CBM", cbm: "18 CBM", color: "#6366f1", left: 785, top: 275, glow: "rgba(99, 102, 241, 0.7)", isUrgent: true },
    { id: "14 CBM", cbm: "14 CBM", color: "#059669", left: 545, top: 380, glow: "rgba(5, 150, 105, 0.6)" },
    { id: "24 CBM", cbm: "24 CBM", color: "#ef4444", left: 445, top: 480, glow: "rgba(239, 68, 68, 0.7)" },
    { id: "20 CBM", cbm: "20 CBM", color: "#f59e0b", left: 735, top: 370, glow: "rgba(245, 158, 11, 0.6)" },
    { id: "10 CBM", cbm: "10 CBM", color: "#3b82f6", left: 635, top: 335, glow: "rgba(59, 130, 246, 0.7)" },
    { id: "4 CBM", cbm: "4 CBM", color: "#06b6d4", left: 705, top: 425, glow: "rgba(6, 182, 212, 0.6)" },
    { id: "32 CBM", cbm: "32 CBM", color: "#2563eb", left: 285, top: 500, glow: "rgba(37, 99, 235, 0.6)" },
    { id: "15 CBM", cbm: "15 CBM", color: "#10b981", left: 515, top: 570, glow: "rgba(16, 185, 129, 0.6)" },
    { id: "28 CBM", cbm: "28 CBM", color: "#ef4444", left: 615, top: 520, glow: "rgba(239, 68, 68, 0.7)" },
    { id: "38 CBM", cbm: "38 CBM", color: "#2563eb", left: 835, top: 490, glow: "rgba(37, 99, 235, 0.6)" },
  ];

  const activeSelectedPin = jobPins.find((p) => p.id === selectedJob) || jobPins[6]; // Default 14 CBM

  return (
    <main className="pb-page" style={{ position: "relative", width: "100%", height: "calc(100vh - 65px)", overflow: "hidden", background: "#f8fafc" }}>
      {/* Hide Scrollbars CSS */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none !important; }
        .no-scrollbar { -ms-overflow-style: none !important; scrollbar-width: none !important; }
      `}</style>

      {/* FULL BLEED EDGE-TO-EDGE SVG MAP CANVAS (NO CURVED OR CARD BORDER - Image 2 Exact Match) */}
      <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", zIndex: 1 }}>
        {/* Light Blue Winding River / Waterway Layer */}
        <path d="M 0 450 Q 250 400 580 480 T 1050 450 T 1400 500 L 1400 900 L 0 900 Z" fill="#7dd3fc" opacity="0.65" />
        <text x="350" y="580" fill="#0284c7" fontSize="11" fontWeight="800" letterSpacing="3" opacity="0.5">YARRA RIVER / PORT BAY</text>

        {/* Soft Green Geofence Ovals */}
        <ellipse cx="280" cy="200" rx="100" ry="45" fill="#bbf7d0" opacity="0.55" />
        <ellipse cx="980" cy="200" rx="110" ry="50" fill="#bbf7d0" opacity="0.55" />
        <ellipse cx="580" cy="580" rx="90" ry="42" fill="#bbf7d0" opacity="0.55" />

        {/* 3D Light Grey City Block Rectangles */}
        <rect x="110" y="240" width="70" height="40" rx="6" fill="#e2e8f0" opacity="0.5" />
        <rect x="300" y="290" width="60" height="35" rx="6" fill="#e2e8f0" opacity="0.5" />
        <rect x="490" y="300" width="80" height="45" rx="6" fill="#e2e8f0" opacity="0.5" />
        <rect x="720" y="310" width="75" height="40" rx="6" fill="#e2e8f0" opacity="0.5" />
        <rect x="750" y="190" width="75" height="40" rx="6" fill="#e2e8f0" opacity="0.5" />

        {/* White Street Grid Lines */}
        <line x1="0" y1="120" x2="100%" y2="120" stroke="#fff" strokeWidth="6" opacity="0.9" />
        <line x1="0" y1="230" x2="100%" y2="230" stroke="#fff" strokeWidth="6" opacity="0.9" />
        <line x1="0" y1="350" x2="100%" y2="350" stroke="#fff" strokeWidth="7" opacity="0.9" />
        <line x1="0" y1="470" x2="100%" y2="470" stroke="#fff" strokeWidth="6" opacity="0.9" />
        <line x1="260" y1="0" x2="260" y2="100%" stroke="#fff" strokeWidth="6" opacity="0.9" />
        <line x1="460" y1="0" x2="460" y2="100%" stroke="#fff" strokeWidth="7" opacity="0.9" />
        <line x1="700" y1="0" x2="700" y2="100%" stroke="#fff" strokeWidth="6" opacity="0.9" />
        <line x1="900" y1="0" x2="900" y2="100%" stroke="#fff" strokeWidth="6" opacity="0.9" />

        {/* Golden Yellow Arterial Dash Lines */}
        <line x1="0" y1="230" x2="100%" y2="230" stroke="#fde047" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />
        <line x1="0" y1="350" x2="100%" y2="350" stroke="#fde047" strokeWidth="3" strokeDasharray="6 4" opacity="0.8" />
        <line x1="460" y1="0" x2="460" y2="100%" stroke="#fde047" strokeWidth="3" strokeDasharray="6 4" opacity="0.8" />

        {/* District Name Watermark Labels */}
        <text x="280" y="110" fill="#94a3b8" fontSize="11" fontWeight="800" letterSpacing="2">NORTH QUARTER</text>
        <text x="540" y="110" fill="#94a3b8" fontSize="11" fontWeight="800" letterSpacing="2">MIDTOWN</text>
        <text x="940" y="110" fill="#94a3b8" fontSize="11" fontWeight="800" letterSpacing="2">EAST DISTRICT</text>
        <text x="550" y="320" fill="#94a3b8" fontSize="11" fontWeight="800" letterSpacing="2">CENTRAL</text>
        <text x="220" y="580" fill="#94a3b8" fontSize="11" fontWeight="800" letterSpacing="2">SOUTH BANK</text>
      </svg>

      {/* ROW 1: TOP FILTER CONTROLS BAR (Floating at top over map - Image 2 Match) */}
      <div style={{ position: "absolute", top: "14px", left: "20px", right: "20px", zIndex: 20, display: "flex", flexDirection: "column", gap: "10px" }}>
        <div className="no-scrollbar" style={{ background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "8px 12px", display: "flex", alignItems: "center", gap: "6px", overflow: "hidden", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }}>
          {[
            { icon: <Calendar size={12} color="#64748b" />, text: "Today" },
            { icon: <Briefcase size={12} color="#64748b" />, text: "All Business" },
            { icon: <MapPin size={12} color="#64748b" />, text: "All Zones" },
            { icon: <Home size={12} color="#64748b" />, text: "All Depots" },
            { icon: <Clock size={12} color="#64748b" />, text: "All Shifts" },
            { icon: <Truck size={12} color="#64748b" />, text: "Vehicle Type" },
            { icon: <Box size={12} color="#64748b" />, text: "Move Type" },
            { icon: <Flame size={12} color="#64748b" />, text: "Priority" },
            { icon: <Award size={12} color="#64748b" />, text: "Skill" },
            { icon: <Gauge size={12} color="#64748b" />, text: "Capacity" },
            { icon: <Tag size={12} color="#64748b" />, text: "Status" },
          ].map((f) => (
            <div key={f.text} style={{ border: "1px solid #cbd5e1", borderRadius: "8px", background: "#ffffff", padding: "4px 8px", fontSize: "10.5px", color: "#334155", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: "4px", whiteSpace: "nowrap" }}>
              {f.icon}
              <span>{f.text}</span>
              <ChevronDown size={11} color="#94a3b8" />
            </div>
          ))}

          {/* Search Booking Bar */}
          <div style={{ border: "1px solid #cbd5e1", borderRadius: "8px", background: "#ffffff", padding: "4px 10px", fontSize: "10.5px", color: "#94a3b8", display: "flex", alignItems: "center", gap: "6px", minWidth: "140px", whiteSpace: "nowrap" }}>
            <Search size={12} color="#94a3b8" />
            <span style={{ fontSize: "10.5px", color: "#94a3b8" }}>Search booking...</span>
          </div>

          {/* Far Right Chevron Dropdown Icon */}
          <div style={{ marginLeft: "auto", cursor: "pointer", paddingLeft: "4px", display: "flex", alignItems: "center" }}>
            <ChevronDown size={14} color="#64748b" />
          </div>
        </div>

        {/* ROW 2: SUMMARY COLOR BADGES & LIVE INDICATOR ROW (Floating below filters) */}
        <div style={{ display: "flex", gap: "8px", alignItems: "center", flexWrap: "wrap" }}>
          {[
            { label: "Total Jobs", val: "148", bg: "#2563eb", icon: <Briefcase size={12} /> },
            { label: "Unassigned", val: "42", bg: "#d97706", icon: <Inbox size={12} /> },
            { label: "Urgent", val: "8", bg: "#ef4444", icon: <Flame size={12} /> },
            { label: "Heavy Jobs", val: "14", bg: "#8b5cf6", icon: <ShoppingBag size={12} /> },
            { label: "Selected", val: "8", bg: "#4f46e5", icon: <CheckCircle2 size={12} /> },
            { label: "Recommended", val: "3", bg: "#059669", icon: <Sparkles size={12} /> },
          ].map(({ label, val, bg, icon }) => (
            <span key={label} style={{ background: bg, color: "#fff", fontSize: "11px", fontWeight: 700, padding: "5px 12px", borderRadius: "8px", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
              {icon} {label} <b style={{ fontSize: "12px" }}>{val}</b>
            </span>
          ))}

          {/* Live Updated Indicator */}
          <div style={{ marginLeft: "auto", background: "#ffffff", border: "1px solid #e2e8f0", padding: "4px 12px", borderRadius: "20px", fontSize: "10.5px", fontWeight: 700, color: "#0f172a", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 4px 12px rgba(0,0,0,0.04)" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} />
            <span>Live</span> <small style={{ color: "#94a3b8", fontWeight: 500 }}>Updated 12s ago</small>
          </div>
        </div>
      </div>

      {/* MAP JOB PINS WITH CLICKABLE SELECTION HALO */}
      {jobPins.map((pin) => {
        const isSelected = selectedJob === pin.id;
        return (
          <div
            key={pin.id}
            onClick={() => setSelectedJob(pin.id)}
            style={{
              position: "absolute",
              left: `${pin.left}px`,
              top: `${pin.top}px`,
              zIndex: isSelected ? 30 : 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              cursor: "pointer",
              padding: "8px",
              margin: "-8px",
              borderRadius: "12px",
              border: isSelected ? "1.5px solid #38bdf8" : "1.5px solid transparent",
              background: isSelected ? "rgba(56, 189, 248, 0.22)" : "transparent",
              boxShadow: isSelected ? "0 0 24px 6px rgba(56, 189, 248, 0.4)" : "none",
              transition: "all 0.2s ease",
            }}
          >
            <div style={{ background: pin.isUrgent ? "#a5b4fc" : "#fff", color: pin.isUrgent ? "#fff" : "#0f172a", border: "1px solid #cbd5e1", borderRadius: "6px", padding: "2px 6px", fontSize: "10px", fontWeight: 800, boxShadow: "0 2px 6px rgba(0,0,0,0.1)" }}>
              {pin.cbm}
            </div>
            <div style={{ width: "20px", height: "20px", borderRadius: "50% 50% 50% 0", background: pin.color, transform: "rotate(-45deg)", display: "grid", placeItems: "center", marginTop: "-3px", boxShadow: `0 0 14px 4px ${pin.glow}` }}>
              {pin.isUrgent ? (
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff", transform: "rotate(45deg)", fontSize: "9px", fontWeight: 900, color: "#6366f1", display: "grid", placeItems: "center" }}>!</div>
              ) : (
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#fff" }} />
              )}
            </div>
          </div>
        );
      })}

      {/* DYNAMIC POPUP MODAL CARD: JOB DETAIL (#JOB-1053 - Image 2 Exact Match) */}
      {selectedJob && activeSelectedPin && (
        <div
          style={{
            position: "absolute",
            left: `${activeSelectedPin.left - 130}px`,
            top: `${activeSelectedPin.top - 385}px`,
            zIndex: 45,
            width: "300px",
            background: "#ffffff",
            borderRadius: "20px",
            boxShadow: "0 18px 45px rgba(0,0,0,0.18)",
            overflow: "visible",
            border: "1px solid #cbd5e1",
            animation: "fadeIn 0.2s ease-in-out",
          }}
        >
          {/* Red Header Bar */}
          <div style={{ background: "#ef4444", padding: "12px 16px", color: "#ffffff", borderTopLeftRadius: "19px", borderTopRightRadius: "19px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div>
              <div style={{ fontSize: "9.5px", fontWeight: 800, letterSpacing: "0.5px", opacity: 0.9 }}>JOB DETAIL</div>
              <div style={{ fontSize: "18px", fontWeight: 900, letterSpacing: "-0.3px", marginTop: "1px" }}>#JOB-1053</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ background: "rgba(255,255,255,0.25)", color: "#ffffff", fontSize: "10px", fontWeight: 900, padding: "3px 8px", borderRadius: "6px" }}>
                URGENT
              </span>
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedJob(null);
                }}
                style={{ color: "#ffffff", fontSize: "18px", fontWeight: 700, cursor: "pointer", opacity: 0.9 }}
              >
                ×
              </span>
            </div>
          </div>

          {/* Card Content Body */}
          <div style={{ padding: "14px 16px 16px", display: "flex", flexDirection: "column", gap: "11px" }}>
            {/* Customer Profile Section */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#3b82f6", color: "#ffffff", fontWeight: 800, fontSize: "12px", display: "grid", placeItems: "center" }}>
                JC
              </div>
              <div>
                <b style={{ fontSize: "13.5px", fontWeight: 800, color: "#0f172a", display: "block" }}>John Carter</b>
                <small style={{ fontSize: "11px", color: "#64748b", fontWeight: 500 }}>VIP · Alpha Logistics</small>
              </div>
            </div>

            {/* PICKUP & DROP-OFF Side-by-Side Cards */}
            <div style={{ display: "flex", gap: "8px" }}>
              <div style={{ flex: 1, background: "#eff6ff", borderRadius: "12px", padding: "10px 12px" }}>
                <div style={{ fontSize: "9px", fontWeight: 800, color: "#2563eb", letterSpacing: "0.5px" }}>PICKUP</div>
                <div style={{ fontSize: "12px", fontWeight: 800, color: "#0f172a", margin: "2px 0 1px" }}>221B Baker St</div>
                <div style={{ fontSize: "10.5px", color: "#64748b", fontWeight: 600 }}>10:00 AM</div>
              </div>
              <div style={{ flex: 1, background: "#f0fdf4", borderRadius: "12px", padding: "10px 12px" }}>
                <div style={{ fontSize: "9px", fontWeight: 800, color: "#059669", letterSpacing: "0.5px" }}>DROP-OFF</div>
                <div style={{ fontSize: "12px", fontWeight: 800, color: "#0f172a", margin: "2px 0 1px" }}>14 Rose Ave</div>
                <div style={{ fontSize: "10.5px", color: "#64748b", fontWeight: 600 }}>02:00 PM</div>
              </div>
            </div>

            {/* Stat Metrics Grid */}
            <div style={{ display: "flex", gap: "6px" }}>
              <div style={{ flex: 1, background: "#f8fafc", borderRadius: "10px", padding: "6px", textAlign: "center" }}>
                <div style={{ fontSize: "8.5px", color: "#94a3b8", fontWeight: 700 }}>CBM</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>{activeSelectedPin.cbm.replace(" CBM", "")}</div>
              </div>
              <div style={{ flex: 1, background: "#f8fafc", borderRadius: "10px", padding: "6px", textAlign: "center" }}>
                <div style={{ fontSize: "8.5px", color: "#94a3b8", fontWeight: 700 }}>WEIGHT</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>1.2t</div>
              </div>
              <div style={{ flex: 1, background: "#f8fafc", borderRadius: "10px", padding: "6px", textAlign: "center" }}>
                <div style={{ fontSize: "8.5px", color: "#94a3b8", fontWeight: 700 }}>MOVE</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>Res.</div>
              </div>
              <div style={{ flex: 1, background: "#f8fafc", borderRadius: "10px", padding: "6px", textAlign: "center" }}>
                <div style={{ fontSize: "8.5px", color: "#94a3b8", fontWeight: 700 }}>ZONE</div>
                <div style={{ fontSize: "13px", fontWeight: 800, color: "#0f172a" }}>A</div>
              </div>
            </div>

            {/* Feature Badges */}
            <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
              <span style={{ background: "#f1f5f9", color: "#475569", fontSize: "10.5px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px" }}>Packing</span>
              <span style={{ background: "#f1f5f9", color: "#475569", fontSize: "10.5px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px" }}>Insurance</span>
              <span style={{ background: "#fffbeb", color: "#b45309", fontSize: "10.5px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px", display: "flex", alignItems: "center", gap: "4px" }}>
                <AlertTriangle size={11} color="#d97706" /> Fragile
              </span>
            </div>

            {/* Main Action Button Row */}
            <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "2px" }}>
              <button type="button" style={{ flex: 1, background: "#ef4444", color: "#ffffff", border: 0, borderRadius: "12px", padding: "10px", fontSize: "13px", fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", boxShadow: "0 4px 12px rgba(239,68,68,0.3)" }}>
                <CheckCircle2 size={15} color="#ffffff" /> Select Job
              </button>
              <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#475569", borderRadius: "12px", width: "40px", height: "40px", display: "grid", placeItems: "center", cursor: "pointer" }}>
                <ExternalLink size={15} color="#475569" />
              </button>
            </div>
          </div>

          {/* Speech Bubble Arrow Pointer at Bottom Center */}
          <div style={{ position: "absolute", bottom: "-7px", left: "50%", transform: "translateX(-50%) rotate(45deg)", width: "14px", height: "14px", background: "#ffffff", borderRight: "1px solid #cbd5e1", borderBottom: "1px solid #cbd5e1" }} />
        </div>
      )}

      {/* ACTIVE TRUCK MARKERS */}
      <div style={{ position: "absolute", left: "480px", top: "340px", zIndex: 12, background: "#059669", color: "#fff", borderRadius: "20px", padding: "4px 10px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 4px 12px rgba(5,150,105,0.4)" }}>
        <Truck size={13} color="#fff" />
        <span>T-12 · Daniel</span>
      </div>
      <div style={{ position: "absolute", left: "755px", top: "400px", zIndex: 12, background: "#059669", color: "#fff", borderRadius: "20px", padding: "4px 10px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 4px 12px rgba(5,150,105,0.4)" }}>
        <Truck size={13} color="#fff" />
        <span>T-06 · James</span>
      </div>
      <div style={{ position: "absolute", left: "370px", top: "445px", zIndex: 12, background: "#d97706", color: "#fff", borderRadius: "20px", padding: "4px 10px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 4px 12px rgba(217,119,6,0.4)" }}>
        <Truck size={13} color="#fff" />
        <span>T-15 · Rahul</span>
      </div>

      {/* OVERLAY CARD 1: Smart Suggestions Widget (Top Left Floating - Image 2 Match) */}
      <div style={{ position: "absolute", top: "120px", left: "20px", zIndex: 20, width: "255px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "12px 14px", boxShadow: "0 12px 30px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#8b5cf6", display: "grid", placeItems: "center" }}>
              <Sparkles size={14} color="#fff" />
            </div>
            <b style={{ fontSize: "13px", color: "#0f172a", fontWeight: 800 }}>Smart Suggestions</b>
          </div>
          <span style={{ background: "#f3e8ff", color: "#8b5cf6", fontSize: "10px", fontWeight: 800, padding: "2px 6px", borderRadius: "4px" }}>AI</span>
        </div>
        <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "8px 10px" }}>
          <div style={{ fontSize: "10px", fontWeight: 800, color: "#059669", display: "flex", alignItems: "center", gap: "4px" }}>
            <GitMerge size={12} color="#059669" /> MERGE
          </div>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>Jobs #1045 + #1048</div>
          <div style={{ fontSize: "10px", color: "#10b981", marginTop: "2px" }}>Save 28 minutes · Same route</div>
        </div>
        <div style={{ background: "#fffbeb", border: "1px solid #fef08a", borderRadius: "10px", padding: "8px 10px" }}>
          <div style={{ fontSize: "10px", fontWeight: 800, color: "#b45309", display: "flex", alignItems: "center", gap: "4px" }}>
            <AlertTriangle size={12} color="#d97706" /> WARNING
          </div>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>Truck #12 capacity</div>
          <div style={{ fontSize: "10px", color: "#d97706", marginTop: "2px" }}>Will exceed by 4 CBM</div>
        </div>
        <div style={{ background: "#eff6ff", border: "1px solid #bfdbfe", borderRadius: "10px", padding: "8px 10px" }}>
          <div style={{ fontSize: "10px", fontWeight: 800, color: "#1d4ed8", display: "flex", alignItems: "center", gap: "4px" }}>
            <Navigation size={12} color="#2563eb" /> NEARBY
          </div>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>Driver Rahul · Zone A</div>
          <div style={{ fontSize: "10px", color: "#2563eb", marginTop: "2px" }}>Save 14 km · Already nearby</div>
        </div>
        <div style={{ background: "#f5f3ff", border: "1px solid #ddd6fe", borderRadius: "10px", padding: "8px 10px" }}>
          <div style={{ fontSize: "10px", fontWeight: 800, color: "#6d28d9", display: "flex", alignItems: "center", gap: "4px" }}>
            <Layers size={12} color="#7c3aed" /> CLUSTER
          </div>
          <div style={{ fontSize: "11px", fontWeight: 700, color: "#0f172a", marginTop: "2px" }}>Zone 4 · 6 jobs</div>
          <div style={{ fontSize: "10px", color: "#7c3aed", marginTop: "2px" }}>Recommend single trip</div>
        </div>
      </div>

      {/* OVERLAY CARD 2: Map Legend (Bottom Left Floating - Image 2 Match) */}
      <div style={{ position: "absolute", bottom: "20px", left: "20px", zIndex: 20, width: "195px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "12px 14px", boxShadow: "0 12px 30px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", gap: "6px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "4px" }}>
          <b style={{ fontSize: "11px", fontWeight: 800, color: "#0f172a", letterSpacing: "0.5px" }}>LEGEND</b>
          <span style={{ color: "#94a3b8", fontSize: "12px", cursor: "pointer" }}>—</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} /> Normal Job</span>
          <b style={{ color: "#64748b" }}>8</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#f59e0b" }} /> Medium Priority</span>
          <b style={{ color: "#64748b" }}>3</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ef4444" }} /> Urgent</span>
          <b style={{ color: "#64748b" }}>3</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2563eb" }} /> Commercial</span>
          <b style={{ color: "#64748b" }}>3</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8b5cf6" }} /> Storage</span>
          <b style={{ color: "#64748b" }}>2</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#94a3b8" }} /> Assigned</span>
          <b style={{ color: "#64748b" }}>106</b>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "11px", color: "#334155" }}>
          <span style={{ display: "flex", alignItems: "center", gap: "6px" }}><Truck size={12} color="#10b981" /> Active Truck</span>
          <b style={{ color: "#64748b" }}>3</b>
        </div>
      </div>

      {/* OVERLAY CARD 3: Selected CBM Progress Ring (Bottom Right Floating - Above Quick Search - Image 2 Match) */}
      <div style={{ position: "absolute", bottom: "85px", right: "20px", zIndex: 20, width: "155px", background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "18px", padding: "14px", boxShadow: "0 12px 30px rgba(0,0,0,0.1)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
        <div style={{ fontSize: "9.5px", fontWeight: 800, color: "#64748b", letterSpacing: "0.5px" }}>SELECTED CBM</div>

        <div style={{ position: "relative", width: "90px", height: "90px", display: "grid", placeItems: "center" }}>
          <svg width="90" height="90" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="42" fill="none" stroke="#f1f5f9" strokeWidth="9" />
            <circle cx="50" cy="50" r="42" fill="none" stroke="#10b981" strokeWidth="9" strokeDasharray="264" strokeDashoffset="52" strokeLinecap="round" transform="rotate(-90 50 50)" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#0f172a", lineHeight: "1" }}>
              48<span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600 }}>/60</span>
            </div>
            <div style={{ fontSize: "10px", fontWeight: 800, color: "#10b981", marginTop: "2px" }}>80%</div>
          </div>
        </div>

        <div style={{ fontSize: "10px", color: "#475569" }}>
          Weight: <b style={{ color: "#0f172a" }}>1.8 / 2.5 ton</b>
        </div>
      </div>

      {/* OVERLAY FLOATING ACTION BAR (Bottom Center - Image 2 Exact 100% Match) */}
      <div style={{ position: "absolute", bottom: "20px", left: "50%", transform: "translateX(-50%)", zIndex: 25, background: "#ffffff", border: "1px solid #e2e8f0", borderRadius: "18px", padding: "10px 18px", boxShadow: "0 10px 30px rgba(0,0,0,0.12)", display: "flex", alignItems: "center", gap: "12px", whiteSpace: "nowrap" }}>
        {/* Solid Red Badge */}
        <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#ef4444", color: "#fff", fontWeight: 800, fontSize: "14px", display: "grid", placeItems: "center", flexShrink: 0 }}>
          8
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div style={{ fontSize: "12.5px", fontWeight: 800, color: "#0f172a", lineHeight: "1.2", whiteSpace: "nowrap" }}>Jobs Selected</div>
          <div style={{ fontSize: "10.5px", color: "#64748b", whiteSpace: "nowrap" }}>Total: 68 CBM · 2.4 ton</div>
        </div>

        {/* Vertical Divider */}
        <div style={{ width: "1px", height: "26px", background: "#e2e8f0", margin: "0 4px", flexShrink: 0 }} />

        {/* Action Buttons (Single Line, No Wrap - Image 2 Match) */}
        <button type="button" style={{ border: 0, background: "#ef4444", color: "#ffffff", borderRadius: "10px", padding: "8px 16px", fontSize: "12.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap", boxShadow: "0 4px 12px rgba(239,68,68,0.25)" }}>
          <Truck size={14} color="#ffffff" /> <span>Assign Truck</span>
        </button>

        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "10px", padding: "8px 16px", fontSize: "12.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" }}>
          <UserCheck size={14} color="#475569" /> <span>Assign Driver</span>
        </button>

        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "10px", padding: "8px 16px", fontSize: "12.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" }}>
          <Zap size={14} color="#475569" /> <span>Optimize Route</span>
        </button>

        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#334155", borderRadius: "10px", padding: "8px 16px", fontSize: "12.5px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", gap: "6px", whiteSpace: "nowrap" }}>
          <Layers size={14} color="#475569" /> <span>Create Run</span>
        </button>

        <button type="button" style={{ border: "1px solid #e2e8f0", background: "#ffffff", color: "#64748b", width: "32px", height: "32px", borderRadius: "8px", fontSize: "15px", fontWeight: 700, cursor: "pointer", display: "grid", placeItems: "center", flexShrink: 0 }}>
          ×
        </button>
      </div>

      {/* FLOATING QUICK SEARCH BAR (Far Bottom Right - Image 2 Match) */}
      <div style={{ position: "absolute", right: "20px", bottom: "20px", width: "250px", zIndex: 20 }}>
        <div style={{ background: "#fff", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "6px 10px", display: "flex", alignItems: "center", gap: "6px", boxShadow: "0 6px 16px rgba(0,0,0,0.08)" }}>
          <Search size={13} color="#94a3b8" />
          <input placeholder="Quick search: Job ID, Customer..." style={{ border: 0, background: "transparent", width: "100%", fontSize: "10.5px", outline: "none", color: "#334155" }} />
          <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#ef4444", color: "#fff", display: "grid", placeItems: "center", fontSize: "10px", fontWeight: 800, cursor: "pointer" }}>→</div>
        </div>
        <div style={{ fontSize: "9.5px", color: "#94a3b8", marginTop: "4px", paddingLeft: "4px" }}>
          Recent: <span style={{ color: "#2563eb", fontWeight: 700 }}>#JOB-1042</span> John Carter · Baker St
        </div>
      </div>

      {/* RIGHT FLOATING MAP TOOLBAR (Vertical Palette - Image 2 Match) */}
      <div style={{ position: "absolute", right: "20px", top: "120px", display: "flex", flexDirection: "column", gap: "6px", zIndex: 20 }}>
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "12px", boxShadow: "0 6px 16px rgba(0,0,0,0.08)", display: "flex", flexDirection: "column" }}>
          <button type="button" style={{ border: 0, background: "transparent", width: "32px", height: "32px", fontSize: "16px", fontWeight: 700, cursor: "pointer" }}>+</button>
          <div style={{ height: "1px", background: "#f1f5f9" }} />
          <button type="button" style={{ border: 0, background: "transparent", width: "32px", height: "32px", fontSize: "16px", fontWeight: 700, cursor: "pointer" }}>−</button>
        </div>

        {[
          <Navigation key="nav" size={14} color="#475569" />,
          <AlertTriangle key="cone" size={14} color="#475569" />,
          <Layers key="lay" size={14} color="#475569" />,
          <SlidersHorizontal key="rul" size={14} color="#475569" />,
          <Compass key="comp" size={14} color="#475569" />,
          <Home key="home" size={14} color="#475569" />,
          <Maximize2 key="max" size={14} color="#475569" />,
        ].map((icon, idx) => (
          <button key={idx} type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", width: "32px", height: "32px", borderRadius: "10px", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "0 4px 12px rgba(0,0,0,0.06)" }}>
            {icon}
          </button>
        ))}
      </div>
    </main>
  );
}

{/* SCREEN 5: LIVE TRACKING TAB */}
function LiveTrackingTab() {
  const [isMapViewOpen, setIsMapViewOpen] = useState(false);

  return (
    <main className="pb-page" style={{ padding: "20px 28px", display: "flex", flexDirection: "column", gap: "16px" }}>
      {/* Top Controls Toolbar */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          {/* Back Arrow Redirects to Dashboard (Image 2 -> Image 3) */}
          <button
            type="button"
            onClick={() => setIsMapViewOpen(false)}
            title="Back to Dashboard"
            style={{ border: 0, background: "transparent", padding: "6px 8px", cursor: "pointer", display: "grid", placeItems: "center", color: "#475569" }}
          >
            <ArrowLeft size={18} />
          </button>
          <div style={{ height: "20px", width: "1px", background: "#cbd5e1" }} />

          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#334155", fontWeight: 600 }}>
            <Calendar size={14} style={{ color: "#94a3b8" }} /> Tue, 28 Jul 2026
          </div>
          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#64748b", fontWeight: 600, cursor: "pointer" }}>
            <MapPin size={14} style={{ color: "#94a3b8" }} /> All Regions <ChevronDown size={14} />
          </div>
          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#64748b", fontWeight: 600, cursor: "pointer" }}>
            <Clock size={14} style={{ color: "#94a3b8" }} /> All Shifts <ChevronDown size={14} />
          </div>
          <div style={{ position: "relative", width: "280px" }}>
            <Search size={14} style={{ position: "absolute", left: "10px", top: "11px", color: "#94a3b8" }} />
            <input placeholder="Search truck, driver, job, customer, registration..." style={{ width: "100%", height: "36px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", paddingRight: "54px", fontSize: "11.5px", outline: "none" }} />
            <span style={{ position: "absolute", right: "8px", top: "8px", fontSize: "10px", color: "#94a3b8", display: "flex", gap: "2px" }}>
              <span style={{ background: "#f1f5f9", padding: "1px 5px", borderRadius: "4px", border: "1px solid #e2e8f0" }}>⌘</span>
              <span style={{ background: "#f1f5f9", padding: "1px 5px", borderRadius: "4px", border: "1px solid #e2e8f0" }}>K</span>
            </span>
          </div>
        </div>

        <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
          <span style={{ fontSize: "11px", color: "#10b981", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> LIVE <small style={{ color: "#94a3b8", marginLeft: "2px" }}>· 15s refresh</small>
          </span>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", color: "#475569", fontWeight: 600, cursor: "pointer" }}>City</button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "6px 12px", fontSize: "12px", color: "#475569", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
            <Download size={13} /> Export
          </button>
          <button
            type="button"
            onClick={() => setIsMapViewOpen(!isMapViewOpen)}
            style={{ border: "1px solid #ef4444", background: isMapViewOpen ? "#ef4444" : "#fff", borderRadius: "8px", padding: "6px 14px", fontSize: "12px", color: isMapViewOpen ? "#fff" : "#ef4444", fontWeight: 700, cursor: "pointer", transition: "all 0.2s ease" }}
          >
            {isMapViewOpen ? "Close Map" : "Open Map"}
          </button>
          <button type="button" style={{ border: 0, background: "#ef4444", color: "#fff", borderRadius: "8px", padding: "6px 16px", fontSize: "12px", fontWeight: 700, cursor: "pointer" }}>Publish</button>
        </div>
      </div>

      {/* 8 Real-time Telematics Stat Cards (IMAGE 1 MATCH) */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: "10px" }}>
        {[
          { title: "Active Trucks", mainVal: "28", subVal: "/ 32", badge: "↗ +2", bBg: "#ecfdf5", bColor: "#10b981", iBg: "#f0f5ff", iColor: "#6366f1", icon: Truck },
          { title: "Drivers Online", mainVal: "34", badge: "87%", bBg: "#ecfdf5", bColor: "#10b981", iBg: "#ecfdf5", iColor: "#10b981", icon: UsersRound },
          { title: "Jobs Completed", mainVal: "284", badge: "↗ +24", bBg: "#ecfdf5", bColor: "#10b981", iBg: "#eff6ff", iColor: "#2563eb", icon: CheckCircle2 },
          { title: "Jobs In Progress", mainVal: "128", badge: "58%", bBg: "#f3e8ff", bColor: "#8b5cf6", iBg: "#f3e8ff", iColor: "#8b5cf6", icon: Sparkles },
          { title: "Delayed Deliveries", mainVal: "7", badge: "+3", bBg: "#fef2f2", bColor: "#ef4444", iBg: "#fff5f5", iColor: "#ef4444", icon: AlertTriangle },
          { title: "Idle Vehicles", mainVal: "4", badge: "Idle", bBg: "#fffbeb", bColor: "#d97706", iBg: "#fffbeb", iColor: "#d97706", icon: Clock },
          { title: "ETA Accuracy", mainVal: "94%", badge: "+2%", bBg: "#ecfdf5", bColor: "#10b981", iBg: "#ecfdf5", iColor: "#10b981", icon: Gauge },
          { title: "Distance Today", mainVal: "2,184", subVal: "km", badge: "-8%", bBg: "#f1f5f9", bColor: "#64748b", iBg: "#f0f5ff", iColor: "#6366f1", icon: RouteIcon },
        ].map(({ title, mainVal, subVal, badge, bBg, bColor, iBg, iColor, icon: Icon }) => (
          <div key={title} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: iBg, color: iColor, display: "grid", placeItems: "center" }}>
                <Icon size={12} />
              </div>
              <span style={{ background: bBg, color: bColor, fontSize: "9px", fontWeight: 700, padding: "1px 5px", borderRadius: "4px" }}>{badge}</span>
            </div>
            <b style={{ fontSize: "16px", color: "#0f172a", display: "block", marginTop: "8px" }}>
              {mainVal} {subVal && <small style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 500 }}>{subVal}</small>}
            </b>
            <small style={{ fontSize: "9px", fontWeight: 700, color: "#94a3b8", display: "block" }}>{title}</small>
          </div>
        ))}
      </div>

      {/* MAIN CONTENT AREA: MAP VIEW OR 2-PANEL DASHBOARD VIEW */}
      {isMapViewOpen ? (
        /* FULL FLEET MAP VIEW (IMAGE 1 & 2 MATCH) */
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "18px", overflow: "hidden", display: "flex", flexDirection: "column", minHeight: "680px", position: "relative" }}>
          {/* Map Header Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 20px", borderBottom: "1px solid #f1f5f9", background: "#fff", zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#eff6ff", color: "#2563eb", display: "grid", placeItems: "center" }}>
                <MapPin size={14} />
              </div>
              <b style={{ fontSize: "14px", color: "#0f172a" }}>Live Fleet Map</b>
              <small style={{ color: "#64748b", fontSize: "11px" }}>28 vehicles tracked · Real-time GPS · 15s refresh</small>
            </div>

            <div style={{ display: "flex", gap: "6px", fontSize: "11px", fontWeight: 600 }}>
              <span style={{ background: "#f1f5f9", color: "#0f172a", padding: "4px 12px", borderRadius: "6px", cursor: "pointer" }}>Map</span>
              <span style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#64748b", padding: "4px 12px", borderRadius: "6px", cursor: "pointer" }}>Satellite</span>
              <span style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#64748b", padding: "4px 12px", borderRadius: "6px", cursor: "pointer" }}>Terrain</span>
              <span style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#64748b", padding: "4px 12px", borderRadius: "6px", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                <Maximize2 size={12} /> Fullscreen
              </span>
            </div>
          </div>

          {/* Map Canvas & Interactive Elements Overlay */}
          <div style={{ flex: 1, minHeight: "620px", position: "relative", background: "#f8fafc", overflow: "hidden" }}>
            {/* SVG Map Canvas Background (Coastline, Bay, Roads, Routes & Nodes) */}
            <svg style={{ width: "100%", height: "100%", position: "absolute", inset: 0 }}>
              {/* Port Phillip Bay Ocean Water at Bottom */}
              <path d="M 0 420 Q 300 400 600 430 T 1200 410 L 1200 600 L 0 600 Z" fill="#e0f2fe" opacity="0.9" />
              <text x="460" y="520" fill="#93c5fd" fontSize="11" fontWeight="800" letterSpacing="4" opacity="0.6">PORT PHILLIP BAY</text>

              {/* Geofence Shaded Soft Green Ovals (Matching Image 1) */}
              <ellipse cx="140" cy="220" rx="90" ry="42" fill="#bbf7d0" opacity="0.65" />
              <ellipse cx="580" cy="140" rx="105" ry="48" fill="#bbf7d0" opacity="0.65" />
              <ellipse cx="340" cy="390" rx="80" ry="38" fill="#bbf7d0" opacity="0.65" />

              {/* 3D Light Grey City Block Rectangles */}
              <rect x="70" y="190" width="70" height="40" rx="6" fill="#e2e8f0" opacity="0.5" />
              <rect x="260" y="240" width="60" height="35" rx="6" fill="#e2e8f0" opacity="0.5" />
              <rect x="420" y="250" width="80" height="45" rx="6" fill="#e2e8f0" opacity="0.5" />
              <rect x="620" y="260" width="75" height="40" rx="6" fill="#e2e8f0" opacity="0.5" />

              {/* Golden Yellow Road Grid Lines */}
              <line x1="0" y1="220" x2="100%" y2="220" stroke="#fde047" strokeWidth="3.5" opacity="0.7" />
              <line x1="0" y1="320" x2="100%" y2="320" stroke="#fde047" strokeWidth="4" opacity="0.8" />
              <line x1="0" y1="420" x2="100%" y2="420" stroke="#fde047" strokeWidth="3" opacity="0.7" />
              <line x1="180" y1="0" x2="180" y2="420" stroke="#fde047" strokeWidth="3" opacity="0.7" />
              <line x1="400" y1="0" x2="400" y2="430" stroke="#fde047" strokeWidth="4" opacity="0.8" />
              <line x1="640" y1="0" x2="640" y2="420" stroke="#fde047" strokeWidth="3.5" opacity="0.7" />
              <line x1="860" y1="0" x2="860" y2="420" stroke="#fde047" strokeWidth="3" opacity="0.7" />

              {/* Route Lines (Cyan, Purple, Red Main Route, Orange) */}
              <path d="M 100 370 Q 280 180 600 230 T 900 410" fill="none" stroke="#06b6d4" strokeWidth="3" strokeDasharray="6 4" />
              <path d="M 100 370 Q 240 300 480 320 T 780 460" fill="none" stroke="#8b5cf6" strokeWidth="3.5" />
              <path d="M 100 370 Q 320 260 500 300 T 920 270" fill="none" stroke="#ef4444" strokeWidth="4" />
              <path d="M 100 370 Q 380 440 580 380 T 820 440" fill="none" stroke="#f59e0b" strokeWidth="3" />

              {/* Street Name Labels */}
              <text x="200" y="210" fill="#64748b" fontSize="11" fontWeight="700" letterSpacing="1">VICTORIA ST</text>
              <text x="420" y="310" fill="#64748b" fontSize="11" fontWeight="700" letterSpacing="1">COLLINS ST</text>
              <text x="420" y="410" fill="#64748b" fontSize="11" fontWeight="700" letterSpacing="1">KING ST</text>
              <text x="420" y="490" fill="#64748b" fontSize="11" fontWeight="700" letterSpacing="1">FLINDERS ST</text>
            </svg>

            {/* 1:1 Warehouse Hub Base Marker (Matching Image 2) */}
            <div style={{ position: "absolute", left: "95px", top: "330px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", zIndex: 10 }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#0f172a", color: "#fff", display: "grid", placeItems: "center", boxShadow: "0 8px 20px rgba(15,23,42,0.3)" }}>
                <Home size={20} color="#fff" />
              </div>
              <b style={{ fontSize: "10px", fontWeight: 800, color: "#0f172a", letterSpacing: "0.5px" }}>WAREHOUSE</b>
            </div>

            {/* Route Nodes & Vehicle Markers with Soft Blurred Glow Dots (Image 1 Close-up Match) */}
            {/* Orange T7 Node with Warning Icon on Top Cyan Route */}
            <div style={{ position: "absolute", left: "125px", top: "275px", zIndex: 6 }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#f59e0b", color: "#fff", display: "grid", placeItems: "center", filter: "blur(1.8px)", opacity: 0.85, boxShadow: "0 0 12px 3px rgba(245, 158, 11, 0.7)", cursor: "pointer" }}>
                <AlertTriangle size={11} color="#fff" />
              </div>
            </div>

            {/* Step 1 Circle Node */}
            <div style={{ position: "absolute", left: "205px", top: "310px", zIndex: 6 }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fff", border: "2px solid #6366f1", color: "#6366f1", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", cursor: "pointer" }}>
                1
              </div>
            </div>

            {/* Step 2 Circle Node */}
            <div style={{ position: "absolute", left: "305px", top: "260px", zIndex: 6 }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fff", border: "2px solid #6366f1", color: "#6366f1", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", cursor: "pointer" }}>
                2
              </div>
            </div>

            {/* Step 4 Circle Node */}
            <div style={{ position: "absolute", left: "610px", top: "295px", zIndex: 6 }}>
              <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fff", border: "2px solid #6366f1", color: "#6366f1", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", cursor: "pointer" }}>
                4
              </div>
            </div>

            {/* T12 Selected Vehicle Node (Crisp Node + Soft Purple Halo) */}
            <div style={{ position: "absolute", left: "360px", top: "285px", zIndex: 10 }}>
              <div style={{ width: "30px", height: "30px", borderRadius: "50%", background: "#6366f1", border: "2px solid #fff", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center", boxShadow: "0 0 18px 6px rgba(99, 102, 241, 0.6)", cursor: "pointer" }}>
                T12
              </div>
            </div>

            {/* T4 Red Vehicle Node (Soft Red Blur Circle) */}
            <div style={{ position: "absolute", left: "410px", top: "275px", zIndex: 8 }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#ef4444", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(1.8px)", opacity: 0.85, boxShadow: "0 0 14px 4px rgba(239, 68, 68, 0.8)", cursor: "pointer" }}>
                T4
              </div>
            </div>

            {/* Pink Teardrop Location Pin */}
            <div style={{ position: "absolute", left: "440px", top: "265px", zIndex: 8 }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50% 50% 50% 0", background: "#ec4899", border: "2px solid #fff", transform: "rotate(-45deg)", display: "grid", placeItems: "center", boxShadow: "0 0 14px 4px rgba(236,72,153,0.7)", cursor: "pointer" }}>
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#fff" }} />
              </div>
            </div>

            {/* Red Exclamation Warning Marker ! */}
            <div style={{ position: "absolute", left: "475px", top: "330px", zIndex: 8 }}>
              <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: "#ef4444", border: "2px solid #fff", color: "#fff", fontSize: "11px", fontWeight: 900, display: "grid", placeItems: "center", boxShadow: "0 0 12px 3px rgba(239, 68, 68, 0.7)", cursor: "pointer" }}>
                !
              </div>
            </div>

            {/* T7 Orange Vehicle Node (Soft Orange Blur Circle) */}
            <div style={{ position: "absolute", left: "535px", top: "355px", zIndex: 8 }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#f59e0b", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(2px)", opacity: 0.85, boxShadow: "0 0 14px 4px rgba(245, 158, 11, 0.8)", cursor: "pointer" }}>
                T7
              </div>
            </div>

            {/* Green T8 Vehicle Node (Top Middle - Soft Green Blur Circle) */}
            <div style={{ position: "absolute", left: "295px", top: "180px", zIndex: 8 }}>
              <div style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#10b981", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(2px)", opacity: 0.85, boxShadow: "0 0 16px 5px rgba(16, 185, 129, 0.8)", cursor: "pointer" }}>
                T8
              </div>
            </div>

            {/* Green T8 Vehicle Node (Far Right Top - Soft Green Blur Circle) */}
            <div style={{ position: "absolute", left: "585px", top: "140px", zIndex: 8 }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#10b981", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(2.5px)", opacity: 0.85, boxShadow: "0 0 20px 6px rgba(16, 185, 129, 0.85)", cursor: "pointer" }}>
                T8
              </div>
            </div>

            {/* Cyan T8 Vehicle Node (Lower Left - Soft Cyan Blur Circle) */}
            <div style={{ position: "absolute", left: "215px", top: "390px", zIndex: 8 }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#06b6d4", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(2px)", opacity: 0.85, boxShadow: "0 0 14px 4px rgba(6, 182, 212, 0.8)", cursor: "pointer" }}>
                T8
              </div>
            </div>

            {/* Green T5 Vehicle Node (Bottom Middle - Soft Green Blur Circle) */}
            <div style={{ position: "absolute", left: "310px", top: "460px", zIndex: 8 }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#10b981", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(2px)", opacity: 0.85, boxShadow: "0 0 14px 4px rgba(16, 185, 129, 0.8)", cursor: "pointer" }}>
                T5
              </div>
            </div>

            {/* Green T10 Vehicle Node (Far Right Bottom - Soft Green Blur Circle) */}
            <div style={{ position: "absolute", left: "705px", top: "450px", zIndex: 8 }}>
              <div style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#10b981", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center", filter: "blur(2px)", opacity: 0.85, boxShadow: "0 0 14px 4px rgba(16, 185, 129, 0.8)", cursor: "pointer" }}>
                T10
              </div>
            </div>

            {/* Left Map Toolbar Controls (MATCHING SCREENSHOT) */}
            <div style={{ position: "absolute", left: "16px", top: "16px", display: "flex", flexDirection: "column", gap: "6px", zIndex: 20 }}>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "10px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column" }}>
                <button type="button" style={{ border: 0, background: "transparent", width: "32px", height: "32px", fontSize: "16px", fontWeight: 700, cursor: "pointer" }}>+</button>
                <div style={{ height: "1px", background: "#f1f5f9" }} />
                <button type="button" style={{ border: 0, background: "transparent", width: "32px", height: "32px", fontSize: "16px", fontWeight: 700, cursor: "pointer" }}>−</button>
              </div>

              {[
                { title: "Incident", Icon: AlertTriangle, color: "#d97706" },
                { title: "Layers", Icon: Layers, color: "#475569" },
                { title: "Target", Icon: RotateCw, color: "#475569" },
                { title: "Expand", Icon: Maximize2, color: "#475569" },
                { title: "Geofence", Icon: MapPin, color: "#10b981" },
              ].map(({ title, Icon, color }) => (
                <button key={title} title={title} type="button" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#fff", border: "1px solid #e2e8f0", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", display: "grid", placeItems: "center", color, cursor: "pointer" }}>
                  <Icon size={14} />
                </button>
              ))}

              <div title="Current Location" style={{ width: "32px", height: "32px", borderRadius: "10px", background: "linear-gradient(135deg, #6366f1, #4f46e5)", color: "#fff", display: "grid", placeItems: "center", cursor: "pointer", boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)" }}>
                <Navigation size={14} fill="#fff" />
              </div>
            </div>

            {/* Overlay Card 1: Selected Vehicle Popup (Top Right Overlay) */}
            <div style={{ position: "absolute", right: "160px", top: "16px", width: "275px", background: "#fff", border: "2px solid #ef4444", borderRadius: "16px", padding: "14px", boxShadow: "0 12px 30px rgba(0,0,0,0.12)", zIndex: 25, display: "flex", flexDirection: "column", gap: "10px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#ef4444", color: "#fff", fontSize: "13px", fontWeight: 800, display: "grid", placeItems: "center" }}>T12</span>
                  <div>
                    <b style={{ fontSize: "14px", color: "#0f172a", display: "block" }}>Truck 12 · Daniel K.</b>
                    <small style={{ color: "#94a3b8", fontSize: "11px" }}>ABC-123 · Isuzu NQR</small>
                  </div>
                </div>
                <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer" }}><X size={14} /></button>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "8px 10px" }}>
                  <small style={{ fontSize: "10px", color: "#64748b", display: "block" }}>Speed</small>
                  <b style={{ fontSize: "14px", color: "#0f172a", fontWeight: 800 }}>62 km/h</b>
                </div>
                <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "8px 10px" }}>
                  <small style={{ fontSize: "10px", color: "#64748b", display: "block" }}>ETA</small>
                  <b style={{ fontSize: "14px", color: "#0f172a", fontWeight: 800 }}>2:15 PM</b>
                </div>
                <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "8px 10px" }}>
                  <small style={{ fontSize: "10px", color: "#64748b", display: "block" }}>Next Stop</small>
                  <b style={{ fontSize: "12.5px", color: "#0f172a", fontWeight: 700 }}>Apex Furniture</b>
                </div>
                <div style={{ background: "#f8fafc", borderRadius: "10px", padding: "8px 10px" }}>
                  <small style={{ fontSize: "10px", color: "#64748b", display: "block" }}>Remaining</small>
                  <b style={{ fontSize: "12.5px", color: "#0f172a", fontWeight: 700 }}>4 stops · 36 km</b>
                </div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px" }}>
                  <span style={{ color: "#475569" }}>Capacity: <b>38 / 45 CBM</b></span>
                  <span style={{ color: "#ef4444", fontWeight: 800 }}>84%</span>
                </div>
                <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "3px", overflow: "hidden", marginTop: "4px" }}>
                  <div style={{ height: "100%", width: "84%", background: "#ef4444", borderRadius: "3px" }} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr 1fr", gap: "6px", marginTop: "2px" }}>
                <button type="button" style={{ border: 0, background: "#fff1f2", color: "#ef4444", borderRadius: "10px", padding: "8px", fontSize: "11px", fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}><Phone size={12} color="#ef4444" /> Call</button>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f8fafc", color: "#334155", borderRadius: "10px", padding: "8px", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}><MessageSquare size={12} color="#475569" /> Message</button>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f8fafc", color: "#334155", borderRadius: "10px", padding: "8px", fontSize: "11px", fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: "4px" }}><Info size={12} color="#475569" /> Details</button>
              </div>
            </div>

            {/* Overlay Card 2: Fleet Status Widget (Top Right Edge Overlay) */}
            <div style={{ position: "absolute", right: "16px", top: "16px", width: "135px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 12px", boxShadow: "0 4px 16px rgba(0,0,0,0.06)", zIndex: 20, fontSize: "10.5px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px", marginBottom: "8px", color: "#0f172a", fontWeight: 700 }}>
                <Info size={13} style={{ color: "#475569" }} />
                <span>Fleet Status</span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "5px", color: "#334155" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6366f1" }} /> T12 · Selected · 3/7 stops</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10b981" }} /> 18 trucks - On Route</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#f59e0b" }} /> 4 trucks - Loading/Idle</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#06b6d4" }} /> 2 trucks · Returning</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ef4444" }} /> 3 trucks - Delayed</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#64748b" }} /> 4 trucks - Offline</div>
              </div>
              <div style={{ borderTop: "1px solid #f1f5f9", marginTop: "8px", paddingTop: "6px", display: "flex", flexDirection: "column", gap: "4px", fontSize: "9.5px", color: "#475569" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "2px", background: "#1e293b" }} /> Warehouse</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ef4444" }} /> Incident</div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}><span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#ec4899" }} /> Customer</div>
              </div>
            </div>

            {/* Overlay Card 3: Live Traffic Alerts (Middle Right Overlay) */}
            <div style={{ position: "absolute", right: "16px", top: "245px", width: "175px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 12px", boxShadow: "0 4px 16px rgba(0,0,0,0.06)", zIndex: 20, display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <small style={{ fontSize: "11px", fontWeight: 800, color: "#ef4444", display: "flex", alignItems: "center", gap: "4px" }}>
                  <AlertTriangle size={13} color="#ef4444" /> Live Traffic
                </small>
                <small style={{ fontSize: "9.5px", color: "#94a3b8" }}>1m ago</small>
              </div>

              <div style={{ background: "#fff1f2", borderRadius: "10px", padding: "8px 10px", display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <XCircle size={15} color="#dc2626" style={{ marginTop: "1px" }} />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#991b1b", fontWeight: 800 }}>Road Closure</b>
                  <small style={{ color: "#ef4444", fontSize: "10px" }}>King St · T4 affected</small>
                </div>
              </div>

              <div style={{ background: "#fffbeb", borderRadius: "10px", padding: "8px 10px", display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <AlertTriangle size={15} color="#d97706" style={{ marginTop: "1px" }} />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#854d0e", fontWeight: 800 }}>Accident</b>
                  <small style={{ color: "#b45309", fontSize: "10px" }}>Victoria St · 8min delay</small>
                </div>
              </div>

              <div style={{ background: "#fff7ed", borderRadius: "10px", padding: "8px 10px", display: "flex", gap: "8px", alignItems: "flex-start" }}>
                <SlidersHorizontal size={15} color="#c2410c" style={{ marginTop: "1px" }} />
                <div>
                  <b style={{ display: "block", fontSize: "11px", color: "#9a3412", fontWeight: 800 }}>Construction</b>
                  <small style={{ color: "#ea580c", fontSize: "10px" }}>Flinders St · Until 16:00</small>
                </div>
              </div>
            </div>

            {/* Overlay Card 4: AI Recommendations (Bottom Left Overlay) */}
            <div style={{ position: "absolute", left: "16px", bottom: "16px", width: "250px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", overflow: "hidden", boxShadow: "0 10px 25px rgba(0,0,0,0.12)", zIndex: 25 }}>
              <div style={{ background: "#ef4444", padding: "10px 14px", color: "#fff", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Sparkles size={16} color="#fff" />
                  <b style={{ fontSize: "12.5px" }}>AI Recommendations</b>
                </div>
                <span style={{ background: "rgba(255,255,255,0.25)", color: "#fff", fontSize: "11px", fontWeight: 800, padding: "2px 8px", borderRadius: "6px" }}>5</span>
              </div>

              <div style={{ padding: "10px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ background: "#fffbeb", border: "1px solid #fef08a", borderRadius: "10px", padding: "8px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <b style={{ color: "#854d0e", fontSize: "11px", display: "block" }}>T4 is 30 min behind schedule</b>
                    <small style={{ color: "#b45309", fontSize: "9.5px" }}>Consider rerouting via King Bypass</small>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button type="button" style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#d97706", border: 0, color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}><Check size={13} strokeWidth={3} /></button>
                    <button type="button" style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#fff", border: "1px solid #fde68a", color: "#d97706", display: "grid", placeItems: "center", cursor: "pointer" }}><X size={13} /></button>
                  </div>
                </div>

                <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "10px", padding: "8px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <b style={{ color: "#166534", fontSize: "11px", display: "block" }}>T7 has 18 CBM remaining</b>
                    <small style={{ color: "#15803d", fontSize: "9.5px" }}>Assign 3 nearby jobs from queue</small>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button type="button" style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#059669", border: 0, color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}><Check size={13} strokeWidth={3} /></button>
                    <button type="button" style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#fff", border: "1px solid #a7f3d0", color: "#059669", display: "grid", placeItems: "center", cursor: "pointer" }}><X size={13} /></button>
                  </div>
                </div>

                <div style={{ background: "#fef2f2", border: "1px solid #fecaca", borderRadius: "10px", padding: "8px 10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <b style={{ color: "#991b1b", fontSize: "11px", display: "block" }}>T3 idle for 18 min</b>
                    <small style={{ color: "#dc2626", fontSize: "9.5px" }}>Driver unresponsive · Alert sent</small>
                  </div>
                  <div style={{ display: "flex", gap: "4px" }}>
                    <button type="button" style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#ef4444", border: 0, color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}><Check size={13} strokeWidth={3} /></button>
                    <button type="button" style={{ width: "22px", height: "22px", borderRadius: "6px", background: "#fff", border: "1px solid #fca5a5", color: "#ef4444", display: "grid", placeItems: "center", cursor: "pointer" }}><X size={13} /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* Overlay Card 5: Today's Route Timeline Bar (Bottom Center Overlay) */}
            <div style={{ position: "absolute", left: "280px", bottom: "16px", right: "260px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "14px", padding: "10px 14px", boxShadow: "0 6px 20px rgba(0,0,0,0.08)", zIndex: 25, display: "flex", flexDirection: "column", gap: "6px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "10.5px" }}>
                <div>
                  <b style={{ color: "#ef4444" }}>T12 Today&apos;s Route</b> · <span style={{ color: "#64748b" }}>Daniel K.</span>
                </div>
                <small style={{ color: "#64748b", fontWeight: 700 }}>4/7 done · ETA 3:45 PM</small>
              </div>

              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "8px" }}>
                <div style={{ position: "absolute", left: "12px", right: "12px", top: "16px", height: "3px", background: "#e2e8f0", zIndex: 1 }}>
                  <div style={{ width: "42%", height: "100%", background: "#10b981" }} />
                </div>

                {[
                  { tag: "WH", time: "07:00", active: true },
                  { tag: "S1", time: "08:20", active: true },
                  { tag: "S2", time: "09:10", active: true },
                  { tag: "3", time: "10:05", now: true },
                  { tag: "S4", time: "11:30" },
                  { tag: "S5", time: "12:45" },
                  { tag: "S6", time: "14:00" },
                  { tag: "S7", time: "15:15" },
                  { tag: "WH", time: "16:30" },
                ].map(({ tag, time, active, now }) => (
                  <div key={tag + time} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2px", zIndex: 2 }}>
                    <div style={{ width: now ? "20px" : "16px", height: now ? "20px" : "16px", borderRadius: "50%", background: now ? "#ef4444" : active ? "#10b981" : "#fff", border: now ? "2px solid #fff" : active ? 0 : "1.5px solid #cbd5e1", color: now || active ? "#fff" : "#64748b", fontSize: "8.5px", fontWeight: 800, display: "grid", placeItems: "center", boxShadow: now ? "0 0 10px rgba(239, 68, 68, 0.5)" : "none" }}>
                      {tag}
                    </div>
                    <small style={{ fontSize: "8px", color: now ? "#ef4444" : "#94a3b8", fontWeight: now ? 800 : 500 }}>{time}</small>
                  </div>
                ))}
              </div>
            </div>

            {/* Overlay Card 6: Customer Stop Detail Card (Bottom Right Overlay) */}
            <div style={{ position: "absolute", right: "16px", bottom: "16px", width: "235px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "12px", boxShadow: "0 10px 25px rgba(0,0,0,0.1)", zIndex: 25, display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                  <MapPin size={14} color="#ef4444" />
                  <small style={{ fontSize: "9.5px", fontWeight: 800, color: "#ef4444", letterSpacing: "0.5px" }}>CUSTOMER · STOP 3</small>
                </div>
                <button type="button" style={{ border: 0, background: "transparent", color: "#94a3b8", cursor: "pointer" }}><X size={14} /></button>
              </div>

              <div>
                <b style={{ fontSize: "14px", color: "#0f172a", fontWeight: 800, display: "block" }}>Apex Furniture</b>
                <small style={{ color: "#64748b", fontSize: "11px" }}>7 Bridge Rd, Richmond</small>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "4px", fontSize: "10.5px", color: "#475569" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Clock size={13} style={{ color: "#64748b" }} /> Window: <b>12:00 – 13:00</b>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Truck size={13} style={{ color: "#64748b" }} /> Driver ETA: 12:05 PM · <span style={{ color: "#10b981", fontWeight: 700 }}>On time</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Box size={13} style={{ color: "#64748b" }} /> <b>6 items · 5.2 CBM · 340 kg</b>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                  <Phone size={13} style={{ color: "#64748b" }} /> <b>+61 412 345 678</b>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#b45309" }}>
                  <AlertCircle size={13} style={{ color: "#b45309" }} /> <span style={{ fontWeight: 600 }}>Assembly · 3rd floor · 2 men</span>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "8px", marginTop: "4px" }}>
                <button type="button" style={{ border: 0, background: "#fff1f2", color: "#ef4444", borderRadius: "10px", padding: "8px", fontSize: "11px", fontWeight: 700, cursor: "pointer" }}>Navigate</button>
                <button type="button" style={{ border: "1px solid #e2e8f0", background: "#f8fafc", color: "#334155", borderRadius: "10px", padding: "8px", fontSize: "11px", fontWeight: 600, cursor: "pointer" }}>Call</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* 2-PANEL LIVE TRACKING DASHBOARD (IMAGE 3 MATCH) */
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.25fr", gap: "16px", alignItems: "start" }}>
        {/* LEFT PANEL: FLEET VEHICLES LIST */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "18px", padding: "16px", display: "flex", flexDirection: "column", gap: "12px", height: "calc(100vh - 220px)" }}>
          {/* Fixed Top Controls */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
                <Truck size={14} />
              </div>
              <div>
                <b style={{ fontSize: "14px", color: "#0f172a" }}>Fleet</b>
                <small style={{ color: "#64748b", fontSize: "11px", marginLeft: "8px" }}>32 vehicles · 28 active</small>
              </div>
            </div>
            <div style={{ display: "flex", gap: "4px", color: "#94a3b8" }}>
              <List size={16} style={{ color: "#0f172a", cursor: "pointer" }} />
              <Grid size={16} style={{ cursor: "pointer" }} />
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <input placeholder="Truck, driver, rego, job..." style={{ width: "100%", height: "34px", border: "1px solid #cbd5e1", borderRadius: "8px", padding: "0 10px", fontSize: "11.5px", outline: "none" }} />
            <span style={{ position: "absolute", right: "10px", top: "9px", fontSize: "10px", color: "#94a3b8" }}>18 min</span>
          </div>

          {/* Status Filter Chips */}
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", fontSize: "11px", fontWeight: 600 }}>
            <span style={{ background: "#ef4444", color: "#fff", padding: "4px 12px", borderRadius: "8px", fontWeight: 700 }}>All - 32</span>
            {[
              { label: "Route - 18", color: "#10b981" },
              { label: "Loading - 4", color: "#f59e0b" },
              { label: "Return - 2", color: "#2563eb" },
              { label: "Delay - 3", color: "#ef4444" },
              { label: "Off - 4", color: "#0f172a" },
            ].map(({ label, color }) => (
              <span key={label} style={{ background: "#f1f5f9", color: "#334155", padding: "4px 10px", borderRadius: "8px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: color, display: "inline-block" }} />
                {label}
              </span>
            ))}
          </div>

          {/* Scrollable Vehicle Cards Body */}
          <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px", paddingRight: "4px" }}>
            {/* Card 1: Truck 12 */}
            <div style={{ border: "2px solid #ef4444", background: "#ffffff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#ef4444", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T12</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 12</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>ABC-123 · Isuzu NQR</small>
                  </div>
                </div>
                <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>• On Route <small style={{ color: "#64748b" }}>62 km/h</small></span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", fontSize: "10px", color: "#64748b", background: "#f8fafc", padding: "6px", borderRadius: "6px" }}>
                <div><small style={{ color: "#94a3b8" }}>Driver</small><b style={{ display: "block", color: "#0f172a" }}>Daniel K.</b></div>
                <div><small style={{ color: "#94a3b8" }}>Shift</small><b style={{ display: "block", color: "#0f172a" }}>Morning</b></div>
                <div><small style={{ color: "#94a3b8" }}>Stop</small><b style={{ display: "block", color: "#ef4444" }}>3 / 7</b></div>
              </div>

              <div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", fontWeight: 700 }}>
                  <span style={{ color: "#475569" }}>Capacity: <b>38 / 45 CBM</b></span>
                  <span style={{ color: "#ef4444" }}>84%</span>
                </div>
                <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden", marginTop: "3px" }}>
                  <div style={{ height: "100%", width: "84%", background: "#ef4444", borderRadius: "2px" }} />
                </div>
              </div>

              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", borderTop: "1px solid #f1f5f9", paddingTop: "6px" }}>
                <b style={{ color: "#0f172a" }}>ETA 2:15 PM</b>
                <span style={{ color: "#64748b" }}>Next: <b>Apex Furniture</b></span>
              </div>
            </div>

            {/* Card 2: Truck 5 */}
            <div style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#10b981", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T5</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 5</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>Sarah M. · Morning</small>
                  </div>
                </div>
                <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>• On Route <small style={{ color: "#64748b" }}>58 km/h</small></span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "#64748b" }}>
                <span>Stop <b>5 / 9</b></span>
                <span>CBM <b>42/45</b></span>
                <span>ETA <b style={{ color: "#0f172a" }}>1:48 PM</b></span>
              </div>
              <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "93%", background: "#10b981", borderRadius: "2px" }} />
              </div>
            </div>

            {/* Card 3: Truck 7 */}
            <div style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#d97706", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T7</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 7</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>James R. · Morning</small>
                  </div>
                </div>
                <span style={{ color: "#d97706", fontSize: "11px", fontWeight: 700 }}>• Loading <small style={{ color: "#64748b" }}>0 km/h</small></span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "#64748b" }}>
                <span>Stop <b>0 / 8</b></span>
                <span>CBM <b>27/45</b></span>
                <span>ETA <b>—</b></span>
              </div>
              <div style={{ height: "4px", background: "#fde68a", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "60%", background: "#d97706", borderRadius: "2px" }} />
              </div>
              <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", color: "#b45309" }}>
                ☼ Loading bay 3 · 18 CBM remaining
              </div>
            </div>

            {/* Card 4: Truck 4 */}
            <div style={{ border: "1px solid #fee2e2", background: "#fff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#ef4444", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T4</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 4</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>Marco L. · Morning</small>
                  </div>
                </div>
                <span style={{ color: "#ef4444", fontSize: "11px", fontWeight: 700 }}>• Delayed <small style={{ color: "#ef4444" }}>+32 min</small></span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "#64748b" }}>
                <span>Stop <b>4 / 6</b></span>
                <span>CBM <b>31/40</b></span>
                <span>ETA <b style={{ color: "#0f172a" }}>2:45 PM</b></span>
              </div>
              <div style={{ height: "4px", background: "#fee2e2", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "66%", background: "#ef4444", borderRadius: "2px" }} />
              </div>
              <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "6px", padding: "4px 8px", fontSize: "10px", color: "#dc2626" }}>
                ⚠ Traffic delay · King St closure
              </div>
            </div>

            {/* Card 5: Peter S. Idle */}
            <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px" }}>
              <span style={{ color: "#b45309", fontWeight: 700 }}>Peter S. · Morning</span>
              <span style={{ color: "#d97706" }}>Idle 18 min · Richmond area</span>
            </div>

            {/* Card 6: Truck 1 Offline */}
            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "11px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "20px", height: "20px", borderRadius: "4px", background: "#94a3b8", color: "#fff", fontSize: "10px", fontWeight: 800, display: "grid", placeItems: "center" }}>T1</span>
                <span style={{ color: "#475569", fontWeight: 700 }}>Truck 1 <small style={{ color: "#94a3b8" }}>Mike J. · Offline</small></span>
              </div>
              <span style={{ color: "#94a3b8", fontSize: "10px" }}>Last signal 12m ago</span>
            </div>

            {/* Card 7: Truck 8 */}
            <div style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#10b981", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T8</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 8</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>Lucy T. · Morning</small>
                  </div>
                </div>
                <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>• On Route <small style={{ color: "#64748b" }}>51 km/h</small></span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "#64748b" }}>
                <span>Stop <b>2 / 5</b></span>
                <span>CBM <b>18/40</b></span>
                <span>ETA <b style={{ color: "#0f172a" }}>1:55 PM</b></span>
              </div>
              <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "45%", background: "#10b981", borderRadius: "2px" }} />
              </div>
            </div>

            {/* Card 8: Truck 11 */}
            <div style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#10b981", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T11</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 11</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>David P. · Morning</small>
                  </div>
                </div>
                <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>• Delivering <small style={{ color: "#64748b" }}>0 km/h</small></span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "#64748b" }}>
                <span>Stop <b>6 / 10</b></span>
                <span>CBM <b>22/45</b></span>
                <span>ETA <b style={{ color: "#0f172a" }}>2:10 PM</b></span>
              </div>
              <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "50%", background: "#10b981", borderRadius: "2px" }} />
              </div>
            </div>

            {/* Card 9: Truck 6 */}
            <div style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "14px", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ display: "flex", gap: "8px" }}>
                  <span style={{ width: "26px", height: "26px", borderRadius: "6px", background: "#10b981", color: "#fff", fontSize: "11px", fontWeight: 800, display: "grid", placeItems: "center" }}>T6</span>
                  <div>
                    <b style={{ fontSize: "13px", color: "#0f172a" }}>Truck 6</b>
                    <small style={{ color: "#94a3b8", fontSize: "10px", display: "block" }}>Kevin B. · Morning</small>
                  </div>
                </div>
                <span style={{ color: "#10b981", fontSize: "11px", fontWeight: 700 }}>• On Route <small style={{ color: "#64748b" }}>67 km/h</small></span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10.5px", color: "#64748b" }}>
                <span>Stop <b>7 / 11</b></span>
                <span>CBM <b>33/45</b></span>
                <span>ETA <b style={{ color: "#0f172a" }}>2:22 PM</b></span>
              </div>
              <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", overflow: "hidden" }}>
                <div style={{ height: "100%", width: "73%", background: "#10b981", borderRadius: "2px" }} />
              </div>
            </div>

            {/* Skeleton Loading Placeholder Card */}
            <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px 12px", display: "flex", flexDirection: "column", gap: "6px", opacity: 0.6 }}>
              <div style={{ height: "10px", width: "40%", background: "#e2e8f0", borderRadius: "5px" }} />
              <div style={{ height: "8px", width: "80%", background: "#f1f5f9", borderRadius: "4px" }} />
            </div>
          </div>

          {/* Fixed Bottom Summary Bar */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderTop: "1px solid #f1f5f9", paddingTop: "10px", paddingBottom: "4px", textAlign: "center" }}>
            <div>
              <small style={{ fontSize: "10px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#10b981", display: "inline-block" }} /> Route
              </small>
              <b style={{ fontSize: "16px", color: "#10b981", display: "block", marginTop: "2px" }}>18</b>
            </div>
            <div>
              <small style={{ fontSize: "10px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#d97706", display: "inline-block" }} /> Load
              </small>
              <b style={{ fontSize: "16px", color: "#d97706", display: "block", marginTop: "2px" }}>4</b>
            </div>
            <div>
              <small style={{ fontSize: "10px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#ef4444", display: "inline-block" }} /> Delay
              </small>
              <b style={{ fontSize: "16px", color: "#ef4444", display: "block", marginTop: "2px" }}>3</b>
            </div>
            <div>
              <small style={{ fontSize: "10px", color: "#64748b", display: "flex", alignItems: "center", gap: "4px", justifyContent: "center" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#0f172a", display: "inline-block" }} /> Off
              </small>
              <b style={{ fontSize: "16px", color: "#0f172a", display: "block", marginTop: "2px" }}>4</b>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: DRIVER & VEHICLE FULL DETAIL VIEW (SCROLLABLE MATCHING IMAGES 1, 2, 3) */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "18px", padding: "20px", display: "flex", flexDirection: "column", gap: "20px", maxHeight: "calc(100vh - 230px)", overflowY: "auto" }}>
          {/* Header Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #f1f5f9", paddingBottom: "12px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Activity size={16} color="#10b981" />
              <b style={{ fontSize: "14px", color: "#0f172a" }}>T12 · Daniel K.</b>
              <small style={{ color: "#64748b", fontSize: "11px" }}>Morning shift · Stop 3 / 7</small>
            </div>
            <ChevronRight size={16} style={{ color: "#94a3b8" }} />
          </div>

          {/* Driver Profile Card */}
          <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "14px", padding: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <div style={{ position: "relative" }}>
                  <span style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ef4444", color: "#fff", fontSize: "12px", fontWeight: 800, display: "grid", placeItems: "center" }}>DK</span>
                  <span style={{ position: "absolute", bottom: "0", right: "0", width: "9px", height: "9px", borderRadius: "50%", background: "#10b981", border: "2px solid #fff" }} />
                </div>
                <div>
                  <b style={{ fontSize: "14px", color: "#0f172a", display: "block" }}>Daniel Kowalski</b>
                  <small style={{ color: "#64748b", fontSize: "11px" }}>Driver ID: DRV102 · 4.8 ★</small>
                </div>
              </div>
              <span style={{ background: "#ecfdf5", color: "#10b981", fontSize: "11px", fontWeight: 700, padding: "3px 10px", borderRadius: "12px" }}>
                ● Driving <small style={{ color: "#047857" }}>62 km/h</small>
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "8px", textWrap: "nowrap" }}>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", textAlign: "center" }}>
                <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Hours</small>
                <b style={{ fontSize: "12px", color: "#0f172a" }}>3.1/8</b>
              </div>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", textAlign: "center" }}>
                <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Break</small>
                <b style={{ fontSize: "12px", color: "#10b981" }}>48m</b>
              </div>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", textAlign: "center" }}>
                <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>GPS</small>
                <b style={{ fontSize: "12px", color: "#10b981" }}>15s</b>
              </div>
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "8px", padding: "6px 8px", textAlign: "center" }}>
                <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Battery</small>
                <b style={{ fontSize: "12px", color: "#10b981" }}>82%</b>
              </div>
            </div>
          </div>

          {/* TODAY'S TIMELINE WITH GRADIENT CONNECTOR LINE (IMAGE 3 MATCH) */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "4px" }}>
              <Clock size={13} /> TODAY&apos;S TIMELINE
            </small>

            <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: "14px", paddingLeft: "30px" }}>
              {/* Completed Green Connector Line */}
              <div style={{ position: "absolute", left: "9px", top: "10px", height: "135px", width: "2px", background: "#10b981", zIndex: 1 }} />
              {/* Red-to-Grey Gradient Connector Line Below Active Step */}
              <div style={{ position: "absolute", left: "9px", top: "145px", height: "55px", width: "2px", background: "linear-gradient(to bottom, #ef4444, #cbd5e1)", zIndex: 1 }} />
              {/* Pending Light Grey Connector Line */}
              <div style={{ position: "absolute", left: "9px", top: "200px", bottom: "10px", width: "2px", background: "#e2e8f0", zIndex: 1 }} />

              {/* Step 1 */}
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: "11.5px" }}>
                <div style={{ position: "absolute", left: "-30px", top: "1px", width: "20px", height: "20px", borderRadius: "50%", background: "#10b981", color: "#fff", display: "grid", placeItems: "center", zIndex: 2 }}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <div>
                  <b style={{ color: "#0f172a" }}>Started Shift</b> · <span style={{ color: "#64748b" }}>Warehouse · Vehicle loaded</span>
                </div>
                <small style={{ color: "#94a3b8" }}>07:00</small>
              </div>

              {/* Step 2 */}
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: "11.5px" }}>
                <div style={{ position: "absolute", left: "-30px", top: "1px", width: "20px", height: "20px", borderRadius: "50%", background: "#10b981", color: "#fff", display: "grid", placeItems: "center", zIndex: 2 }}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <div>
                  <b style={{ color: "#0f172a" }}>Loaded Vehicle</b> · <span style={{ color: "#64748b" }}>38 CBM · 14 jobs · Bay 3</span>
                </div>
                <small style={{ color: "#94a3b8" }}>07:45</small>
              </div>

              {/* Step 3 */}
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: "11.5px" }}>
                <div style={{ position: "absolute", left: "-30px", top: "1px", width: "20px", height: "20px", borderRadius: "50%", background: "#10b981", color: "#fff", display: "grid", placeItems: "center", zIndex: 2 }}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <div>
                  <b style={{ color: "#0f172a" }}>Stop 1 · Metro Medical</b> · <span style={{ color: "#64748b" }}>Delivered · 1.8 CBM · Signed</span>
                </div>
                <small style={{ color: "#10b981", fontWeight: 700 }}>08:20 ✓</small>
              </div>

              {/* Step 4 */}
              <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: "11.5px" }}>
                <div style={{ position: "absolute", left: "-30px", top: "1px", width: "20px", height: "20px", borderRadius: "50%", background: "#10b981", color: "#fff", display: "grid", placeItems: "center", zIndex: 2 }}>
                  <Check size={12} strokeWidth={3} />
                </div>
                <div>
                  <b style={{ color: "#0f172a" }}>Stop 2 · TechFlow</b> · <span style={{ color: "#64748b" }}>Delivered · 0.9 CBM · Photo taken</span>
                </div>
                <small style={{ color: "#10b981", fontWeight: 700 }}>09:10 ✓</small>
              </div>

              {/* ACTIVE STEP (Highlighted Red Card) */}
              <div style={{ position: "relative" }}>
                <div style={{ position: "absolute", left: "-30px", top: "10px", width: "20px", height: "20px", borderRadius: "50%", background: "#ef4444", color: "#fff", display: "grid", placeItems: "center", zIndex: 2 }}>
                  <Navigation size={11} fill="#fff" />
                </div>
                <div style={{ border: "2px solid #ef4444", background: "#fff5f5", borderRadius: "12px", padding: "12px", display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", color: "#ef4444", fontWeight: 800 }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>Driving · Stop 3</span>
                    <span style={{ background: "#ef4444", color: "#fff", fontSize: "9px", padding: "1px 6px", borderRadius: "4px" }}>NOW</span>
                  </div>
                  <b style={{ fontSize: "12px", color: "#0f172a" }}>→ Apex Furniture · ETA 12:05</b>
                  <small style={{ color: "#ef4444", fontWeight: 600 }}>62 km/h · 8 km · 12 min</small>
                </div>
              </div>

              {/* Pending Steps */}
              {[
                { num: "4", title: "Stop 4 · Fresh Foods", sub: "Pending · 3.1 CBM", time: "12:45" },
                { num: "5", title: "Stop 5 · Northside HW", sub: "Pending · 1.2 CBM", time: "13:30" },
                { num: "6", title: "Stop 6 · GreenLeaf", sub: "Pending · 4.0 CBM", time: "14:15" },
                { num: "7", title: "Stop 7 · Harbour Cafe", sub: "Pending · 2.5 CBM", time: "15:15" },
              ].map(({ num, title, sub, time }) => (
                <div key={num} style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "flex-start", fontSize: "11.5px" }}>
                  <div style={{ position: "absolute", left: "-30px", top: "1px", width: "20px", height: "20px", borderRadius: "50%", border: "2px solid #cbd5e1", background: "#ffffff", color: "#475569", fontSize: "10px", fontWeight: 700, display: "grid", placeItems: "center", zIndex: 5 }}>
                    {num}
                  </div>
                  <div>
                    <b style={{ color: "#334155" }}>{title}</b> · <span style={{ color: "#64748b" }}>{sub}</span>
                  </div>
                  <small style={{ color: "#94a3b8" }}>{time}</small>
                </div>
              ))}
            </div>
          </div>

            {/* ROUTE TRACKING */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px" }}>ROUTE TRACKING</small>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "8px" }}>
                  <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Current ETA</small>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>3:45 PM</b>
                </div>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "8px" }}>
                  <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Completed</small>
                  <b style={{ fontSize: "13px", color: "#10b981" }}>2 / 7</b>
                </div>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "8px" }}>
                  <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Covered</small>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>32 km</b>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "8px" }}>
                  <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Remaining</small>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>5 stops</b>
                </div>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "8px" }}>
                  <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Remaining</small>
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>36 km</b>
                </div>
                <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: "10px", padding: "8px" }}>
                  <small style={{ fontSize: "9px", color: "#047857", display: "block" }}>Delay</small>
                  <b style={{ fontSize: "13px", color: "#10b981" }}>On time</b>
                </div>
              </div>
            </div>

            {/* LIVE EVENTS (IMAGE 1 MATCH) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "4px" }}>
                  <Radio size={13} style={{ color: "#64748b" }} /> LIVE EVENTS
                </small>
                <span style={{ fontSize: "10px", color: "#10b981", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} /> Streaming
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "11px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
                  <span style={{ color: "#64748b", fontWeight: 600, width: "36px" }}>10:05</span>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#6366f1" }} />
                  <span style={{ color: "#334155" }}><b>T12 entered delivery zone</b> · Apex Furniture</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
                  <span style={{ color: "#64748b", fontWeight: 600, width: "36px" }}>10:02</span>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} />
                  <span style={{ color: "#334155" }}>T5 driver uploaded <b>POD photo</b></span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
                  <span style={{ color: "#64748b", fontWeight: 600, width: "36px" }}>09:58</span>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} />
                  <span style={{ color: "#334155" }}>T11 customer <b>signed delivery</b></span>
                </div>

                {/* Red Banner Event */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 10px", background: "#fff5f5", borderRadius: "8px" }}>
                  <span style={{ color: "#ef4444", fontWeight: 800, width: "36px" }}>09:55</span>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#ef4444" }} />
                  <span style={{ color: "#b91c1c", fontWeight: 700 }}>T4 delayed by traffic · +32 min</span>
                </div>

                {/* Yellow Banner Event */}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "6px 10px", background: "#fffbeb", borderRadius: "8px" }}>
                  <span style={{ color: "#d97706", fontWeight: 800, width: "36px" }}>09:41</span>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#d97706" }} />
                  <span style={{ color: "#b45309", fontWeight: 700 }}>T3 idle for 18 min · Richmond</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "4px 8px" }}>
                  <span style={{ color: "#64748b", fontWeight: 600, width: "36px" }}>09:20</span>
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#3b82f6" }} />
                  <span style={{ color: "#334155" }}><b>T5 left warehouse</b></span>
                </div>
              </div>
            </div>

            {/* ACTIVE ALERTS (IMAGE 2) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px" }}>ACTIVE ALERTS</small>
                <span style={{ background: "#fee2e2", color: "#dc2626", fontSize: "10px", fontWeight: 800, width: "18px", height: "18px", borderRadius: "50%", display: "grid", placeItems: "center" }}>7</span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><b style={{ color: "#dc2626", fontSize: "11.5px", display: "block" }}>⚠ Traffic Delay · T4</b><small style={{ color: "#ef4444", fontSize: "10px" }}>King St closure · +32 min</small></div>
                  <ChevronRight size={14} color="#dc2626" />
                </div>
                <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><b style={{ color: "#b45309", fontSize: "11.5px", display: "block" }}>☼ Vehicle Idle · T3</b><small style={{ color: "#d97706", fontSize: "10px" }}>18 min · Richmond area</small></div>
                  <ChevronRight size={14} color="#b45309" />
                </div>
                <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><b style={{ color: "#334155", fontSize: "11.5px", display: "block" }}>Driver Offline · T1</b><small style={{ color: "#64748b", fontSize: "10px" }}>Last signal 12 min ago</small></div>
                  <ChevronRight size={14} color="#64748b" />
                </div>
                <div style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "10px", padding: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div><b style={{ color: "#dc2626", fontSize: "11.5px", display: "block" }}>Late Delivery · T4</b><small style={{ color: "#ef4444", fontSize: "10px" }}>Stop 4 · 28 min overdue</small></div>
                  <ChevronRight size={14} color="#dc2626" />
                </div>
              </div>
            </div>

            {/* QUICK ACTIONS - T12 (IMAGE 1 MATCH) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
              <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Zap size={13} style={{ color: "#94a3b8" }} /> QUICK ACTIONS · T12
              </small>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                {[
                  { label: "Call", Icon: Phone, color: "#6366f1" },
                  { label: "Message", Icon: MessageSquare, color: "#6366f1" },
                  { label: "Manifest", Icon: FileText, color: "#6366f1" },
                  { label: "Route", Icon: RouteIcon, color: "#6366f1" },
                  { label: "Navigate", Icon: Navigation, color: "#6366f1" },
                  { label: "Assign", Icon: PlusCircle, color: "#6366f1" },
                  { label: "Pause", Icon: Pause, color: "#d97706" },
                  { label: "End Shift", Icon: LogOut, color: "#ef4444" },
                  { label: "POD", Icon: Download, color: "#10b981" },
                ].map(({ label, Icon, color }) => (
                  <button key={label} type="button" style={{ border: "1px solid #e2e8f0", background: "#fff", borderRadius: "10px", padding: "10px", display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", fontSize: "11px", color: "#334155", fontWeight: 600, cursor: "pointer" }}>
                    <Icon size={16} style={{ color }} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* DRIVER PERFORMANCE · TODAY (IMAGE 3) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
              <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px" }}>DRIVER PERFORMANCE · TODAY</small>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px" }}>
                  <small style={{ fontSize: "9.5px", color: "#64748b" }}>Avg Delivery</small>
                  <b style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>14 min</b>
                </div>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px" }}>
                  <small style={{ fontSize: "9.5px", color: "#64748b" }}>On-time</small>
                  <b style={{ display: "block", fontSize: "14px", color: "#10b981" }}>100%</b>
                </div>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px" }}>
                  <small style={{ fontSize: "9.5px", color: "#64748b" }}>Idle Time</small>
                  <b style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>8 min</b>
                </div>
                <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "10px", padding: "10px" }}>
                  <small style={{ fontSize: "9.5px", color: "#64748b" }}>Rating</small>
                  <b style={{ display: "block", fontSize: "14px", color: "#d97706" }}>4.8 ★</b>
                </div>
              </div>
            </div>

            {/* VEHICLE HEALTH - T12 (IMAGE 2 MATCH) */}
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #f1f5f9", paddingTop: "14px" }}>
              <small style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px", display: "flex", alignItems: "center", gap: "4px" }}>
                <Activity size={13} style={{ color: "#94a3b8" }} /> VEHICLE HEALTH · T12
              </small>
              
              {/* Fuel Progress Bar with Percentage Aligned to Fill Tip */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ position: "relative", height: "16px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px", position: "absolute", left: 0, top: 0 }}>
                    <Fuel size={12} /> Fuel
                  </span>
                  <span style={{ position: "absolute", left: "72%", transform: "translateX(-100%)", color: "#10b981", fontWeight: 800 }}>
                    72%
                  </span>
                </div>
                <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "72%", background: "#10b981", borderRadius: "3px" }} />
                </div>
              </div>

              {/* Battery Progress Bar with Percentage Aligned to Fill Tip */}
              <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                <div style={{ position: "relative", height: "16px", fontSize: "10px", fontWeight: 700, color: "#475569" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "4px", position: "absolute", left: 0, top: 0 }}>
                    <Battery size={12} /> Battery
                  </span>
                  <span style={{ position: "absolute", left: "82%", transform: "translateX(-100%)", color: "#10b981", fontWeight: 800 }}>
                    82%
                  </span>
                </div>
                <div style={{ height: "6px", background: "#e2e8f0", borderRadius: "3px", overflow: "hidden" }}>
                  <div style={{ height: "100%", width: "82%", background: "#10b981", borderRadius: "3px" }} />
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px", marginTop: "4px" }}>
                <div style={{ background: "#fafbfc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "8px", textAlign: "center" }}>
                  <small style={{ fontSize: "9px", color: "#94a3b8", display: "block" }}>Odometer</small>
                  <b style={{ fontSize: "11.5px", color: "#0f172a" }}>84,231 km</b>
                </div>
                <div style={{ background: "#fffbeb", border: "1px solid #fde68a", borderRadius: "10px", padding: "8px", textAlign: "center" }}>
                  <small style={{ fontSize: "9px", color: "#b45309", display: "block" }}>Service</small>
                  <b style={{ fontSize: "11.5px", color: "#d97706" }}>12 days</b>
                </div>
                <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", borderRadius: "10px", padding: "8px", textAlign: "center" }}>
                  <small style={{ fontSize: "9px", color: "#047857", display: "block" }}>Tyres</small>
                  <b style={{ fontSize: "11.5px", color: "#10b981" }}>OK</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
