import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Projects", "Experience", "Contact"];

const PROJECTS = [
  {
    title: "ShopZen",
    desc: "A full-stack e-commerce platform with real-time inventory, Stripe payments, and an admin dashboard. Handles 10k+ concurrent users.",
    tags: ["React", "Node.js", "MongoDB", "Stripe", "Express"],
    icon: "🛒",
    color: "#00f5c4",
    live: "https://e-commerce-1-33qv.onrender.com/",
    github: "https://github.com/aryanthegr8/ShopZen",
  },

  {
    title: "Campus Eats",
    desc: "Project management SaaS with drag-and-drop Kanban boards, team collaboration, time tracking, and Slack integration.",
    tags: ["Node.js", "MongoDB", "React", "WebSockets", "Tailwind"],
    icon: "📋",
    color: "#7c6aff",
    live: "#",
    github: "https://github.com/aryanthegr8/Campus-Eats",
  },
  {
    title: "QuickEats",
    desc: "Real-time messaging app with end-to-end encryption, media sharing, voice messages, and multi-device sync.",
    tags: ["React Native", "Socket.io", "Firebase", "Express", "AWS S3"],
    icon: "💬",
    color: "#ff6b6b",
    live: "#",
    github:
      "https://github.com/aryanthegr8/QuickBite-Food_Ordering_Application",
  },
  {
    title: "IntelliNotes",
    desc: "AI-powered analytics dashboard that processes CSV/JSON data and generates visual insights, forecasts, and business reports.",
    tags: ["Python", "FastAPI", "React", "OpenAI", "D3.js"],
    icon: "🤖",
    color: "#ffa94d",
    live: "#",
    github: "https://github.com/aryanthegr8/IntelliNotes",
  },
  {
    title: "SpendWise - Expense Tracker Application",
    desc: "Headless CMS with drag-and-drop page builder, multi-tenant support, SEO tools, and CDN-backed media management.",
    tags: ["TypeScript", "GraphQL", "Docker", "Kubernetes", "MySQL"],
    icon: "☁️",
    color: "#51cf66",
    live: "https://expense-tracker-app-ywyb.onrender.com/",
    github:
      "https://github.com/aryanthegr8/SpendWise-Expense_Tracker_Application",
  },

  // {
  //   title: "DevMetrics",
  //   desc: "GitHub activity tracker and developer productivity tool with heatmaps, commit analytics, and team leaderboards.",
  //   tags: ["Vue.js", "Django", "Celery", "Chart.js", "GitHub API"],
  //   icon: "📊",
  //   color: "#00b4d8",
  //   live: "#",
  //   github: "#",
  // },
];

const EXPERIENCE = [
  {
    role: "Full Stack Developer",
    company: "Eduplanet",
    period: "Dec 2025 – Present",
    points: [
      "Architected microservices infrastructure serving 500k+ daily active users",
      "Led a team of 6 engineers, introducing CI/CD pipelines that cut deploy time by 70%",
      "Rebuilt legacy monolith into containerized services, improving uptime to 99.98%",
    ],
    color: "#00f5c4",
  },
  {
    role: "Full Stack Developer Intern",
    company: "Internshala",
    period: "July 2025 – Dec 2025",
    points: [
      "Delivered 20+ client projects from ideation to deployment across diverse industries",
      "Integrated payment gateways, analytics, and third-party APIs for SaaS products",
      "Reduced average page load time by 45% through caching and code-splitting strategies",
    ],
    color: "#7c6aff",
  },
  // {
  //   role: "Frontend Developer",
  //   company: "StartupHub Inc.",
  //   period: "2018 – 2020",
  //   points: [
  //     "Built responsive React SPAs with accessible UI components used by 80k users",
  //     "Collaborated with UX designers to implement pixel-perfect interfaces",
  //     "Maintained component library adopted across 4 internal products",
  //   ],
  //   color: "#ffa94d",
  // },
];

