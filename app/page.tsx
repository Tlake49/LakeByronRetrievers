import Image from "next/image";
import { SiteFooter, SiteHeader } from "./components/SiteChrome";
import { Testimonials } from "./components/Testimonials";
import { sitePath } from "./sitePath";

export const metadata = {
  title: "Hunting Dog & Labrador Retriever Training in South Dakota",
  description: "Labrador retriever and hunting dog training at Lake Byron near Huron, South Dakota. Explore puppy raising, gun dog programs, advanced training and boarding.",
  alternates: { canonical: "https://lakebyronretrievers.com/" },
  openGraph: {
    type: "website",
    title: "Hunting Dog Training in South Dakota | Lake Byron Retrievers",
    description: "Puppy raising, gun dog training and boarding at Lake Byron near Huron, South Dakota.",
    url: "https://lakebyronretrievers.com/",
    images: ["/og.png"],
  },
  twitter: { title: "Hunting Dog Training in South Dakota | Lake Byron Retrievers", description: "Puppy raising, gun dog training and boarding at Lake Byron near Huron, South Dakota.", images: ["/og.png"] },
};
export const dynamic = "force-static";

const programs = [
  { no: "01", name: "Puppy Head Start", age: "3–7 months", note: "Confidence, birds, water, gunfire and first obedience.", href: "/training/#puppy-head-start" },
  { no: "02", name: "Gun Dog Training", age: "9 months+", note: "A practical foundation shaped around the hunt you want.", href: "/training/#gun-dog-training" },
  { no: "03", name: "Advanced Gun Dog", age: "1 year+", note: "Handling, blinds, doubles and steadiness for experienced dogs.", href: "/training/#advanced-gun-dog" },
  { no: "04", name: "Boarding", age: "All dogs", note: "Clean, secure accommodations with thoughtful daily airing.", href: "/training/#boarding" },
];

const facilityTicker = "Air-conditioned kennels · 5 × 5 runs · Room for up to 15 dogs · Elevated Kuranda beds · Fenced play spaces · Open bird-retrieving grounds · Purpose-built dog trailers · ";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <section className="hero">
        <div className="hero-image" role="img" aria-label="Yellow retriever carrying a pheasant through South Dakota field grass" style={{ backgroundImage: `url("${sitePath("/images/litters/field-retrieve.webp")}")` }} />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow reveal-delay-1" data-reveal>Lake Byron, South Dakota · Bird dog country</p>
          <div className="hero-copy-grid">
            <h1 className="hero-title">Raised, Trained,<br />and Ready for<br /><em>The Hunt.</em></h1>
            <div className="hero-support reveal-delay-3" data-reveal>
              <p className="lede">Purpose-driven Labrador retriever and hunting dog training at Lake Byron near Huron, South Dakota, led by hunting guide Jackson Lake.</p>
              <div className="hero-actions">
                <a className="button button-primary" href={sitePath("/training/")}>View training programs</a>
                <a className="button button-ghost" href="tel:+16052210649">Call Jackson</a>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-stamp" aria-label="Capacity for up to 15 dogs"><strong>15</strong><span>DOG<br />CAPACITY</span></div>
        <div className="litter-hero-side" aria-hidden="true">LBR / HOME</div>
      </section>

      <section className="facility-ticker" aria-label="Facility features">
        <div className="facility-ticker-track">
          <span>{facilityTicker}</span>
          <span aria-hidden="true">{facilityTicker}</span>
        </div>
      </section>

      <section className="section programs-section">
        <div className="section-heading">
          <p className="kicker">Programs / 2026</p>
          <h2>Every good dog starts somewhere.</h2>
          <p>Our Labrador retriever and hunting dog training is built around the dog in front of us and the hunter waiting at home—including puppy raising and starting from eight weeks.</p>
        </div>
        <div className="program-grid">
          {programs.map((program) => (
            <a className="program-card" href={sitePath(program.href)} key={program.name} aria-label={`View ${program.name} details`}>
              <span className="card-no">{program.no}</span>
              <p className="program-age">{program.age}</p>
              <h3>{program.name}</h3>
              <p>{program.note}</p>
              <span className="program-card-cta">See program details <span aria-hidden="true">→</span></span>
            </a>
          ))}
        </div>
      </section>

      <Testimonials />

      <section className="feature-story">
        <div className="feature-image-wrap">
          <div className="feature-image" role="img" aria-label="Open water and prairie training grounds near Lake Byron" style={{ backgroundImage: `url("${sitePath("/images/facility/water-grounds.jpg")}")` }} />
          <span className="photo-caption">TRAINING GROUNDS / LAKE BYRON, SOUTH DAKOTA</span>
        </div>
        <div className="feature-copy">
          <p className="kicker">Room to work</p>
          <h2>Good habits need real ground.</h2>
          <p>Dogs train across large open grounds built for bird retrieving, with the space to run realistic marks, cover changes and hunting scenarios.</p>
          <ul className="check-list">
            <li>Capacity for up to 15 dogs at a time</li>
            <li>Air-conditioned kennels</li>
            <li>State-of-the-art dog trailers</li>
            <li>Secure, fenced-in play spaces</li>
            <li>Elevated, easy-to-sanitize Kuranda beds</li>
          </ul>
          <a className="text-link" href={sitePath("/about/")}>Tour the facility <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="section service-area-section">
        <div>
          <p className="kicker">South Dakota retriever training</p>
          <h2>One training ground. South Dakota hunting dogs.</h2>
        </div>
        <div className="story-copy">
          <p>Training happens at Lake Byron near Huron, where Jackson works with dogs on open ground and water suited to real hunting scenarios. Owners looking for Labrador or gun dog training from Sioux Falls, Mitchell, Brookings, Pierre and other South Dakota communities can contact him to discuss the right program and timing.</p>
          <p>Whether your goal is a confident young puppy, a reliable upland partner or a steadier waterfowl retriever, the work is shaped around your dog and how you hunt.</p>
          <a className="text-link" href={sitePath("/training/")}>Explore training programs <span aria-hidden="true">→</span></a>
        </div>
      </section>

      <section className="lodge-band">
        <div className="lodge-logo"><Image src={sitePath("/images/lakes-lodge-logo.webp")} alt="Lake’s Lodge" width={140} height={140} /></div>
        <div>
          <p className="kicker">Born from the hunt</p>
          <h2>Connected to Lake’s Lodge.</h2>
          <p>Lake Byron Retrievers grows directly from the guiding tradition at Lake’s Lodge & Hunting Preserve. The same South Dakota cover, birds and practical field knowledge shape every training plan.</p>
        </div>
        <a className="button button-dark" href="https://www.lakeslodgesd.com" target="_blank" rel="noreferrer">Visit Lake’s Lodge</a>
      </section>

      <section className="section split-cta">
        <div>
          <p className="kicker">Start a conversation</p>
          <h2>Tell Jackson what you want from your dog.</h2>
        </div>
        <div className="contact-mini">
          <a href="tel:+16052210649">(605) 221-0649</a>
          <a href="mailto:info@lakebyronretrievers.com">info@lakebyronretrievers.com</a>
          <p>Lake Byron near Huron, South Dakota</p>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
