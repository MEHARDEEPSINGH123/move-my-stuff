"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CalendarDays,
  LayoutList,
  ChevronLeft,
  Truck,
  Calendar,
  Folder,
  RotateCw,
  Search,
  Filter,
  CheckCircle2,
  AlertCircle,
  Clock,
  User,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Paperclip,
  Lock,
  ChevronRight,
  Store,
  ClipboardList,
  Gauge,
  Bell,
  Box,
  CheckSquare,
  FileText,
} from "lucide-react";

export default function CapacityManagement() {
  const [activeTab, setActiveTab] = useState<"availability" | "unavailability" | "overview">("availability");

  return (
    <div className="pb-layout" style={{ display: "flex", minHeight: "100vh", background: "#f8fafc" }}>
      {/* Left Sidebar */}
      <aside style={{ width: "260px", height: "100vh", position: "sticky", top: 0, background: "#ffffff", borderRight: "1px solid #e2e8f0", padding: "20px 16px", display: "flex", flexDirection: "column", gap: "20px", flexShrink: 0, overflowY: "auto" }}>
        {/* Brand Header */}
        <Link href="/dashboard" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textDecoration: "none" }}>
          <Image src="/logo.png" alt="Move My Stuff" width={142} height={25} priority style={{ objectFit: "contain" }} />
          <b style={{ fontSize: "10px", fontWeight: 800, color: "#F33431", letterSpacing: "1.5px", textAlign: "center" }}>
            CAPACITY MANAGEMENT
          </b>
        </Link>

        <nav style={{ display: "flex", flexDirection: "column", gap: "4px", width: "100%" }}>
          {[
            { id: "availability" as const, label: "Vehicle Availability", Icon: Calendar },
            { id: "unavailability" as const, label: "Vehicle Unavailability", Icon: Truck },
            { id: "overview" as const, label: "Capacity Overview", Icon: Folder },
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

      {/* Main Content Area */}
      <div className="pb-content" style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        {/* Header Bar */}
        <header style={{ height: "64px", background: "#ffffff", borderBottom: "1px solid #e2e8f0", padding: "0 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <Link href="/dashboard" className="pb-header-title-link">
              <h1 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#0f172a" }}>
                Capacity Management
              </h1>
            </Link>
            <p style={{ margin: "2px 0 0", fontSize: "11px", color: "#64748b" }}>
              <Link href="/dashboard" className="pb-header-breadcrumb-link">
                Operation Module
              </Link>{" "}
              /{" "}
              <b style={{ color: "#F33431" }}>
                {activeTab === "availability" ? "Vehicle Availability" : activeTab === "unavailability" ? "Vehicle Unavailability" : "Capacity Overview"}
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

        {/* View Switcher */}
        {activeTab === "availability" && <VehicleAvailabilityScreen />}
        {activeTab === "unavailability" && <VehicleUnavailabilityScreen />}
        {activeTab === "overview" && <CapacityOverviewScreen />}
      </div>
    </div>
  );
}

{/* SCREEN 1: VEHICLE AVAILABILITY */}
function VehicleAvailabilityScreen() {
  const [period, setPeriod] = useState<"Daily" | "Weekly">("Weekly");
  const [activeDay, setActiveDay] = useState("Thu");

  return (
    <main className="pb-page" style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* 6 Summary Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "12px" }}>
        {/* Card 1 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", position: "relative" }}>
          <span style={{ position: "absolute", top: "14px", right: "14px", background: "#dcfce7", color: "#16a34a", fontSize: "10.5px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>+2</span>
          <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#f0fdf4", display: "grid", placeItems: "center", color: "#16a34a", marginBottom: "12px" }}>
            <Truck size={16} />
          </div>
          <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>AVAILABLE TRUCKS</small>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>
            14 <span style={{ fontSize: "14px", color: "#94a3b8", fontWeight: 600 }}>/ 22</span>
          </div>
          <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "63%", background: "#10b981", borderRadius: "2px" }} />
          </div>
        </div>

        {/* Card 2 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", position: "relative" }}>
          <span style={{ position: "absolute", top: "14px", right: "14px", background: "#fee2e2", color: "#dc2626", fontSize: "10.5px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>-1</span>
          <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#fff0f0", display: "grid", placeItems: "center", color: "#dc2626", marginBottom: "12px" }}>
            <Truck size={16} />
          </div>
          <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>UNAVAILABLE</small>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>
            8 <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>trucks</span>
          </div>
          <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "37%", background: "#F33431", borderRadius: "2px" }} />
          </div>
        </div>

        {/* Card 3 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", position: "relative" }}>
          <span style={{ position: "absolute", top: "14px", right: "14px", background: "#f1f5f9", color: "#475569", fontSize: "10.5px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>Fleet</span>
          <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#e0f2fe", display: "grid", placeItems: "center", color: "#0284c7", marginBottom: "12px" }}>
            <Box size={16} />
          </div>
          <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>TOTAL CAPACITY</small>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>
            842 <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>CBM</span>
          </div>
          <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "100%", background: "#38bdf8", borderRadius: "2px" }} />
          </div>
        </div>

        {/* Card 4 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", position: "relative" }}>
          <span style={{ position: "absolute", top: "14px", right: "14px", background: "#fef3c7", color: "#d97706", fontSize: "10.5px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>72%</span>
          <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#fffbeb", display: "grid", placeItems: "center", color: "#d97706", marginBottom: "12px" }}>
            <CheckSquare size={16} />
          </div>
          <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>ASSIGNED</small>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>
            608 <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>CBM</span>
          </div>
          <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "72%", background: "#f59e0b", borderRadius: "2px" }} />
          </div>
        </div>

        {/* Card 5 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", position: "relative" }}>
          <span style={{ position: "absolute", top: "14px", right: "14px", background: "#d1fae5", color: "#047857", fontSize: "10.5px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>28%</span>
          <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#ecfdf5", display: "grid", placeItems: "center", color: "#10b981", marginBottom: "12px" }}>
            <Box size={16} />
          </div>
          <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>AVAILABLE</small>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>
            234 <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 500 }}>CBM</span>
          </div>
          <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "28%", background: "#10b981", borderRadius: "2px" }} />
          </div>
        </div>

        {/* Card 6 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "16px", position: "relative" }}>
          <span style={{ position: "absolute", top: "14px", right: "14px", background: "#e0e7ff", color: "#4338ca", fontSize: "10.5px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>On shift</span>
          <div style={{ width: "32px", height: "32px", borderRadius: "10px", background: "#e0e7ff", display: "grid", placeItems: "center", color: "#6366f1", marginBottom: "12px" }}>
            <User size={16} />
          </div>
          <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>AVAILABLE DRIVERS</small>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>
            18 <span style={{ fontSize: "14px", color: "#94a3b8", fontWeight: 600 }}>/ 26</span>
          </div>
          <div style={{ height: "4px", background: "#f1f5f9", borderRadius: "2px", marginTop: "10px", overflow: "hidden" }}>
            <div style={{ height: "100%", width: "69%", background: "#6366f1", borderRadius: "2px" }} />
          </div>
        </div>
      </div>

      {/* Filter Controls Row */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px 18px", display: "flex", flexDirection: "column", gap: "12px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Daily / Weekly Toggle Bar */}
            <div style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "3px", display: "flex", gap: "3px" }}>
              <button
                type="button"
                onClick={() => setPeriod("Daily")}
                style={{
                  border: 0,
                  background: period === "Daily" ? "#F33431" : "transparent",
                  color: period === "Daily" ? "#ffffff" : "#64748b",
                  fontWeight: period === "Daily" ? 700 : 500,
                  padding: "6px 14px",
                  borderRadius: "9px",
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <LayoutList size={13} style={{ color: period === "Daily" ? "#ffffff" : "#64748b" }} /> Daily
              </button>
              <button
                type="button"
                onClick={() => setPeriod("Weekly")}
                style={{
                  border: 0,
                  background: period === "Weekly" ? "#F33431" : "transparent",
                  color: period === "Weekly" ? "#ffffff" : "#64748b",
                  fontWeight: period === "Weekly" ? 700 : 500,
                  padding: "6px 14px",
                  borderRadius: "9px",
                  fontSize: "12px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <CalendarDays size={13} style={{ color: period === "Weekly" ? "#ffffff" : "#64748b" }} /> Weekly
              </button>
            </div>

            {/* Vertical Separator Line */}
            <div style={{ width: "1px", height: "20px", background: "#e2e8f0", margin: "0 2px" }} />

            {/* Days Pill Bar inside gray container */}
            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "12px", padding: "3px", display: "flex", gap: "3px" }}>
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setActiveDay(d)}
                  style={{
                    border: 0,
                    background: activeDay === d ? "#F33431" : "transparent",
                    color: activeDay === d ? "#ffffff" : "#64748b",
                    fontWeight: activeDay === d ? 700 : 500,
                    padding: "5px 12px",
                    borderRadius: "8px",
                    fontSize: "11.5px",
                    cursor: "pointer",
                  }}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Date Selector Box */}
          <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
            <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", padding: "6px 14px", display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "12px", fontWeight: 600, color: "#334155" }}>
              <Calendar size={14} style={{ color: "#64748b" }} />
              <span>27 Jul 2026</span>
              <ChevronDown size={14} style={{ color: "#94a3b8" }} />
            </div>
          </div>
        </div>

        {/* Bottom Filters Line */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "10px", borderTop: "1px solid #f1f5f9" }}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {/* Status Button */}
            <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", padding: "6px 12px", display: "flex", alignItems: "center", gap: "6px", cursor: "pointer", fontSize: "12px", color: "#334155", fontWeight: 500 }}>
              <Filter size={14} style={{ color: "#64748b" }} />
              <span>Status</span>
              <span style={{ background: "#fee2e2", color: "#dc2626", borderRadius: "50%", padding: "1px 6px", fontSize: "10.5px", fontWeight: 700 }}>4</span>
              <ChevronDown size={14} style={{ color: "#94a3b8" }} />
            </div>

            {/* Dropdown Selects */}
            {["All Shifts", "All Regions", "All Vehicle Types"].map((sel) => (
              <div key={sel} style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", padding: "6px 12px", display: "flex", alignItems: "center", gap: "16px", cursor: "pointer", fontSize: "12px", color: "#475569" }}>
                <span>{sel}</span>
                <ChevronDown size={14} style={{ color: "#94a3b8" }} />
              </div>
            ))}
          </div>

          <div style={{ position: "relative", width: "240px" }}>
            <Search size={14} style={{ position: "absolute", left: "10px", top: "10px", color: "#94a3b8" }} />
            <input
              placeholder="Search trucks, drivers..."
              style={{ width: "100%", height: "34px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", fontSize: "12px", outline: "none" }}
            />
          </div>
        </div>
      </div>

      {/* RENDER WEEKLY MATRIX TABLE WHEN period === 'Weekly', OR DAILY TABLE WHEN period === 'Daily' */}
      {period === "Weekly" ? (
        <WeeklyAvailabilityTable />
      ) : (
        <DailyFleetOverviewTable />
      )}
    </main>
  );
}

