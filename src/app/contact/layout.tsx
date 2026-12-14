import { buildMetadata } from "@/lib/metadata";
import Breadcrumbs from "@/app/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "講演・取材・協業のお問い合わせ",
  description:
    "「それはまことですか？」の運営会社・講師と連絡先をご案内。前川真司への講演、取材、教育、地域企画のご相談を公式LINE・メールで受け付けています。",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>
    <Breadcrumbs items={[{ name: "トップ", path: "/" }, { name: "お問い合わせ", path: "/contact" }]} />
    {children}
  </>;
}
