import type { Metadata } from "next";
import { AtlasClient } from "@/components/AtlasClient";

export const metadata: Metadata = {
  title: "Travel & Contest Atlas",
  description: "Interactive journey map from Kolkata RMO to IIT Guwahati, Kanpur, IIT Bombay, Chennai, and Amritapuri.",
};

export default function AtlasPage() {
  return <AtlasClient />;
}
