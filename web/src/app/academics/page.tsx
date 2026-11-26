import type { Metadata } from "next";
import { AcademicsClient } from "@/components/AcademicsClient";

export const metadata: Metadata = {
  title: "IIT Guwahati B.Tech. CSE",
  description: "Undergraduate coursework, CPI 9.71 grade card summary, ICPC, QuantFest, and Olympiad milestones.",
};

export default function AcademicsPage() {
  return <AcademicsClient />;
}
