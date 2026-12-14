import type { ReactNode } from "react";
import Breadcrumbs from "@/app/components/Breadcrumbs";

export default function PageLayout({ children }: { children: ReactNode }) {
  return <>
    <Breadcrumbs items={[{ name: "トップ", path: "/" }, { name: "能登川講演会の開催報告", path: "/notogawa" }]} />
    {children}
  </>;
}
