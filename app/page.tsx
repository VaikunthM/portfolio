"use client";

import { useState, useEffect } from "react";

// ─── DATA ───────────────────────────────────────────────────────────────────

const PUBLICATIONS = [
    {
        title: "Optimizing Helmet Detection With Hybrid YOLO Pipelines: A Detailed Analysis",
        authors: "V Muthuraman, D Dharma, V Chandrasekaran, B Senthil Velan",
        venue: "CS & IT-CSCP 14 (24), 83–93",
        year: "2024",
        tags: ["computer-vision"],
        citations: 3,
    },
    {
        title: "An Ensemble MLP-RF Model For The Prediction Of DG-MOSFETs: Addressing Fabrication Process Variations",
        authors: "V Muthuraman, K Sehra, V Kumari, M Saxena",
        venue: "VLSI Design 2025 / IEEE",
        year: "2025",
        tags: ["machine-learning"],
        citations: 1,
    },
    {
        title: "KeystrokeNET: Deep Learning for Side-channel Attacks",
        authors: "V Muthuraman et al.",
        venue: "Preprint 2025",
        year: "2025",
        tags: ["deep-learning", "security"],
    },
    {
        title: "Data Mining for Construction Safety",
        authors: "V Muthuraman et al.",
        venue: "IEEE Preprint 2025",
        year: "2025",
        tags: ["data-mining", "nlp"],
    },
];

const EXPERIENCE = [
    {
        company: "Amazon Web Services",
        role: "Research Extern",
        date: "Jan 2026 – Present",
        location: "Amherst, MA",
        bullets: [
            "Researched multi-agent RL fine-tuning for LLMs in non-cooperative game-theoretic settings",
            "Implemented DPO and IPO post-training pipeline using DeepSeek-R1-7B and Qwen2.5-7B across 30+ games",
            "Designed AI vs. AI game-playing system generating 500+ preference-labeled examples, improving strategic performance by 38%",
        ],
    },
    {
        company: "UMass Amherst",
        role: "Graduate Researcher",
        date: "Oct 2025 – Jan 2026",
        location: "Amherst, MA",
        bullets: [
            "Improved sampling efficiency of replay buffers in reinforcement learning algorithms using statistical mathematics",
            "Implemented Successor Feature (SF) learning in grid-world and four-rooms environments",
            "Investigated four sampling strategies including a novel norm-based approach for SF convergence",
        ],
    },
    {
        company: "Widezo Pvt. Ltd.",
        role: "SDE Intern",
        date: "Aug 2024 – Nov 2024",
        location: "India",
        bullets: [
            "Built full-stack voice AI platform using LangChain, CrewAI and React with real-time voice recognition and RAG",
            "Enabled deployment of customizable voicebots across 5+ use cases including customer service and sales automation",
        ],
    },
    {
        company: "Indian Academy of Sciences",
        role: "Machine Learning Intern",
        date: "Jun 2024 – Aug 2024",
        location: "India",
        bullets: [
            "Generated semiconductor device data from scratch using Silvaco TCAD; built pipelines reducing processing time by 80%",
            "Fine-tuned ML architectures using TensorFlow, PyTorch, Scikit-learn, achieving 93% accuracy on device behavior prediction",
            "Published and presented 2 research papers in IEEE and Springer conferences",
        ],
    },
];

const SKILLS = {
    Languages: ["Python", "C/C++", "SQL", "Java", "JavaScript", "R"],
    "ML / AI": [
        "PyTorch",
        "TensorFlow",
        "Scikit-learn",
        "JAX",
        "OpenCV",
        "HuggingFace",
    ],
    "Tools & Frameworks": [
        "LangChain",
        "LangGraph",
        "FastAPI",
        "React",
        "Docker",
        "Git",
    ],
    "Research Areas": [
        "Deep Learning",
        "Computer Vision",
        "NLP",
        "Reinforcement Learning",
        "Data Mining",
    ],
};

const PUB_FILTERS = [
    "all",
    "computer-vision",
    "machine-learning",
    "deep-learning",
    "nlp",
    "data-mining",
];

// ─── COMPONENTS ─────────────────────────────────────────────────────────────

