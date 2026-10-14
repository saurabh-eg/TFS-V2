import type { Metadata } from "next";
import type { ReactNode } from "react";
import { AdminLayoutClient } from "./AdminLayoutClient";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Admin — Tech Field Solution",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminLayoutClient>{children}</AdminLayoutClient>;
}
