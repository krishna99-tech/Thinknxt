"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AuthLayout from "../../../components/auth/AuthLayout";
import api, { getErrorMessage } from "../../../lib/api";
import { getMe, logout } from "../../../lib/auth";

export default function InvitationAcceptancePage({ params }) {
  const resolvedParams = use(params);
  const token = resolvedParams?.token || "";
  const router = useRouter();

  const [preview, setPreview] = useState(null);
  const [previewError, setPreviewError] = useState("");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [acceptError, setAcceptError] = useState("");
  const [acceptedWorkspace, setAcceptedWorkspace] = useState(null);

  useEffect(() => {
    let active = true;

    async function load() {
      setLoading(true);
      setPreviewError("");

      const [previewRes, meRes] = await Promise.allSettled([
        api.get(`/invitations/${encodeURIComponent(token)}/preview`),
        getMe(),
      ]);

      if (!active) return;

      if (previewRes.status === "fulfilled") {
        setPreview(previewRes.value.data);
      } else {
        setPreviewError(
          getErrorMessage(
            previewRes.reason,
            "This invitation token is invalid, has already been used, or was revoked."
          )
        );
      }

      if (meRes.status === "fulfilled") {
        setUser(meRes.value);
      } else {
        setUser(null);
      }

      setLoading(false);
    }

    if (token) {
      load();
    } else {
      setPreviewError("Missing invitation token.");
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [token]);

  async function handleAccept() {
    setSubmitting(true);
    setAcceptError("");
    try {
      const res = await api.post(`/invitations/${encodeURIComponent(token)}/accept`);
      const data = res.data || {};
      setAcceptedWorkspace({
        id: data.workspace_id,
        name: data.workspace_name || preview?.workspace_name || "Workspace",
      });
      setTimeout(() => {
        router.push("/dashboard");
      }, 1500);
    } catch (err) {
      setAcceptError(getErrorMessage(err, "Failed to accept invitation."));
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <AuthLayout maxWidth="480px">
        <div style={{ textAlign: "center", padding: "30px 10px" }}>
          <div
            style={{
              width: "40px",
              height: "40px",
              border: "4px solid #e5e7eb",
              borderTop: "4px solid #3b82f6",
              borderRadius: "50%",
              margin: "0 auto 18px",
              animation: "spin 0.8s linear infinite",
            }}
          />
          <p style={{ color: "#6b7280", margin: 0, fontSize: "15px" }}>
            Verifying workspace invitation...
          </p>
        </div>
      </AuthLayout>
    );
  }

  if (previewError || !preview || preview.is_valid === false) {
    return (
      <AuthLayout maxWidth="480px">
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#dc2626",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
              margin: "0 auto 16px",
            }}
          >
            !
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 8px" }}>
            Invitation Expired or Invalid
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 24px", lineHeight: 1.5 }}>
            {preview?.message ||
              previewError ||
              "This invitation token is invalid, has already been used, or was revoked."}
          </p>
          <Link
            href="/dashboard"
            className="auth-btn-primary"
            style={{
              display: "inline-block",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Go to Dashboard
          </Link>
        </div>
      </AuthLayout>
    );
  }

  if (acceptedWorkspace) {
    return (
      <AuthLayout maxWidth="480px">
        <div style={{ textAlign: "center" }}>
          <div
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              backgroundColor: "#ecfdf5",
              border: "1px solid #a7f3d0",
              color: "#059669",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "22px",
              fontWeight: 700,
              margin: "0 auto 16px",
            }}
          >
            ✓
          </div>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111827", margin: "0 0 8px" }}>
            Welcome to {acceptedWorkspace.name}!
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: "0 0 24px", lineHeight: 1.5 }}>
            Your invitation has been accepted. Redirecting to your dashboard...
          </p>
          <Link
            href="/dashboard"
            className="auth-btn-primary"
            style={{
              display: "inline-block",
              textDecoration: "none",
              textAlign: "center",
            }}
          >
            Continue to Dashboard
          </Link>
        </div>
      </AuthLayout>
    );
  }

  const userEmail = (user?.email || "").toLowerCase().trim();
  const invitedEmail = (preview?.email || "").toLowerCase().trim();
  const isMismatch = Boolean(user && invitedEmail && userEmail !== invitedEmail);

  return (
    <AuthLayout maxWidth="500px">
      <div>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <span
            style={{
              display: "inline-block",
              padding: "4px 12px",
              borderRadius: "9999px",
              fontSize: "12px",
              fontWeight: 600,
              backgroundColor: "#eff6ff",
              color: "#2563eb",
              border: "1px solid #bfdbfe",
              marginBottom: "12px",
            }}
          >
            Workspace Invitation
          </span>
          <h1 style={{ fontSize: "24px", fontWeight: 700, color: "#111827", margin: "0 0 6px" }}>
            Join {preview.workspace_name || "Workspace"}
          </h1>
          <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
            You have been invited to collaborate in this workspace.
          </p>
        </div>

        {/* Invitation Details Card */}
        <div
          style={{
            backgroundColor: "#f8fafc",
            border: "1px solid #e2e8f0",
            borderRadius: "12px",
            padding: "16px 18px",
            marginBottom: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            fontSize: "14px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
            <span style={{ color: "#64748b" }}>Workspace</span>
            <span style={{ fontWeight: 600, color: "#0f172a", textAlign: "right" }}>
              {preview.workspace_name}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
            <span style={{ color: "#64748b" }}>Assigned Role</span>
            <span
              style={{
                fontWeight: 600,
                color: "#2563eb",
                textTransform: "capitalize",
                textAlign: "right",
              }}
            >
              {preview.role}
            </span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
            <span style={{ color: "#64748b" }}>Invited Email</span>
            <span
              style={{
                fontWeight: 600,
                color: "#0f172a",
                textAlign: "right",
                wordBreak: "break-all",
              }}
            >
              {preview.email}
            </span>
          </div>
          {preview.expires_at && (
            <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
              <span style={{ color: "#64748b" }}>Expires</span>
              <span style={{ color: "#334155", textAlign: "right" }}>
                {new Date(preview.expires_at).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        {acceptError && (
          <div
            style={{
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              color: "#b91c1c",
              borderRadius: "8px",
              padding: "10px 14px",
              fontSize: "13px",
              marginBottom: "16px",
            }}
          >
            {acceptError}
          </div>
        )}

        {user ? (
          isMismatch ? (
            <div>
              <div
                style={{
                  backgroundColor: "#fffbeb",
                  border: "1px solid #fde68a",
                  color: "#92400e",
                  borderRadius: "10px",
                  padding: "14px 16px",
                  fontSize: "13px",
                  lineHeight: 1.5,
                  marginBottom: "16px",
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: "4px" }}>Account Mismatch</div>
                <div>
                  You are signed in as <strong>{user.email}</strong>, but this invitation was sent
                  to <strong>{preview.email}</strong>.
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  type="button"
                  onClick={() =>
                    logout(`/login?redirect=${encodeURIComponent(`/invitations/${token}`)}`)
                  }
                  style={{
                    flex: "1 1 180px",
                    padding: "12px 16px",
                    fontSize: "14px",
                    fontWeight: 600,
                    borderRadius: "8px",
                    border: "1px solid #d1d5db",
                    backgroundColor: "#ffffff",
                    color: "#1f2937",
                    cursor: "pointer",
                  }}
                >
                  Sign Out & Switch Account
                </button>
                <Link
                  href={`/get-started?email=${encodeURIComponent(preview.email || "")}&redirect=${encodeURIComponent(`/invitations/${token}`)}`}
                  className="auth-btn-primary"
                  style={{
                    flex: "1 1 160px",
                    width: "auto",
                    padding: "12px 16px",
                    fontSize: "14px",
                    textDecoration: "none",
                    textAlign: "center",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : (
            <div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  fontSize: "13px",
                  color: "#6b7280",
                  marginBottom: "14px",
                  gap: "8px",
                }}
              >
                <span>
                  Signed in as <strong style={{ color: "#111827" }}>{user.email}</strong>
                </span>
                <button
                  type="button"
                  onClick={() =>
                    logout(`/login?redirect=${encodeURIComponent(`/invitations/${token}`)}`)
                  }
                  style={{
                    background: "none",
                    border: "none",
                    color: "#2563eb",
                    fontWeight: 600,
                    fontSize: "13px",
                    cursor: "pointer",
                    padding: 0,
                  }}
                >
                  Switch account
                </button>
              </div>

              <button
                type="button"
                onClick={handleAccept}
                disabled={submitting}
                className="auth-btn-primary"
                style={{ opacity: submitting ? 0.65 : 1 }}
              >
                {submitting ? "Joining Workspace..." : "Accept Invitation & Join"}
              </button>
            </div>
          )
        ) : (
          <div>
            <p
              style={{
                fontSize: "13px",
                color: "#6b7280",
                textAlign: "center",
                margin: "0 0 16px",
                lineHeight: 1.5,
              }}
            >
              Sign in or create an account with <strong style={{ color: "#111827" }}>{preview.email}</strong> to
              accept this invitation.
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <Link
                href={`/login?redirect=${encodeURIComponent(`/invitations/${token}`)}`}
                style={{
                  flex: "1 1 140px",
                  padding: "12px 16px",
                  fontSize: "14px",
                  fontWeight: 600,
                  borderRadius: "8px",
                  border: "1px solid #d1d5db",
                  backgroundColor: "#ffffff",
                  color: "#1f2937",
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Sign In
              </Link>
              <Link
                href={`/get-started?email=${encodeURIComponent(preview.email || "")}&redirect=${encodeURIComponent(`/invitations/${token}`)}`}
                className="auth-btn-primary"
                style={{
                  flex: "1 1 140px",
                  width: "auto",
                  padding: "12px 16px",
                  fontSize: "14px",
                  textDecoration: "none",
                  textAlign: "center",
                }}
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </AuthLayout>
  );
}