function ThemeToggle() {
    const [dark, setDark] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("theme");
        const isDark = saved === "dark";
        setDark(isDark);
        document.documentElement.classList.toggle("dark", isDark);
    }, []);

    const toggle = () => {
        const next = !dark;
        setDark(next);
        document.documentElement.classList.toggle("dark", next);
        localStorage.setItem("theme", next ? "dark" : "light");
    };

    return (
        <button
            id="theme-toggle"
            onClick={toggle}
            style={{
                position: "fixed",
                top: "1.2rem",
                right: "1.2rem",
                zIndex: 100,
                width: "2.2rem",
                height: "2.2rem",
                borderRadius: "50%",
                border: "1px solid var(--border)",
                background: "var(--bg)",
                color: "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.97rem",
                transition: "all 0.2s ease",
            }}
        >
            <i className={dark ? "fas fa-sun" : "fas fa-moon"} />
        </button>
    );
}

function ScrollTopBtn() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const onScroll = () => setVisible(window.scrollY > 300);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            style={{
                position: "fixed",
                bottom: "1.5rem",
                right: "1.5rem",
                zIndex: 100,
                width: "2.2rem",
                height: "2.2rem",
                borderRadius: "50%",
                border: "1px solid var(--border)",
                background: "var(--bg)",
                color: "var(--text-muted)",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "0.97rem",
                transition: "all 0.3s ease",
                opacity: visible ? 1 : 0,
                pointerEvents: visible ? "auto" : "none",
            }}
        >
            <i className="fas fa-arrow-up" />
        </button>
    );
}

function Header() {
    return (
        <div
            style={{
                display: "flex",
                gap: "1.8rem",
                alignItems: "flex-start",
                paddingBottom: "2.5rem",
                borderBottom: "1px solid var(--border)",
            }}
        >
            {/* Profile photo */}
            <img
                src="/US Photo.jpg"
                alt="Vaikunth Muthuraman"
                style={{
                    width: "90px",
                    height: "90px",
                    borderRadius: "50%",
                    objectFit: "cover",
                    border: "2px solid var(--border)",
                    flexShrink: 0,
                }}
            />
            <div style={{ flex: 1 }}>
                <h1
                    style={{
                        fontSize: "2.2rem",
                        color: "var(--text)",
                        marginBottom: "0.25rem",
                    }}
                >
                    Vaikunth Muthuraman
                </h1>
                <p
                    style={{
                        color: "var(--text-muted)",
                        marginBottom: "0.9rem",
                        fontSize: "1rem",
                    }}
                >
                    MS Computer Science ·{" "}
                    <a href="https://www.umass.edu">UMass Amherst</a>
                </p>
                <div
                    style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}
                >
                    <a
                        className="icon-tag"
                        href="https://scholar.google.com/citations?user=TkzKe7sAAAAJ&hl=en"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="fas fa-graduation-cap" />{" "}
                        <span>Scholar</span>
                    </a>
                    <a
                        className="icon-tag"
                        href="https://github.com/VaikunthM"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="fab fa-github" /> <span>GitHub</span>
                    </a>
                    <a
                        className="icon-tag"
                        href="https://linkedin.com/in/mvaikunth"
                        target="_blank"
                        rel="noreferrer"
                    >
                        <i className="fab fa-linkedin" /> <span>LinkedIn</span>
                    </a>
                    <a
                        className="icon-tag"
                        href="mailto:vaikunth.muthuraman.work@gmail.com"
                    >
                        <i className="fas fa-envelope" /> <span>Email</span>
                    </a>
                </div>
            </div>
        </div>
    );
}

function About() {
    return (
        <div className="section" style={{ paddingTop: "2.5rem" }}>
            <p style={{ marginBottom: "1rem" }}>
                I'm an MS student in Computer Science at{" "}
                <a href="https://www.umass.edu">UMass Amherst</a> with a 4.0
                GPA, focused on the intersection of <em>machine learning</em>,{" "}
                <em>natural language processing</em>, and{" "}
                <em>computer vision</em>. My research spans multi-agent
                reinforcement learning, deep learning for side-channel security,
                and AI-assisted data mining.
            </p>
            <p style={{ marginBottom: "1rem" }}>
                Currently a Research Extern at{" "}
                <a href="https://aws.amazon.com">Amazon Web Services</a>, where
                I work on multi-agent RL fine-tuning for LLMs in game-theoretic
                settings. Previously, I interned at the{" "}
                <a href="https://www.ias.ac.in">Indian Academy of Sciences</a>{" "}
                (semiconductor ML) and <a href="#">Widezo</a> (voice AI
                platforms).
            </p>
            <p>
                I hold a BE in Computer Science from{" "}
                <a href="https://www.annauniv.edu">
                    Anna University, CEG Campus
                </a>{" "}
                with a 9.20 GPA. Interested in research collaborations or
                opportunities?{" "}
                <a href="mailto:vmuthuraman@umass.edu">Let's connect.</a>
            </p>
        </div>
    );
}

