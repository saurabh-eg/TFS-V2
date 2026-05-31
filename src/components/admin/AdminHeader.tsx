"use client";

import { Bell, User, ChevronDown } from "lucide-react";
import { useState } from "react";

export function AdminHeader() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 bg-[#050505] border-b border-[#282926] z-50">
      <div className="w-full px-6 lg:px-8 py-4 flex items-center justify-between gap-6">
        {/* Breadcrumb/Title area */}
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-white">Admin Panel</h1>
          <p className="text-sm text-[#999996]">Manage your content</p>
        </div>

        {/* Right side icons */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Notifications */}
          <button className="p-2 hover:bg-[#0a0a0a] rounded-lg transition-colors relative">
            <Bell className="w-5 h-5 text-[#bcbdb9]" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#EB7416] rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2 px-3 py-2 hover:bg-[#0a0a0a] rounded-lg transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#EB7416] flex items-center justify-center text-black font-bold">
                S
              </div>
              <ChevronDown className="w-4 h-4 text-[#bcbdb9]" />
            </button>

            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-[#0a0a0a] border border-[#282926] rounded-lg shadow-lg">
                <div className="p-4 border-b border-[#282926]">
                  <p className="text-white font-medium">Shashi Kumar</p>
                  <p className="text-sm text-[#999996]">Admin</p>
                </div>
                <button className="w-full text-left px-4 py-2 text-[#bcbdb9] hover:bg-[#1a1a1a] transition-colors text-sm">
                  Profile
                </button>
                <button className="w-full text-left px-4 py-2 text-[#bcbdb9] hover:bg-[#1a1a1a] transition-colors text-sm">
                  Settings
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
