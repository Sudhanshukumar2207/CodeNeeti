import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  FiArrowRight, FiCheck, FiChevronDown, FiShare2, FiTarget, FiSearch, FiMousePointer,
  FiThumbsUp, FiUsers, FiFeather, FiEdit3, FiGlobe, FiSmartphone, FiCode, FiBriefcase,
  FiSettings, FiCpu, FiLayers, FiBookOpen, FiCompass, FiTrendingUp, FiMonitor,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { Reveal, SectionHead, PageHero, CtaBand } from "../components/ui";

export const SERVICE_CATEGORIES = [
  {
    id: "development",
    icon: <FiCode />,
    eyebrow: "Development & Technology",
    title: <>Technology that runs your <span className="grad-text">business smarter</span></>,
    short: "Development & Tech",
    desc: "Websites, apps, custom software and automation, built on a modern tech stack so your business can work faster, serve customers better and scale without limits.",
    outcomes: [
      "Fast, secure & mobile-friendly products",
      "Less manual work through automation",
      "Scalable systems built for growth",
      "Ongoing support after launch",
    ],
    services: [
      { icon: <FiGlobe />,      title: "Website Development",  desc: "Business websites, e-commerce stores and web apps that are fast and SEO-ready." },
      { icon: <FiSmartphone />, title: "App Development",      desc: "Android & iOS apps with smooth, reliable user experiences." },
      { icon: <FiMonitor />,    title: "Software Development", desc: "Custom software, CRMs, dashboards and portals built around your workflow." },
      { icon: <FiBriefcase />,  title: "HRMS",                 desc: "Attendance, payroll, leave and employee management in one simple system." },
      { icon: <FiSettings />,   title: "Business Automation",  desc: "Automate repetitive tasks, reports and follow-ups to save hours every week." },
      { icon: <FaWhatsapp />,   title: "WhatsApp Automation",  desc: "WhatsApp API, chatbots, broadcasts and auto-replies for sales and support." },
      { icon: <FiCpu />,        title: "AI Automation",        desc: "AI chatbots and smart workflows that handle queries and tasks 24/7." },
      { icon: <FiLayers />,     title: "Custom Tech Solutions", desc: "Have a unique problem? We design and build the right technology solution for it." },
    ],
  },
  {
    id: "marketing",
    icon: <FiTrendingUp />,
    eyebrow: "Marketing Services",
    title: <>Digital marketing that brings <span className="grad-text">real growth</span></>,
    short: "Marketing",
    desc: "From social media to paid ads and SEO, we run every part of your digital marketing with one goal: more visibility, more leads and more sales for your business.",
    outcomes: [
      "More qualified leads & enquiries",
      "Higher Google rankings & organic traffic",
      "Better ROI on every rupee of ad spend",
      "A strong, consistent brand online",
    ],
    services: [
      { icon: <FiShare2 />,       title: "Social Media Marketing", desc: "Content, posting and community management on Instagram, Facebook, LinkedIn and YouTube." },
      { icon: <FiTarget />,       title: "Performance Marketing",  desc: "Data-driven campaigns tracked and optimised for leads, sales and ROI." },
      { icon: <FiSearch />,       title: "SEO",                    desc: "On-page, technical and local SEO to rank higher on Google and grow organic traffic." },
      { icon: <FiMousePointer />, title: "Google Ads",             desc: "Search, Display and YouTube ads that reach customers exactly when they search." },
      { icon: <FiThumbsUp />,     title: "Meta Ads",               desc: "Facebook & Instagram ads with sharp targeting, creatives and retargeting." },
      { icon: <FiUsers />,        title: "Lead Generation",        desc: "Funnels, landing pages and campaigns that fill your pipeline with genuine leads." },
      { icon: <FiFeather />,      title: "Branding",               desc: "Logo, brand identity and messaging that make your business memorable." },
      { icon: <FiEdit3 />,        title: "Content Marketing",      desc: "Blogs, reels, creatives and copy that educate, engage and convert." },
    ],
  },
  {
    id: "training",
    icon: <FiBookOpen />,
    eyebrow: "Training & Consultation",
    title: <>Skills and guidance to <span className="grad-text">move ahead</span></>,
    short: "Training & Consulting",
    desc: "Hands-on tech training for students and expert IT consultation for businesses, so both people and companies are ready for what's next.",
    outcomes: [
      "Project-based, job-ready training",
      "Learn from working professionals",
      "Right tech stack & roadmap for your product",
      "Honest advice, no unnecessary spend",
    ],
    services: [
      { icon: <FiBookOpen />, title: "Tech Training",   desc: "Practical courses from fundamentals to job-ready skills, with real projects." },
      { icon: <FiCompass />,  title: "IT Consultation", desc: "Plan, build and scale your digital product with the right technology choices." },
    ],
  },
];

