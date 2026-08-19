"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, CalendarDays, CheckCircle2, ClipboardList, LogOut, PackageCheck, RefreshCw, ShieldCheck, Truck, UsersRound, Wrench } from "lucide-react";
import { useRouter } from "next/navigation";

const activity = [
  { title: "New booking request received", detail: "Sarah Mitchell — Bondi → Manly", time: "2 MIN AGO", icon: UsersRound },
  { title: "Job assigned to team", detail: "Crew Alpha · 3-bedroom apartment", time: "18 MIN AGO", icon: ClipboardList },
  { title: "Customer booking updated", detail: "Reschedule confirmed for Fri 24", time: "1 HR AGO", icon: RefreshCw },
  { title: "Completed move successfully", detail: "Invoice sent to J. Donovan", time: "3 HRS AGO", icon: CheckCircle2 },
];

const modules = [
  { title: "Pre-Booking Management", desc: "Handle inquiries, quotations, customer requests, and booking preparation.", meta: "12 open inquiries", href: "/dashboard/pre-booking", icon: CalendarDays },
  { title: "Capacity & Availability Management", desc: "Manage active jobs, assign teams, track progress, and oversee operations.", meta: "8 jobs in progress", href: "/dashboard/capacity", icon: ShieldCheck },
  { title: "Job Management", desc: "Manage active jobs, assign teams, track progress, and oversee operations.", meta: "8 jobs in progress", href: "/dashboard/jobs", icon: Truck },
  { title: "Customer Management", desc: "Manage customer profiles, communication history, inquiries, and relationship activities.", meta: "248 active customers", href: "/dashboard/customers", icon: UsersRound },
  { title: "Admin Settings", desc: "Manage users, assign roles, control permissions, and maintain access settings.", meta: "14 users", href: "/dashboard/admin", icon: Wrench },
  { title: "Post-Booking Management", desc: "Manage completed bookings, feedback, invoices, and follow-up activities.", meta: "5 awaiting invoice", href: "/dashboard/post-booking", icon: PackageCheck },
];

export default function DashboardHome() {
  const router = useRouter();

  return (
    <main className="dashboard-screen">
      <header className="dashboard-header">
        <Image
          src="/logo.png"
          alt="Move My Stuff"
          width={157}
          height={28}
          priority
        />
        <div className="dashboard-user">
          <button className="notify" type="button">
            <Bell size={17} />
            <i />
          </button>
          <div className="user-chip">
            <b>JD</b>
            <span>
              James Doyle
              <small>OPERATIONS</small>
            </span>
          </div>
          <button
            className="logout-btn"
            type="button"
            onClick={() => router.push("/")}
          >
            <LogOut size={17} /> Logout
          </button>
        </div>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-intro">
          <span>
            <i /> Wednesday, 17 June
          </span>
          <h1>
            Welcome Back <b>!</b>
          </h1>
          <p>
            Manage your moving operations efficiently — pick a module to jump
            in.
          </p>
        </div>

        <div className="dashboard-layout">
          <aside className="activity-card">
            <div className="activity-heading">
              <div>
                <h2>Recent Activity</h2>
                <p>Live updates from your team</p>
              </div>
              <b>4</b>
            </div>

            <div className="activity-list">
              {activity.map(({ title, detail, time, icon: Icon }) => (
                <article key={title}>
                  <span>
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3>{title}</h3>
                    <p>{detail}</p>
                    <small>{time}</small>
                  </div>
                </article>
              ))}
            </div>

            <button className="activity-log" type="button">
              View full activity log
            </button>
          </aside>

          <section className="module-section">
            <h2>Operations Modules</h2>
            <p>Core workflows to run your business end-to-end</p>
            <div className="module-grid">
              {modules.map(({ title, desc, meta, href, icon: Icon }) => (
                <Link href={href} className="module-card" key={title}>
                  <span>
                    <Icon size={25} />
                  </span>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <footer>
                    <small>{meta}</small>
                    <b>Open&nbsp; →</b>
                  </footer>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

