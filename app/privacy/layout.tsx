import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy · Detofa Bible Trivia",
  description:
    "How Detofa Bible Trivia handles preferences, bookmarks, quiz scores, and related data.",
};

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
