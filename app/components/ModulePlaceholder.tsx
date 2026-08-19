"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Bell, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function ModulePlaceholder({ title }: { title: string }) {
  const router = useRouter();

  return (
    <main className="placeholder-page">
      <header className="dashboard-header">
        <Image
          src="/logo.png"
          alt="Move My Stuff"
          width={157}
          height={28}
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
      <section>
        <Link href="/dashboard">
          <ArrowLeft size={18} /> Back to dashboard
        </Link>
        <div>
          <span>MOVE MY STUFF</span>
          <h1>{title}</h1>
          <p>This module is ready for its next design phase.</p>
        </div>
      </section>
    </main>
  );
}

