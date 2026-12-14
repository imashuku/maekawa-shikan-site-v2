import type { ReactNode } from "react";
import Breadcrumbs from "@/app/components/Breadcrumbs";

export default function PageLayout({ children }: { children: ReactNode }) {
  return <>
    <Breadcrumbs items={[{ name: "トップ", path: "/" }, { name: "活動報告", path: "/activities" }]} />
    {children}
  </>;
}
