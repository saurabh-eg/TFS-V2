import type { Metadata } from "next";
import NotFoundClient from "./NotFoundClient";

// Own title, no canonical and noindex: the 404 page must not look like the homepage to Google.
export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <NotFoundClient />;
}
