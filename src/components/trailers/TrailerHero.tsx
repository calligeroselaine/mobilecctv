import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { trailerCopy, trailerCta, trailerImages } from "@/lib/trailer-content";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";

export function TrailerHero() {
  return (
    <section id="trailer-hero" className="relative overflow-hidden bg-[#16191C] text-[#F2F0EB]">
      <div className="border-b border-white/15">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-[#C9CCCF] sm:px-8">
          <span>{trailerCopy.heroMeta}</span>
          <div className="sr-only">
            <Breadcrumbs crumbs={[{ label: "Mobile CCTV Trailers" }]} />
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:min-h-[560px] lg:grid-cols-[1fr_1fr] lg:grid-rows-[1fr_auto_auto_1fr]">
        {/* One h1 only: on desktop the grid places it in the left column above the lead text. */}
        <div className="order-1 px-5 pb-6 pt-10 sm:px-8 lg:order-none lg:col-start-1 lg:row-start-2 lg:pb-0 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-12 lg:pt-16">
          <h1 className="font-bold uppercase leading-[0.86] tracking-[-0.02em]" style={{ fontStretch: "66%", fontSize: "clamp(28px,3.8vw,48px)" }}>
            Mobile CCTV
            <br />
            Trailers
          </h1>
        </div>
        <div className="order-3 flex flex-col px-5 py-10 sm:px-8 lg:order-none lg:col-start-1 lg:row-start-3 lg:pb-16 lg:pt-6 lg:pl-[max(2rem,calc((100vw-1440px)/2+2rem))] lg:pr-12">
          <p className="max-w-[520px] text-base leading-[1.45] text-[#E3E1DC] sm:text-lg">{trailerCopy.heroLead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={trailerCta.hire}
              className="inline-flex items-center gap-2.5 bg-[#4588c6] px-7 py-4 text-base font-semibold text-white hover:bg-[#387bb8]"
            >
              Hire enquiry <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
            <a
              href={trailerCta.purchase}
              className="inline-flex items-center gap-2.5 border border-white/40 px-7 py-4 text-base font-medium text-[#F2F0EB] hover:bg-white/10"
            >
              Purchase enquiry
            </a>
          </div>
        </div>
        <div className="order-2 px-5 sm:px-8 lg:order-none lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:flex lg:px-0 lg:pr-[max(2rem,calc((100vw-1440px)/2+2rem))]">
          <div className="relative aspect-[4/3] w-full overflow-hidden lg:aspect-auto lg:flex-1">
          <Image
            src={trailerImages.hero}
            alt="A Mobile CCTV Solutions trailer with raised camera mast and solar panels deployed on a grassy hill"
            fill
            priority
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover object-[44%_50%]"
          />
          </div>
        </div>
      </div>
      <div className="border-t border-white/15">
        <ul className="mx-auto flex max-w-[1440px] flex-wrap gap-x-10 gap-y-2 px-5 py-4 font-mono text-xs uppercase tracking-[0.12em] text-[#C9CCCF] sm:px-8">
          {trailerCopy.heroFacts.map((f) => (
            <li key={f} className="flex items-center gap-3">
              <span className="h-px w-5 bg-[#4588c6]" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
