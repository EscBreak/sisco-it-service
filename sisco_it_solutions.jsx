import React from "react";
import { Helmet } from "react-helmet";

// SEO‑enhanced landing page for Emergency IT Support (no 24/7 claims)
// Includes: dynamic Helmet, JSON‑LD (Org, Breadcrumbs, Service, FAQ on /),
// simple in‑file router for /terms and /privacy, and Pricing with Stripe buttons.

export default function EmergencyITSupportLanding() {
  // --- Organization & Breadcrumbs ---
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Sisco IT Solutions",
    url: "https://www.siscoit.net",
    email: "info@siscoit.net",
    description:
      "Emergency and urgent remote IT support for computers, Microsoft 365, networks, printers, malware and outages. Fast help when you need it most.",
    areaServed: { "@type": "Country", name: "United States" },
    serviceType: "Emergency IT Support",
    paymentAccepted: ["Credit Card", "ACH"],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.siscoit.net/" },
      { "@type": "ListItem", position: 2, name: "Emergency IT Support", item: "https://www.siscoit.net/emergency-it-support" },
    ],
  };

  // --- SEO helpers & shared data (define ONCE) ---
  const path = typeof window !== "undefined" ? window.location.pathname : "/";
  const canonical = `https://www.siscoit.net${path === "/" ? "/" : path}`;
  const robots = path === "/terms" || path === "/privacy"
    ? "noindex, nofollow"
    : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

  const faqs = [
    {
      q: "Do you offer 24/7 support?",
      a: "No. We do not advertise 24/7 coverage. We respond rapidly during available hours and will always confirm availability before connecting.",
    },
    {
      q: "Is remote support secure?",
      a: "Yes. We use encrypted connections, obtain permission before access, and provide a post‑incident summary of changes made.",
    },
    { q: "Do I need a contract?", a: "No contracts are required. You pay only for incidents we work on." },
    { q: "What systems do you support?", a: "Windows 10/11, macOS, Microsoft 365/Outlook, common SMB networking gear, and popular printers/copiers." },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Emergency IT Support",
    provider: { "@type": "Organization", name: "Sisco IT Solutions", url: "https://www.siscoit.net" },
    areaServed: { "@type": "Country", name: "United States" },
    description: "Emergency and urgent remote IT support for computers, email/Microsoft 365, networks, printers, malware and outages.",
    offers: { "@type": "AggregateOffer", priceCurrency: "USD", lowPrice: 99, highPrice: 199, offerCount: 2 },
  };

  // --- Simple page router for /terms and /privacy ---
  const isTerms = path === "/terms";
  const isPrivacy = path === "/privacy";

  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Head / Meta */}
      <Helmet>
        <title>
          {isTerms
            ? "Terms of Service | Sisco IT Solutions"
            : isPrivacy
            ? "Privacy Policy | Sisco IT Solutions"
            : "Emergency IT Support – Immediate Remote Help | Sisco IT Solutions"}
        </title>
        <meta
          name="description"
          content={isPrivacy
            ? "Privacy Policy for Sisco IT Solutions – how we handle the information you share when requesting emergency IT support."
            : isTerms
            ? "Terms of Service for Sisco IT Solutions emergency IT support, including payment, refunds, and limitations."
            : "Get emergency IT support fast. Sisco IT Solutions fixes computers, Microsoft 365, email, networks, printers, and malware. Immediate help available across the U.S."}
        />
        <meta
          name="keywords"
          content="emergency IT support, urgent IT help, immediate computer help, emergency Microsoft 365 support, email not working help, server down support, hacked computer fix, malware removal, network repair"
        />
        <meta name="robots" content={robots} />
        <link rel="canonical" href={canonical} />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:site_name" content="Sisco IT Solutions" />
        <meta
          property="og:title"
          content={isTerms
            ? "Terms of Service | Sisco IT Solutions"
            : isPrivacy
            ? "Privacy Policy | Sisco IT Solutions"
            : "Emergency IT Support – Immediate Remote Help | Sisco IT Solutions"}
        />
        <meta
          property="og:description"
          content={isPrivacy
            ? "Privacy practices for Sisco IT Solutions emergency IT support."
            : isTerms
            ? "Terms and refund policy for emergency IT support by Sisco IT Solutions."
            : "Immediate IT help for Microsoft 365, email, computers, and networks. Get urgent support from Sisco IT Solutions."}
        />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content="https://www.siscoit.net/og-image.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={isTerms ? "Terms of Service | Sisco IT Solutions" : isPrivacy ? "Privacy Policy | Sisco IT Solutions" : "Emergency IT Support – Immediate Remote Help | Sisco IT Solutions"} />
        <meta name="twitter:description" content={isPrivacy ? "Privacy practices for Sisco IT Solutions emergency IT support." : isTerms ? "Terms and refund policy for emergency IT support by Sisco IT Solutions." : "Fast, professional emergency IT support across the U.S."} />
        <meta name="twitter:image" content="https://www.siscoit.net/og-image.jpg" />
        <script type="application/ld+json">{JSON.stringify(orgJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbJsonLd)}</script>
        <script type="application/ld+json">{JSON.stringify(serviceJsonLd)}</script>
        {path === "/" && <script type="application/ld+json">{JSON.stringify(faqJsonLd)}</script>}
      </Helmet>

      {/* --- ROUTED PAGES: Terms & Privacy --- */}
      {isTerms && (
        <section className="min-h-screen">
          <div className="mx-auto max-w-4xl px-4 py-14">
            <h1 className="text-3xl font-bold">Terms of Service</h1>
            <p className="mt-4 text-sm text-slate-700">
              These Terms of Service govern your use of emergency IT support provided by Sisco IT Solutions. By requesting or paying for services, you agree to these terms.
            </p>
            <ul className="mt-4 text-sm text-slate-700 list-disc list-inside space-y-2">
              <li>Services are provided on a best-effort basis. Resolution is not guaranteed for all issues.</li>
              <li>Fees are due at the time of service unless otherwise agreed in writing.</li>
              <li>Payments are non-refundable once work has begun, except if we cannot connect or deliver any service.</li>
              <li>You are responsible for maintaining valid backups of your data. We are not liable for data loss.</li>
              <li>All support is delivered remotely unless explicitly agreed otherwise.</li>
            </ul>
            <h2 id="refund" className="mt-10 text-2xl font-semibold">Refund Policy</h2>
            <p className="mt-2 text-sm text-slate-700">
              If we are unable to connect to your system or provide any service, your payment will be refunded in full. Once remote work has begun, fees are non‑refundable.
            </p>
          </div>
        </section>
      )}

      {isPrivacy && (
        <section className="min-h-screen">
          <div className="mx-auto max-w-4xl px-4 py-14">
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
            <p className="mt-4 text-sm text-slate-700">
              Your privacy is important to us. This policy outlines how we handle information you share with Sisco IT Solutions.
            </p>
            <ul className="mt-4 text-sm text-slate-700 list-disc list-inside space-y-2">
              <li>We collect only the information you provide when requesting support (name, email, phone, issue details).</li>
              <li>This information is used solely to deliver IT support and communicate with you about your request.</li>
              <li>We do not sell or share your personal information with third parties.</li>
              <li>Payment details are processed securely by Stripe; we do not store card information.</li>
              <li>
                You may request deletion of your support data by contacting
                {" "}
                <a href="mailto:info@siscoit.net" className="text-sky-700 underline">info@siscoit.net</a>.
              </li>
            </ul>
          </div>
        </section>
      )}

      {/* --- MAIN LANDING (/) --- */}
      {!isTerms && !isPrivacy && (
        <>
          {/* Header */}
          <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-slate-100">
            <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-9 w-9 rounded-xl bg-sky-600 flex items-center justify-center text-white font-bold">SI</div>
                <span className="font-semibold">Sisco IT Solutions</span>
              </div>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <a href="#problems" className="hover:text-sky-700">Problems We Fix</a>
                <a href="#services" className="hover:text-sky-700">Services</a>
                <a href="#process" className="hover:text-sky-700">How It Works</a>
                <a href="#pricing" className="hover:text-sky-700">Pricing</a>
                <a href="#faq" className="hover:text-sky-700">FAQ</a>
              </nav>
              <div className="flex items-center gap-3">
                <a href="#contact" className="inline-flex items-center rounded-2xl border border-sky-600 px-4 py-2 text-sm font-medium text-sky-700 hover:bg-sky-50">Get Help Now</a>
              </div>
            </div>
          </header>

          {/* Hero */}
          <section className="relative">
            <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-2 gap-10 items-center">
              <div>
                <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
                  Need IT Help <span className="text-sky-700">Now</span>?
                </h1>
                <p className="mt-4 text-lg text-slate-700">
                  Fast, professional <strong>emergency IT support</strong> for computers, email/Microsoft 365, networks,
                  printers, and security incidents. No subscriptions required—pay only when you need us.
                </p>
                <ul className="mt-6 space-y-2 text-slate-700">
                  <li>• Immediate remote triage and resolution</li>
                  <li>• Windows, macOS, Microsoft 365 & popular SMB stacks</li>
                  <li>• Clear pricing and written post‑incident summary</li>
                </ul>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href="#contact" className="inline-flex items-center rounded-2xl bg-sky-600 px-5 py-3 text-white font-semibold shadow-sm hover:bg-sky-700">Request Emergency Support</a>
                  <a href="#pricing" className="inline-flex items-center rounded-2xl px-5 py-3 border border-slate-300 hover:bg-slate-50">View Pricing</a>
                </div>
                <p className="mt-3 text-xs text-slate-500">Availability varies by queue. We do not advertise 24/7 coverage.</p>
              </div>
              <div className="relative">
                <div className="rounded-3xl border border-slate-200 p-6 shadow-sm">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {["Computer won’t start","Email not sending/receiving","Microsoft 365/Outlook issues","Wi‑Fi / Internet down","Printer not working","Server/Share offline","Hacked / malware alerts","Login / password reset"].map((item) => (
                      <div key={item} className="rounded-xl bg-slate-50 p-3 border border-slate-100">{item}</div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-slate-500">We specialize in urgent, business‑critical issues.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Problems We Fix */}
          <section id="problems" className="bg-slate-50 border-y border-slate-100">
            <div className="mx-auto max-w-7xl px-4 py-14">
              <h2 className="text-2xl md:text-3xl font-bold">Emergency Problems We Fix</h2>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  { title: "Email & Microsoft 365 Outages", body: "Outlook won’t open, mail stuck in Outbox, authentication loops, or tenant misconfigurations. We remediate and harden." },
                  { title: "Network & Internet Down", body: "Wi‑Fi issues, DHCP conflicts, DNS problems, gateway misconfigurations. Rapid remote diagnostics and fixes." },
                  { title: "PC Won’t Start / Boot Errors", body: "Blue screens, profile corruption, failed updates. We recover access and stabilize the device." },
                  { title: "Printer & Scan Failures", body: "Driver issues, SMB scan to folder, IP changes, permissions and queue problems—fixed fast." },
                  { title: "Server / File Share Offline", body: "Service failures, permissions, name resolution, storage thresholds, and backup validations." },
                  { title: "Security Incidents", body: "Malware alerts, account compromise, suspicious prompts. Contain, remediate, and report." },
                ].map((c) => (
                  <article key={c.title} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                    <h3 className="font-semibold text-lg">{c.title}</h3>
                    <p className="mt-2 text-slate-700 text-sm">{c.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* Services */}
          <section id="services">
            <div className="mx-auto max-w-7xl px-4 py-14">
              <h2 className="text-2xl md:text-3xl font-bold">Emergency & Immediate Support Services</h2>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  { title: "Immediate Remote Triage", points: ["Connect safely to assess and stabilize","Prioritize business‑critical operations","Clear next‑steps within minutes"] },
                  { title: "Rapid Remediation", points: ["Email/Outlook and Microsoft 365 fixes","Network, Wi‑Fi, DNS and printer repairs","Windows/macOS troubleshooting"] },
                  { title: "Security Containment", points: ["Compromised accounts & MFA resets","Malware isolation and clean‑up","Post‑incident hardening guidance"] },
                ].map((s) => (
                  <div key={s.title} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                    <h3 className="font-semibold text-lg">{s.title}</h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      {s.points.map((p) => (<li key={p}>• {p}</li>))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* How It Works */}
          <section id="process" className="bg-slate-50 border-y border-slate-100">
            <div className="mx-auto max-w-7xl px-4 py-14">
              <h2 className="text-2xl md:text-3xl font-bold">How It Works</h2>
              <div className="mt-8 grid md:grid-cols-4 gap-6">
                {[
                  { step: "1", title: "Submit Request", body: "Use the form below or email info@siscoit.net with a brief summary of the issue." },
                  { step: "2", title: "Rapid Response", body: "We confirm availability and send a secure remote support link and estimated cost." },
                  { step: "3", title: "Remote Fix", body: "We remediate, communicate status, and verify that you’re back up and running." },
                  { step: "4", title: "Post‑Incident Summary", body: "You receive a brief write‑up with what happened, what we fixed, and prevention tips." },
                ].map((k) => (
                  <div key={k.step} className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
                    <div className="h-10 w-10 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold">{k.step}</div>
                    <h3 className="mt-3 font-semibold">{k.title}</h3>
                    <p className="mt-2 text-sm text-slate-700">{k.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Pricing with Stripe buttons + blurb */}
          <section id="pricing">
            <div className="mx-auto max-w-7xl px-4 py-14">
              <h2 className="text-2xl md:text-3xl font-bold">Clear, Incident‑Based Pricing</h2>
              <p className="mt-2 text-slate-700 max-w-3xl">
                Pay only when you need help. No contracts required. Final price depends on complexity and time. You’ll receive an estimate before we connect.
              </p>
              <div className="mt-8 grid md:grid-cols-3 gap-6">
                {[
                  { name: "Emergency Triage", price: "from $99", bullets: ["Secure remote connection","Initial diagnosis & stabilization","Written next steps"], checkout: "REPLACE_WITH_STRIPE_CHECKOUT_LINK_TRIAGE" },
                  { name: "Remediation", price: "from $199", bullets: ["Email/Outlook & M365 fixes","Network/Printer/PC troubleshooting","User access & login repairs"], checkout: "REPLACE_WITH_STRIPE_CHECKOUT_LINK_REMEDIATION" },
                  { name: "Security Incident", price: "custom", bullets: ["Compromise containment","Malware cleanup & password resets","Post‑incident hardening"], checkout: null },
                ].map((p) => (
                  <div key={p.name} className="rounded-2xl border border-slate-200 p-6 bg-white shadow-sm">
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <div className="mt-2 text-3xl font-extrabold">{p.price}</div>
                    <ul className="mt-4 space-y-2 text-sm text-slate-700">
                      {p.bullets.map((b) => (<li key={b}>• {b}</li>))}
                    </ul>
                    <div className="mt-5 flex flex-col gap-2">
                      {p.checkout ? (
                        <>
                          <p className="text-xs text-slate-500">
                            By clicking Pay Now you acknowledge our emergency support is best‑effort. Once remote work begins, fees are non‑refundable. If we cannot connect or deliver any service, you will receive a full refund. See <a href="/terms#refund" className="text-sky-700 underline">Refund Policy</a>.
                          </p>
                          <a href={p.checkout} className="inline-flex items-center rounded-2xl bg-sky-600 px-5 py-3 text-white font-semibold shadow-sm hover:bg-sky-700" target="_blank" rel="noopener noreferrer">Pay Now (Stripe)</a>
                        </>
                      ) : (
                        <a href="#contact" className="inline-flex items-center rounded-2xl px-5 py-3 border border-slate-300 hover:bg-slate-50">Request Quote</a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">Payments are processed securely by Stripe. Apple Pay, Google Pay, major cards, and ACH may be available depending on your device and bank.</p>
              <p className="text-xs text-slate-500">Note: Availability varies by queue; we do not claim round‑the‑clock coverage.</p>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq">
            <div className="mx-auto max-w-7xl px-4 py-14">
              <h2 className="text-2xl md:text-3xl font-bold">FAQ</h2>
              <div className="mt-8 space-y-6">
                {faqs.map((item) => (
                  <details key={item.q} className="rounded-2xl border border-slate-200 p-5 bg-white shadow-sm">
                    <summary className="font-semibold cursor-pointer">{item.q}</summary>
                    <p className="mt-2 text-sm text-slate-700">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="bg-slate-50 border-t border-slate-100">
            <div className="mx-auto max-w-7xl px-4 py-14">
              <h2 className="text-2xl md:text-3xl font-bold">Get Emergency IT Help</h2>
              <p className="mt-2 text-slate-700 max-w-3xl">
                The fastest way to reach us is the form below or email {" "}
                <a className="text-sky-700 underline" href="mailto:info@siscoit.net">info@siscoit.net</a>.
                Share a short description of the issue, and we’ll confirm availability and next steps.
              </p>
              <form
                name="emergency-it-support"
                method="POST"
                data-netlify="true"
                netlify-honeypot="bot-field"
                className="mt-8 grid md:grid-cols-2 gap-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm"
              >
                <input type="hidden" name="form-name" value="emergency-it-support" />
                <p className="hidden"><label>Don’t fill this out if you’re human: <input name="bot-field" /></label></p>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Your Name</label>
                  <input className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-200" name="name" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Work Email</label>
                  <input type="email" className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-200" name="email" required />
                </div>
                <div className="flex flex-col gap-2 md:col-span-2">
                  <label className="text-sm font-medium">What’s Broken?</label>
                  <textarea className="rounded-xl border border-slate-300 px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-sky-200" name="issue" placeholder="Example: Outlook won’t send email; error 0x800CCC0E" required />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Company (optional)</label>
                  <input className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-200" name="company" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium">Phone (optional)</label>
                  <input className="rounded-xl border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-200" name="phone" />
                </div>
                <div className="md:col-span-2 flex items-center justify-between">
                  <div className="text-xs text-slate-500">By submitting, you agree we may contact you regarding this issue. No spam.</div>
                  <button type="submit" className="rounded-2xl bg-sky-600 px-5 py-3 text-white font-semibold shadow-sm hover:bg-sky-700">Request Help Now</button>
                </div>
              </form>
            </div>
          </section>

          {/* Footer */}
          <footer className="border-t border-slate-100">
            <div className="mx-auto max-w-7xl px-4 py-10 text-sm text-slate-600">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-xl bg-sky-600 text-white font-bold flex items-center justify-center">SI</div>
                  <div>
                    <div className="font-semibold">Sisco IT Solutions</div>
                    <div className="text-xs">Remote emergency IT support across the U.S.</div>
                  </div>
                </div>
                <div className="text-xs flex gap-4">
                  <a href="/terms" className="underline text-sky-700">Terms of Service</a>
                  <a href="/privacy" className="underline text-sky-700">Privacy Policy</a>
                  <a href="/sitemap.xml" className="underline text-sky-700">Sitemap</a>
                </div>
              </div>
              <div className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} Sisco IT Solutions. All rights reserved.</div>
            </div>
          </footer>
        </>
      )}
    </main>
  );
}