const SKILLS = [
  {
    cat: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Vue.js", "Tailwind CSS"],
  },
  {
    cat: "Backend",
    items: ["Node.js", "Python", "Express", "FastAPI", "GraphQL"],
  },
  {
    cat: "Databases",
    items: ["PostgreSQL", "MongoDB", "Redis", "MySQL", "Firebase"],
  },
  { cat: "DevOps", items: ["Docker", "Kubernetes", "AWS", "CI/CD", "Nginx"] },
];

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setInView(true);
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

function Navbar({ active, setActive }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(5,5,14,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.3s ease",
        padding: "0 clamp(1rem, 5vw, 4rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        height: 64,
      }}
    >
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 20,
          fontWeight: 700,
          color: "#00f5c4",
          letterSpacing: "-0.5px",
        }}
      >
        &lt;Dev/&gt;
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {NAV_LINKS.map((l) => (
          <button
            key={l}
            onClick={() => {
              setActive(l);
              document
                .getElementById(l.toLowerCase())
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: active === l ? "#00f5c4" : "rgba(255,255,255,0.6)",
              fontFamily: "'Space Mono', monospace",
              fontSize: 13,
              padding: "6px 12px",
              borderRadius: 6,
              borderBottom:
                active === l ? "1px solid #00f5c4" : "1px solid transparent",
              transition: "all 0.2s",
            }}
          >
            {l}
          </button>
        ))}
      </div>
    </nav>
  );
}

