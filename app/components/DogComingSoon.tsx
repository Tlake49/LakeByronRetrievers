import { SiteFooter, SiteHeader } from "./SiteChrome";
import { sitePath } from "../sitePath";

export function DogComingSoon({ title }: { title: "Sires" | "Dams" }) {
  return (
    <main>
      <SiteHeader />
      <section className="merch-hero dogs-coming-soon">
        <div className="merch-tag reveal-delay-1" data-reveal>LAKE BYRON RETRIEVERS / {title.toUpperCase()}</div>
        <div className="merch-type" aria-hidden="true">LBR</div>
        <h1 className="reveal-delay-2" data-reveal>{title}<br />coming soon.</h1>
        <p className="reveal-delay-3" data-reveal>We&apos;re preparing this page. Check back for more information about our {title.toLowerCase()}.</p>
        <a className="button button-dark reveal-delay-4" data-reveal href={sitePath("/contact/")}>Contact Jackson</a>
        <div className="litter-hero-side" aria-hidden="true">LBR / {title.toUpperCase()}</div>
      </section>
      <SiteFooter />
    </main>
  );
}
