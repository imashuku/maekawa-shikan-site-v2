import Link from "next/link";
import { salonChoices } from "@/content/site";
import Phrases from "./Phrases";

/** 講座選びの入口。ヒーローの価値訴求とは役割を分ける。 */
export default function SalonParticipationChoices() {
  return (
    <section className="py-12 md:py-16" aria-labelledby="lecture-options-title">
      <div className="mx-auto max-w-6xl px-5">
        <h2 id="lecture-options-title" className="font-serif text-3xl font-bold leading-snug md:text-4xl">
          <Phrases parts={["参加できる", "講座・講演会"]} />
        </h2>
        <p className="mt-4 text-base leading-7 text-sumi/80">
          ご自宅から、または会場で。参加しやすい講座をお選びください。無料の講演会もご紹介しています。
        </p>
        <div id="salons" className="mt-7 grid scroll-mt-24 gap-px border border-sumi/15 bg-sumi/15 md:mt-8 md:grid-cols-2">
          {salonChoices.map((salon) => (
            <article key={salon.key} className="flex flex-col bg-paper p-5 md:p-8">
              <p className="text-sm font-bold tracking-wider text-kokihi">{salon.eyebrow}</p>
              <h3 className="mt-3 font-serif text-2xl font-bold leading-snug md:text-3xl">{salon.participationTitle}</h3>
              <p className="mt-3 text-base font-bold leading-7 text-ai">{salon.participationMethod}</p>
              <p className="mt-4 text-lg font-bold leading-7 text-sumi-dark">{salon.title}</p>
              <p className="mt-2 text-sm leading-7 text-sumi/80">{salon.availability}</p>
              <div className="mt-auto pt-5">
                <Link href={salon.href} className="inline-flex min-h-12 w-full items-center justify-center bg-ai px-4 py-3 text-base font-bold text-white transition-colors hover:bg-sumi-dark">
                  {salon.linkLabel}<span className="ml-2" aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