function Hero({ setActive }) {
  const [typed, setTyped] = useState("");
  const words = [
    "Full Stack Developer",
    "React Specialist",
    "API Architect",
    "UI/UX Craftsman",
  ];
  const [wi, setWi] = useState(0);
  const [ci, setCi] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[wi];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          if (ci < word.length) {
            setTyped(word.slice(0, ci + 1));
            setCi(ci + 1);
          } else {
            setTimeout(() => setDeleting(true), 1500);
          }
        } else {
          if (ci > 0) {
            setTyped(word.slice(0, ci - 1));
            setCi(ci - 1);
          } else {
            setDeleting(false);
            setWi((wi + 1) % words.length);
          }
        }
      },
      deleting ? 50 : 90,
    );
    return () => clearTimeout(timeout);
  }, [typed, ci, deleting, wi]);

  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        textAlign: "center",
        padding: "80px clamp(1rem,5vw,4rem) 2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* BG grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(0,245,196,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,196,0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Glow orbs */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0,245,196,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "5%",
          width: 500,
          height: 500,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,106,255,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ position: "relative", zIndex: 1, maxWidth: 760 }}>
        <div
          style={{
            display: "inline-block",
            background: "rgba(0,245,196,0.1)",
            border: "1px solid rgba(0,245,196,0.25)",
            borderRadius: 100,
            padding: "6px 18px",
            marginBottom: 28,
          }}
        >
          <span
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              color: "#00f5c4",
            }}
          >
            👋 Available for freelance & remote work
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(2.4rem, 7vw, 5.2rem)",
            fontWeight: 800,
            lineHeight: 1.08,
            margin: "0 0 20px",
            background:
              "linear-gradient(135deg, #ffffff 0%, rgba(255,255,255,0.7) 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Hi, I'm{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #00f5c4, #7c6aff)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Aryan Mathur
          </span>
        </h1>
        <div
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
            color: "#00f5c4",
            marginBottom: 28,
            minHeight: 36,
          }}
        >
          {typed}
          <span style={{ animation: "blink 1s infinite" }}>|</span>
        </div>
        <p
          style={{
            fontSize: "clamp(1rem, 2vw, 1.15rem)",
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.8,
            marginBottom: 40,
            maxWidth: 580,
            margin: "0 auto 40px",
          }}
        >
          I craft scalable web applications from pixel-perfect UIs to robust
          backends. 1+ years turning complex problems into elegant digital
          solutions.
        </p>
        <div
          style={{
            display: "flex",
            gap: 16,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => {
              setActive("Projects");
              document
                .getElementById("projects")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              background: "#00f5c4",
              color: "#05050e",
              border: "none",
              borderRadius: 10,
              padding: "14px 32px",
              fontFamily: "'Space Mono', monospace",
              fontSize: 14,
              fontWeight: 700,
              cursor: "pointer",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 30px rgba(0,245,196,0.35)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            View My Work →
          </button>
          <button
            onClick={() => {
              setActive("Contact");
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            style={{
              background: "transparent",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.2)",
              borderRadius: 10,
              padding: "14px 32px",
              fontFamily: "'Space Mono', monospace",
              fontSize: 14,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = "#00f5c4";
              e.target.style.color = "#00f5c4";
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "rgba(255,255,255,0.2)";
              e.target.style.color = "#fff";
            }}
          >
            Let's Talk
          </button>
        </div>
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
            marginTop: 64,
          }}
        >
          {[
            ["1+", "Years Exp."],
            ["10+", "Projects Done"],
            ["12+", "Happy Clients"],
            ["99%", "Satisfaction"],
          ].map(([n, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
                  fontWeight: 800,
                  color: "#00f5c4",
                }}
              >
                {n}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "'Space Mono', monospace",
                  textTransform: "uppercase",
                  letterSpacing: 1,
                }}
              >
                {l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const [ref, inView] = useInView();
  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "100px clamp(1rem,5vw,4rem)",
        maxWidth: 1100,
        margin: "0 auto",
      }}
    >
      <SectionLabel label="About Me" />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 60,
          alignItems: "center",
          opacity: inView ? 1 : 0,
          transform: inView ? "translateY(0)" : "translateY(40px)",
          transition: "all 0.7s ease",
        }}
      >
        <div>
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
              background: "linear-gradient(135deg, #00f5c4 0%, #7c6aff 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 80,
              margin: "0 auto 32px",
              boxShadow: "0 20px 60px rgba(0,245,196,0.2)",
            }}
          >
            👨‍💻
          </div>
        </div>
        <div>
          <h2
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 800,
              color: "#fff",
              marginBottom: 20,
            }}
          >
            Crafting the web,{" "}
            <span style={{ color: "#00f5c4" }}>one line at a time.</span>
          </h2>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.85,
              marginBottom: 24,
              fontSize: 15,
            }}
          >
            I'm a full-stack developer based in Noida, Uttar Pradesh with a
            passion for building products that matter. I specialize in the
            JavaScript ecosystem — from React frontends to Node.js backends —
            and love architecting systems that are fast, scalable, and
            delightful to use.
          </p>
          <p
            style={{
              color: "rgba(255,255,255,0.6)",
              lineHeight: 1.85,
              marginBottom: 36,
              fontSize: 15,
            }}
          >
            When I'm not coding, I'm contributing to open source, writing
            technical articles, or mentoring junior developers. I believe great
            software is built by people who care deeply about craft.
          </p>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}
          >
            {SKILLS.map(({ cat, items }) => (
              <div
                key={cat}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: "14px 16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 11,
                    color: "#00f5c4",
                    marginBottom: 10,
                    textTransform: "uppercase",
                    letterSpacing: 1,
                  }}
                >
                  {cat}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {items.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontSize: 12,
                        color: "rgba(255,255,255,0.7)",
                        background: "rgba(255,255,255,0.06)",
                        borderRadius: 6,
                        padding: "3px 8px",
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(null);
  return (
    <section
      id="projects"
      style={{
        padding: "100px clamp(1rem,5vw,4rem)",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <SectionLabel label="Projects" />
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
            gap: 24,
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(40px)",
            transition: "all 0.7s ease",
          }}
        >
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                background:
                  hovered === i
                    ? "rgba(255,255,255,0.06)"
                    : "rgba(255,255,255,0.03)",
                border: `1px solid ${hovered === i ? p.color + "55" : "rgba(255,255,255,0.08)"}`,
                borderRadius: 16,
                padding: 28,
                cursor: "pointer",
                transition: "all 0.3s ease",
                transform: hovered === i ? "translateY(-6px)" : "none",
                boxShadow: hovered === i ? `0 20px 50px ${p.color}15` : "none",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <div style={{ fontSize: 40 }}>{p.icon}</div>
                <div style={{ display: "flex", gap: 10 }}>
                  <a
                    href={p.github}
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      textDecoration: "none",
                      fontSize: 20,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = "#fff")}
                    onMouseLeave={(e) =>
                      (e.target.style.color = "rgba(255,255,255,0.4)")
                    }
                  >
                    ⌥
                  </a>
                  <a
                    href={p.live}
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      textDecoration: "none",
                      fontSize: 20,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.target.style.color = p.color)}
                    onMouseLeave={(e) =>
                      (e.target.style.color = "rgba(255,255,255,0.4)")
                    }
                  >
                    ↗
                  </a>
                </div>
              </div>
              <h3
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1.2rem",
                  fontWeight: 700,
                  color: "#fff",
                  marginBottom: 10,
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  fontSize: 14,
                  lineHeight: 1.7,
                  marginBottom: 18,
                }}
              >
                {p.desc}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {p.tags.map((t) => (
                  <span
                    key={t}
                    style={{
                      fontSize: 12,
                      fontFamily: "'Space Mono', monospace",
                      color: p.color,
                      background: p.color + "15",
                      border: `1px solid ${p.color}30`,
                      borderRadius: 6,
                      padding: "3px 10px",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const [ref, inView] = useInView();
  const [activeExp, setActiveExp] = useState(0);
  return (
    <section
      id="experience"
      style={{
        padding: "100px clamp(1rem,5vw,4rem)",
        maxWidth: 900,
        margin: "0 auto",
      }}
    >
      <SectionLabel label="Experience" />
      <div
        ref={ref}
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? "none" : "translateY(40px)",
          transition: "all 0.7s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: 0,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            marginBottom: 40,
            overflowX: "auto",
          }}
        >
          {EXPERIENCE.map((e, i) => (
            <button
              key={i}
              onClick={() => setActiveExp(i)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                padding: "14px 24px",
                fontFamily: "'Space Mono', monospace",
                fontSize: 13,
                color: activeExp === i ? e.color : "rgba(255,255,255,0.4)",
                borderBottom:
                  activeExp === i
                    ? `2px solid ${e.color}`
                    : "2px solid transparent",
                whiteSpace: "nowrap",
                transition: "all 0.2s",
              }}
            >
              {e.company}
            </button>
          ))}
        </div>
        {EXPERIENCE.map(
          (e, i) =>
            i === activeExp && (
              <div key={i}>
                <div style={{ marginBottom: 24 }}>
                  <h3
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "1.5rem",
                      fontWeight: 700,
                      color: "#fff",
                      marginBottom: 6,
                    }}
                  >
                    {e.role}
                  </h3>
                  <div
                    style={{ display: "flex", gap: 16, alignItems: "center" }}
                  >
                    <span
                      style={{
                        color: e.color,
                        fontFamily: "'Space Mono', monospace",
                        fontSize: 13,
                      }}
                    >
                      {e.company}
                    </span>
                    <span
                      style={{
                        color: "rgba(255,255,255,0.3)",
                        fontSize: 12,
                        fontFamily: "'Space Mono', monospace",
                      }}
                    >
                      {e.period}
                    </span>
                  </div>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                  {e.points.map((pt, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        gap: 16,
                        marginBottom: 18,
                        color: "rgba(255,255,255,0.65)",
                        fontSize: 15,
                        lineHeight: 1.7,
                      }}
                    >
                      <span
                        style={{ color: e.color, flexShrink: 0, marginTop: 4 }}
                      >
                        ▸
                      </span>
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            ),
        )}
        <div
          style={{
            marginTop: 60,
            padding: 32,
            background: "rgba(0,245,196,0.05)",
            border: "1px solid rgba(0,245,196,0.15)",
            borderRadius: 16,
          }}
        >
          <div
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: 12,
              color: "#00f5c4",
              marginBottom: 12,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Education
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                B.Tech. Computer Science
              </div>
              <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14 }}>
                Noida Institute of Engg. & Tech., Noida
              </div>
            </div>
            <div
              style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: 13,
                color: "rgba(255,255,255,0.4)",
              }}
            >
              2021 – 2025
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, inView] = useInView();
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState(null); // null | "sending" | "sent"

  const handle = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1800);
  };

  const inp = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    padding: "14px 18px",
    color: "#fff",
    fontFamily: "'Space Mono', monospace",
    fontSize: 14,
    width: "100%",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <section
      id="contact"
      style={{
        padding: "100px clamp(1rem,5vw,4rem)",
        background: "rgba(255,255,255,0.015)",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <SectionLabel label="Get In Touch" />
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 60,
            opacity: inView ? 1 : 0,
            transform: inView ? "none" : "translateY(40px)",
            transition: "all 0.7s ease",
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(1.8rem, 4vw, 2.4rem)",
                fontWeight: 800,
                color: "#fff",
                marginBottom: 16,
              }}
            >
              Let's build something{" "}
              <span style={{ color: "#00f5c4" }}>great together.</span>
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.8,
                marginBottom: 40,
                fontSize: 15,
              }}
            >
              Whether you need a stunning website, a complex web app, or just
              want to discuss a project — I'm here and ready to help. Response
              guaranteed within 24 hours.
            </p>
            {[
              { icon: "📧", label: "Email", val: "er.aryanmathur19@gmail.com" },
              { icon: "📱", label: "Phone", val: "+91 7869100215" },
              {
                icon: "📍",
                label: "Location",
                val: "Noida, Uttar Pradesh",
              },
            ].map(({ icon, label, val }) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  gap: 16,
                  marginBottom: 22,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: "rgba(0,245,196,0.1)",
                    border: "1px solid rgba(0,245,196,0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {icon}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 11,
                      fontFamily: "'Space Mono', monospace",
                      color: "#00f5c4",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      marginBottom: 3,
                    }}
                  >
                    {label}
                  </div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>
                    {val}
                  </div>
                </div>
              </div>
            ))}
            <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
              {["GitHub", "LinkedIn", "Twitter"].map((s) => (
                <a
                  key={s}
                  href="#"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8,
                    padding: "8px 16px",
                    color: "rgba(255,255,255,0.6)",
                    fontSize: 13,
                    fontFamily: "'Space Mono', monospace",
                    textDecoration: "none",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = "#00f5c4";
                    e.target.style.borderColor = "rgba(0,245,196,0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = "rgba(255,255,255,0.6)";
                    e.target.style.borderColor = "rgba(255,255,255,0.1)";
                  }}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 20,
              padding: "36px 32px",
            }}
          >
            {status === "sent" ? (
              <div style={{ textAlign: "center", padding: "40px 0" }}>
                <div style={{ fontSize: 60, marginBottom: 20 }}>✅</div>
                <h3
                  style={{
                    fontFamily: "'Syne', sans-serif",
                    color: "#00f5c4",
                    fontSize: "1.4rem",
                    marginBottom: 12,
                  }}
                >
                  Message Sent!
                </h3>
                <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15 }}>
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setStatus(null);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  style={{
                    marginTop: 24,
                    background: "none",
                    border: "1px solid rgba(0,245,196,0.3)",
                    color: "#00f5c4",
                    borderRadius: 8,
                    padding: "10px 24px",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  Send Another
                </button>
              </div>
            ) : (
              <div onSubmit={submit}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "rgba(255,255,255,0.4)",
                        fontFamily: "'Space Mono', monospace",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        marginBottom: 8,
                      }}
                    >
                      Name *
                    </label>
                    <input
                      value={form.name}
                      onChange={(e) => handle("name", e.target.value)}
                      placeholder="Alex Chen"
                      style={inp}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "rgba(0,245,196,0.4)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                      }
                    />
                  </div>
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "rgba(255,255,255,0.4)",
                        fontFamily: "'Space Mono', monospace",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                        marginBottom: 8,
                      }}
                    >
                      Email *
                    </label>
                    <input
                      value={form.email}
                      onChange={(e) => handle("email", e.target.value)}
                      placeholder="your@email.com"
                      style={inp}
                      onFocus={(e) =>
                        (e.target.style.borderColor = "rgba(0,245,196,0.4)")
                      }
                      onBlur={(e) =>
                        (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                      }
                    />
                  </div>
                </div>
                <div style={{ marginBottom: 14 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "'Space Mono', monospace",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      marginBottom: 8,
                    }}
                  >
                    Subject
                  </label>
                  <input
                    value={form.subject}
                    onChange={(e) => handle("subject", e.target.value)}
                    placeholder="Project discussion, freelance inquiry..."
                    style={inp}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "rgba(0,245,196,0.4)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                    }
                  />
                </div>
                <div style={{ marginBottom: 24 }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 11,
                      color: "rgba(255,255,255,0.4)",
                      fontFamily: "'Space Mono', monospace",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      marginBottom: 8,
                    }}
                  >
                    Message *
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => handle("message", e.target.value)}
                    rows={5}
                    placeholder="Tell me about your project..."
                    style={{ ...inp, resize: "vertical", minHeight: 120 }}
                    onFocus={(e) =>
                      (e.target.style.borderColor = "rgba(0,245,196,0.4)")
                    }
                    onBlur={(e) =>
                      (e.target.style.borderColor = "rgba(255,255,255,0.1)")
                    }
                  />
                </div>
                <button
                  onClick={submit}
                  disabled={status === "sending"}
                  style={{
                    width: "100%",
                    background: "#00f5c4",
                    color: "#05050e",
                    border: "none",
                    borderRadius: 10,
                    padding: "15px",
                    fontFamily: "'Space Mono', monospace",
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: status === "sending" ? "wait" : "pointer",
                    transition: "all 0.2s",
                    opacity: status === "sending" ? 0.7 : 1,
                  }}
                  onMouseEnter={(e) => {
                    if (!status)
                      e.target.style.boxShadow =
                        "0 8px 30px rgba(0,245,196,0.4)";
                  }}
                  onMouseLeave={(e) => (e.target.style.boxShadow = "none")}
                >
                  {status === "sending" ? "Sending..." : "Send Message →"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionLabel({ label }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 16,
        marginBottom: 56,
      }}
    >
      <span
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 13,
          color: "#00f5c4",
        }}
      >
        {label}
      </span>
      <div
        style={{
          flex: 1,
          height: 1,
          background:
            "linear-gradient(90deg, rgba(0,245,196,0.3), transparent)",
        }}
      />
    </div>
  );
}

