import Link from "next/link";
import Image from "@/app/components/OptimizedImage";
import { stories } from "@/lib/stories";
import { notFound } from "next/navigation";
import JsonLd from "@/app/components/JsonLd";
import { buildMetadata, SITE_URL } from "@/lib/metadata";
import { entityIds } from "@/lib/structured-data";
import { formatSessionDate } from "@/lib/salon-schedule";
import Breadcrumbs from "@/app/components/Breadcrumbs";

// Generate static params for all stories
export async function generateStaticParams() {
  return stories.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);
  if (!story) return {};

  // 1200x630 OG crops live in /og/ mirroring the original image filenames
  const ogImage = story.imageUrl.replace(/^\//, "/og/").replace(/\.png$/, ".jpg");
  return buildMetadata({
    title: story.title,
    description: story.excerpt,
    path: `/story/${story.slug}`,
    image: ogImage,
    imageAlt: story.title,
    type: "article",
  });
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  // Await params correctly (in Next.js 15+, params is a Promise)
  const { slug } = await params;
  const story = stories.find((s) => s.slug === slug);

  if (!story) {
    notFound();
  }

  return (
    <>
    <Breadcrumbs items={[{ name: "トップ", path: "/" }, { name: story.title, path: `/story/${story.slug}` }]} />
    <div className="min-h-screen bg-kinari text-sumi flex flex-col items-center relative overflow-hidden">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${SITE_URL}/story/${story.slug}#article`,
          headline: story.title,
          description: story.excerpt,
          image: `${SITE_URL}${story.imageUrl}`,
          mainEntityOfPage: `${SITE_URL}/story/${story.slug}`,
          author: {
            "@type": "Organization",
            "@id": entityIds.publisher,
            name: "前川史観",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            "@id": entityIds.publisher,
            name: "前川史観",
            url: SITE_URL,
          },
          dateModified: story.updatedAt,
          inLanguage: "ja",
          isPartOf: { "@id": entityIds.website },
          citation: story.sources.map((source) => ({ "@type": "CreativeWork", name: source.title, url: source.url })),
        }}
      />
      {/* Background Texture */}
      <div className="fixed inset-0 pointer-events-none opacity-40 mix-blend-multiply bg-[url('/noise.svg')] bg-repeat z-0"></div>

      {/* Article Header */}
      <header className="w-full max-w-4xl pt-12 md:pt-20 pb-10 md:pb-12 px-5 md:px-6 relative z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-end">
         <div className="w-full md:w-2/3">
             <span className="inline-block py-1 px-3 border border-kokihi text-kokihi text-xs font-bold tracking-widest mb-4">EPISODE</span>
             <h1 className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-sumi-dark mb-4 leading-tight">
                {story.title}
             </h1>
             <p className="text-base md:text-xl font-serif text-sumi/80 leading-relaxed">
                {story.subtitle}
             </p>
             <p className="mt-5 text-sm leading-7 text-sumi/80">
               編集：前川史観<br />
               更新日：<time dateTime={story.updatedAt}>{formatSessionDate(story.updatedAt.slice(0, 10))}</time>
             </p>
         </div>
      </header>

      {/* Featured Image */}
      <div className="w-full max-w-5xl h-[35vh] sm:h-[40vh] md:h-[60vh] relative z-10 mb-12 md:mb-16 shadow-lg">
         <Image
            src={story.imageUrl}
            alt={story.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1024px"
            className="object-cover"
            priority
         />
      </div>

      {/* Article Content */}
      <article className="w-full max-w-3xl px-5 md:px-6 relative z-10 pb-24 md:pb-32">
         <p className="mb-6 text-xs leading-6 text-sumi/75">上の画像は記事のイメージです。</p>
         {/* Introduction / Excerpt */}
         <div className="mb-10 md:mb-12 p-6 md:p-8 bg-white/60 shadow-sm border border-sumi/5 font-serif text-base md:text-lg leading-relaxed md:leading-loose">
            {story.excerpt}
         </div>

         <p className="mb-10 border-l-4 border-ai pl-4 text-sm leading-7 text-sumi/80">
           資料に記された事柄、地域の伝承、編集記事としての読み解きを分けて紹介します。
           出典は各節と末尾に掲載しています。
         </p>
         {story.sections.map((section, index) => (
           <section key={section.title} aria-labelledby={`story-section-${index}`} className="mb-12">
             <p className="text-xs font-bold tracking-wider text-ai">{section.kind}</p>
             <h2 id={`story-section-${index}`} className="mb-4 mt-2 text-xl font-bold leading-8 text-sumi-dark md:text-2xl">{section.title}</h2>
             {section.paragraphs.map((paragraph) => <p key={paragraph} className="mb-5 leading-8 md:leading-9">{paragraph}</p>)}
             {section.sourceIds.length > 0 && <p className="text-sm leading-7 text-sumi/80">
               参照：{section.sourceIds.map((id, sourceIndex) => {
                 const source = story.sources.find((item) => item.id === id)!;
                 return <span key={id}>{sourceIndex > 0 && " ／ "}<a href={`#source-${id}`} className="font-bold text-ai underline underline-offset-4">{source.title}</a></span>;
               })}
             </p>}
           </section>
         ))}
         <section aria-labelledby="story-sources" className="border-t border-sumi/20 pt-8">
           <h2 id="story-sources" className="text-xl font-bold">参考資料・出典</h2>
           <ul className="mt-5 space-y-5 text-sm leading-7">
             {story.sources.map((source) => <li key={source.id} id={`source-${source.id}`} className="scroll-mt-24">
               <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-bold text-ai underline underline-offset-4">{source.title}<span className="sr-only">（新しいタブ）</span></a>
               <p>{source.note}</p>
             </li>)}
           </ul>
           <p className="mt-6 text-sm leading-7">プロジェクトの語り手については、<Link href="/profile" className="font-bold text-ai underline underline-offset-4">前川真司のプロフィール</Link>をご覧ください。</p>
         </section>
         <section aria-labelledby="related-stories" className="mt-10 border-t border-sumi/20 pt-8">
           <h2 id="related-stories" className="text-xl font-bold">あわせて読む</h2>
           <ul className="mt-4 space-y-3 text-sm">
             {stories.filter((item) => item.slug !== story.slug).map((item) => <li key={item.slug}><Link href={`/story/${item.slug}`} className="font-bold text-ai underline underline-offset-4">{item.title}</Link></li>)}
           </ul>
         </section>
      </article>

      {/* Footer Navigation */}
      <div className="w-full max-w-4xl px-5 md:px-6 pb-20 md:pb-24 relative z-10 flex justify-center">
         <Link href="/" className="group flex flex-col items-center gap-2 py-3">
             <span className="w-12 h-px bg-sumi group-hover:bg-kokihi transition-colors"></span>
             <span className="tracking-widest text-sm group-hover:text-kokihi transition-colors">トップへ戻る</span>
         </Link>
      </div>
      
    </div>
    </>
  );
}