{/* WEEKLY AVAILABILITY MATRIX TABLE (PICTURE 2) */}
function WeeklyAvailabilityTable() {
  return (
    <section style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" }}>
      {/* Top Table Heading & Nav Buttons */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "18px" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>
            Weekly Availability <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 500 }}>· 21 – 27 July 2026</span>
          </h3>
        </div>
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "5px 12px", fontSize: "11.5px", color: "#475569", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
            <ChevronLeft size={13} /> Prev
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "5px 12px", fontSize: "11.5px", color: "#475569", fontWeight: 600, cursor: "pointer" }}>
            Today
          </button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "5px 12px", fontSize: "11.5px", color: "#475569", fontWeight: 600, display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
            Next <ChevronRight size={13} />
          </button>
        </div>
      </div>

      {/* Grid Matrix Table */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "separate", borderSpacing: "6px 8px", fontSize: "11.5px" }}>
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "8px 12px", color: "#94a3b8", fontSize: "10.5px", fontWeight: 700, width: "160px" }}>VEHICLE</th>
              {[
                { day: "MON", date: "21 JUL", isToday: false },
                { day: "TUE", date: "22 JUL", isToday: false },
                { day: "WED", date: "23 JUL", isToday: false },
                { day: "THU", date: "24 JUL", isToday: false },
                { day: "FRI", date: "25 JUL", isToday: true },
                { day: "SAT", date: "26 JUL", isToday: false },
                { day: "SUN", date: "27 JUL", isToday: false },
              ].map((h) => (
                <th
                  key={h.day}
                  style={{
                    textAlign: "center",
                    padding: "8px",
                    borderRadius: "10px",
                    background: h.isToday ? "#F33431" : "transparent",
                    color: h.isToday ? "#ffffff" : "#94a3b8",
                  }}
                >
                  <div style={{ fontSize: "10.5px", fontWeight: 800 }}>{h.day}</div>
                  <div style={{ fontSize: "9.5px", fontWeight: 600, marginTop: "1px", opacity: 0.9 }}>{h.date}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              {
                id: "T1", code: "MMS-482", spec: "42 m³ · Isuzu",
                cells: [
                  { pct: "72%", sub: "3 jobs", type: "green" },
                  { pct: "85%", sub: "4 jobs", type: "yellow" },
                  { pct: "95%", sub: "5 jobs", type: "pink" },
                  { pct: "58%", sub: "2 jobs", type: "green" },
                  { pct: "62%", sub: "Today · 3 jobs", type: "today" },
                  { pct: "30%", sub: "1 job", type: "grey" },
                  { pct: "Off", sub: "—", type: "grey" },
                ],
              },
              {
                id: "T2", code: "MMS-312", spec: "35 m³ · Fuso",
                cells: [
                  { pct: "78%", sub: "3 jobs", type: "yellow" },
                  { pct: "65%", sub: "2 jobs", type: "green" },
                  { pct: "82%", sub: "4 jobs", type: "yellow" },
                  { pct: "45%", sub: "2 jobs", type: "green" },
                  { pct: "78%", sub: "Today · 3 jobs", type: "today" },
                  { pct: "55%", sub: "2 jobs", type: "green" },
                  { pct: "40%", sub: "1 job", type: "green" },
                ],
              },
              {
                id: "T3", code: "MMS-556", spec: "60 m³ · Iveco",
                cells: [
                  { pct: "92%", sub: "6 jobs", type: "pink" },
                  { pct: "88%", sub: "7 jobs", type: "pink" },
                  { pct: "88%", sub: "5 jobs", type: "pink" },
                  { pct: "95%", sub: "6 jobs", type: "pink" },
                  { pct: "95%", sub: "Today · 6 jobs", type: "today" },
                  { pct: "75%", sub: "4 jobs", type: "yellow" },
                  { pct: "60%", sub: "3 jobs", type: "green" },
                ],
              },
              {
                id: "T4", code: "MMS-219", spec: "35 m³ · Hino",
                cells: [
                  { pct: "Maint.", sub: "Service", type: "yellow" },
                  { pct: "Maint.", sub: "Service", type: "yellow" },
                  { pct: "Maint.", sub: "Service", type: "yellow" },
                  { pct: "70%", sub: "Back", type: "green" },
                  { pct: "72%", sub: "Today · 3 jobs", type: "today" },
                  { pct: "68%", sub: "3 jobs", type: "green" },
                  { pct: "Off", sub: "—", type: "grey" },
                ],
              },
              {
                id: "T5", code: "MMS-678", spec: "20 m³ · Isuzu",
                cells: [
                  { pct: "40%", sub: "2 jobs", type: "green" },
                  { pct: "50%", sub: "2 jobs", type: "green" },
                  { pct: "45%", sub: "2 jobs", type: "green" },
                  { pct: "35%", sub: "1 job", type: "green" },
                  { pct: "35%", sub: "Today · 1 job", type: "today" },
                  { pct: "25%", sub: "1 job", type: "green" },
                  { pct: "Off", sub: "—", type: "grey" },
                ],
              },
              {
                id: "T6", code: "MMS-091", spec: "35 m³ · Mitsubishi",
                cells: [
                  { pct: "Repair", sub: "Accident", type: "pink" },
                  { pct: "Repair", sub: "Accident", type: "pink" },
                  { pct: "Repair", sub: "Accident", type: "pink" },
                  { pct: "Repair", sub: "Accident", type: "pink" },
                  { pct: "Repair", sub: "Today · ETA 5d", type: "today" },
                  { pct: "Repair", sub: "Accident", type: "pink" },
                  { pct: "Repair", sub: "Accident", type: "pink" },
                ],
              },
            ].map((row) => (
              <tr key={row.code}>
                {/* Vehicle Column */}
                <td style={{ padding: "10px 8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#fee2e2", color: "#dc2626", fontSize: "10.5px", fontWeight: 700, display: "grid", placeItems: "center" }}>
                      {row.id}
                    </span>
                    <div>
                      <b style={{ color: "#0f172a", fontSize: "12px", display: "block" }}>{row.code}</b>
                      <small style={{ color: "#94a3b8", fontSize: "10.5px" }}>{row.spec}</small>
                    </div>
                  </div>
                </td>

                {/* 7 Days Columns */}
                {row.cells.map((cell, idx) => {
                  const isFriToday = idx === 4;
                  let bg = "#f8fafc";
                  let text = "#475569";
                  let subColor = "#94a3b8";

                  if (cell.type === "green") {
                    bg = "#f0fdf4";
                    text = "#16a34a";
                    subColor = "#15803d";
                  } else if (cell.type === "yellow") {
                    bg = "#fffbeb";
                    text = "#d97706";
                    subColor = "#b45309";
                  } else if (cell.type === "pink") {
                    bg = "#fff0f0";
                    text = "#dc2626";
                    subColor = "#b91c1c";
                  } else if (cell.type === "today") {
                    bg = "#fee2e2";
                    text = "#dc2626";
                    subColor = "#991b1b";
                  }

                  return (
                    <td
                      key={idx}
                      style={{
                        padding: "10px 8px",
                        textAlign: "center",
                        borderRadius: "12px",
                        background: bg,
                        border: isFriToday ? "1.5px solid #fca5a5" : "1px solid transparent",
                      }}
                    >
                      <b style={{ fontSize: "12px", color: text, display: "block" }}>{cell.pct}</b>
                      <small style={{ fontSize: "10px", color: subColor, fontWeight: 500, marginTop: "2px", display: "block" }}>{cell.sub}</small>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

{/* DAILY FLEET OVERVIEW TABLE (PICTURE 1) */}
function DailyFleetOverviewTable() {
  return (
    <section style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
        <div>
          <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a" }}>
            Fleet Overview <span style={{ fontSize: "12px", color: "#64748b", fontWeight: 500 }}>· 22 vehicles</span>
          </h3>
        </div>
        <div style={{ display: "flex", gap: "14px", fontSize: "11px", fontWeight: 600 }}>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#16a34a" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#16a34a" }} /> &lt;70% Available
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#d97706" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#d97706" }} /> 70-90%
          </span>
          <span style={{ display: "flex", alignItems: "center", gap: "4px", color: "#dc2626" }}>
            <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#dc2626" }} /> &gt;90% Full
          </span>
        </div>
      </div>

      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
        <thead>
          <tr style={{ borderBottom: "1px solid #f1f5f9", textAlign: "left", color: "#94a3b8", fontSize: "10.5px", fontWeight: 700 }}>
            <th style={{ padding: "10px" }}>TRUCK</th>
            <th style={{ padding: "10px" }}>TOTAL CBM</th>
            <th style={{ padding: "10px" }}>ASSIGNED CBM</th>
            <th style={{ padding: "10px" }}>AVAILABLE CBM</th>
            <th style={{ padding: "10px" }}>DRIVER</th>
            <th style={{ padding: "10px" }}>JOCKEY</th>
            <th style={{ padding: "10px" }}>SHIFT</th>
            <th style={{ padding: "10px" }}>STATUS</th>
            <th style={{ padding: "10px" }}>AVAILABLE SLOT</th>
          </tr>
        </thead>
        <tbody>
          {[
            { id: "T1", code: "MMS-482", model: "Isuzu NPR 4500 · 2023", total: "42 m³", assigned: "26 / 42", barWidth: "62%", barColor: "#10b981", avail: "16 m³", availColor: "#10b981", driver: "Daniel Martinez", drvId: "DRV-0142", drvInit: "DM", drvBg: "#6366f1", jockey: "Jake T.", shift: "Morning", status: "Active", slot: "11:30 - 15:00", slotSub: "3.5 hr free" },
            { id: "T2", code: "MMS-312", model: "Fuso Canter · 2022", total: "35 m³", assigned: "27 / 35", barWidth: "77%", barColor: "#f59e0b", avail: "8 m³", availColor: "#d97706", driver: "Rachel Nguyen", drvId: "DRV-0087", drvInit: "RN", drvBg: "#ef4444", jockey: "Amira R.", shift: "Afternoon", status: "Active", slot: "15:30 - 18:00", slotSub: "2.5 hr free" },
            { id: "T3", code: "MMS-556", model: "Iveco Daily · 2024", total: "60 m³", assigned: "57 / 60", barWidth: "95%", barColor: "#ef4444", avail: "3 m³", availColor: "#dc2626", driver: "Lisa Park", drvId: "DRV-0203", drvInit: "LP", drvBg: "#10b981", jockey: "Marcus C.", shift: "Morning", status: "Active", slot: "Fully booked", slotSub: "Next: Tomorrow" },
            { id: "T4", code: "MMS-219", model: "Hino 300 · 2021", total: "35 m³", assigned: "0 / 35", barWidth: "0%", barColor: "#cbd5e1", avail: "35 m³", availColor: "#94a3b8", driver: "— Unassigned", drvId: "", drvInit: "", drvBg: "", jockey: "—", shift: "—", status: "Suspended", slot: "Maintenance", slotSub: "Returns Wed" },
            { id: "T5", code: "MMS-678", model: "Isuzu NLR · 2023", total: "20 m³", assigned: "7 / 20", barWidth: "35%", barColor: "#10b981", avail: "13 m³", availColor: "#10b981", driver: "Jake Thompson", drvId: "DRV-0156", drvInit: "JT", drvBg: "#3b82f6", jockey: "—", shift: "Evening", status: "Active", slot: "07:00 - 17:00", slotSub: "10 hr free" },
            { id: "T6", code: "MMS-091", model: "Mitsubishi Canter · 2020", total: "35 m³", assigned: "0 / 35", barWidth: "0%", barColor: "#cbd5e1", avail: "35 m³", availColor: "#94a3b8", driver: "— Unassigned", drvId: "", drvInit: "", drvBg: "", jockey: "—", shift: "—", status: "Unavailable", slot: "Accident repair", slotSub: "ETA 5 days" },
            { id: "T7", code: "MMS-843", model: "Fuso Fighter · 2024", total: "45 m³", assigned: "37 / 45", barWidth: "82%", barColor: "#f59e0b", avail: "8 m³", availColor: "#d97706", driver: "Amira Rahman", drvId: "DRV-0178", drvInit: "AR", drvBg: "#d97706", jockey: "Tomás A.", shift: "Morning", status: "Active", slot: "14:00 - 15:00", slotSub: "1 hr free" },
            { id: "T8", code: "MMS-104", model: "Isuzu NQR · 2019", total: "42 m³", assigned: "0 / 42", barWidth: "0%", barColor: "#cbd5e1", avail: "42 m³", availColor: "#94a3b8", driver: "— Unassigned", drvId: "", drvInit: "", drvBg: "", jockey: "—", shift: "—", status: "Inactive", slot: "Retired", slotSub: "For sale" },
          ].map((row) => (
            <tr key={row.code} style={{ borderBottom: "1px solid #f8fafc" }}>
              <td style={{ padding: "12px 10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ width: "24px", height: "24px", borderRadius: "6px", background: "#fee2e2", color: "#dc2626", fontSize: "11px", fontWeight: 700, display: "grid", placeItems: "center" }}>{row.id}</span>
                  <div>
                    <b style={{ color: "#0f172a", display: "block" }}>{row.code}</b>
                    <small style={{ color: "#94a3b8", fontSize: "11px" }}>{row.model}</small>
                  </div>
                </div>
              </td>
              <td style={{ padding: "12px 10px", fontWeight: 700, color: "#1e293b" }}>{row.total}</td>
              <td style={{ padding: "12px 10px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <div style={{ width: "60px", height: "5px", background: "#f1f5f9", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: row.barWidth, background: row.barColor, borderRadius: "3px" }} />
                  </div>
                  <span style={{ fontSize: "11px", color: "#64748b" }}>{row.assigned}</span>
                </div>
              </td>
              <td style={{ padding: "12px 10px", fontWeight: 700, color: row.availColor }}>{row.avail}</td>
              <td style={{ padding: "12px 10px" }}>
                {row.drvInit ? (
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: row.drvBg, color: "#fff", fontSize: "10px", fontWeight: 700, display: "grid", placeItems: "center" }}>{row.drvInit}</span>
                    <div>
                      <b style={{ color: "#1e293b", fontSize: "12px", display: "block" }}>{row.driver}</b>
                      <small style={{ color: "#94a3b8", fontSize: "10px" }}>{row.drvId}</small>
                    </div>
                  </div>
                ) : (
                  <span style={{ color: "#94a3b8" }}>{row.driver}</span>
                )}
              </td>
              <td style={{ padding: "12px 10px", color: "#475569" }}>{row.jockey}</td>
              <td style={{ padding: "12px 10px", color: "#475569" }}>{row.shift}</td>
              <td style={{ padding: "12px 10px" }}>
                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: row.status === "Active" ? "#10b981" : row.status === "Suspended" ? "#d97706" : row.status === "Unavailable" ? "#ef4444" : "#94a3b8",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: row.status === "Active" ? "#10b981" : row.status === "Suspended" ? "#d97706" : row.status === "Unavailable" ? "#ef4444" : "#94a3b8" }} />
                  {row.status}
                </span>
              </td>
              <td style={{ padding: "12px 10px" }}>
                <b style={{ color: "#1e293b", display: "block", fontSize: "11.5px" }}>{row.slot}</b>
                <small style={{ color: "#94a3b8", fontSize: "10.5px" }}>{row.slotSub}</small>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #f1f5f9" }}>
        <span style={{ fontSize: "12px", color: "#64748b" }}>Showing 8 of 22 vehicles</span>
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", color: "#475569", cursor: "pointer" }}>Previous</button>
          <button type="button" style={{ border: 0, background: "#F33431", borderRadius: "6px", width: "26px", height: "26px", fontSize: "11px", color: "#fff", fontWeight: 700, cursor: "pointer" }}>1</button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "6px", width: "26px", height: "26px", fontSize: "11px", color: "#475569", cursor: "pointer" }}>2</button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "6px", width: "26px", height: "26px", fontSize: "11px", color: "#475569", cursor: "pointer" }}>3</button>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "6px", padding: "4px 10px", fontSize: "11px", color: "#475569", cursor: "pointer" }}>Next</button>
        </div>
      </footer>
    </section>
  );
}


{/* SCREEN 2: VEHICLE UNAVAILABILITY FORM */}
function VehicleUnavailabilityScreen() {
  const [recurrence, setRecurrence] = useState<"weekly" | "continuous">("weekly");
  const [weekdays, setWeekdays] = useState({ MON: true, TUE: true, WED: false, THU: true, FRI: true, SAT: false, SUN: false });
  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");

  const toggleDay = (d: keyof typeof weekdays) => {
    setWeekdays((prev) => ({ ...prev, [d]: !prev[d] }));
  };

  return (
    <main className="pb-page" style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Card 1: Vehicle Information */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a", display: "flex", alignItems: "center", gap: "8px" }}>
              <Truck size={18} style={{ color: "#64748b" }} /> Vehicle Information
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Select the vehicle being marked unavailable</p>
          </div>
          <span style={{ background: "#e6f4ea", color: "#137333", border: "1px solid #ceead6", padding: "4px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
            <CheckCircle2 size={13} /> Complete <ChevronUp size={14} />
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>UNAVAILABILITY ID</label>
            <div style={{ position: "relative" }}>
              <Lock size={14} style={{ position: "absolute", right: "12px", top: "12px", color: "#94a3b8" }} />
              <input value="VU-2026-00187" readOnly style={{ width: "100%", height: "38px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0 32px 0 12px", fontSize: "12.5px", color: "#64748b", outline: "none" }} />
            </div>
            <small style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Auto-generated · Read only</small>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              VEHICLE REFERENCE <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "38px", padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Search size={14} style={{ color: "#94a3b8" }} />
                <span style={{ background: "#fee2e2", color: "#dc2626", borderRadius: "4px", padding: "1px 5px", fontSize: "10px", fontWeight: 700 }}>T1</span>
                <b style={{ color: "#0f172a", fontSize: "12.5px" }}>MMS-482</b>
                <small style={{ color: "#94a3b8", fontSize: "11.5px" }}>Isuzu NPR 4500 · 42 m³</small>
              </div>
              <ChevronDown size={14} style={{ color: "#94a3b8" }} />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "4px", marginTop: "4px" }}>
              <span style={{ border: "1px solid #e2e8f0", background: "#f8fafc", borderRadius: "4px", padding: "1px 5px", fontSize: "9.5px", color: "#64748b", fontWeight: 500 }}>Type to search · ⌘K</span>
            </div>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              REGISTRATION NUMBER <span style={{ border: "1px solid #fca5a5", color: "#ef4444", borderRadius: "4px", padding: "1px 5px", fontSize: "9px", fontWeight: 700 }}>#AUTO</span>
            </label>
            <input value="MMS-482 · NSW" readOnly style={{ width: "100%", height: "38px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0 12px", fontSize: "12.5px", color: "#475569", outline: "none" }} />
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              MAKE <span style={{ border: "1px solid #fca5a5", color: "#ef4444", borderRadius: "4px", padding: "1px 5px", fontSize: "9px", fontWeight: 700 }}>#AUTO</span>
            </label>
            <input value="Isuzu" readOnly style={{ width: "100%", height: "38px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0 12px", fontSize: "12.5px", color: "#475569", outline: "none" }} />
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              MODEL <span style={{ border: "1px solid #fca5a5", color: "#ef4444", borderRadius: "4px", padding: "1px 5px", fontSize: "9px", fontWeight: 700 }}>#AUTO</span>
            </label>
            <input value="NPR 4500" readOnly style={{ width: "100%", height: "38px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0 12px", fontSize: "12.5px", color: "#475569", outline: "none" }} />
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              YEAR <span style={{ border: "1px solid #fca5a5", color: "#ef4444", borderRadius: "4px", padding: "1px 5px", fontSize: "9px", fontWeight: 700 }}>#AUTO</span>
            </label>
            <input value="2023" readOnly style={{ width: "100%", height: "38px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "0 12px", fontSize: "12.5px", color: "#475569", outline: "none" }} />
          </div>
        </div>

        {/* Vehicle Spec Card */}
        <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "14px", padding: "14px 20px", display: "flex", alignItems: "center", gap: "32px" }}>
          <div style={{ width: "42px", height: "42px", borderRadius: "12px", background: "#F33431", color: "#fff", display: "grid", placeItems: "center" }}>
            <Truck size={22} />
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8" }}>CAPACITY</small>
            <b style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>42 m³</b>
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8" }}>PAYLOAD</small>
            <b style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>4,500 kg</b>
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8" }}>ODOMETER</small>
            <b style={{ display: "block", fontSize: "14px", color: "#0f172a" }}>84,210 km</b>
          </div>
          <div>
            <small style={{ fontSize: "10px", fontWeight: 700, color: "#94a3b8" }}>STATUS</small>
            <b style={{ display: "block", fontSize: "14px", color: "#10b981" }}>• Active</b>
          </div>
        </div>
      </div>

      {/* Card 2: Driver Information */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a", display: "flex", alignItems: "center", gap: "8px" }}>
              <User size={18} style={{ color: "#64748b" }} /> Driver Information
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Assign the driver affected by this unavailability</p>
          </div>
          <span style={{ background: "#e6f4ea", color: "#137333", border: "1px solid #ceead6", padding: "4px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
            <CheckCircle2 size={13} /> Complete <ChevronUp size={14} />
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "20px", alignItems: "center" }}>
          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              DRIVER <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <div style={{ border: "1px solid #cbd5e1", borderRadius: "12px", background: "#fff", height: "42px", padding: "0 12px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ width: "26px", height: "26px", borderRadius: "50%", background: "#991b1b", color: "#fff", fontSize: "10.5px", fontWeight: 800, display: "grid", placeItems: "center" }}>DM</span>
                <b style={{ color: "#0f172a", fontSize: "13px" }}>Daniel Martinez</b>
                <small style={{ color: "#94a3b8", fontSize: "11.5px" }}>DRV-0142 · Lead Driver · 4.9 ★</small>
              </div>
              <ChevronDown size={14} style={{ color: "#94a3b8" }} />
            </div>
            <small style={{ fontSize: "11px", color: "#94a3b8", marginTop: "6px", display: "block" }}>
              Driver will be notified via SMS and email when this record is submitted
            </small>
          </div>

          <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "14px", padding: "14px 18px", display: "flex", flexDirection: "column", gap: "6px" }}>
            <small style={{ fontSize: "10px", fontWeight: 800, color: "#94a3b8", letterSpacing: "0.5px" }}>DRIVER SUMMARY</small>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ color: "#64748b" }}>Phone</span>
              <b style={{ color: "#0f172a" }}>+61 434 112 890</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ color: "#64748b" }}>Jobs this week</span>
              <b style={{ color: "#0f172a" }}>12</b>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
              <span style={{ color: "#64748b" }}>Next available</span>
              <b style={{ color: "#16a34a" }}>28 Jul</b>
            </div>
          </div>
        </div>
      </div>

      {/* Card 3: Unavailability Schedule */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a", display: "flex", alignItems: "center", gap: "8px" }}>
              <Calendar size={18} style={{ color: "#64748b" }} /> Unavailability Schedule
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Define when the vehicle will be unavailable</p>
          </div>
          <span style={{ background: "#fce8e6", color: "#c5221f", border: "1px solid #fad2cf", padding: "4px 10px", borderRadius: "10px", fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", gap: "4px" }}>
            <AlertCircle size={13} /> 2 issues <ChevronUp size={14} />
          </span>
        </div>

        {/* Recurrence Type Selector */}
        <div>
          <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "8px" }}>
            RECURRENCE TYPE <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            {/* Option 1: Weekly */}
            <div
              onClick={() => setRecurrence("weekly")}
              style={{
                border: "2px solid",
                borderColor: recurrence === "weekly" ? "#F33431" : "#e2e8f0",
                background: recurrence === "weekly" ? "#fff5f5" : "#ffffff",
                borderRadius: "14px",
                padding: "14px 18px",
                cursor: "pointer",
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
              }}
            >
              <span style={{ width: "16px", height: "16px", borderRadius: "50%", border: "2px solid #F33431", display: "grid", placeItems: "center", flexShrink: 0, marginTop: "2px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#F33431" }} />
              </span>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <RotateCw size={15} style={{ color: "#F33431" }} />
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>Weekly</b>
                  <span style={{ background: "#fee2e2", color: "#dc2626", fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: "6px" }}>Recurring</span>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: "11.5px", color: "#64748b" }}>Vehicle unavailable on selected weekdays every week</p>
              </div>
            </div>

            {/* Option 2: Continuous */}
            <div
              onClick={() => setRecurrence("continuous")}
              style={{
                border: "2px solid",
                borderColor: recurrence === "continuous" ? "#F33431" : "#e2e8f0",
                background: recurrence === "continuous" ? "#fff5f5" : "#ffffff",
                borderRadius: "14px",
                padding: "14px 18px",
                cursor: "pointer",
                display: "flex",
                alignItems: "flex-start",
                gap: "12px",
              }}
            >
              <span style={{ width: "16px", height: "16px", borderRadius: "50%", border: "1.5px solid #cbd5e1", flexShrink: 0, marginTop: "2px" }} />
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Calendar size={15} style={{ color: "#64748b" }} />
                  <b style={{ fontSize: "13px", color: "#0f172a" }}>Continuous</b>
                  <span style={{ background: "#f1f5f9", color: "#64748b", fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: "6px" }}>One-off</span>
                </div>
                <p style={{ margin: "4px 0 0", fontSize: "11.5px", color: "#64748b" }}>Vehicle unavailable for a fixed date range</p>
              </div>
            </div>
          </div>
        </div>

        {/* Date & Time Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              START DATE <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <div style={{ position: "relative" }}>
              <Calendar size={14} style={{ position: "absolute", left: "10px", top: "12px", color: "#94a3b8" }} />
              <input defaultValue="28 Jul 2026" style={{ width: "100%", height: "38px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", fontSize: "12.5px", outline: "none" }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>END DATE</label>
            <div style={{ position: "relative" }}>
              <Calendar size={14} style={{ position: "absolute", left: "10px", top: "12px", color: "#94a3b8" }} />
              <input defaultValue="27 Aug 2026" style={{ width: "100%", height: "38px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", fontSize: "12.5px", outline: "none" }} />
            </div>
            <small style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Leave blank for ongoing</small>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>START TIME</label>
            <div style={{ position: "relative" }}>
              <Clock size={14} style={{ position: "absolute", left: "10px", top: "12px", color: "#94a3b8" }} />
              <input defaultValue="08:00 AM" style={{ width: "100%", height: "38px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", fontSize: "12.5px", outline: "none" }} />
            </div>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>END TIME</label>
            <div style={{ position: "relative" }}>
              <Clock size={14} style={{ position: "absolute", left: "10px", top: "12px", color: "#94a3b8" }} />
              <input defaultValue="06:00 PM" style={{ width: "100%", height: "38px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", fontSize: "12.5px", outline: "none" }} />
            </div>
          </div>
        </div>

        {/* Recurring Weekdays Selector */}
        <div>
          <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "8px" }}>
            RECURRING WEEKDAYS <span style={{ color: "#ef4444" }}>*</span>
          </label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "8px" }}>
            {(Object.keys(weekdays) as Array<keyof typeof weekdays>).map((day) => {
              const active = weekdays[day];
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => toggleDay(day)}
                  style={{
                    border: "1px solid",
                    borderColor: active ? "#F33431" : "#e2e8f0",
                    background: active ? "#fff0f0" : "#ffffff",
                    borderRadius: "10px",
                    padding: "10px",
                    textAlign: "center",
                    cursor: "pointer",
                  }}
                >
                  <small style={{ fontSize: "10px", fontWeight: 700, color: active ? "#dc2626" : "#64748b", display: "block" }}>{day}</small>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: active ? "#dc2626" : "#94a3b8", marginTop: "2px", display: "block" }}>
                    {active ? "✓" : "—"}
                  </span>
                </button>
              );
            })}
          </div>
          <small style={{ fontSize: "11px", color: "#94a3b8", marginTop: "6px", display: "block" }}>
            5 weekdays selected · Vehicle will be unavailable every Mon, Tue, Thu, Fri
          </small>
        </div>

        {/* Error Alert Box */}
        <div style={{ background: "#fff5f5", border: "1px solid #ffe4e4", borderRadius: "14px", padding: "14px 18px", display: "flex", gap: "12px" }}>
          <AlertCircle size={18} style={{ color: "#ef4444", flexShrink: 0, marginTop: "2px" }} />
          <div>
            <b style={{ fontSize: "13px", color: "#ef4444" }}>Please fix the following errors</b>
            <ul style={{ margin: "4px 0 0", paddingLeft: "16px", fontSize: "12px", color: "#dc2626" }}>
              <li>End Date cannot be before Start Date</li>
              <li>At least one weekday must be selected for Weekly recurrence</li>
            </ul>
          </div>
        </div>

        {/* Validation Error Input */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>
              END DATE <span style={{ color: "#ef4444" }}>*</span>
            </label>
            <div style={{ position: "relative" }}>
              <AlertCircle size={16} style={{ position: "absolute", right: "12px", top: "11px", color: "#ef4444" }} />
              <input
                defaultValue="25 Jul 2026"
                style={{ width: "100%", height: "38px", border: "1.5px solid #ef4444", borderRadius: "10px", padding: "0 34px 0 12px", fontSize: "12.5px", color: "#ef4444", outline: "none", background: "#fff5f5" }}
              />
            </div>
            <small style={{ fontSize: "10.5px", color: "#ef4444", marginTop: "4px", display: "block", fontWeight: 600 }}>
              End date must be after start date (28 Jul 2026)
            </small>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>REASON CODE</label>
            <input placeholder="Used for reporting and analytics" style={{ width: "100%", height: "38px", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "0 12px", fontSize: "12.5px", outline: "none" }} />
          </div>
        </div>
      </div>

      {/* Card 4: Description */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0, fontSize: "15px", fontWeight: 700, color: "#0f172a", display: "flex", alignItems: "center", gap: "8px" }}>
              <FileText size={18} style={{ color: "#64748b" }} /> Description
            </h3>
            <p style={{ margin: "4px 0 0", fontSize: "12px", color: "#64748b" }}>Provide context for this unavailability record</p>
          </div>
          <ChevronUp size={16} style={{ color: "#94a3b8" }} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr", gap: "20px" }}>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8" }}>
                SHORT DESCRIPTION <span style={{ color: "#ef4444" }}>*</span>
              </label>
              <small style={{ fontSize: "10px", color: "#94a3b8" }}>28 / 80</small>
            </div>
            <input defaultValue="Scheduled engine service & brake inspection" style={{ width: "100%", height: "38px", border: "1px solid #cbd5e1", borderRadius: "10px", padding: "0 12px", fontSize: "12.5px", color: "#0f172a", outline: "none" }} />
            <small style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Brief summary shown in lists and notifications</small>
          </div>

          <div>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", display: "block", marginBottom: "6px" }}>PRIORITY</label>
            <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "3px", display: "flex", gap: "2px" }}>
              {(["Low", "Medium", "High"] as const).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPriority(p)}
                  style={{
                    flex: 1,
                    border: 0,
                    background: priority === p ? "#F33431" : "transparent",
                    color: priority === p ? "#ffffff" : "#64748b",
                    fontWeight: priority === p ? 700 : 500,
                    padding: "6px 0",
                    borderRadius: "8px",
                    fontSize: "11.5px",
                    cursor: "pointer",
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
            <small style={{ fontSize: "10.5px", color: "#94a3b8", marginTop: "4px", display: "block" }}>Determines approval workflow</small>
          </div>
        </div>

        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8" }}>DESCRIPTION</label>
            <small style={{ fontSize: "10px", color: "#94a3b8" }}>Markdown supported</small>
          </div>
          <textarea
            rows={4}
            placeholder="Provide detailed context for this unavailability. Include service provider, expected duration, parts required, cost estimate, and any impact on operations..."
            style={{ width: "100%", border: "1px solid #cbd5e1", borderRadius: "12px", padding: "12px", fontSize: "12.5px", outline: "none", resize: "none" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "8px" }}>
            <small style={{ fontSize: "11px", color: "#94a3b8" }}>Visible to fleet managers and dispatchers</small>
            <div style={{ display: "flex", gap: "8px" }}>
              <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "5px 12px", fontSize: "11px", color: "#475569", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                <Paperclip size={12} /> Attach
              </button>
              <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "8px", padding: "5px 12px", fontSize: "11px", color: "#475569", display: "flex", alignItems: "center", gap: "4px", cursor: "pointer" }}>
                <Sparkles size={12} style={{ color: "#8b5cf6" }} /> AI Assist
              </button>
            </div>
          </div>
        </div>

        {/* Internal Notes */}
        <div style={{ background: "#fafbfc", border: "1px solid #f1f5f9", borderRadius: "14px", padding: "16px" }}>
          <label style={{ fontSize: "10.5px", fontWeight: 800, color: "#94a3b8", display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
            <Lock size={12} /> INTERNAL NOTES (STAFF ONLY)
          </label>
          <textarea
            rows={2}
            placeholder="Add private notes visible only to operations staff..."
            style={{ width: "100%", border: "1px solid #e2e8f0", borderRadius: "10px", padding: "10px", fontSize: "12px", outline: "none", background: "#ffffff", resize: "none" }}
          />
        </div>
      </div>
    </main>
  );
}