function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        padding: "40px 2rem",
        borderTop: "1px solid rgba(255,255,255,0.05)",
      }}
    >
      <div
        style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: 13,
          color: "rgba(255,255,255,0.25)",
        }}
      >
        Designed & Built by{" "}
        <span style={{ color: "#00f5c4" }}>Aryan Mathur</span> ·{" "}
        {new Date().getFullYear()} · All rights reserved
      </div>
    </footer>
  );
}

export default function Portfolio() {
  const [active, setActive] = useState("Home");

  useEffect(() => {
    const styleId = "portfolio-fonts";
    if (!document.getElementById(styleId)) {
      const link = document.createElement("link");
      link.id = styleId;
      link.rel = "stylesheet";
      link.href =
        "https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Space+Mono:wght@400;700&display=swap";
      document.head.appendChild(link);
    }
    const style = document.createElement("style");
    style.textContent = `
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      html { scroll-behavior: smooth; }
    `;
    document.head.appendChild(style);
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            if (id) setActive(id.charAt(0).toUpperCase() + id.slice(1));
          }
        });
      },
      { threshold: 0.3 },
    );
    NAV_LINKS.forEach((l) => {
      const el = document.getElementById(l.toLowerCase());
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div
      style={{
        background: "#05050e",
        minHeight: "100vh",
        color: "#fff",
        fontFamily: "'Space Mono', monospace",
      }}
    >
      <Navbar active={active} setActive={setActive} />
      <Hero setActive={setActive} />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
    </div>
  );
}