function Publications() {
    const [filter, setFilter] = useState("all");
    const [showAll, setShowAll] = useState(false);

    const filtered = PUBLICATIONS.filter(
        (p) => filter === "all" || p.tags.includes(filter),
    );
    const visible =
        showAll || filter !== "all" ? filtered : filtered.slice(0, 3);

    return (
        <div className="section">
            <div className="section-title">
                Publications
                <a
                    href="https://scholar.google.com/citations?user=TkzKe7sAAAAJ&hl=en"
                    style={{
                        fontSize: "0.88rem",
                        fontWeight: 400,
                        letterSpacing: 0,
                        textTransform: "none",
                        color: "var(--link)",
                    }}
                >
                    Google Scholar
                </a>
            </div>
            <div
                style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginBottom: "1.2rem",
                }}
            >
                {PUB_FILTERS.map((f) => (
                    <button
                        key={f}
                        className={`filter-btn${filter === f ? " active" : ""}`}
                        onClick={() => {
                            setFilter(f);
                            setShowAll(false);
                        }}
                    >
                        {f === "all" ? "All" : f.replace("-", " ")}
                    </button>
                ))}
            </div>
            <ul className="pub-list">
                {visible.map((p, i) => (
                    <li key={i}>
                        <div
                            style={{
                                fontWeight: 500,
                                color: "var(--link)",
                                marginBottom: "0.25rem",
                            }}
                        >
                            {p.title}
                        </div>
                        <div
                            style={{
                                fontSize: "0.92rem",
                                color: "var(--text-muted)",
                            }}
                        >
                            {p.authors}
                        </div>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "0.6rem",
                                marginTop: "0.3rem",
                            }}
                        >
                            <span className="pub-venue">{p.venue}</span>
                            {p.citations && (
                                <span
                                    style={{
                                        fontSize: "0.97rem",
                                        color: "var(--text-subtle)",
                                    }}
                                >
                                    <i
                                        className="fas fa-quote-right"
                                        style={{ marginRight: "0.25rem" }}
                                    />
                                    {p.citations} citations
                                </span>
                            )}
                        </div>
                    </li>
                ))}
            </ul>
            {filter === "all" && !showAll && filtered.length > 3 && (
                <button
                    className="show-more-btn"
                    onClick={() => setShowAll(true)}
                >
                    Show more
                </button>
            )}
        </div>
    );
}

