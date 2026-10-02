import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin · Detofa Bible Trivia",
  description: "Moderate Detofa quiz questions.",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
