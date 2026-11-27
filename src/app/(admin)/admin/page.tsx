"use client";

import { Briefcase, FileText, Image, Inbox } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getAdminAuthHeaders } from "@/lib/admin/client";

/**
 * Admin dashboard. The admin manages leads, job openings, applications and
 * media; site content (services, projects, blog, FAQs, team, testimonials)
 * is edited in the codebase (content/ and src/content/).
 */

interface RecentContact {
  _id: string;
  name: string;
  email: string;
  company?: string;
  service?: string;
  status: string;
  createdAt: string;
}

interface DashboardData {
  contacts: { total: number; new: number };
  jobs: { total: number; active: number };
  applications: { total: number; new: number };
  recentContacts: RecentContact[];
}

const statusColor: Record<string, string> = {
  new: "bg-[#EB7416]/15 text-[#EB7416]",
  read: "bg-blue-500/10 text-blue-400",
  replied: "bg-green-500/10 text-green-400",
  archived: "bg-white/5 text-[#999996]",
};

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const response = await fetch("/api/admin/dashboard", { headers: getAdminAuthHeaders() });
        const payload = await response.json();
        if (!response.ok || !payload.success) throw new Error("Failed to load dashboard");
        if (active) setData(payload.data);
      } catch {
        if (active) setError(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const value = (n: number | undefined) => (data ? String(n ?? 0) : "-");

  const cards = [
    {
      label: "Inquiries",
      value: value(data?.contacts.total),
      note: data ? `${data.contacts.new} new` : "",
      icon: <Inbox className="w-6 h-6" />,
      href: "#recent-inquiries",
      color: "bg-[#EB7416]/10 text-[#EB7416]",
    },
    {
      label: "Job Openings",
      value: value(data?.jobs.active),
      note: data ? `${data.jobs.total} total` : "",
      icon: <Briefcase className="w-6 h-6" />,
      href: "/admin/careers",
      color: "bg-blue-500/10 text-blue-400",
    },
    {
      label: "Applications",
      value: value(data?.applications.total),
      note: data ? `${data.applications.new} not reviewed` : "",
      icon: <FileText className="w-6 h-6" />,
      href: "/admin/careers/applications",
      color: "bg-green-500/10 text-green-400",
    },
    {
      label: "Media",
      value: "Library",
      note: "Upload images",
      icon: <Image className="w-6 h-6" />,
      href: "/admin/media",
      color: "bg-purple-500/10 text-purple-400",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
        <p className="text-[#999996]">Leads, job openings and applications at a glance.</p>
      </div>

      {error && (
        <div className="p-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm">
          Could not load the dashboard. Check your connection or log in again.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="group p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl hover:border-[#EB7416] transition-all duration-300"
          >
            <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              {card.icon}
            </div>
            <p className="text-[#999996] text-sm mb-1">{card.label}</p>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            {card.note && <p className="text-xs text-[#999996] mt-1">{card.note}</p>}
          </Link>
        ))}
      </div>

      <div id="recent-inquiries" className="p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl">
        <h3 className="text-lg font-semibold text-white mb-4">Recent inquiries</h3>
        {!data ? (
          <p className="text-[#999996] text-sm">{error ? "Unavailable." : "Loading…"}</p>
        ) : data.recentContacts.length === 0 ? (
          <p className="text-[#999996] text-sm">No inquiries yet.</p>
        ) : (
          <ul className="divide-y divide-[#282926]">
            {data.recentContacts.map((c) => (
              <li key={c._id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-white font-medium truncate">
                    {c.name} {c.company ? <span className="text-[#999996] font-normal">· {c.company}</span> : null}
                  </p>
                  <a href={`mailto:${c.email}`} className="text-sm text-[#EB7416] hover:underline">
                    {c.email}
                  </a>
                  {c.service && <span className="text-sm text-[#999996]"> · {c.service}</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2.5 py-1 rounded-full text-xs capitalize ${statusColor[c.status] ?? statusColor.archived}`}>
                    {c.status}
                  </span>
                  <span className="text-xs text-[#999996]">
                    {new Date(c.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
        <p className="text-xs text-[#999996] mt-4">
          A full Inquiries page with status updates and email alerts comes next (fix-plan step 9).
        </p>
      </div>
    </div>
  );
}
