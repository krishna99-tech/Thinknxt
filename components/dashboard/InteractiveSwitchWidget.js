"use client";

import { useState, useEffect } from "react";
import { Zap, Sliders, Radio, Cpu } from "../common/Icons";

export default function InteractiveSwitchWidget({
  title = "Actuator Control",
  deviceName = "ESP32 Relay",
  deviceStatus = "online",
  pin = "v0",
  initialState = 0,
  onToggle,
  isSending = false,
}) {
  const [isOn, setIsOn] = useState(Boolean(initialState && initialState !== "0" && initialState !== "off" && initialState !== 0));

  useEffect(() => {
    setIsOn(Boolean(initialState && initialState !== "0" && initialState !== "off" && initialState !== 0));
  }, [initialState]);

  const handleToggle = async () => {
    if (isSending) return;
    const nextState = !isOn;
    setIsOn(nextState);
    if (onToggle) {
      await onToggle(nextState ? 1 : 0);
    }
  };

  return (
    <div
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
        flexDirection: "column",
        justifyContent: "space-between",
        minHeight: "190px",
        transition: "border-color 0.15s ease, box-shadow 0.15s ease",
      }}
    >
      <div>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "12px", marginBottom: "14px" }}>
          <div>
            <div style={{ fontSize: "14.5px", fontWeight: "700", color: "#16181D" }}>{title}</div>
            <div style={{ fontSize: "11.5px", color: "#5B616E", display: "flex", alignItems: "center", gap: "6px", marginTop: "3px" }}>
              <span>{deviceName}</span>
              <span style={{ color: "#C8C2B6" }}>•</span>
              <span
                style={{
                  color: deviceStatus === "online" ? "#059669" : "#DC2626",
                  fontWeight: "600",
                  fontFamily: "'JetBrains Mono', monospace",
                }}
              >
                {deviceStatus.toUpperCase()}
              </span>
            </div>
          </div>

          <div
            style={{
              width: "32px",
              height: "32px",
              borderRadius: "4px",
              backgroundColor: "rgba(255, 90, 31, 0.12)",
              border: "1px solid rgba(255, 90, 31, 0.30)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#FF5A1F",
              flexShrink: 0,
            }}
          >
            <Zap size={16} />
          </div>
        </div>

        {/* Actuator State & Toggle Switch Box */}
        <div
          style={{
            padding: "14px 16px",
            borderRadius: "4px",
            backgroundColor: "#EFECE4",
            border: "1px solid #DDD8CE",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            margin: "10px 0",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "12px",
                fontWeight: "700",
                fontFamily: "'JetBrains Mono', monospace",
                color: isOn ? "#059669" : "#5B616E",
              }}
            >
              {isOn ? "STATE: HIGH (1)" : "STATE: LOW (0)"}
            </span>
            <span style={{ fontSize: "11px", color: "#5B616E", marginTop: "2px", fontFamily: "'JetBrains Mono', monospace" }}>
              Pin: {pin.toUpperCase()}
            </span>
          </div>

          <button
            type="button"
            disabled={isSending}
            onClick={handleToggle}
            style={{
              width: "50px",
              height: "28px",
              borderRadius: "9999px",
              padding: "3px",
              cursor: isSending ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              backgroundColor: isOn ? "#FF5A1F" : "#DDD8CE",
              border: `1px solid ${isOn ? "#FF5A1F" : "#C8C2B6"}`,
              justifyContent: isOn ? "flex-end" : "flex-start",
              transition: "all 0.2s ease",
              opacity: isSending ? 0.6 : 1,
            }}
            title={isOn ? "Click to set LOW (OFF)" : "Click to set HIGH (ON)"}
          >
            <div
              style={{
                width: "20px",
                height: "20px",
                borderRadius: "50%",
                backgroundColor: "#FBFAF6",
                boxShadow: "none",
              }}
            />
          </button>
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          borderTop: "1px solid #EFECE4",
          paddingTop: "10px",
          marginTop: "6px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontSize: "11px",
          color: "#787E8C",
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
          <span
            style={{
              width: "5px",
              height: "5px",
              borderRadius: "50%",
              backgroundColor: deviceStatus === "online" ? "#10B981" : "#EF4444",
            }}
          />
          {isSending ? "Dispatching..." : "Hardware Downlink Ready"}
        </span>
        <span style={{ color: "#5B616E" }}>{pin}</span>
      </div>
    </div>
  );
}
