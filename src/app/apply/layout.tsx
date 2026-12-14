import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: "近江をひもとく｜参加お申込み",
  description:
    "会場講座「近江をひもとく」は公式LINEでお申し込みください。運営からの返信をもって参加確定となります。",
  path: "/apply",
});

export default function ApplyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
