"use client";
import Navbar from "../navbar"; // 👈 import navbar

export default function DashboardPage() {
  return (
    <div>
      <Navbar /> {/* 👈 display navbar */}
      <h2>Welcome to Dashboard</h2>
    </div>
  );
}
