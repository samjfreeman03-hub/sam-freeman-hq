import type { Metadata } from "next";
import TrackerClient from "./TrackerClient";

export const metadata: Metadata = {
  title: "Private",
  description: "Private page.",
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function TrackerPage() {
  return <TrackerClient />;
}
