"use client";

import { Cpu, Wifi, Server, Database, Clock, Radio, CheckCircle2, AlertTriangle } from "../common/Icons";

export default function HardwareNodeBar({
  deviceId,
  ip,
  rssi,
  uptime,
  freeHeap,
  lastUpdated,
  status = "offline",
}) {
  const hasSignal = rssi !== null && rssi !== undefined && !isNaN(Number(rssi));
  const numericRssi = hasSignal ? Number(rssi) : null;
  const signalQuality = hasSignal
    ? numericRssi >= -50
      ? "Excellent"
      : numericRssi >= -70
      ? "Good"
      : numericRssi >= -85
      ? "Fair"
      : "Weak"
    : "No Signal";

  const activeBars = hasSignal
    ? numericRssi >= -55
      ? 4
      : numericRssi >= -70
      ? 3
      : numericRssi >= -85
      ? 2
      : 1
    : 0;

  const freeHeapKb = freeHeap !== null && freeHeap !== undefined ? Math.round(Number(freeHeap) / 1024) : null;
  const isOnline = status?.toLowerCase() === "online";

  return (
    <section
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "#C8C2B6";
        e.currentTarget.style.boxShadow = "none";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "#DDD8CE";
        e.currentTarget.style.boxShadow = "none";
      }}
      style={{
        backgroundColor: "#FBFAF6",
        border: "1px solid #DDD8CE",
        borderRadius: "4px",
        padding: "20px 24px",
        boxShadow: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "16px",
        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
      }}
    >
      {/* Node Identity */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "4px",
            backgroundColor: deviceId ? "rgba(255, 90, 31, 0.12)" : "#EFECE4",
            border: deviceId ? "1px solid rgba(255, 90, 31, 0.30)" : "1px solid #DDD8CE",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: deviceId ? "#FF5A1F" : "#787E8C",
            flexShrink: 0,
          }}
        >
          <Cpu size={20} />
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "14px", fontWeight: "700", color: "#16181D" }}>
              {deviceId ? "ESP32 IoT Node" : "No Active Device"}
            </span>
            {deviceId && (
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "#FF5A1F",
                  backgroundColor: "rgba(255, 90, 31, 0.12)",
                  padding: "2px 7px",
                  borderRadius: "4px",
                  border: "1px solid rgba(255, 90, 31, 0.30)",
                  fontWeight: "600",
                }}
              >
                {deviceId}
              </span>
            )}
            <span
              style={{
                fontSize: "10px",
                fontWeight: "700",
                padding: "2px 7px",
                borderRadius: "9999px",
                backgroundColor: isOnline ? "#ECFDF5" : "#FEF2F2",
                color: isOnline ? "#059669" : "#DC2626",
                border: isOnline ? "1px solid #A7F3D0" : "1px solid #FECACA",
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <span
                style={{
                  width: "5px",
                  height: "5px",
                  borderRadius: "50%",
                  backgroundColor: isOnline ? "#10B981" : "#EF4444",
                }}
              />
              {deviceId ? (isOnline ? "ONLINE" : "OFFLINE") : "UNCONFIGURED"}
            </span>
          </div>

          <div style={{ fontSize: "11.5px", color: "#5B616E", marginTop: "3px" }}>
            {deviceId ? (
              <>MQTT Ingest: <code style={{ color: "#16181D", fontFamily: "'JetBrains Mono', monospace" }}>thingsnxt/device/{String(deviceId).slice(0, 8)}.../telemetry</code></>
            ) : (
              "Connect or register a device to display live telemetry."
            )}
          </div>
        </div>
      </div>

      {/* Hardware Node Metrics */}
      <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
        {/* Wi-Fi RSSI */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Wi-Fi Signal
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ display: "inline-flex", alignItems: "flex-end", gap: "2px", height: "13px" }}>
              <span style={{ width: "3px", height: "4px", borderRadius: "1px", backgroundColor: activeBars >= 1 ? "#10B981" : "#DDD8CE" }} />
              <span style={{ width: "3px", height: "7px", borderRadius: "1px", backgroundColor: activeBars >= 2 ? "#10B981" : "#DDD8CE" }} />
              <span style={{ width: "3px", height: "10px", borderRadius: "1px", backgroundColor: activeBars >= 3 ? "#10B981" : "#DDD8CE" }} />
              <span style={{ width: "3px", height: "13px", borderRadius: "1px", backgroundColor: activeBars >= 4 ? "#10B981" : "#DDD8CE" }} />
            </div>
            <span style={{ fontSize: "12.5px", fontFamily: "'JetBrains Mono', monospace", color: "#16181D", fontWeight: "600" }}>
              {hasSignal ? (
                <>{numericRssi} dBm <span style={{ color: "#5B616E", fontSize: "11px", fontWeight: "400" }}>({signalQuality})</span></>
              ) : (
                <span style={{ color: "#787E8C" }}>—</span>
              )}
            </span>
          </div>
        </div>

        {/* LAN IP */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Node LAN IP
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Server size={13} color="#5B616E" />
            <span style={{ fontSize: "12.5px", fontFamily: "'JetBrains Mono', monospace", color: "#16181D", fontWeight: "600" }}>
              {ip || <span style={{ color: "#787E8C" }}>—</span>}
            </span>
          </div>
        </div>

        {/* Free Heap */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Free RAM Heap
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Database size={13} color="#0284C7" />
            <span style={{ fontSize: "12.5px", fontFamily: "'JetBrains Mono', monospace", color: "#0284C7", fontWeight: "600" }}>
              {freeHeapKb !== null ? `${freeHeapKb} KB` : <span style={{ color: "#787E8C" }}>—</span>}
            </span>
          </div>
        </div>

        {/* Uptime */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
          <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase", letterSpacing: "0.04em" }}>
            Uptime
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <Clock size={13} color="#5B616E" />
            <span style={{ fontSize: "12.5px", fontFamily: "'JetBrains Mono', monospace", color: "#16181D", fontWeight: "600" }}>
              {uptime !== null && uptime !== undefined ? `${uptime}s` : <span style={{ color: "#787E8C" }}>—</span>}
            </span>
          </div>
        </div>

        {/* Last Ingest */}
        {lastUpdated && (
          <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
            <span style={{ fontSize: "11px", fontWeight: "600", color: "#5B616E", textTransform: "uppercase", letterSpacing: "0.04em" }}>
              Last Ingest
            </span>
            <span style={{ fontSize: "12px", fontFamily: "'JetBrains Mono', monospace", color: "#5B616E" }}>
              {lastUpdated.toLocaleTimeString()}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
