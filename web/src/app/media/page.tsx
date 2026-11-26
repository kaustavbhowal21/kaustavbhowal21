import type { Metadata } from "next";
import { MediaClient } from "@/components/MediaClient";

export const metadata: Metadata = {
  title: "Vlogs & Photo Essays",
  description: "Travel & contest vlogs, campus photography, Manthan dance and football stories by Kaustav Bhowal.",
};

export default function MediaPage() {
  return <MediaClient />;
}
