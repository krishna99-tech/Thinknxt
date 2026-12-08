"use client";

import { useState, useEffect } from "react";
import { User, ShieldCheck, Mail, Key, Clock, CheckCircle2, XCircle, LogOut, Folder, Pin } from "../common/Icons";
import api from "../../lib/api";

export default function ProfileModal({
  isOpen,
  onClose,
  user,
  workspaces = [],
  onLogout,
}) {
  const [pinnedInfo, setPinnedInfo] = useState(null);

  useEffect(() => {
    if (!isOpen) return;
    try {
      const savedStr = typeof window !== "undefined" ? localStorage.getItem("thingsnxt_pinned_dashboard") : null;
      if (savedStr) {
        setPinnedInfo(JSON.parse(savedStr));
      }
    } catch {}

    api.get("/admin/users/me/preferences")
      .then((res) => {
        if (res.data?.pinned_dashboard) {
          setPinnedInfo(res.data.pinned_dashboard);
        }
      })
      .catch(() => {});
  }, [isOpen]);

  if (!isOpen) return null;

  const displayName = user?.display_name || user?.full_name || user?.username || "Enterprise Operator";
  const username = user?.username || "operator";
  const email = user?.email || "operator@thingsnxt.internal";
  const role = user?.role || "User";
  const userId = user?.id || user?._id || "usr_enterprise_01";
  const isAdmin = Boolean(user?.is_admin || role.toLowerCase().includes("admin"));
  const createdAt = user?.created_at ? new Date(user.created_at).toLocaleDateString() : "Active Session";

  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(15, 23, 42, 0.5)",
        backdropFilter: "blur(4px)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "580px",
          backgroundColor: "#FBFAF6",
          border: "1px solid #DDD8CE",
          borderRadius: "4px",
          boxShadow: "none",
          display: "flex",
          flexDirection: "column",
          maxHeight: "85vh",
          overflow: "hidden",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: "18px 24px",
            borderBottom: "1px solid #DDD8CE",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "4px",
                backgroundColor: "rgba(255, 90, 31, 0.12)",
                border: "1px solid rgba(255, 90, 31, 0.30)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#FF5A1F",
              }}
            >
              <User size={18} />
            </div>
            <div>
              <h2 style={{ fontSize: "16px", fontWeight: "700", color: "#16181D", margin: 0 }}>
                Operator Profile & Clearance
              </h2>
              <p style={{ fontSize: "12px", color: "#5B616E", margin: "2px 0 0" }}>
                Identity details, access level, and multi-tenant partition assignments.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            style={{
              background: "transparent",
              border: "none",
              color: "#5B616E",
              cursor: "pointer",
              padding: "4px",
              borderRadius: "4px",
            }}
          >
            <XCircle size={18} />
          </button>
        </div>

        {/* Content Body */}
        <div style={{ padding: "24px", overflowY: "auto", flex: 1, display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Identity Card */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              padding: "18px",
              borderRadius: "4px",
              backgroundColor: "#EFECE4",
              border: "1px solid #DDD8CE",
            }}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "4px",
                backgroundColor: "#111827",
                color: "#FDBA74",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "18px",
                fontWeight: "800",
                boxShadow: "none",
                flexShrink: 0,
              }}
            >
              {initials}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "16px", fontWeight: "800", color: "#16181D" }}>
                  {displayName}
                </span>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: "700",
                    padding: "2px 7px",
                    borderRadius: "4px",
                    backgroundColor: isAdmin ? "#F3E8FF" : "rgba(255, 90, 31, 0.12)",
                    color: isAdmin ? "#7E22CE" : "#FF5A1F",
                    border: `1px solid ${isAdmin ? "#E9D5FF" : "rgba(255, 90, 31, 0.30)"}`,
                    textTransform: "uppercase",
                  }}
                >
                  {isAdmin ? "Super Administrator" : `${role} Clearance`}
                </span>
              </div>
              <span style={{ fontSize: "12px", color: "#5B616E" }}>@{username}</span>
            </div>
          </div>

          {/* Details Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "12px",
            }}
          >
            <div
              style={{
                padding: "14px",
                borderRadius: "4px",
                backgroundColor: "#EFECE4",
                border: "1px solid #DDD8CE",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase" }}>
                Email Address
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Mail size={13} color="#5B616E" />
                <span style={{ fontSize: "12.5px", color: "#16181D", fontFamily: "'JetBrains Mono', monospace", fontWeight: "600" }}>
                  {email}
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "14px",
                borderRadius: "4px",
                backgroundColor: "#EFECE4",
                border: "1px solid #DDD8CE",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase" }}>
                Account User ID
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Key size={13} color="#5B616E" />
                <span style={{ fontSize: "12.5px", color: "#FF5A1F", fontFamily: "'JetBrains Mono', monospace", fontWeight: "600" }}>
                  {String(userId).slice(0, 16)}...
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "14px",
                borderRadius: "4px",
                backgroundColor: "#EFECE4",
                border: "1px solid #DDD8CE",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase" }}>
                Active Session
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <CheckCircle2 size={13} color="#059669" />
                <span style={{ fontSize: "12.5px", color: "#059669", fontWeight: "600" }}>
                  JWT Bearer Active
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "14px",
                borderRadius: "4px",
                backgroundColor: "#EFECE4",
                border: "1px solid #DDD8CE",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase" }}>
                Member Since
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Clock size={13} color="#5B616E" />
                <span style={{ fontSize: "12.5px", color: "#16181D", fontWeight: "600" }}>
                  {createdAt}
                </span>
              </div>
            </div>
          </div>

          {/* Pinned Dashboard Preference Section */}
          <div
            style={{
              padding: "12px 16px",
              borderRadius: "4px",
              backgroundColor: pinnedInfo ? "rgba(255, 90, 31, 0.12)" : "#EFECE4",
              border: `1px solid ${pinnedInfo ? "rgba(255, 90, 31, 0.30)" : "#DDD8CE"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "4px",
                  backgroundColor: pinnedInfo ? "#FF5A1F" : "#DDD8CE",
                  color: pinnedInfo ? "#FBFAF6" : "#5B616E",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Pin size={15} color={pinnedInfo ? "#FBFAF6" : "#5B616E"} />
              </div>
              <div>
                <span style={{ fontSize: "11px", fontWeight: "700", color: "#5B616E", textTransform: "uppercase" }}>
                  Default Login Dashboard
                </span>
                <div style={{ fontSize: "13px", fontWeight: "700", color: "#16181D" }}>
                  {pinnedInfo ? pinnedInfo.name : "None (Displays dashboard gallery)"}
                </div>
              </div>
            </div>
            {pinnedInfo && (
              <button
                type="button"
                onClick={async () => {
                  try {
                    await api.put("/admin/users/me/preferences", { pinned_dashboard: null });
                  } catch {}
                  try {
                    localStorage.removeItem("thingsnxt_pinned_dashboard");
                  } catch {}
                  setPinnedInfo(null);
                }}
                style={{
                  padding: "5px 12px",
                  borderRadius: "5px",
                  border: "1px solid #FDBA74",
                  backgroundColor: "#FBFAF6",
                  color: "#9A3412",
                  fontSize: "11.5px",
                  fontWeight: "600",
                  cursor: "pointer",
                }}
              >
                Unpin
              </button>
            )}
          </div>

          {/* Assigned Workspaces Section */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", fontWeight: "700", color: "#16181D", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                Assigned Tenant Workspaces ({workspaces.length})
              </span>
            </div>

            <div
              style={{
                borderRadius: "4px",
                border: "1px solid #DDD8CE",
                backgroundColor: "#EFECE4",
                overflow: "hidden",
                maxHeight: "180px",
                overflowY: "auto",
              }}
            >
              {workspaces.length === 0 ? (
                <div style={{ padding: "16px", textAlign: "center", color: "#5B616E", fontSize: "12px" }}>
                  No isolated workspaces configured for this account.
                </div>
              ) : (
                workspaces.map((ws) => {
                  const id = ws.workspace_id || ws.slug || ws.id;
                  const name = ws.name || ws.slug || id;
                  const role = ws.role || "Member";

                  return (
                    <div
                      key={id}
                      style={{
                        padding: "10px 14px",
                        borderBottom: "1px solid #DDD8CE",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontSize: "12px",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <Folder size={14} color="#FF5A1F" />
                        <span style={{ fontWeight: "600", color: "#16181D" }}>{name}</span>
                        <span style={{ color: "#5B616E", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px" }}>({id})</span>
                      </div>
                      <span
                        style={{
                          fontSize: "10.5px",
                          fontWeight: "700",
                          padding: "2px 7px",
                          borderRadius: "4px",
                          backgroundColor: "rgba(255, 90, 31, 0.12)",
                          color: "#FF5A1F",
                          border: "1px solid rgba(255, 90, 31, 0.30)",
                          textTransform: "capitalize",
                        }}
                      >
                        {role}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "14px 24px",
            borderTop: "1px solid #DDD8CE",
            backgroundColor: "#EFECE4",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <button
            type="button"
            onClick={onLogout}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "7px 14px",
              borderRadius: "4px",
              backgroundColor: "#FEF2F2",
              border: "1px solid #FECACA",
              color: "#DC2626",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            <LogOut size={13} />
            <span>Sign Out Session</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{
              padding: "7px 16px",
              borderRadius: "4px",
              backgroundColor: "#16181D",
              border: "1px solid #16181D",
              color: "#FBFAF6",
              fontSize: "12px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