function Experience() {
    const [showAll, setShowAll] = useState(false);
    const visible = showAll ? EXPERIENCE : EXPERIENCE.slice(0, 3);

    return (
        <div className="section">
            <div className="section-title">Experience</div>
            <div className="timeline">
                {visible.map((exp, i) => (
                    <div key={i} className="timeline-item">
                        <div className="timeline-dot" />
                        <div>
                            <div
                                style={{ fontWeight: 600, fontSize: "1.05rem" }}
                            >
                                {exp.company}
                                <span
                                    style={{
                                        fontWeight: 400,
                                        color: "var(--text-subtle)",
                                        fontSize: "0.97rem",
                                        marginLeft: "0.6rem",
                                    }}
                                >
                                    {exp.date}
                                </span>
                            </div>
                            <div
                                style={{
                                    color: "var(--accent)",
                                    fontSize: "0.95rem",
                                    marginBottom: "0.5rem",
                                }}
                            >
                                {exp.role} · {exp.location}
                            </div>
                            <ul
                                style={{
                                    listStyle: "disc",
                                    paddingLeft: "1.2rem",
                                }}
                            >
                                {exp.bullets.map((b, j) => (
                                    <li
                                        key={j}
                                        style={{
                                            fontSize: "0.93rem",
                                            color: "var(--text-muted)",
                                            marginBottom: "0.2rem",
                                        }}
                                    >
                                        {b}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
            {!showAll && EXPERIENCE.length > 3 && (
                <button
                    className="show-more-btn"
                    onClick={() => setShowAll(true)}
                >
                    Show more
                </button>
            )}
        </div>
    );
}

function Education() {
    return (
        <div className="section">
            <div className="section-title">Education</div>
            <div
                style={{
                    borderBottom: "1px solid var(--border)",
                    paddingBottom: "1rem",
                    marginBottom: "1rem",
                }}
            >
                <div style={{ fontWeight: 600, fontSize: "1.05rem" }}>
                    Master of Science in Computer Science
                </div>
                <div style={{ color: "var(--accent)", fontSize: "0.95rem" }}>
                    University of Massachusetts Amherst
                </div>
                <div
                    style={{
                        fontSize: "0.97rem",
                        color: "var(--text-muted)",
                        marginTop: "0.2rem",
                    }}
                >
                    GPA: 4.00 · Expected Graduation: 2027
                </div>
            </div>
            <div>
                <div style={{ fontWeight: 600, fontSize: "1.05rem" }}>
                    Bachelor of Engineering in Computer Science & Engineering
                </div>
                <div style={{ color: "var(--accent)", fontSize: "0.95rem" }}>
                    Anna University, CEG Campus
                </div>
                <div
                    style={{
                        fontSize: "0.97rem",
                        color: "var(--text-muted)",
                        marginTop: "0.2rem",
                    }}
                >
                    GPA: 9.20 · 2021 – 2025
                </div>
            </div>
        </div>
    );
}

function Skills() {
    return (
        <div className="section">
            <div className="section-title">Skills</div>
            {Object.entries(SKILLS).map(([cat, items]) => (
                <div key={cat} style={{ marginBottom: "1rem" }}>
                    <div
                        style={{
                            fontSize: "0.85rem",
                            color: "var(--text-subtle)",
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            marginBottom: "0.5rem",
                        }}
                    >
                        {cat}
                    </div>
                    <div
                        style={{
                            display: "flex",
                            flexWrap: "wrap",
                            gap: "0.4rem",
                        }}
                    >
                        {items.map((s) => (
                            <span key={s} className="skill-tag">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

function ServiceMisc() {
    return (
        <div className="section">
            <div className="section-title">Misc</div>
            <ul style={{ listStyle: "disc", paddingLeft: "1.2rem" }}>
                <li
                    style={{
                        marginBottom: "0.5rem",
                        fontSize: "0.97rem",
                        color: "var(--text-muted)",
                    }}
                >
                    Research interests: multi-agent RL, LLM alignment, computer
                    vision for accessibility
                </li>
                <li
                    style={{
                        marginBottom: "0.5rem",
                        fontSize: "0.97rem",
                        color: "var(--text-muted)",
                    }}
                >
                    Open to research collaborations and PhD opportunities in
                    AI/ML
                </li>
                <li style={{ fontSize: "0.97rem", color: "var(--text-muted)" }}>
                    4 total citations on Google Scholar (h-index: 1)
                </li>
            </ul>
        </div>
    );
}

function Contact() {
    return (
        <div className="section">
            <div className="section-title">Contact</div>
            <p
                style={{
                    color: "var(--text-muted)",
                    fontSize: "0.97rem",
                    marginBottom: "1rem",
                }}
            >
                Feel free to reach out for research collaborations, questions,
                or opportunities.
            </p>
            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.5rem",
                }}
            >
                <div style={{ fontSize: "0.97rem" }}>
                    <i
                        className="fas fa-envelope"
                        style={{ width: "1.2rem", color: "var(--accent)" }}
                    />{" "}
                    <a href="mailto:vaikunth.muthuraman.work@gmail.com">
                        vaikunth[dot]muthuraman[dot]work[at]gmail[dot]com
                    </a>
                </div>
                {/* <div style={{ fontSize: "0.97rem" }}>
                    <i
                        className="fas fa-phone"
                        style={{ width: "1.2rem", color: "var(--accent)" }}
                    />{" "}
                    (413) 315-1657
                </div> */}
                <div style={{ fontSize: "0.97rem" }}>
                    <i
                        className="fab fa-github"
                        style={{ width: "1.2rem", color: "var(--accent)" }}
                    />{" "}
                    <a
                        href="https://github.com/VaikunthM"
                        target="_blank"
                        rel="noreferrer"
                    >
                        github.com/VaikunthM
                    </a>
                </div>
                <div style={{ fontSize: "0.97rem" }}>
                    <i
                        className="fab fa-linkedin"
                        style={{ width: "1.2rem", color: "var(--accent)" }}
                    />{" "}
                    <a
                        href="https://linkedin.com/in/mvaikunth"
                        target="_blank"
                        rel="noreferrer"
                    >
                        linkedin.com/in/mvaikunth
                    </a>
                </div>
            </div>
        </div>
    );
}

// ─── MAIN PAGE ───────────────────────────────────────────────────────────────

export default function Home() {
    return (
        <>
            <ThemeToggle />
            <ScrollTopBtn />
            <div id="wrap">
                <Header />
                <About />
                <Education />
                <Experience />
                <Publications />
                <Skills />
                <ServiceMisc />
                <Contact />
                <div
                    style={{
                        textAlign: "center",
                        fontSize: "0.85rem",
                        color: "var(--text-subtle)",
                        paddingTop: "2rem",
                    }}
                >
                    Last updated: March 2026
                </div>
            </div>
        </>
    );
}
