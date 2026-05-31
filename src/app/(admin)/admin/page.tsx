"use client";

import { Briefcase, FileText, Image, Users, Star } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getAdminAuthHeaders } from "@/lib/admin/client";

interface StatCard {
  label: string;
  value: string;
  icon: React.ReactNode;
  href: string;
  color: string;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<StatCard[]>([
    {
      label: "Services",
      value: "-",
      icon: <Briefcase className="w-6 h-6" />,
      href: "/admin/services",
      color: "bg-blue-500/10 text-blue-400",
    },
    {
      label: "Projects",
      value: "-",
      icon: <Image className="w-6 h-6" />,
      href: "/admin/projects",
      color: "bg-purple-500/10 text-purple-400",
    },
    {
      label: "Blog Posts",
      value: "-",
      icon: <FileText className="w-6 h-6" />,
      href: "/admin/blog",
      color: "bg-green-500/10 text-green-400",
    },
    {
      label: "Team Members",
      value: "-",
      icon: <Users className="w-6 h-6" />,
      href: "/admin/team",
      color: "bg-yellow-500/10 text-yellow-400",
    },
    {
      label: "Testimonials",
      value: "-",
      icon: <Star className="w-6 h-6" />,
      href: "/admin/testimonials",
      color: "bg-pink-500/10 text-pink-400",
    },
  ]);

  const [systemStatus, setSystemStatus] = useState({
    database: "Loading",
    api: "Loading",
    sync: "Loading",
  });