{/* SCREEN 3: CAPACITY OVERVIEW */}
{/* SCREEN 3: CAPACITY OVERVIEW */}
function CapacityOverviewScreen() {
  const [dayPill, setDayPill] = useState("Tomorrow");

  return (
    <main className="pb-page" style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Top Filter Pills Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "4px", display: "flex", gap: "4px" }}>
          {["Tomorrow", "+2 Days", "+3 Days", "+7 Days"].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setDayPill(item)}
              style={{
                border: 0,
                background: dayPill === item ? "#F33431" : "transparent",
                color: dayPill === item ? "#ffffff" : "#475569",
                fontWeight: dayPill === item ? 700 : 600,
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
        <span style={{ fontSize: "12px", color: "#64748b" }}>
          Showing next-day operational capacity for <b style={{ color: "#0f172a" }}>Wed, 29 July 2026</b>
        </span>
      </div>

      {/* 4 Capacity KPI Stat Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
        {/* Card 1 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px" }}>AVAILABLE CBM CAPACITY</small>
          <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "12px" }}>0 CBM</div>
        </div>

        {/* Card 2 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
              <CheckCircle2 size={16} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                <div style={{ width: "22px", height: "22px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
                  <Gauge size={12} />
                </div>
                <span style={{ background: "#fff5f5", border: "1px solid #ffe4e4", color: "#ef4444", fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>
                  +4.2%
                </span>
              </div>
              <span style={{ background: "#fff5f5", border: "1px solid #ffe4e4", color: "#ef4444", fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: "8px" }}>
                +12%
              </span>
            </div>
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px", marginTop: "12px", display: "block" }}>CONFIRMED JOBS CBM</small>
          <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>2240 CBM</div>
        </div>

        {/* Card 3 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
              <Truck size={16} />
            </div>
            <span style={{ background: "#fff5f5", border: "1px solid #ffe4e4", color: "#ef4444", fontSize: "10.5px", fontWeight: 700, padding: "3px 8px", borderRadius: "8px" }}>72% utilised</span>
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px", marginTop: "12px", display: "block" }}>ASSIGNED TO VEHICLE CBM</small>
          <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>1840 CBM</div>
        </div>

        {/* Card 4 */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px", position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div style={{ width: "34px", height: "34px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", display: "grid", placeItems: "center" }}>
              <AlertCircle size={16} />
            </div>
            <span style={{ background: "#fff5f5", border: "1px solid #ffe4e4", color: "#ef4444", fontSize: "10.5px", fontWeight: 700, padding: "3px 8px", borderRadius: "8px" }}>Action needed</span>
          </div>
          <small style={{ fontSize: "10.5px", fontWeight: 700, color: "#94a3b8", letterSpacing: "0.5px", marginTop: "12px", display: "block" }}>UNASSIGNED JOBS CBM</small>
          <div style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", marginTop: "4px" }}>400 CBM</div>
        </div>
      </div>

      {/* Filter Controls Row */}
      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "16px", padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          <button type="button" style={{ border: "1px solid #cbd5e1", background: "#fff", borderRadius: "10px", padding: "7px 12px", fontSize: "12px", color: "#475569", fontWeight: 600, display: "flex", alignItems: "center", gap: "6px", cursor: "pointer" }}>
            <Filter size={14} /> FILTERS
          </button>

          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#334155", fontWeight: 500 }}>
            <Calendar size={14} style={{ color: "#94a3b8" }} />
            Wed, 29 July 2026
          </div>

          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "16px", fontSize: "12px", color: "#64748b", fontWeight: 600, cursor: "pointer" }}>
            BUSINESS <ChevronDown size={14} style={{ color: "#94a3b8" }} />
          </div>

          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "16px", fontSize: "12px", color: "#64748b", fontWeight: 600, cursor: "pointer" }}>
            REGION <ChevronDown size={14} style={{ color: "#94a3b8" }} />
          </div>

          <div style={{ border: "1px solid #cbd5e1", borderRadius: "10px", background: "#fff", height: "36px", padding: "0 12px", display: "flex", alignItems: "center", gap: "16px", fontSize: "12px", color: "#64748b", fontWeight: 600, cursor: "pointer" }}>
            DISPATCHER <ChevronDown size={14} style={{ color: "#94a3b8" }} />
          </div>
        </div>

        <div style={{ position: "relative", width: "260px" }}>
          <Search size={14} style={{ position: "absolute", left: "10px", top: "11px", color: "#94a3b8" }} />
          <input placeholder="Business, reference, job number..." style={{ width: "100%", height: "36px", border: "1px solid #cbd5e1", borderRadius: "10px", paddingLeft: "30px", fontSize: "12px", outline: "none" }} />
        </div>
      </div>

      {/* Businesses CBM Overview Table */}
      <section style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: "20px", padding: "20px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid #f1f5f9", textAlign: "left", color: "#94a3b8", fontSize: "10.5px", fontWeight: 700 }}>
              <th style={{ padding: "12px 10px" }}>BUSINESS</th>
              <th style={{ padding: "12px 10px", textAlign: "center" }}>TOTAL JOBS</th>
              <th style={{ padding: "12px 10px", textAlign: "center" }}>CONFIRMED CBM</th>
              <th style={{ padding: "12px 10px" }}>ASSIGNED CBM</th>
              <th style={{ padding: "12px 10px", textAlign: "right" }}>UNASSIGNED CBM</th>
            </tr>
          </thead>
          <tbody>
            {[
              { name: "IKEA Australia", sub: "IKEA-AU · VIC · Ava Mitchell", jobs: "42", confirmed: "420 CBM", confBg: "#eff6ff", confColor: "#2563eb", assignedText: "360 / 420 CBM", percent: "86%", barColor: "#2563eb", barWidth: "86%", unassigned: "• 60 CBM", unBg: "#fef2f2", unColor: "#ef4444" },
              { name: "Harvey Norman", sub: "HN-AU · NSW · Liam Park", jobs: "28", confirmed: "280 CBM", confBg: "#eff6ff", confColor: "#2563eb", assignedText: "260 / 280 CBM", percent: "93%", barColor: "#2563eb", barWidth: "93%", unassigned: "• 20 CBM", unBg: "#fffbeb", unColor: "#d97706" },
              { name: "Bunnings Warehouse", sub: "BUN-AU · WA · Priya Subramanian", jobs: "34", confirmed: "340 CBM", confBg: "#ecfdf5", confColor: "#10b981", assignedText: "340 / 340 CBM", percent: "100%", barColor: "#10b981", barWidth: "100%", unassigned: "• 0 CBM", unBg: "#ecfdf5", unColor: "#10b981" },
              { name: "Officeworks", sub: "OW-AU · VIC · James Doyle", jobs: "18", confirmed: "180 CBM", confBg: "#eff6ff", confColor: "#2563eb", assignedText: "140 / 180 CBM", percent: "78%", barColor: "#2563eb", barWidth: "78%", unassigned: "• 40 CBM", unBg: "#fffbeb", unColor: "#d97706" },
              { name: "Kmart Group", sub: "KM-AU · NSW · Ava Mitchell", jobs: "52", confirmed: "520 CBM", confBg: "#fffbeb", confColor: "#d97706", assignedText: "320 / 520 CBM", percent: "62%", barColor: "#f59e0b", barWidth: "62%", unassigned: "• 200 CBM", unBg: "#fef2f2", unColor: "#ef4444" },
              { name: "JB Hi-Fi", sub: "JB-AU · VIC · Liam Park", jobs: "22", confirmed: "220 CBM", confBg: "#eff6ff", confColor: "#2563eb", assignedText: "190 / 220 CBM", percent: "86%", barColor: "#2563eb", barWidth: "86%", unassigned: "• 30 CBM", unBg: "#fffbeb", unColor: "#d97706" },
              { name: "Amazon AU", sub: "AMZ-AU · WA · Priya Subramanian", jobs: "12", confirmed: "120 CBM", confBg: "#ecfdf5", confColor: "#10b981", assignedText: "120 / 120 CBM", percent: "100%", barColor: "#10b981", barWidth: "100%", unassigned: "• 0 CBM", unBg: "#ecfdf5", unColor: "#10b981" },
              { name: "Freedom Furniture", sub: "FF-AU · NSW · James Doyle", jobs: "16", confirmed: "160 CBM", confBg: "#fffbeb", confColor: "#d97706", assignedText: "110 / 160 CBM", percent: "69%", barColor: "#f59e0b", barWidth: "69%", unassigned: "• 50 CBM", unBg: "#fffbeb", unColor: "#d97706" },
            ].map((row) => (
              <tr key={row.name} style={{ borderBottom: "1px solid #f8fafc" }}>
                <td style={{ padding: "14px 10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ width: "32px", height: "32px", borderRadius: "50%", background: "#fff5f5", color: "#ef4444", fontSize: "11px", display: "grid", placeItems: "center" }}>
                      <Store size={16} color="#ef4444" />
                    </span>
                    <div>
                      <b style={{ color: "#0f172a", fontSize: "13px", display: "block" }}>{row.name}</b>
                      <small style={{ color: "#94a3b8", fontSize: "11px" }}>{row.sub}</small>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "14px 10px", textAlign: "center" }}>
                  <span style={{ background: "#f8fafc", border: "1px solid #e2e8f0", color: "#334155", fontSize: "11.5px", fontWeight: 700, padding: "4px 10px", borderRadius: "6px", display: "inline-flex", alignItems: "center", gap: "5px" }}>
                    <ClipboardList size={12} color="#64748b" /> {row.jobs}
                  </span>
                </td>
                <td style={{ padding: "14px 10px", textAlign: "center" }}>
                  <span style={{ background: row.confBg, color: row.confColor, fontSize: "11.5px", fontWeight: 700, padding: "4px 12px", borderRadius: "12px", display: "inline-block" }}>{row.confirmed}</span>
                </td>
                <td style={{ padding: "14px 10px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <b style={{ fontSize: "12px", color: "#1e293b", width: "100px" }}>{row.assignedText}</b>
                    <div style={{ flex: 1, height: "6px", background: "#f1f5f9", borderRadius: "3px", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: row.barWidth, background: row.barColor, borderRadius: "3px" }} />
                    </div>
                    <span style={{ fontSize: "11px", color: "#64748b", fontWeight: 600 }}>{row.percent}</span>
                  </div>
                </td>
                <td style={{ padding: "14px 10px", textAlign: "right" }}>
                  <span style={{ color: row.unColor, fontSize: "12px", fontWeight: 700 }}>
                    {row.unassigned}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <footer style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "16px", paddingTop: "12px", borderTop: "1px solid #f1f5f9" }}>
          <span style={{ fontSize: "12px", color: "#64748b" }}>Showing 8 of 8 businesses</span>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <button type="button" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#64748b", fontWeight: 500, cursor: "pointer" }}>Previous</button>
            <span style={{ width: "24px", height: "24px", borderRadius: "50%", background: "#fff0f0", color: "#ef4444", fontSize: "12px", fontWeight: 700, display: "grid", placeItems: "center" }}>1</span>
            <button type="button" style={{ border: 0, background: "transparent", fontSize: "12px", color: "#64748b", fontWeight: 500, cursor: "pointer" }}>Next</button>
          </div>
        </footer>
      </section>
    </main>
  );
}

