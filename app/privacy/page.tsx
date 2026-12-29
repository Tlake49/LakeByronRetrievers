import { SiteFooter, SiteHeader } from "../components/SiteChrome";
import { sitePath } from "../sitePath";

export const metadata = {
  title: "Privacy Policy",
  description: "How Lake Byron Retrievers handles website analytics, inquiries, and visitor information.",
  alternates: { canonical: "/privacy/" },
  robots: { index: true, follow: true },
};
export const dynamic = "force-static";

const sections = [
  { id: "information", label: "Information we collect" },
  { id: "use", label: "How we use it" },
  { id: "analytics", label: "Analytics & cookies" },
  { id: "sharing", label: "Who receives it" },
  { id: "choices", label: "Your choices" },
  { id: "retention", label: "Retention & security" },
  { id: "contact", label: "Contact us" },
];

export default function PrivacyPage() {
  return (
    <main>
      <SiteHeader />
      <header className="privacy-hero">
        <div className="privacy-hero-inner">
          <p className="eyebrow">Lake Byron Retrievers / Website information</p>
          <h1>Privacy<br /><em>policy.</em></h1>
          <p>Clear information about what happens when you visit our site or get in touch about a dog, a litter, or training.</p>
          <span className="privacy-updated">Last updated December 29, 2026</span>
        </div>
        <div className="litter-hero-side" aria-hidden="true">LBR / PRIVACY</div>
      </header>

      <div className="privacy-layout">
        <nav className="privacy-index" aria-label="Privacy policy sections">
          <p className="label">On this page</p>
          {sections.map((section, index) => (
            <a key={section.id} href={`#${section.id}`}><span>{String(index + 1).padStart(2, "0")}</span>{section.label}</a>
          ))}
        </nav>

        <article className="privacy-content">
          <p className="privacy-intro">Lake Byron Retrievers operates <strong>lakebyronretrievers.com</strong>. This policy describes the information involved when you browse the website, use its contact links, or communicate with us. It applies to this website and the inquiries you send through it.</p>

          <section id="information">
            <p className="privacy-number">01 / Information</p>
            <h2>Information we collect.</h2>
            <p><strong>What you choose to send.</strong> If you email or call us, we receive the contact details and message you provide. This may include your name, email address, phone number, location, information about your dog, and your training or breeding interests. The email links on this site open your email app; the website does not currently submit an inquiry form.</p>
            <p><strong>Website activity.</strong> When you visit, our hosting and security providers may process request details such as your IP address, browser or device information, pages requested, and time of access. Google Analytics also collects usage information described below.</p>
          </section>

          <section id="use">
            <p className="privacy-number">02 / Purpose</p>
            <h2>How we use it.</h2>
            <ul>
              <li>Respond to your questions and discuss training, dogs, or litters.</li>
              <li>Keep a record of our communications and provide requested services.</li>
              <li>Understand how visitors use the site and improve its content.</li>
              <li>Protect the website and investigate misuse or technical problems.</li>
            </ul>
          </section>

          <section id="analytics">
            <p className="privacy-number">03 / Measurement</p>
            <h2>Analytics &amp; cookies.</h2>
            <p>We use Google Analytics 4 to measure visits, page views, and site activity. We also record when someone clicks an inquiry email or phone link. These click events help us understand interest in our services; they do not tell us the content of a call or email. Google Analytics may collect approximate location, browser and device information, and use first-party cookies such as <code>_ga</code> to distinguish visitors and sessions.</p>
            <p>You can block or clear cookies in your browser. Google also offers a <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out browser add-on</a>. Blocking analytics may affect measurement, but you can still browse the site and contact us directly. For more detail, see <a href="https://support.google.com/analytics/answer/11593727" target="_blank" rel="noopener noreferrer">Google’s Analytics data collection information</a> and <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google’s Privacy Policy</a>.</p>
          </section>

          <section id="sharing">
            <p className="privacy-number">04 / Providers</p>
            <h2>Who receives it.</h2>
            <p>We use service providers to host and protect the website, measure traffic, and deliver email. These include SiteGround for site hosting, Google for analytics, and Cloudflare for email routing. Email sent to <strong>info@lakebyronretrievers.com</strong> is forwarded to the shared Lake’s Lodge business inbox so our team can respond. Your own email provider also handles any message you send.</p>
            <p>We may disclose information if needed to comply with law, protect our rights or visitors, or address fraud and security incidents. Links to other websites have their own privacy practices.</p>
          </section>

          <section id="choices">
            <p className="privacy-number">05 / Control</p>
            <h2>Your choices.</h2>
            <p>You may contact us to ask what inquiry information we hold about you, request a correction, or request deletion. We will review requests in light of applicable law and any records we reasonably need to keep. You can also choose what information to include when you email us; please avoid sending payment details or sensitive records through ordinary email.</p>
          </section>

          <section id="retention">
            <p className="privacy-number">06 / Care</p>
            <h2>Retention &amp; security.</h2>
            <p>We keep inquiry correspondence as long as reasonably needed to respond, manage our business relationship, and meet legal or recordkeeping obligations. Hosting, security, and analytics data are retained under the settings and practices of the providers that process them. We use reasonable measures to protect information, but no website or email service can guarantee complete security.</p>
          </section>

          <section id="contact">
            <p className="privacy-number">07 / Questions</p>
            <h2>Contact us.</h2>
            <p>For privacy questions or requests, email <a href="mailto:info@lakebyronretrievers.com?subject=Privacy%20Request">info@lakebyronretrievers.com</a> or call <a href="tel:+16052210649">(605) 221-0649</a>. We may update this policy when our website or practices change. The date at the top shows the latest revision.</p>
            <a className="privacy-back" href={sitePath("/contact/")}>Other ways to contact us <span aria-hidden="true">↗</span></a>
          </section>
        </article>
      </div>
      <SiteFooter />
    </main>
  );
}