const STEPS = [
  { title: "Free Consultation", desc: "We understand your business, goals and budget." },
  { title: "Strategy & Plan",   desc: "A clear plan, timeline and quote, with no hidden costs." },
  { title: "Execution",         desc: "Our team designs, builds or runs your campaigns." },
  { title: "Review & Report",   desc: "Regular updates, reports and your feedback built in." },
  { title: "Grow & Support",    desc: "Ongoing optimisation and support as you grow." },
];

const FAQS = [
  { q: "Do you work with small businesses and startups?", a: "Yes. Most of our clients are small and growing businesses. We plan every project and campaign around your budget and goals." },
  { q: "Can I take marketing and development together?",  a: "Absolutely. Many clients get their website or app built and then grow it with SEO, ads and social media, all managed by one team." },
  { q: "How much do your services cost?",                  a: "Pricing depends on the scope of work. Share your requirement and we'll send you a clear, no-obligation quote, usually within 24 hours." },
  { q: "Do you provide support after the project?",        a: "Yes. We offer ongoing maintenance, updates and monthly marketing management so your growth doesn't stop after launch." },
];

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function Services() {
  const { hash } = useLocation();
  const [openFaq, setOpenFaq] = useState(0);

  // Support links like /services#marketing coming from other pages
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => scrollToId(hash.slice(1)), 120);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <>
      <Helmet>
        <title>Our Services | Digital Marketing, Web & App Development | CodeNeeti</title>
        <meta
          name="description"
          content="CodeNeeti offers Social Media Marketing, SEO, Google & Meta Ads, Lead Generation, Branding, Website & App Development, Software, HRMS, Business & WhatsApp Automation and Tech Training."
        />
        <link rel="canonical" href="https://codeneeti.com/services" />
      </Helmet>

      <PageHero
        crumb="Services"
        eyebrow="What we do"
        title={<>Everything your business needs to <span className="grad-text">grow online</span></>}
        desc="Marketing, development, automation and training, all under one roof, handled by one dedicated team."
      />

      {/* Category overview */}
      <section className="section-tight svc-overview-wrap">
        <div className="container">
          <div className="svc-overview">
            {SERVICE_CATEGORIES.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.08}>
                <a
                  href={`#${c.id}`}
                  className="card card-hover svc-overview-card"
                  onClick={(e) => { e.preventDefault(); scrollToId(c.id); }}
                >
                  <div className="icon-tile">{c.icon}</div>
                  <span className="svc-overview-count">{String(c.services.length).padStart(2, "0")} services</span>
                  <h2 className="h3">{c.eyebrow}</h2>
                  <p>{c.services.map((s) => s.title).slice(0, 4).join(" · ")}{c.services.length > 4 ? " & more" : ""}</p>
                  <span className="link-arrow">Explore <FiArrowRight /></span>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Category sections */}
      {SERVICE_CATEGORIES.map((c, idx) => (
        <section key={c.id} id={c.id} className={`section svc-section ${idx % 2 === 0 ? "section-alt" : ""}`}>
          <div className="container svc-layout">
            <Reveal className="svc-intro">
              <div className="eyebrow">{c.eyebrow}</div>
              <h2 className="h2">{c.title}</h2>
              <p className="lead">{c.desc}</p>
              <ul className="svc-outcomes">
                {c.outcomes.map((o) => (
                  <li key={o}><span className="svc-tick"><FiCheck /></span>{o}</li>
                ))}
              </ul>
              <div className="svc-actions">
                <Link to="/contact" className="btn btn-primary">
                  Get a free quote <FiArrowRight />
                </Link>
                <a
                  href={`https://wa.me/919661542794?text=${encodeURIComponent(`Hi CodeNeeti, I'm interested in your ${c.eyebrow}.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  <FaWhatsapp size={18} /> WhatsApp
                </a>
              </div>
            </Reveal>

            <div className="svc-grid">
              {c.services.map((s, i) => (
                <Reveal key={s.title} delay={(i % 2) * 0.08} className="card card-hover svc-item">
                  <div className="icon-tile">{s.icon}</div>
                  <h3 className="h3">{s.title}</h3>
                  <p>{s.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* Process */}
      <section className="section">
        <div className="container">
          <SectionHead
            center
            eyebrow="How it works"
            title={<>From first call to <span className="grad-text">results</span></>}
            desc="A simple, transparent process for every service we offer."
          />
          <div className="steps">
            {STEPS.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="step">
                <span className="step-num">0{i + 1}</span>
                <h3 className="h3">{s.title}</h3>
                <p className="muted">{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <SectionHead
            center
            eyebrow="FAQ"
            title={<>Questions we often <span className="grad-text">get</span></>}
          />
          <div className="faq">
            {FAQS.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={f.q} delay={i * 0.05} className={`faq-item ${open ? "open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : i)}
                  >
                    <span>{f.q}</span>
                    <FiChevronDown className="faq-icon" />
                  </button>
                  <div className="faq-a" hidden={!open}>
                    <p>{f.a}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        title={<>Not sure which service <span className="grad-text">you need?</span></>}
        desc="Tell us about your business. We'll suggest the right mix of marketing and technology, free of cost."
      />
    </>
  );
}
