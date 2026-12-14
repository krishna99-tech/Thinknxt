"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
        <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
        <p className="mt-4 text-sm text-slate-400">Verifying workspace invitation...</p>
      </div>
    );
  }

  if (previewError || !preview || preview.is_valid === false) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-red-500/15 text-red-400 mx-auto flex items-center justify-center text-xl font-bold">
            !
          </div>
          <h1 className="text-xl font-bold">Invitation Expired or Invalid</h1>
          <p className="text-sm text-slate-400">
            {preview?.message ||
              previewError ||
              "This invitation token is invalid, has already been used, or was revoked."}
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard"
              className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (acceptedWorkspace) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
        <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-full bg-emerald-500/15 text-emerald-400 mx-auto flex items-center justify-center text-xl font-bold">
            ✓
          </div>
          <h1 className="text-2xl font-bold">Welcome to {acceptedWorkspace.name}!</h1>
          <p className="text-sm text-slate-400">
            Your invitation has been accepted. Redirecting to your dashboard...
          </p>
          <div className="pt-2">
            <Link
              href="/dashboard"
              className="inline-block px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition"
            >
              Continue to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const userEmail = (user?.email || "").toLowerCase().trim();
  const invitedEmail = (preview?.email || "").toLowerCase().trim();
  const isMismatch = Boolean(user && invitedEmail && userEmail !== invitedEmail);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-lg w-full bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
            ThingsNXT Workspace Invitation
          </span>
          <h1 className="text-2xl font-bold tracking-tight">
            Join {preview.workspace_name || "Workspace"}
          </h1>
          <p className="text-sm text-slate-400">
            You have been invited to collaborate in this workspace.
          </p>
        </div>

        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-950/60 space-y-3 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Workspace</span>
            <span className="font-semibold text-slate-100">{preview.workspace_name}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Assigned Role</span>
            <span className="font-semibold capitalize text-indigo-300">{preview.role}</span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-slate-400">Invited Email</span>
            <span className="font-semibold text-slate-100 truncate">{preview.email}</span>
          </div>
          {preview.expires_at && (
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-400">Expires</span>
              <span className="text-slate-300">
                {new Date(preview.expires_at).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>

        {acceptError && (
          <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
            {acceptError}
          </div>
        )}

        {user ? (
          isMismatch ? (
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1.5">
                <p className="font-semibold">Account Mismatch</p>
                <p>
                  You are signed in as <strong>{user.email}</strong>, but this invitation was sent
                  to <strong>{preview.email}</strong>.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => logout(`/login?redirect=${encodeURIComponent(`/invitations/${token}`)}`)}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-sm font-semibold transition"
                >
                  Sign Out & Switch Account
                </button>
                <Link
                  href={`/get-started?email=${encodeURIComponent(preview.email || "")}`}
                  className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold text-center transition"
                >
                  Create Account
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span>
                  Signed in as <strong className="text-slate-200">{user.email}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => logout(`/login?redirect=${encodeURIComponent(`/invitations/${token}`)}`)}
                  className="text-indigo-400 hover:underline font-medium"
                >
                  Switch account
                </button>
              </div>
              <button
                type="button"
                onClick={handleAccept}
                disabled={submitting}
                className="w-full py-3.5 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition disabled:opacity-50"
              >
                {submitting ? "Joining Workspace..." : "Accept Invitation & Join"}
              </button>
            </div>
          )
        ) : (
          <div className="space-y-3">
            <p className="text-xs text-center text-slate-400">
              Sign in or create an account with <strong>{preview.email}</strong> to accept this
              invitation.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href={`/login?redirect=${encodeURIComponent(`/invitations/${token}`)}`}
                className="py-3 px-4 rounded-xl border border-slate-700 hover:bg-slate-800 text-sm font-semibold text-center transition"
              >
                Sign In
              </Link>
              <Link
                href={`/get-started?email=${encodeURIComponent(preview.email || "")}`}
                className="py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold text-center transition"
              >
                Sign Up
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
