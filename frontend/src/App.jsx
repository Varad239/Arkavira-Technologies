
import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Code2,
  BrainCircuit,
  Blocks,
  PanelsTopLeft,
  Cloud,
  Sun,
  Mail,
  MapPin,
  CheckCircle2
} from "lucide-react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000";

const services = [
  {
    icon: Code2,
    number: "01",
    title: "Web & App Development",
    description:
      "Fast, responsive websites and tailored applications designed around your users and business goals."
  },
  {
    icon: BrainCircuit,
    number: "02",
    title: "AI & Intelligent Solutions",
    description:
      "Practical AI integrations, automation and data-driven tools that make complex work simpler."
  },
  {
    icon: Blocks,
    number: "03",
    title: "Custom Software",
    description:
      "Purpose-built software, APIs and internal tools that fit the way your organisation works."
  },
  {
    icon: PanelsTopLeft,
    number: "04",
    title: "UI/UX & Digital Design",
    description:
      "Intuitive interfaces and thoughtful digital identities that make every interaction feel considered."
  },
  {
    icon: Cloud,
    number: "05",
    title: "Cloud & Integrations",
    description:
      "Deployment, third-party integrations and dependable foundations for products that need to scale."
  }
];

const steps = [
  ["01", "Discover", "We understand the challenge, your audience and what success should look like."],
  ["02", "Shape", "We define the right solution, priorities and a practical path forward."],
  ["03", "Build", "We design, develop and test with quality and usability in mind."],
  ["04", "Launch & grow", "We help you move forward with a foundation that can evolve over time."]
];

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Arkavira Technologies home">
      <img
        className="brand-logo"
        src="/arkavira-logo.jpeg"
        alt="Arkavira Technologies"
      />
      <span>
        ARKAVIRA
        <small>TECHNOLOGIES</small>
      </span>
    </a>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: ""
  });

  const [status, setStatus] = useState({
    type: "",
    message: ""
  });

  const [sending, setSending] = useState(false);

  const update = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  async function submitContact(event) {
    event.preventDefault();

    setSending(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Could not send your enquiry."
        );
      }

      setStatus({
        type: "success",
        message:
          "Thanks! Your enquiry has been sent. We'll get back to you soon."
      });

      setForm({
        name: "",
        email: "",
        service: "",
        message: ""
      });

    } catch (error) {
      setStatus({
        type: "error",
        message:
          error.message || "Something went wrong. Please try again."
      });

    } finally {
      setSending(false);
    }
  }

  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    ["Services", "#services"],
    ["About", "#about"],
    ["Our approach", "#approach"]
  ];

  return (
    <>
      {/* NAVBAR */}

      <header className="header">
        <Brand />

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          {navLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}

          <a
            className="nav-cta"
            href="#contact"
            onClick={closeMenu}
          >
            Let's talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero section" id="home">

          <div className="hero-copy">

            <div className="eyebrow">
              <i />
              TECHNOLOGY · CREATIVITY · EXECUTION
            </div>

            <h1>
              Ideas into <span>impact.</span>
              <br />
              Built for what's next.
            </h1>

            <p className="hero-text">
              We turn ambitious ideas into useful digital experiences —
              from modern websites and custom software to intelligent,
              AI-powered solutions.
            </p>

            <div className="hero-actions">

              <a className="button primary" href="#contact">
                Start a project
                <ArrowUpRight size={17} />
              </a>

              <a className="text-link" href="#services">
                Explore what we do
                <ArrowDown size={15} />
              </a>

            </div>

            <div className="hero-note">
              <i />
              A new-age technology studio
            </div>

          </div>

          <div className="hero-art" aria-label="Abstract sun artwork">

            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="sun-rays">
              {Array.from({ length: 12 }, (_, i) => (
                <i
                  key={i}
                  style={{ transform: `rotate(${i * 30}deg)` }}
                />
              ))}
            </div>

            <div className="sun-disc" />

            <div className="art-word">
              ARKAVIRA
              <small>ENGINEERING TOMORROW</small>
            </div>

          </div>

          <div className="scroll-cue">
            SCROLL TO EXPLORE
            <ArrowDown size={12} />
          </div>

        </section>

        {/* INTRODUCTION */}

        <section className="intro section">

          <div className="kicker">
            01 / THE BIG PICTURE
          </div>

          <div className="intro-content">

            <h2>
              Technology should do more than work.
              <br />
              <em>It should move you forward.</em>
            </h2>

            <p>
              At Arkavira Technologies, we bring strategy,
              design and engineering together to solve real
              problems. We focus on clear thinking, reliable
              execution and digital solutions that are ready to grow.
            </p>

          </div>

        </section>

        {/* SERVICES */}

        <section className="services section" id="services">

          <div className="section-heading">

            <div>
              <div className="kicker">
                02 / WHAT WE DO
              </div>

              <h2>
                Capabilities that
                <br />
                <em>create momentum.</em>
              </h2>
            </div>

            <p>
              Flexible technology services for founders,
              businesses and teams ready to build something meaningful.
            </p>

          </div>

          <div className="service-grid">

            {services.map(
              ({ icon: Icon, number, title, description }) => (
                <article className="service-card" key={number}>

                  <Icon className="service-icon" size={25} />

                  <span className="card-number">
                    {number}
                  </span>

                  <h3>{title}</h3>

                  <p>{description}</p>

                  <a
                    href="#contact"
                    onClick={() =>
                      setForm((current) => ({
                        ...current,
                        service: title
                      }))
                    }
                  >
                    Discuss a project
                    <ArrowUpRight size={14} />
                  </a>

                </article>
              )
            )}

            <article className="service-card feature-card">

              <Sun size={26} />

              <div className="kicker">
                HAVE A DIFFERENT CHALLENGE?
              </div>

              <h3>
                Let's figure it
                <br />
                out together.
              </h3>

              <a className="button outline" href="#contact">
                Tell us your idea
                <ArrowUpRight size={15} />
              </a>

            </article>

          </div>

        </section>

        {/* ABOUT */}

        <section className="about section" id="about">

          <div className="about-emblem">
            <Sun size={110} />
            <span>ARKAVIRA</span>
            <small>TECHNOLOGIES</small>
          </div>

          <div className="about-copy">

            <div className="kicker">
              03 / WHO WE ARE
            </div>

            <h2>
              Rooted in purpose.
              <br />
              <em>Driven by possibility.</em>
            </h2>

            <p>
              Arkavira takes its inspiration from the energy
              of the sun — a symbol of beginnings, clarity
              and forward motion. We bring that spirit to
              every challenge: start with curiosity, build
              with care, and keep improving.
            </p>

            <p>
              We believe good technology is human-centred,
              thoughtfully engineered and made to create
              lasting value.
            </p>

            <a className="text-link" href="#contact">
              Get to know us
              <ArrowUpRight size={15} />
            </a>

          </div>

        </section>

        {/* WORK PROCESS */}

        <section className="approach section" id="approach">

          <div className="kicker">
            04 / HOW WE WORK
          </div>

          <div className="approach-heading">

            <h2>
              From first thought
              <br />
              to <em>real-world result.</em>
            </h2>

            <p>
              A clear, collaborative process keeps the work
              focused and the outcome aligned with your goals.
            </p>

          </div>

          <div className="steps">

            {steps.map(([n, title, desc]) => (
              <article className="step" key={n}>

                <span>{n}</span>

                <h3>{title}</h3>

                <p>{desc}</p>

              </article>
            ))}

          </div>

        </section>

        {/* CONTACT */}

        <section className="contact section" id="contact">

          <div className="contact-copy">

            <div className="kicker">
              05 / START A CONVERSATION
            </div>

            <h2>
              Have an idea?
              <br />
              <em>Let's make it real.</em>
            </h2>

            <p>
              Tell us what you're thinking. A little context
              is all we need to start a meaningful conversation.
            </p>

            <div className="contact-detail">
              <Mail />

              <div>
                <small>EMAIL</small>
                <strong>Use the enquiry form</strong>
              </div>
            </div>

            <div className="contact-detail">
              <MapPin />

              <div>
                <small>BASED IN</small>
                <strong>India · Working everywhere</strong>
              </div>
            </div>

          </div>

          <form className="contact-form" onSubmit={submitContact}>

            <label>
              Your name

              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="How should we call you?"
                required
                minLength={2}
                maxLength={80}
              />
            </label>

            <label>
              Email address

              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@company.com"
                required
                maxLength={254}
              />
            </label>

            <label>
              What can we help with?

              <select
                name="service"
                value={form.service}
                onChange={update}
                required
              >
                <option value="">Choose a service</option>

                {services.map((s) => (
                  <option key={s.number}>
                    {s.title}
                  </option>
                ))}

                <option>Something else</option>

              </select>
            </label>

            <label>
              Tell us about your project

              <textarea
                name="message"
                rows="4"
                value={form.message}
                onChange={update}
                placeholder="A few details about your idea, goals or timeline..."
                required
                minLength={10}
                maxLength={5000}
              />
            </label>

            <button
              className="button primary submit"
              type="submit"
              disabled={sending}
            >
              {sending ? "Sending..." : "Send enquiry"}
              <ArrowUpRight size={17} />
            </button>

            {status.message && (
              <p
                className={`form-status ${status.type}`}
                role="status"
              >
                {status.type === "success" ? (
                  <CheckCircle2 size={16} />
                ) : null}

                {status.message}
              </p>
            )}

            <p className="form-footnote">
              Your details are used only to respond to this enquiry.
            </p>

          </form>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <Brand />

        <p>
          Ideas into impact. Built for what's next.
        </p>

        <div className="footer-bottom">

          <span>
            © {new Date().getFullYear()} Arkavira Technologies.
            All rights reserved.
          </span>

          <a href="#home">
            Back to top ↑
          </a>

        </div>

      </footer>

    </>
  );
}

export default App;
