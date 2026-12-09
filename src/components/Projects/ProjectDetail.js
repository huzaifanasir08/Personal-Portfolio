import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CalendarDays,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Eye,
  ImageOff,
  Layers,
  Lightbulb,
  Lock,
  Mail,
  MonitorSmartphone,
  Target,
} from "lucide-react";
import Particle from "../Particle";
import { GithubButton } from "./ProjectCards";
import { getProject, getProjects } from "../../data/projects";
import { gitLinkFor } from "../../data/portfolioProjects";
import "./Projects.css";
import "./ProjectDetail.css";

const DEFAULT_TITLE = document.title;

/** A screenshot shown inside a minimal browser window, with a fallback if it fails to load. */
function BrowserFrame({ src, alt, url, accent = "#42e5ff", eager = false }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <div className="browser-frame">
      <div className="browser-frame-bar">
        <span className="browser-frame-dot" style={{ background: "#ff5f57" }} />
        <span className="browser-frame-dot" style={{ background: "#febc2e" }} />
        <span className="browser-frame-dot" style={{ background: "#28c840" }} />
        {url && (
          <div className="browser-frame-url">
            <Lock size={10} color="#34d399" />
            <span>{url}</span>
          </div>
        )}
      </div>
      <div className="browser-frame-screen">
        {!failed && src ? (
          <img
            src={src}
            alt={alt}
            loading={eager ? "eager" : "lazy"}
            onError={() => setFailed(true)}
          />
        ) : (
          <div
            className="browser-frame-fallback"
            style={{ background: `radial-gradient(circle at 30% 20%, ${accent}33, transparent 60%), #0b1220` }}
          >
            <ImageOff size={22} />
            <span>{alt}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ScreenGallery({ project, host }) {
  const [active, setActive] = useState(0);
  const pages = project.pages;
  const page = pages[active] || pages[0];

  useEffect(() => setActive(0), [project.id]);

  if (!page) return null;

  const go = (delta) => setActive((i) => (i + delta + pages.length) % pages.length);
  const counter = (n) => String(n).padStart(2, "0");

  return (
    <Row className="g-4 align-items-start">
      <Col lg={4} className="order-2 order-lg-1">
        <div className="screen-list">
          {pages.map((p, i) => (
            <button
              key={p.path || "home"}
              type="button"
              onClick={() => setActive(i)}
              className={`screen-list-item${i === active ? " active" : ""}`}
            >
              <div className="screen-list-head">
                <span className="screen-list-num">{counter(i + 1)}</span>
                <span className="screen-list-name">{p.name}</span>
              </div>
              {i === active && p.desc && <p className="screen-list-desc">{p.desc}</p>}
            </button>
          ))}
        </div>
      </Col>

      <Col lg={8} className="order-1 order-lg-2">
        <div className="screen-stage">
          <a href={page.previewUrl} target="_blank" rel="noopener noreferrer" title="Open live">
            <BrowserFrame
              src={page.image}
              alt={`${project.title} · ${page.name}`}
              url={`${host}${page.previewUrl}`}
              accent={project.accent}
              eager
            />
          </a>
          {pages.length > 1 && (
            <>
              <button type="button" className="screen-nav prev" onClick={() => go(-1)} aria-label="Previous screen">
                <ChevronLeft size={18} />
              </button>
              <button type="button" className="screen-nav next" onClick={() => go(1)} aria-label="Next screen">
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        <div className="screen-caption">
          <div>
            <h3>
              <span className="screen-caption-count">
                {counter(active + 1)}/{counter(pages.length)}
              </span>
              {page.name}
            </h3>
            {page.desc && <p className="screen-caption-desc">{page.desc}</p>}
          </div>
          <a className="pd-pill-link" href={page.previewUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink size={13} /> Open this screen live
          </a>
        </div>
      </Col>
    </Row>
  );
}

function ProjectDetail() {
  const { id } = useParams();
  const project = getProject(id, "en");

  useEffect(() => {
    if (project) document.title = `${project.title} | Huzaifa Nasir`;
    return () => {
      document.title = DEFAULT_TITLE;
    };
  }, [project]);

  if (!project) {
    return (
      <Container fluid className="project-section">
        <Particle />
        <Container className="pd-not-found">
          <h1 className="project-heading">
            Project <strong className="purple">not found</strong>
          </h1>
          <Link to="/project" className="pd-back-link">
            <ArrowLeft size={16} /> All projects
          </Link>
        </Container>
      </Container>
    );
  }

  const host = window.location.host;
  const all = getProjects("en");
  const index = all.findIndex((p) => p.id === project.id);
  const prev = all[(index - 1 + all.length) % all.length];
  const next = all[(index + 1) % all.length];

  const facts = [
    { icon: Building, label: "Client", value: project.client },
    { icon: MonitorSmartphone, label: "Platform", value: project.platform },
    { icon: Layers, label: "Category", value: project.category },
    { icon: CalendarDays, label: "Year", value: project.year },
  ].filter((f) => f.value);

  return (
    <Container fluid className="project-section project-detail">
      <Particle />
      <Container className="pd-container">
        {/* ===== Hero ===== */}
        <Link to="/project" className="pd-back-link">
          <ArrowLeft size={14} /> All projects
        </Link>

        <Row className="g-5 align-items-center pd-hero">
          <Col lg={5}>
            <div className="pd-chips">
              <span className="pd-chip pd-chip-accent">{project.category}</span>
              <span className="pd-chip">{project.platform}</span>
            </div>
            <h1 className="pd-title">{project.title}</h1>
            {project.tagline && (
              <p className="pd-tagline" style={{ color: project.accent }}>
                {project.tagline}
              </p>
            )}
            <p className="pd-summary">{project.summary}</p>
            <div className="pd-actions">
              <Button variant="primary" href={project.previewUrl} target="_blank" rel="noopener noreferrer">
                <Eye size={16} /> &nbsp;Open Live Preview
              </Button>
              <GithubButton href={gitLinkFor(project.id)} />
            </div>
            <p className="pd-note">The live preview shows the frontend screens with demo data only.</p>
          </Col>
          <Col lg={7}>
            <a href={project.previewUrl} target="_blank" rel="noopener noreferrer" className="pd-hero-shot">
              <div
                className="pd-hero-glow"
                style={{ background: `linear-gradient(135deg, ${project.accent}66, transparent 70%)` }}
              />
              <BrowserFrame
                src={project.image}
                alt={project.title}
                url={`${host}${project.previewUrl}`}
                accent={project.accent}
                eager
              />
            </a>
          </Col>
        </Row>

        {/* ===== Impact ===== */}
        {project.impact?.length > 0 && (
          <Row className="g-3 pd-impact">
            {project.impact.map((m) => (
              <Col sm={4} key={m.label}>
                <div className="pd-impact-card">
                  <div className="pd-impact-value">{m.value}</div>
                  <div className="pd-impact-label">{m.label}</div>
                  <div className="pd-impact-desc">{m.desc}</div>
                </div>
              </Col>
            ))}
          </Row>
        )}

        {/* ===== Overview ===== */}
        <Row className="g-4 pd-section">
          <Col lg={8}>
            <div className="pd-panel">
              <h2 className="pd-panel-title">Overview</h2>
              <p>{project.overview}</p>
            </div>
            <Row className="g-4 mt-0">
              <Col md={6}>
                <div className="pd-panel pd-panel-challenge">
                  <h3 className="pd-panel-label">
                    <Target size={18} /> The Challenge
                  </h3>
                  <p>{project.challenge}</p>
                </div>
              </Col>
              <Col md={6}>
                <div className="pd-panel pd-panel-solution">
                  <h3 className="pd-panel-label">
                    <Lightbulb size={18} /> The Solution
                  </h3>
                  <p>{project.solution}</p>
                </div>
              </Col>
            </Row>
          </Col>
          <Col lg={4}>
            <aside className="pd-panel pd-facts">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="pd-fact">
                  <div className="pd-fact-icon">
                    <Icon size={16} />
                  </div>
                  <div>
                    <div className="pd-fact-label">{label}</div>
                    <div className="pd-fact-value">{value}</div>
                  </div>
                </div>
              ))}
              {project.stack?.length > 0 && (
                <div className="pd-stack">
                  <div className="pd-fact-label">
                    <Cpu size={13} /> Tech Stack
                  </div>
                  <div className="pd-stack-list">
                    {project.stack.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </Col>
        </Row>

        {/* ===== Screens ===== */}
        <section className="pd-section">
          <div className="pd-section-head">
            <div>
              <div className="pd-eyebrow">{project.pages.length} screens</div>
              <h2 className="project-heading pd-section-title">
                Explore the <strong className="purple">screens</strong>
              </h2>
            </div>
            <p>Click any screen to open it live. Every page is interactive and uses demo data.</p>
          </div>
          <ScreenGallery project={project} host={host} />
        </section>

        {/* ===== Features ===== */}
        {project.features?.length > 0 && (
          <section className="pd-section">
            <h2 className="project-heading pd-section-title">
              Key <strong className="purple">features</strong>
            </h2>
            <Row className="g-4">
              {project.features.map((f) => (
                <Col sm={6} lg={4} key={f.title}>
                  <div className="pd-panel pd-feature">
                    <CheckCircle2 size={20} className="pd-feature-icon" />
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </Col>
              ))}
            </Row>
          </section>
        )}

        {/* ===== CTA ===== */}
        <section className="pd-section">
          <div className="pd-cta">
            <h2>
              Want something like this for <strong className="purple">your business?</strong>
            </h2>
            <p>Tell me what you need. I design, build and support systems shaped around how your business actually works.</p>
            <Button variant="primary" as={Link} to="/contact">
              <Mail size={16} /> &nbsp;Get in Touch
            </Button>
          </div>

          {/* Prev / next */}
          {all.length > 1 && (
            <Row className="g-3 pd-prev-next">
              <Col xs={6}>
                <Link to={`/project/${prev.id}`} className="pd-panel pd-step">
                  <ArrowLeft size={18} />
                  <div>
                    <div className="pd-fact-label">Previous</div>
                    <div className="pd-step-title">{prev.title}</div>
                  </div>
                </Link>
              </Col>
              <Col xs={6}>
                <Link to={`/project/${next.id}`} className="pd-panel pd-step pd-step-next">
                  <div>
                    <div className="pd-fact-label">Next</div>
                    <div className="pd-step-title">{next.title}</div>
                  </div>
                  <ArrowRight size={18} />
                </Link>
              </Col>
            </Row>
          )}
        </section>
      </Container>
    </Container>
  );
}

export default ProjectDetail;
