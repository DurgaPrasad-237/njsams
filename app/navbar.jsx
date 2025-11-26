"use client";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [showSettings, setShowSettings] = useState(false);
  const [showMaintain, setShowMaintain] = useState(false);

  return (
    <nav style={{
      background: "#014AAC",
      padding: "15px",
      color: "#fff",
      display: "flex",
      gap: "20px",
      position: "relative"
    }}>
      
      <Link href="/dashboard" style={{ color: "#fff" }}>
        Dashboard
      </Link>

      {/* SETTINGS DROPDOWN */}
      <div
        style={{ position: "relative" }}
        onMouseEnter={() => setShowSettings(true)}
        onMouseLeave={() => { setShowSettings(false); setShowMaintain(false); }}
      >
        <span style={{ color: "#fff", cursor: "pointer" }}>Settings ▼</span>

        {showSettings && (
          <div style={{
            position: "absolute",
            top: "25px",
            left: 0,
            background: "#fff",
            padding: "10px",
            borderRadius: "6px",
            minWidth: "200px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
          }}>
            
            {/* Maintain Fund parent */}
            <div
              style={{ position: "relative", padding: "5px 10px", cursor: "pointer",color:"#000" }}
              onMouseEnter={() => setShowMaintain(true)}
              onMouseLeave={() => setShowMaintain(false)}
            >
              Maintain Fund ▶

              {/* RIGHT SIDE SUB MENU */}
              {showMaintain && (
                <div style={{
                  position: "absolute",
                  top: "0",
                  left: "100%",
                  background: "#fff",
                  padding: "10px",
                  borderRadius: "6px",
                  minWidth: "180px",
                  boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
                  zIndex: "9999"
                }}>
                  <Link href="/settings/maintainfund/addfund" style={{ display: "block", margin: "5px 0" ,color:"#000",textDecoration:"none"}}>
                    Add Fund
                  </Link>
                  <Link href="/settings/maintainfund/addcharges" style={{ display: "block", margin: "5px 0" ,color:"#000",textDecoration:"none"}}>
                    Add Fund Charges
                  </Link>
                </div>
              )}
            </div>

          </div>
        )}
      </div>

      <div style={{ marginLeft: "auto" }}>
        <button style={{
          background: "transparent",
          border: "none",
          color: "#fff",
          cursor: "pointer"
        }}>
          Logout
        </button>
      </div>

    </nav>
  );
}