  useEffect(() => {
    let active = true;

    const loadDashboard = async () => {
      try {
        const loadFallback = async () => {
          const fallback = await fetch("/api/admin/dev-seed");
          if (!fallback.ok) {
            throw new Error("Failed to load fallback stats");
          }

          const fallbackPayload = await fallback.json();
          const fallbackData = fallbackPayload.data;

          if (!active) {
            return;
          }

          setStats([
            { label: "Services", value: String(fallbackData.services?.pagination?.total ?? 0), icon: <Briefcase className="w-6 h-6" />, href: "/admin/services", color: "bg-blue-500/10 text-blue-400" },
            { label: "Projects", value: String(fallbackData.projects?.pagination?.total ?? 0), icon: <Image className="w-6 h-6" />, href: "/admin/projects", color: "bg-purple-500/10 text-purple-400" },
            { label: "Blog Posts", value: String(fallbackData.blog?.pagination?.total ?? 0), icon: <FileText className="w-6 h-6" />, href: "/admin/blog", color: "bg-green-500/10 text-green-400" },
            { label: "Team Members", value: String(fallbackData.team?.pagination?.total ?? 0), icon: <Users className="w-6 h-6" />, href: "/admin/team", color: "bg-yellow-500/10 text-yellow-400" },
            { label: "Testimonials", value: String(fallbackData.testimonials?.pagination?.total ?? 0), icon: <Star className="w-6 h-6" />, href: "/admin/testimonials", color: "bg-pink-500/10 text-pink-400" },
          ]);

          setSystemStatus({
            database: "Fallback",
            api: "Operational",
            sync: "Using seed data",
          });
        };

        const response = await fetch("/api/admin/dashboard", {
          headers: getAdminAuthHeaders(),
        });

        if (!response.ok) {
          await loadFallback();
          return;
        }

        const payload = await response.json();

        if (!payload.success) {
          await loadFallback();
          return;
        }

        if (!active) {
          return;
        }

        const data = payload.data;
        setStats([
          { label: "Services", value: String(data.services?.total ?? 0), icon: <Briefcase className="w-6 h-6" />, href: "/admin/services", color: "bg-blue-500/10 text-blue-400" },
          { label: "Projects", value: String(data.projects?.total ?? 0), icon: <Image className="w-6 h-6" />, href: "/admin/projects", color: "bg-purple-500/10 text-purple-400" },
          { label: "Blog Posts", value: String(data.blog?.total ?? 0), icon: <FileText className="w-6 h-6" />, href: "/admin/blog", color: "bg-green-500/10 text-green-400" },
          { label: "Team Members", value: String(data.team?.total ?? 0), icon: <Users className="w-6 h-6" />, href: "/admin/team", color: "bg-yellow-500/10 text-yellow-400" },
          { label: "Testimonials", value: String(data.testimonials?.total ?? 0), icon: <Star className="w-6 h-6" />, href: "/admin/testimonials", color: "bg-pink-500/10 text-pink-400" },
        ]);

        setSystemStatus({
          database: "Connected",
          api: "Operational",
          sync: "Just now",
        });
      } catch {
        if (!active) {
          return;
        }

        try {
          const fallback = await fetch("/api/admin/dev-seed");
          if (fallback.ok) {
            const fallbackPayload = await fallback.json();
            const fallbackData = fallbackPayload.data;

            setStats([
              { label: "Services", value: String(fallbackData.services?.pagination?.total ?? 0), icon: <Briefcase className="w-6 h-6" />, href: "/admin/services", color: "bg-blue-500/10 text-blue-400" },
              { label: "Projects", value: String(fallbackData.projects?.pagination?.total ?? 0), icon: <Image className="w-6 h-6" />, href: "/admin/projects", color: "bg-purple-500/10 text-purple-400" },
              { label: "Blog Posts", value: String(fallbackData.blog?.pagination?.total ?? 0), icon: <FileText className="w-6 h-6" />, href: "/admin/blog", color: "bg-green-500/10 text-green-400" },
              { label: "Team Members", value: String(fallbackData.team?.pagination?.total ?? 0), icon: <Users className="w-6 h-6" />, href: "/admin/team", color: "bg-yellow-500/10 text-yellow-400" },
              { label: "Testimonials", value: String(fallbackData.testimonials?.pagination?.total ?? 0), icon: <Star className="w-6 h-6" />, href: "/admin/testimonials", color: "bg-pink-500/10 text-pink-400" },
            ]);

            setSystemStatus({
              database: "Fallback",
              api: "Operational",
              sync: "Using seed data",
            });
            return;
          }
        } catch {
          // fall through to unavailable state
        }

        setSystemStatus({
          database: "Unavailable",
          api: "Unavailable",
          sync: "Unavailable",
        });
      }
    };

    void loadDashboard();

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-white mb-2">Welcome Back!</h2>
        <p className="text-[#999996]">Here's an overview of your content management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="group p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl hover:border-[#EB7416] transition-all duration-300 cursor-pointer"
          >
            <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
              {stat.icon}
            </div>
            <p className="text-[#999996] text-sm mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-white">{stat.value}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link
              href="/admin/services"
              className="flex items-center gap-3 p-3 rounded-lg bg-[#1a1a1a] hover:bg-[#EB7416]/10 hover:border-[#EB7416] border border-transparent transition-all text-[#bcbdb9] hover:text-[#EB7416]"
            >
              <Briefcase className="w-5 h-5" />
              <span>Manage Services</span>
            </Link>
            <Link
              href="/admin/projects"
              className="flex items-center gap-3 p-3 rounded-lg bg-[#1a1a1a] hover:bg-[#EB7416]/10 hover:border-[#EB7416] border border-transparent transition-all text-[#bcbdb9] hover:text-[#EB7416]"
            >
              <Image className="w-5 h-5" />
              <span>Manage Projects</span>
            </Link>
            <Link
              href="/admin/blog"
              className="flex items-center gap-3 p-3 rounded-lg bg-[#1a1a1a] hover:bg-[#EB7416]/10 hover:border-[#EB7416] border border-transparent transition-all text-[#bcbdb9] hover:text-[#EB7416]"
            >
              <FileText className="w-5 h-5" />
              <span>Manage Blog</span>
            </Link>
          </div>
        </div>

        <div className="p-6 bg-[#0a0a0a] border border-[#282926] rounded-xl">
          <h3 className="text-lg font-semibold text-white mb-4">System Status</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#282926]">
              <span className="text-[#bcbdb9]">Database</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-green-400 text-sm">{systemStatus.database}</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#282926]">
              <span className="text-[#bcbdb9]">API Status</span>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                <span className="text-green-400 text-sm">{systemStatus.api}</span>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#1a1a1a] rounded-lg border border-[#282926]">
              <span className="text-[#bcbdb9]">Last Sync</span>
              <span className="text-[#999996] text-sm">{systemStatus.sync}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
