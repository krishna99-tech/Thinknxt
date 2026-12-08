"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api, { normalizeWorkspaceRole, resolveWorkspaceLogoUrl } from "../../lib/api";
import { logout } from "../../lib/auth";
import WorkspacesModal from "./WorkspacesModal";
import ProfileModal from "./ProfileModal";
import {
  Activity,
  Cpu,
  Layers,
  Radio,
  Wifi,
  Bell,
  Settings,
  Zap,
  RefreshCw,
  LogOut,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronUp,
  Search,
  Server,
  Database,
  Calendar,
  ExternalLink,
  ShieldCheck,
  Grid,
  List,
  Sliders,
  CheckCircle2,
  AlertTriangle,
  Folder,
  User as UserIcon,
  Menu,
  X,
  MoreHorizontal,
  Pin,
} from "../common/Icons";

export default function DashboardShell({
  children,
  currentWsName,
  wsId,
  workspaces = [],
  onSelectWorkspace,
  user,
  isLiveWs,
  title,
  subtitle,
  actions,
  activeNav = "dashboards",
  timeRange = "Live",
  onTimeRangeChange,
  dashboards = [],
  activeDashboardId = null,
}) {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [workspacesModalOpen, setWorkspacesModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [loadedDashboards, setLoadedDashboards] = useState(dashboards || []);
  const [dashboardsExpanded, setDashboardsExpanded] = useState(true);
  const [wsDropdownOpen, setWsDropdownOpen] = useState(false);
  const [wsSearch, setWsSearch] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [pinnedId, setPinnedId] = useState(null);

  useEffect(() => {
    try {
      const savedStr = typeof window !== "undefined" ? localStorage.getItem("thingsnxt_pinned_dashboard") : null;
      if (savedStr) {
        const saved = JSON.parse(savedStr);
        setPinnedId(saved?.id || null);
      }
    } catch {}
  }, [activeDashboardId]);

  useEffect(() => {
    if (dashboards && dashboards.length > 0) {
      setLoadedDashboards(dashboards);
    } else if (wsId) {
      api
        .get(`/admin/workspaces/${wsId}/dashboards`)
        .then((res) => {
          if (Array.isArray(res.data)) {
            setLoadedDashboards(res.data);
          }
        })
        .catch(() => {});
    }
  }, [dashboards, wsId]);

  useEffect(() => {
    if (activeDashboardId) {
      setDashboardsExpanded(true);
    }
  }, [activeDashboardId]);

  const displayName = user?.display_name || user?.full_name || user?.username || "Enterprise Operator";
  const userRole = user?.role || "Admin";
  const userEmail = user?.email || "operator@thingsnxt.internal";
  const userInitials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const sidebarWidth = sidebarCollapsed ? 68 : 250;
  const timeRanges = ["Live", "15m", "1h", "24h", "7d"];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
    setWsDropdownOpen(false);
    setUserMenuOpen(false);
  };

  const handleSwitchWorkspace = (ws) => {
    setWsDropdownOpen(false);
    if (onSelectWorkspace) {
      onSelectWorkspace(ws);
    } else {
      const id = ws.workspace_id || ws.slug || ws.id;
      router.push(`/dashboard?ws=${encodeURIComponent(id)}`);
    }
  };

  const filteredWorkspaces = workspaces.filter((ws) => {
    if (!wsSearch.trim()) return true;
    const name = ws.name || ws.slug || ws.workspace_id || ws.id || "";
    return name.toLowerCase().includes(wsSearch.toLowerCase());
  });

  const activeWorkspace = workspaces.find(
    (ws) => (ws.workspace_id || ws.slug || ws.id) === wsId
  );
  const activeWsLogo = resolveWorkspaceLogoUrl(
    activeWorkspace?.logo_url || activeWorkspace?.logoUrl || activeWorkspace?.logo
  );
  const activeWsRole = normalizeWorkspaceRole(
    activeWorkspace?.role,
    Boolean(activeWorkspace?.is_owner)
  );
  const wsMonogram = String(currentWsName || wsId || "W").charAt(0).toUpperCase();

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#F2EFE8",
        backgroundImage:
          "linear-gradient(rgba(22, 24, 29, 0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(22, 24, 29, 0.045) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
        color: "#16181D",
        fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        position: "relative",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap');
        @media (max-width: 768px) {
          .shell-sidebar {
            transform: translateX(-100%) !important;
            width: 270px !important;
            position: fixed !important;
            top: 0 !important;
            bottom: 0 !important;
            left: 0 !important;
            z-index: 300 !important;
            box-shadow: 0 0 40px rgba(15, 23, 42, 0.4) !important;
            transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1) !important;
          }
          .shell-sidebar.mobile-open {
            transform: translateX(0) !important;
          }
          .shell-main-viewport {
            margin-left: 0 !important;
            width: 100% !important;
            min-width: 0 !important;
          }
          .shell-hamburger-btn {
            display: inline-flex !important;
          }
          .shell-header {
            padding: 8px 14px !important;
            height: auto !important;
            min-height: 52px !important;
            flex-wrap: wrap !important;
            gap: 8px !important;
          }
          .shell-content {
            padding: 14px 12px 36px !important;
          }
          .shell-hide-mobile {
            display: none !important;
          }
        }
        @media (min-width: 769px) {
          .shell-hamburger-btn {
            display: none !important;
          }
          .shell-mobile-overlay {
            display: none !important;
          }
        }
        @media (max-width: 480px) {
          .shell-hide-xs {
            display: none !important;
          }
        }

        /* ── Swiss Industrial Interactive Hover & Focus States (#16181D / #22262E / #FF5A1F) ── */
        .shell-nav-link {
          transition: background-color 0.15s ease, color 0.15s ease, border-left-color 0.15s ease !important;
          border-radius: 4px !important;
          outline: none;
        }
        .shell-nav-link:focus-visible {
          outline: 2px solid #FF5A1F !important;
          outline-offset: -2px !important;
        }
        .shell-nav-link:hover:not(.active) {
          background-color: #22262E !important;
          color: #FBFAF6 !important;
        }
        .shell-nav-link.active {
          background-color: #22262E !important;
          color: #FBFAF6 !important;
          border-left: 3px solid #FF5A1F !important;
        }
        .shell-nav-link.active:hover {
          background-color: #2A2F3A !important;
          color: #FBFAF6 !important;
        }
        .shell-subnav-link {
          transition: background-color 0.15s ease, color 0.15s ease !important;
          border-radius: 4px !important;
          outline: none;
        }
        .shell-subnav-link:focus-visible {
          outline: 2px solid #FF5A1F !important;
          outline-offset: -2px !important;
        }
        .shell-subnav-link:hover:not(.active) {
          background-color: #22262E !important;
          color: #FBFAF6 !important;
        }
        .shell-subnav-link.active {
          background-color: #22262E !important;
          color: #FF5A1F !important;
        }
        .shell-subnav-link.active:hover {
          background-color: #2A2F3A !important;
          color: #FF5A1F !important;
        }
        .shell-ws-switcher {
          outline: none;
          border-radius: 4px !important;
          transition: background-color 0.15s ease, border-color 0.15s ease;
        }
        .shell-ws-switcher:hover {
          background-color: #22262E !important;
          border-color: #373D49 !important;
        }
        .shell-ws-switcher:focus-visible {
          outline: 2px solid #FF5A1F !important;
          outline-offset: 1px !important;
        }
        .shell-user-card-btn {
          outline: none;
          border-radius: 4px !important;
          transition: background-color 0.15s ease !important;
        }
        .shell-user-card-btn:hover {
          background-color: #22262E !important;
        }
        .shell-user-card-btn:focus-visible {
          outline: 2px solid #F97316 !important;
          outline-offset: -1px !important;
        }
        .shell-logout-btn {
          transition: background-color 0.15s ease, color 0.15s ease !important;
        }
        .shell-logout-btn:hover {
          background-color: #1F2937 !important;
          color: #F87171 !important;
        }
        .shell-collapse-btn {
          outline: none;
          transition: background-color 0.15s ease, color 0.15s ease !important;
        }
        .shell-collapse-btn:hover {
          background-color: #1F2937 !important;
          color: #FFFFFF !important;
        }
        .shell-collapse-btn:focus-visible {
          outline: 2px solid #F97316 !important;
        }
        .shell-topbar-ws-btn {
          transition: all 0.15s ease !important;
        }
        .shell-topbar-ws-btn:hover {
          background-color: #F1F5F9 !important;
          border-color: #CBD5E1 !important;
          color: #0F172A !important;
        }
        .shell-topbar-timer-btn {
          transition: all 0.15s ease !important;
        }
        .shell-topbar-timer-btn:hover {
          background-color: #F1F5F9 !important;
          border-color: #CBD5E1 !important;
        }
        .shell-admin-btn {
          transition: all 0.15s ease !important;
        }
        .shell-admin-btn:hover {
          background-color: #EA580C !important;
          border-color: #EA580C !important;
        }
      `}</style>

      {/* ──────────────────────────────────────────────────────────
          MOBILE OVERLAY BACKDROP
          ────────────────────────────────────────────────────────── */}
      {mobileMenuOpen && (
        <div
          className="shell-mobile-overlay"
          onClick={() => setMobileMenuOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(15, 23, 42, 0.6)",
            backdropFilter: "blur(4px)",
            zIndex: 290,
          }}
        />
      )}

      {/* ──────────────────────────────────────────────────────────
          LEFT NAVIGATION SIDEBAR (Linear/Vercel Enterprise #111827)
          ────────────────────────────────────────────────────────── */}
      <aside
        className={`shell-sidebar ${mobileMenuOpen ? "mobile-open" : ""}`}
        style={{
          width: `${sidebarWidth}px`,
          height: "100vh",
          position: "fixed",
          top: 0,
          left: 0,
          backgroundColor: "#16181D",
          borderRight: "1px solid #2A2E37",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          zIndex: 100,
          transition: "width 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
          {/* ── A. Brand Header (Height 68px, subtle divider #2A2E37) ── */}
          <div
            style={{
              padding: sidebarCollapsed ? "16px 12px" : "16px 16px",
              borderBottom: "1px solid #2A2E37",
              display: "flex",
              alignItems: "center",
              justifyContent: sidebarCollapsed ? "center" : "space-between",
              height: "68px",
              flexShrink: 0,
            }}
          >
            {sidebarCollapsed ? (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                className="shell-collapse-btn"
                style={{
                  background: "transparent",
                  border: "none",
                  cursor: "pointer",
                  padding: "0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title="Expand sidebar"
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "4px",
                    backgroundColor: "#FF5A1F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#16181D",
                    boxShadow: "none",
                    transition: "transform 0.15s ease",
                  }}
                >
                  <Zap size={18} strokeWidth={2.5} color="#16181D" />
                </div>
              </button>
            ) : (
              <Link
                href="/dashboard"
                onClick={handleNavClick}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textDecoration: "none",
                  color: "#FBFAF6",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "4px",
                    backgroundColor: "#FF5A1F",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#16181D",
                    boxShadow: "none",
                    flexShrink: 0,
                  }}
                >
                  <Zap size={18} strokeWidth={2.5} color="#16181D" />
                </div>
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontSize: "14px", fontWeight: "700", letterSpacing: "-0.02em", color: "#FBFAF6" }}>
                      ThingsNXT
                    </span>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "9px",
                        fontWeight: "600",
                        padding: "1px 5px",
                        borderRadius: "4px",
                        backgroundColor: "rgba(255, 90, 31, 0.16)",
                        color: "#FF5A1F",
                        border: "1px solid rgba(255, 90, 31, 0.35)",
                      }}
                    >
                      PRO
                    </span>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9.5px", color: "#8E95A2", letterSpacing: "0.08em" }}>
                    TELEMETRY // OS
                  </span>
                </div>
              </Link>
            )}

            {/* Desktop Collapse Toggle Button */}
            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(true)}
                className="shell-collapse-btn shell-hide-mobile"
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#8E95A2",
                  cursor: "pointer",
                  padding: "6px",
                  borderRadius: "4px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
                title="Collapse sidebar"
              >
                <ChevronLeft size={16} />
              </button>
            )}

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="shell-hamburger-btn"
              style={{
                background: "transparent",
                border: "none",
                color: "#8E95A2",
                cursor: "pointer",
                padding: "6px",
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* ── B. Workspace Switcher (Immediately below Brand Header) ── */}
          <div style={{ padding: sidebarCollapsed ? "10px 8px 6px" : "10px 12px 6px", position: "relative", flexShrink: 0 }}>
            {sidebarCollapsed ? (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(false)}
                className="shell-ws-switcher"
                style={{
                  width: "100%",
                  height: "36px",
                  borderRadius: "4px",
                  backgroundColor: "#22262E",
                  border: "1px solid #2A2E37",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FF5A1F",
                  cursor: "pointer",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: "700",
                  fontSize: "12px",
                }}
                title={`Workspace: ${currentWsName || wsId}`}
              >
                {wsMonogram}
              </button>
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => {
                    setWsDropdownOpen(!wsDropdownOpen);
                    setUserMenuOpen(false);
                  }}
                  className="shell-ws-switcher"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "7px 10px",
                    borderRadius: "4px",
                    backgroundColor: "#22262E",
                    border: `1px solid ${wsDropdownOpen ? "#FF5A1F" : "#2A2E37"}`,
                    cursor: "pointer",
                    textAlign: "left",
                    transition: "all 0.15s ease",
                  }}
                  title="Switch workspace partition"
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "9px", overflow: "hidden" }}>
                    <div
                      style={{
                        width: "24px",
                        height: "24px",
                        borderRadius: "4px",
                        backgroundColor: "#16181D",
                        border: "1px solid #2A2E37",
                        color: "#FF5A1F",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: "800",
                        flexShrink: 0,
                        overflow: "hidden",
                      }}
                    >
                      {activeWsLogo ? (
                        <img
                          src={activeWsLogo}
                          alt={currentWsName || wsId}
                          style={{ width: "100%", height: "100%", objectFit: "cover" }}
                        />
                      ) : (
                        wsMonogram
                      )}
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
                      <span
                        style={{
                          fontSize: "12px",
                          fontWeight: "600",
                          color: "#FBFAF6",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {currentWsName || wsId}
                      </span>
                      <span style={{ fontSize: "9.5px", color: "#8E95A2", letterSpacing: "0.04em", textTransform: "uppercase" }}>
                        {activeWsRole}: {wsId}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    size={13}
                    color="#8E95A2"
                    style={{
                      transform: wsDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.15s ease",
                      flexShrink: 0,
                    }}
                  />
                </button>

                {/* Workspace Dropdown Popover */}
                {wsDropdownOpen && (
                  <div
                    style={{
                      position: "absolute",
                      top: "calc(100% + 4px)",
                      left: "12px",
                      right: "12px",
                      backgroundColor: "#22262E",
                      border: "1px solid #2A2E37",
                      borderRadius: "4px",
                      boxShadow: "none",
                      zIndex: 150,
                      overflow: "hidden",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    {/* Search if multiple workspaces */}
                    {workspaces.length > 3 && (
                      <div style={{ padding: "8px 10px", borderBottom: "1px solid #2A2E37" }}>
                        <input
                          type="text"
                          value={wsSearch}
                          onChange={(e) => setWsSearch(e.target.value)}
                          placeholder="Filter workspaces..."
                          style={{
                            width: "100%",
                            padding: "5px 8px",
                            backgroundColor: "#16181D",
                            border: "1px solid #2A2E37",
                            borderRadius: "4px",
                            color: "#FBFAF6",
                            fontSize: "11px",
                            outline: "none",
                          }}
                        />
                      </div>
                    )}

                    <div style={{ maxHeight: "190px", overflowY: "auto", padding: "4px" }}>
                      {filteredWorkspaces.length === 0 ? (
                        <div style={{ padding: "10px", fontSize: "11.5px", color: "#8E95A2", textAlign: "center" }}>
                          No workspaces found
                        </div>
                      ) : (
                        filteredWorkspaces.map((ws) => {
                          const id = ws.workspace_id || ws.slug || ws.id;
                          const name = ws.name || ws.slug || id;
                          const isCurrent = id === wsId;
                          const initial = String(name).charAt(0).toUpperCase();

                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => handleSwitchWorkspace(ws)}
                              style={{
                                width: "100%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                padding: "7px 9px",
                                borderRadius: "4px",
                                backgroundColor: isCurrent ? "#22262E" : "transparent",
                                border: "none",
                                cursor: "pointer",
                                textAlign: "left",
                                transition: "background 0.1s ease",
                              }}
                              onMouseEnter={(e) => {
                                if (!isCurrent) e.currentTarget.style.backgroundColor = "#242F3E";
                              }}
                              onMouseLeave={(e) => {
                                if (!isCurrent) e.currentTarget.style.backgroundColor = "transparent";
                              }}
                            >
                              <div style={{ display: "flex", alignItems: "center", gap: "8px", overflow: "hidden" }}>
                                <div
                                  style={{
                                    width: "20px",
                                    height: "20px",
                                    borderRadius: "4px",
                                    backgroundColor: isCurrent ? "#FF5A1F" : "#16181D",
                                    color: isCurrent ? "#FFFFFF" : "#FF5A1F",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "10px",
                                    fontWeight: "800",
                                    flexShrink: 0,
                                    overflow: "hidden",
                                  }}
                                >
                                  {resolveWorkspaceLogoUrl(ws.logo_url || ws.logoUrl || ws.logo) ? (
                                    <img
                                      src={resolveWorkspaceLogoUrl(ws.logo_url || ws.logoUrl || ws.logo)}
                                      alt={name}
                                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                                    />
                                  ) : (
                                    initial
                                  )}
                                </div>
                                <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
                                  <span
                                    style={{
                                      fontSize: "12px",
                                      fontWeight: isCurrent ? "700" : "500",
                                      color: isCurrent ? "#FF5A1F" : "#FBFAF6",
                                      whiteSpace: "nowrap",
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                    }}
                                  >
                                    {name}
                                  </span>
                                  <span style={{ fontSize: "9.5px", color: "#8E95A2" }}>
                                    {normalizeWorkspaceRole(ws.role, Boolean(ws.is_owner))}
                                  </span>
                                </div>
                              </div>
                              {isCurrent && <CheckCircle2 size={13} color="#10B981" />}
                            </button>
                          );
                        })
                      )}
                    </div>

                    <div style={{ padding: "6px 8px", borderTop: "1px solid #2A2E37", backgroundColor: "#17202E" }}>
                      <button
                        type="button"
                        onClick={() => {
                          setWsDropdownOpen(false);
                          setWorkspacesModalOpen(true);
                        }}
                        style={{
                          width: "100%",
                          padding: "6px 8px",
                          borderRadius: "4px",
                          border: "none",
                          background: "transparent",
                          color: "#FF5A1F",
                          fontSize: "11.5px",
                          fontWeight: "600",
                          cursor: "pointer",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: "6px",
                        }}
                      >
                        <Folder size={12} color="#FF5A1F" />
                        <span>Manage All Workspaces ({workspaces.length})</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* ── C. Main Navigation Groups ── */}
          <nav
            style={{
              padding: sidebarCollapsed ? "8px 6px" : "8px 10px",
              display: "flex",
              flexDirection: "column",
              gap: "2px",
              flex: 1,
              overflowY: "auto",
            }}
          >
            {/* GROUP: MONITORING */}
            {!sidebarCollapsed && (
              <div
                style={{
                  fontSize: "10px",
                  fontWeight: "700",
                  color: "#8E95A2",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  padding: "12px 10px 4px",
                }}
              >
                MONITORING // NAV
              </div>
            )}

            {/* Overview & Dashboards Item with Sub-Dashboard Links */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderRadius: "4px",
                  backgroundColor:
                    (activeNav === "overview" || activeNav === "dashboards") && !activeDashboardId
                      ? "#22262E"
                      : "transparent",
                  borderLeft:
                    (activeNav === "overview" || activeNav === "dashboards") && !activeDashboardId
                      ? "3px solid #FF5A1F"
                      : "3px solid transparent",
                  transition: "all 0.15s ease",
                }}
              >
                <Link
                  href={`/dashboard?ws=${encodeURIComponent(wsId || "beta")}`}
                  onClick={handleNavClick}
                  className={`shell-nav-link ${(activeNav === "overview" || activeNav === "dashboards") && !activeDashboardId ? "active" : ""}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    padding: "8px 10px",
                    flex: 1,
                    fontSize: "13px",
                    fontWeight: (activeNav === "overview" || activeNav === "dashboards") && !activeDashboardId ? "600" : "500",
                    color: (activeNav === "overview" || activeNav === "dashboards") && !activeDashboardId ? "#FF5A1F" : "#FBFAF6",
                    textDecoration: "none",
                    justifyContent: sidebarCollapsed ? "center" : "flex-start",
                  }}
                  title="Overview & Dashboards"
                >
                  <Activity
                    size={16}
                    color={(activeNav === "overview" || activeNav === "dashboards") && !activeDashboardId ? "#FF5A1F" : "#8E95A2"}
                  />
                  {!sidebarCollapsed && <span>Overview & Dashboards</span>}
                </Link>

                {!sidebarCollapsed && loadedDashboards.length > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setDashboardsExpanded(!dashboardsExpanded);
                    }}
                    className="shell-collapse-btn"
                    style={{
                      background: "transparent",
                      border: "none",
                      color: "#8E95A2",
                      cursor: "pointer",
                      padding: "8px 8px",
                      display: "flex",
                      alignItems: "center",
                      borderRadius: "4px",
                    }}
                    title={dashboardsExpanded ? "Collapse dashboards" : "Expand dashboards"}
                  >
                    {dashboardsExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                  </button>
                )}
              </div>

              {/* Indented Sub-Dashboards List */}
              {!sidebarCollapsed && dashboardsExpanded && loadedDashboards.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "2px",
                    marginLeft: "18px",
                    paddingLeft: "10px",
                    borderLeft: "1px solid #2A2E37",
                    marginTop: "2px",
                    marginBottom: "4px",
                  }}
                >
                  {/* All Dashboards Link */}
                  <Link
                    href={`/dashboard?ws=${encodeURIComponent(wsId || "beta")}`}
                    onClick={handleNavClick}
                    className={`shell-subnav-link ${!activeDashboardId && (activeNav === "overview" || activeNav === "dashboards") ? "active" : ""}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      padding: "5px 8px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      fontWeight: !activeDashboardId && (activeNav === "overview" || activeNav === "dashboards") ? "700" : "500",
                      color: !activeDashboardId && (activeNav === "overview" || activeNav === "dashboards") ? "#FF5A1F" : "#8E95A2",
                      backgroundColor: !activeDashboardId && (activeNav === "overview" || activeNav === "dashboards") ? "#22262E" : "transparent",
                      textDecoration: "none",
                    }}
                  >
                    <Grid size={12} color={!activeDashboardId && (activeNav === "overview" || activeNav === "dashboards") ? "#FF5A1F" : "#8E95A2"} />
                    <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>All Dashboards</span>
                  </Link>

                  {/* Individual Loaded Dashboards */}
                  {loadedDashboards.map((dash) => {
                    const dashId = dash.id || dash._id;
                    const isSelected = activeDashboardId === dashId;
                    const name = dash.name || "Telemetry Viewer";

                    return (
                      <Link
                        key={dashId}
                        href={`/dashboard/${dashId}?ws=${encodeURIComponent(wsId || "beta")}`}
                        onClick={handleNavClick}
                        className={`shell-subnav-link ${isSelected ? "active" : ""}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "5px 8px",
                          borderRadius: "4px",
                          fontSize: "12px",
                          fontWeight: isSelected ? "700" : "500",
                          color: isSelected ? "#FF5A1F" : "#8E95A2",
                          backgroundColor: isSelected ? "#22262E" : "transparent",
                          textDecoration: "none",
                        }}
                        title={name}
                      >
                        <div
                          style={{
                            width: "6px",
                            height: "6px",
                            borderRadius: "50%",
                            backgroundColor: isSelected ? "#FF5A1F" : "#4B5563",
                            flexShrink: 0,
                          }}
                        />
                        <span
                          style={{
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                            flex: 1,
                          }}
                        >
                          {name}
                        </span>
                        {dashId === pinnedId && (
                          <Pin size={11} color="#EA580C" style={{ marginLeft: "auto", flexShrink: 0 }} />
                        )}
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Device Fleet & Nodes */}
            <Link
              href="/products"
              onClick={handleNavClick}
              className={`shell-nav-link ${activeNav === "fleet" ? "active" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 10px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: activeNav === "fleet" ? "600" : "500",
                color: activeNav === "fleet" ? "#FF5A1F" : "#FBFAF6",
                backgroundColor: activeNav === "fleet" ? "#22262E" : "transparent",
                borderLeft: activeNav === "fleet" ? "3px solid #FF5A1F" : "3px solid transparent",
                textDecoration: "none",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
              }}
              title="Device Fleet & Nodes"
            >
              <Cpu size={16} color={activeNav === "fleet" ? "#FF5A1F" : "#8E95A2"} />
              {!sidebarCollapsed && <span>Device Fleet & Nodes</span>}
            </Link>

            {/* Live Telemetry Direct Link */}
            <Link
              href={`/dashboard?ws=${encodeURIComponent(wsId || "beta")}`}
              onClick={handleNavClick}
              className="shell-nav-link"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 10px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: "500",
                color: "#FBFAF6",
                backgroundColor: "transparent",
                borderLeft: "3px solid transparent",
                textDecoration: "none",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
              }}
              title="Live Telemetry Gateway"
            >
              <Radio size={16} color="#8E95A2" />
              {!sidebarCollapsed && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flex: 1 }}>
                  <span>Live Telemetry</span>
                  <span
                    style={{
                      fontSize: "9px",
                      fontWeight: "700",
                      color: isLiveWs ? "#10B981" : "#F59E0B",
                      padding: "1px 5px",
                      borderRadius: "3px",
                      backgroundColor: isLiveWs ? "rgba(16, 185, 129, 0.15)" : "rgba(245, 158, 11, 0.15)",
                    }}
                  >
                    {isLiveWs ? "LIVE" : "WS"}
                  </span>
                </div>
              )}
            </Link>

            {/* GROUP: DEVELOPMENT */}
            {!sidebarCollapsed && (
              <div
                style={{
                  fontSize: "10px",
                  fontWeight: "700",
                  color: "#8E95A2",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  padding: "16px 10px 4px",
                }}
              >
                Development
              </div>
            )}

            <Link
              href="/documentation"
              onClick={handleNavClick}
              className={`shell-nav-link ${activeNav === "docs" ? "active" : ""}`}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 10px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: activeNav === "docs" ? "600" : "500",
                color: activeNav === "docs" ? "#FF5A1F" : "#FBFAF6",
                backgroundColor: activeNav === "docs" ? "#22262E" : "transparent",
                borderLeft: activeNav === "docs" ? "3px solid #FF5A1F" : "3px solid transparent",
                textDecoration: "none",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
              }}
              title="Firmware & SDK Documentation"
            >
              <Layers size={16} color={activeNav === "docs" ? "#FF5A1F" : "#8E95A2"} />
              {!sidebarCollapsed && <span>Firmware & SDK</span>}
            </Link>

            {/* GROUP: PLATFORM */}
            {!sidebarCollapsed && (
              <div
                style={{
                  fontSize: "10px",
                  fontWeight: "700",
                  color: "#8E95A2",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  padding: "16px 10px 4px",
                }}
              >
                Platform
              </div>
            )}

            {/* Workspaces & Tenants */}
            <button
              type="button"
              onClick={() => {
                setWorkspacesModalOpen(true);
                setMobileMenuOpen(false);
              }}
              className="shell-nav-link"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 10px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: "500",
                color: "#FBFAF6",
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                width: "100%",
                textAlign: "left",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
              }}
              title="Configured Workspaces & Tenants"
            >
              <Folder size={16} color="#8E95A2" />
              {!sidebarCollapsed && (
                <>
                  <span style={{ flex: 1 }}>Workspaces & Tenants</span>
                  <span
                    style={{
                      fontSize: "10px",
                      color: "#8E95A2",
                      fontFamily: "monospace",
                      padding: "1px 6px",
                      borderRadius: "3px",
                      background: "#22262E",
                      border: "1px solid #2A2E37",
                    }}
                  >
                    {workspaces.length}
                  </span>
                </>
              )}
            </button>

            {/* Admin Console */}
            <a
              href="http://localhost:3000"
              target="_blank"
              rel="noreferrer"
              onClick={handleNavClick}
              className="shell-nav-link"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 10px",
                borderRadius: "4px",
                fontSize: "13px",
                fontWeight: "500",
                color: "#FBFAF6",
                backgroundColor: "transparent",
                border: "none",
                textDecoration: "none",
                justifyContent: sidebarCollapsed ? "center" : "flex-start",
              }}
              title="Admin Console (Port 3000)"
            >
              <Settings size={16} color="#8E95A2" />
              {!sidebarCollapsed && (
                <>
                  <span style={{ flex: 1 }}>Admin Console</span>
                  <ExternalLink size={12} color="#8E95A2" style={{ marginRight: "4px" }} />
                  <span
                    style={{
                      fontSize: "9.5px",
                      color: "#FF5A1F",
                      fontFamily: "monospace",
                      padding: "1px 5px",
                      borderRadius: "3px",
                      background: "rgba(249, 115, 22, 0.15)",
                      border: "1px solid rgba(249, 115, 22, 0.25)",
                    }}
                  >
                    :3000
                  </span>
                </>
              )}
            </a>
          </nav>

          {/* ── D. Infrastructure Section (Separated by subtle #2A2E37 divider) ── */}
          <div
            style={{
              padding: sidebarCollapsed ? "8px 6px" : "10px 12px",
              borderTop: "1px solid #2A2E37",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              flexShrink: 0,
            }}
          >
            {!sidebarCollapsed && (
              <div
                style={{
                  fontSize: "9.5px",
                  fontWeight: "700",
                  color: "#8E95A2",
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  marginBottom: "4px",
                  padding: "0 4px",
                }}
              >
                Infrastructure
              </div>
            )}

            {/* Fastify WS Indicator */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "6px 8px",
                borderRadius: "4px",
                fontSize: "11.5px",
                color: "#8E95A2",
                justifyContent: sidebarCollapsed ? "center" : "space-between",
                backgroundColor: "rgba(31, 41, 55, 0.4)",
              }}
              title={isLiveWs ? "Fastify Ingest WS: Connected (:4001)" : "Fastify WS: Offline"}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Radio size={13} color="#8E95A2" />
                {!sidebarCollapsed && <span>Fastify WS</span>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {!sidebarCollapsed && <span style={{ fontSize: "10px", color: "#8E95A2", fontFamily: "monospace" }}>:4001</span>}
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: isLiveWs ? "#10B981" : "#EF4444",
                    boxShadow: isLiveWs ? "0 0 6px #10B981" : "none",
                  }}
                />
              </div>
            </div>

            {/* Mosquitto MQTT Indicator */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "6px 8px",
                borderRadius: "4px",
                fontSize: "11.5px",
                color: "#8E95A2",
                justifyContent: sidebarCollapsed ? "center" : "space-between",
                backgroundColor: "rgba(31, 41, 55, 0.4)",
              }}
              title="Mosquitto MQTT: Port 1883 Active"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Server size={13} color="#8E95A2" />
                {!sidebarCollapsed && <span>Mosquitto MQTT</span>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                {!sidebarCollapsed && <span style={{ fontSize: "10px", color: "#38BDF8", fontFamily: "monospace" }}>:1883</span>}
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    backgroundColor: "#10B981",
                    boxShadow: "0 0 6px #10B981",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* ── E. User Profile Footer (Anchored at the bottom) ── */}
        <div
          style={{
            padding: sidebarCollapsed ? "10px 8px" : "10px 12px",
            borderTop: "1px solid #2A2E37",
            backgroundColor: "#16181D",
            position: "relative",
            flexShrink: 0,
          }}
        >
          {/* User Popover Dropdown Menu */}
          {userMenuOpen && !sidebarCollapsed && (
            <div
              style={{
                position: "absolute",
                bottom: "calc(100% + 6px)",
                left: "12px",
                right: "12px",
                backgroundColor: "#22262E",
                border: "1px solid #2A2E37",
                borderRadius: "4px",
                boxShadow: "0 -12px 30px rgba(0, 0, 0, 0.5)",
                zIndex: 150,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ padding: "10px 12px", borderBottom: "1px solid #2A2E37" }}>
                <div style={{ fontSize: "12.5px", fontWeight: "700", color: "#FBFAF6" }}>{displayName}</div>
                <div style={{ fontSize: "11px", color: "#8E95A2", fontFamily: "monospace" }}>{userEmail}</div>
              </div>

              <div style={{ padding: "4px" }}>
                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen(false);
                    setProfileModalOpen(true);
                  }}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "7px 10px",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: "transparent",
                    color: "#FBFAF6",
                    fontSize: "12px",
                    fontWeight: "500",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#242F3E")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <UserIcon size={14} color="#FF5A1F" />
                  <span>Clearance & Profile Info</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setUserMenuOpen(false);
                    setWorkspacesModalOpen(true);
                  }}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "7px 10px",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: "transparent",
                    color: "#FBFAF6",
                    fontSize: "12px",
                    fontWeight: "500",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#242F3E")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <Folder size={14} color="#8E95A2" />
                  <span>Workspaces & Partitions</span>
                </button>
              </div>

              <div style={{ padding: "4px", borderTop: "1px solid #2A2E37" }}>
                <button
                  type="button"
                  onClick={() => logout("/login")}
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "7px 10px",
                    borderRadius: "4px",
                    border: "none",
                    backgroundColor: "transparent",
                    color: "#F87171",
                    fontSize: "12px",
                    fontWeight: "600",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "rgba(239, 68, 68, 0.15)")}
                  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                >
                  <LogOut size={14} color="#F87171" />
                  <span>Sign Out Session</span>
                </button>
              </div>
            </div>
          )}

          {/* User Button */}
          <button
            type="button"
            onClick={() => {
              if (sidebarCollapsed) {
                setProfileModalOpen(true);
              } else {
                setUserMenuOpen(!userMenuOpen);
                setWsDropdownOpen(false);
              }
            }}
            className="shell-user-card-btn"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              justifyContent: sidebarCollapsed ? "center" : "space-between",
              background: "transparent",
              border: "none",
              padding: "5px",
              borderRadius: "4px",
              cursor: "pointer",
              textAlign: "left",
              width: "100%",
            }}
            title="Account clearance & sign out"
          >
            <div style={{ display: "flex", alignItems: "center", gap: "9px", overflow: "hidden" }}>
              <div
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "4px",
                  backgroundColor: "#22262E",
                  border: "1px solid #2A2E37",
                  color: "#FF5A1F",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11.5px",
                  fontWeight: "700",
                  flexShrink: 0,
                }}
              >
                {userInitials || "OP"}
              </div>
              {!sidebarCollapsed && (
                <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
                  <span
                    style={{
                      fontSize: "12px",
                      fontWeight: "600",
                      color: "#FBFAF6",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {displayName}
                  </span>
                  <span style={{ fontSize: "10px", color: "#8E95A2" }}>
                    {userRole}
                  </span>
                </div>
              )}
            </div>

            {!sidebarCollapsed && (
              <MoreHorizontal size={14} color="#8E95A2" style={{ flexShrink: 0 }} />
            )}
          </button>
        </div>
      </aside>

      {/* ──────────────────────────────────────────────────────────
          MAIN VIEWPORT & CLEAN TOPBAR (#FFFFFF, border #E2E8F0)
          ────────────────────────────────────────────────────────── */}
      <div
        className="shell-main-viewport"
        style={{
          marginLeft: `${sidebarWidth}px`,
          flex: 1,
          minWidth: 0,
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          transition: "margin-left 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          backgroundColor: "transparent",
        }}
      >
        {/* Top Navigation Bar */}
        <header
          className="shell-header"
          style={{
            height: "56px",
            position: "sticky",
            top: 0,
            zIndex: 90,
            backgroundColor: "#FBFAF6",
            borderBottom: "1px solid #DDD8CE",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            boxShadow: "none",
          }}
        >
          {/* Left: Mobile Hamburger & Breadcrumbs & Workspace Switcher */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            {/* Mobile Hamburger Button */}
            <button
              type="button"
              className="shell-hamburger-btn"
              onClick={() => setMobileMenuOpen(true)}
              style={{
                background: "#EFECE4",
                border: "1px solid #DDD8CE",
                borderRadius: "4px",
                color: "#16181D",
                cursor: "pointer",
                padding: "6px",
                display: "none",
                alignItems: "center",
                justifyContent: "center",
              }}
              title="Open Navigation Menu"
            >
              <Menu size={18} />
            </button>

            <Link
              href="/dashboard"
              className="shell-hide-mobile"
              style={{
                fontSize: "13px",
                fontWeight: "600",
                color: "#5B616E",
                textDecoration: "none",
              }}
            >
              ThingsNXT
            </Link>
            <span className="shell-hide-mobile" style={{ color: "#C8C2B6", fontSize: "12px" }}>/</span>

            {/* Workspace Selector Button */}
            <button
              type="button"
              onClick={() => setWorkspacesModalOpen(true)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "5px 10px",
                borderRadius: "4px",
                backgroundColor: "#EFECE4",
                border: "1px solid #DDD8CE",
                color: "#16181D",
                fontSize: "12.5px",
                fontWeight: "600",
                cursor: "pointer",
              }}
              title="Click to view & switch workspaces"
            >
              <Folder size={13} color="#FF5A1F" />
              <span>{currentWsName || wsId}</span>
              <ChevronDown size={12} color="#64748B" />
            </button>

            {/* Dynamic Hierarchical Breadcrumbs */}
            {activeDashboardId ? (
              <>
                <span className="shell-hide-xs" style={{ color: "#CBD5E1", fontSize: "12px" }}>/</span>
                <Link
                  href={`/dashboard?ws=${encodeURIComponent(wsId || "beta")}`}
                  className="shell-hide-xs"
                  style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: "#64748B",
                    textDecoration: "none",
                  }}
                  title="Return to all dashboards"
                >
                  Dashboards
                </Link>
                <span className="shell-hide-xs" style={{ color: "#CBD5E1", fontSize: "12px" }}>/</span>
                <span className="shell-hide-xs" style={{ fontSize: "13px", fontWeight: "700", color: "#0F172A" }}>
                  {title}
                </span>
              </>
            ) : title ? (
              <>
                <span className="shell-hide-xs" style={{ color: "#CBD5E1", fontSize: "12px" }}>/</span>
                <span className="shell-hide-xs" style={{ fontSize: "13px", fontWeight: "700", color: "#0F172A" }}>
                  {title}
                </span>
              </>
            ) : null}
          </div>

          {/* Right Header: Status Pill, Time Range, Admin Shortcut, Profile Trigger */}
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            {/* Live Socket Status */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "4px 9px",
                borderRadius: "9999px",
                backgroundColor: isLiveWs ? "rgba(16, 185, 129, 0.1)" : "rgba(239, 68, 68, 0.1)",
                border: `1px solid ${isLiveWs ? "rgba(16, 185, 129, 0.25)" : "rgba(239, 68, 68, 0.25)"}`,
                color: isLiveWs ? "#059669" : "#DC2626",
                fontSize: "11px",
                fontWeight: "600",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  backgroundColor: isLiveWs ? "#10B981" : "#EF4444",
                }}
              />
              <span className="shell-hide-xs">{isLiveWs ? "WS Live :4001" : "Offline"}</span>
            </div>

            {/* Time range selector if onTimeRangeChange provided */}
            {onTimeRangeChange && (
              <div
                className="shell-hide-mobile"
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "#F1F5F9",
                  border: "1px solid #E2E8F0",
                  borderRadius: "6px",
                  padding: "2px",
                }}
              >
                {timeRanges.map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => onTimeRangeChange(r)}
                    style={{
                      padding: "3px 8px",
                      borderRadius: "4px",
                      border: "none",
                      fontSize: "11px",
                      fontWeight: timeRange === r ? "700" : "500",
                      backgroundColor: timeRange === r ? "#F97316" : "transparent",
                      color: timeRange === r ? "#FFFFFF" : "#64748B",
                      cursor: "pointer",
                      transition: "all 0.15s ease",
                    }}
                  >
                    {r}
                  </button>
                ))}
              </div>
            )}

            {/* Admin Console Shortcut Button */}
            <a
              href="http://localhost:3000"
              target="_blank"
              rel="noreferrer"
              className="shell-hide-xs"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                padding: "5px 10px",
                borderRadius: "6px",
                backgroundColor: "rgba(249, 115, 22, 0.1)",
                color: "#EA580C",
                border: "1px solid rgba(249, 115, 22, 0.3)",
                fontSize: "12px",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              <span>Admin</span>
              <ExternalLink size={12} />
            </a>

            {/* Profile Avatar Trigger in Header */}
            <button
              type="button"
              onClick={() => setProfileModalOpen(true)}
              style={{
                width: "30px",
                height: "30px",
                borderRadius: "6px",
                backgroundColor: "#F1F5F9",
                border: "1px solid #CBD5E1",
                color: "#0F172A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                fontWeight: "700",
                cursor: "pointer",
              }}
              title="View profile & clearance"
            >
              {userInitials || "OP"}
            </button>

            {/* Header Actions slot */}
            {actions}
          </div>
        </header>

        {/* Page Content Container (Transparent over #F2EFE8 telemetry grid) */}
        <main
          className="shell-content"
          style={{
            flex: 1,
            padding: "24px",
            maxWidth: "1600px",
            width: "100%",
            margin: "0 auto",
            backgroundColor: "transparent",
          }}
        >
          {children}
        </main>
      </div>

      {/* ──────────────────────────────────────────────────────────
          MODALS & DRAWERS
          ────────────────────────────────────────────────────────── */}
      <WorkspacesModal
        isOpen={workspacesModalOpen}
        onClose={() => setWorkspacesModalOpen(false)}
        workspaces={workspaces}
        currentWsId={wsId}
        onSelectWorkspace={onSelectWorkspace}
      />

      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        user={user}
        workspaces={workspaces}
        onLogout={() => logout("/login")}
      />
    </div>
  );
}
