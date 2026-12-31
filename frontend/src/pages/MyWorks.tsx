import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { config } from "../config";
import "./MyWorks.css";
import { MdArrowOutward, MdClose } from "react-icons/md";

type FilterType = "all" | "featured" | "case-study" | "exploration";
type ProjectItem = (typeof config.projects)[number];

interface CardImageProps {
  image: string;
  images?: string[];
  title: string;
  className?: string;
}

const MyWorksCardImage = ({
  image,
  images,
  title,
  className = "myworks-card-image",
}: CardImageProps) => {
  const slides = images && images.length > 0 ? images : [image];
  const hasMultiple = slides.length > 1;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    setCurrentIndex(0);
  }, [title]);

  useEffect(() => {
    if (!hasMultiple || isHovered) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 3200);
    return () => clearInterval(timer);
  }, [hasMultiple, isHovered, slides.length]);

  if (!hasMultiple) {
    return (
      <div className={className}>
        <img src={image} alt={title} loading="lazy" decoding="async" />
      </div>
    );
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 35) {
      if (diff > 0) {
        setCurrentIndex((prev) => (prev + 1) % slides.length);
      } else {
        setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      className={`${className} myworks-has-carousel`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        className="work-carousel-track"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((src, idx) => (
          <div
            className={`work-carousel-slide ${
              idx === currentIndex ? "active" : ""
            }`}
            key={idx}
          >
            <img
              src={src}
              alt={`${title} - screenshot ${idx + 1}`}
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>

      <button
        type="button"
        className="work-carousel-arrow work-carousel-prev"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
        }}
        aria-label="Previous screenshot"
        data-cursor="disable"
      >
        ‹
      </button>
      <button
        type="button"
        className="work-carousel-arrow work-carousel-next"
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setCurrentIndex((prev) => (prev + 1) % slides.length);
        }}
        aria-label="Next screenshot"
        data-cursor="disable"
      >
        ›
      </button>

      <div className="work-carousel-dots">
        {slides.map((_, idx) => (
          <button
            type="button"
            key={idx}
            className={`work-carousel-dot ${
              idx === currentIndex ? "active" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setCurrentIndex(idx);
            }}
            aria-label={`View screenshot ${idx + 1}`}
            data-cursor="disable"
          />
        ))}
      </div>

      <div className="work-carousel-badge">
        {currentIndex + 1} / {slides.length}
      </div>
    </div>
  );
};

const MyWorks = () => {
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
    document.body.style.overflow = "auto";
    document.body.style.overflowY = "auto";
    document.documentElement.style.overflow = "auto";
    document.documentElement.style.overflowY = "auto";

    return () => {
      document.body.style.overflow = "";
      document.body.style.overflowY = "";
      document.documentElement.style.overflow = "";
      document.documentElement.style.overflowY = "";
    };
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects = config.projects.filter((project) => {
    if (activeFilter === "all") return true;
    return project.type === activeFilter;
  });

  return (
    <div className="myworks-page">
      <div className="myworks-header">
        <Link
          to="/"
          className="back-button"
          data-cursor="disable"
          onClick={() => {
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
          }}
        >
          ← Back to Home
        </Link>
        <h1>
          Engineered <span>Works</span>
        </h1>
        <p className="myworks-subtitle">
          Selected production platforms, mobile apps, and applied AI tools. Open any case study to read the architecture and problem breakdown.
        </p>

        <div className="myworks-filters">
          <button
            type="button"
            className={`filter-btn ${activeFilter === "all" ? "active" : ""}`}
            onClick={() => setActiveFilter("all")}
            data-cursor="disable"
          >
            All Works ({config.projects.length})
          </button>
          <button
            type="button"
            className={`filter-btn ${activeFilter === "featured" ? "active" : ""}`}
            onClick={() => setActiveFilter("featured")}
            data-cursor="disable"
          >
            Featured Systems ({config.projects.filter((p) => p.type === "featured").length})
          </button>
          <button
            type="button"
            className={`filter-btn ${activeFilter === "case-study" ? "active" : ""}`}
            onClick={() => setActiveFilter("case-study")}
            data-cursor="disable"
          >
            Case Studies ({config.projects.filter((p) => p.type === "case-study").length})
          </button>
          <button
            type="button"
            className={`filter-btn ${activeFilter === "exploration" ? "active" : ""}`}
            onClick={() => setActiveFilter("exploration")}
            data-cursor="disable"
          >
            Explorations &amp; Vision ({config.projects.filter((p) => p.type === "exploration").length})
          </button>
        </div>
      </div>

      <div className="myworks-grid">
        {filteredProjects.map((project, index) => (
          <div className="myworks-card" key={project.id}>
            <MyWorksCardImage
              image={project.image}
              images={(project as { images?: string[] }).images}
              title={project.title}
            />

            <div className="myworks-card-info">
              <div className="myworks-card-meta">
                <span className="myworks-card-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {project.statusBadge && (
                  <span className={`myworks-badge badge-${project.type}`}>
                    {project.statusBadge}
                  </span>
                )}
              </div>

              <h3>{project.title}</h3>
              <p className="myworks-card-description">{project.description}</p>

              <div className="myworks-card-footer">
                <div className="myworks-tech-pills">
                  {project.category.split("·").map((tag, tIdx) => (
                    <span key={tIdx} className="myworks-tech-pill">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
                <div className="myworks-card-links-group">
                  <button
                    type="button"
                    className="myworks-case-study-btn"
                    onClick={() => setSelectedProject(project)}
                    data-cursor="disable"
                  >
                    Case Study →
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="myworks-card-link myworks-live-link"
                      data-cursor="disable"
                      title="Live Website"
                    >
                      <span>Live Site</span>
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="myworks-card-link"
                      data-cursor="disable"
                      title="GitHub Repository"
                    >
                      <span>GitHub</span>
                      <MdArrowOutward aria-hidden="true" />
                    </a>
                  )}
                  {!project.github && !project.liveUrl && (
                    <span className="myworks-private-badge">Client / Private Repo</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedProject && (
        <div
          className="myworks-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="myworks-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="myworks-modal-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study"
            >
              <MdClose />
            </button>

            <MyWorksCardImage
              image={selectedProject.image}
              images={(selectedProject as { images?: string[] }).images}
              title={selectedProject.title}
              className="myworks-modal-image"
            />

            <div className="myworks-modal-body">
              <div className="myworks-card-meta">
                <span className="myworks-badge badge-featured">
                  {selectedProject.status}
                </span>
                {selectedProject.statusBadge && (
                  <span className={`myworks-badge badge-${selectedProject.type}`}>
                    {selectedProject.statusBadge}
                  </span>
                )}
              </div>

              <h2 id="case-study-title">{selectedProject.title}</h2>
              <p className="myworks-modal-lead">{selectedProject.description}</p>

              <div className="myworks-modal-sections">
                <div className="myworks-modal-block">
                  <h4>Problem</h4>
                  <p>{selectedProject.problem}</p>
                </div>
                <div className="myworks-modal-block">
                  <h4>Solution</h4>
                  <p>{selectedProject.solution}</p>
                </div>
                <div className="myworks-modal-block">
                  <h4>Engineering &amp; Outcome</h4>
                  <p>{selectedProject.engineeringStory}</p>
                </div>
                <div className="myworks-modal-block">
                  <h4>Full Architecture Stack</h4>
                  <div className="myworks-tech-pills">
                    {selectedProject.technologies.split(",").map((tech, idx) => (
                      <span key={idx} className="myworks-tech-pill">
                        {tech.trim()}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="myworks-modal-actions">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="myworks-card-link myworks-live-link"
                  >
                    <span>Open Live Site</span>
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                )}
                {selectedProject.github && (
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="myworks-card-link"
                  >
                    <span>View GitHub Repo</span>
                    <MdArrowOutward aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyWorks;
