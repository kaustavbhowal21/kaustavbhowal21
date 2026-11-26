import type { Metadata } from "next";
import { WritingClient } from "@/components/WritingClient";
import { getAllBlogs, getAllJournals } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing & Journals",
  description: "Technical blogs, engineering opinions, and personal journals by Kaustav Bhowal.",
};

export default function WritingPage() {
  const blogs = getAllBlogs();
  const journals = getAllJournals();

  return <WritingClient blogs={blogs} journals={journals} />;
}
