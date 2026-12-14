import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbStructuredData, type BreadcrumbItem } from "@/lib/structured-data";

export default function Breadcrumbs({ items }: { items: readonly BreadcrumbItem[] }) {
  return (
    <div className="relative z-10 border-b border-sumi/10 bg-kinari">
      <nav aria-label="パンくず" className="mx-auto max-w-6xl px-5 py-3 text-xs leading-6 text-sumi/80">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((item, index) => (
            <li key={item.path} className="flex items-center gap-2">
              {index > 0 && <span aria-hidden="true">›</span>}
              {index === items.length - 1
                ? <span aria-current="page">{item.name}</span>
                : <Link href={item.path} className="underline underline-offset-4 hover:text-kokihi">{item.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbStructuredData(items)} />
    </div>
  );
}
