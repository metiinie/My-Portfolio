import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";
import { config } from "../config";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

const Work = () => {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
      const getTranslateX = () => {
        const box = document.getElementsByClassName("work-box");
        if (box.length === 0) return 0;
        const workContainer = document.querySelector(".work-container");
        const firstBox = box[0] as HTMLElement;
        const parentEl = firstBox.parentElement;
        if (!workContainer || !parentEl) return 0;
        const startLeft =
          workContainer.getBoundingClientRect().left +
          parseFloat(window.getComputedStyle(parentEl).marginLeft || "0");
        const rect = firstBox.getBoundingClientRect();
        const totalCardsWidth = rect.width * box.length;
        return Math.max(0, startLeft + totalCardsWidth - window.innerWidth + 60);
      };

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: ".work-section",
          start: "top top",
          end: () => `+=${getTranslateX()}`,
          scrub: 1,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          id: "work",
          invalidateOnRefresh: true,
        },
      });

      timeline.to(".work-flex", {
        x: () => -getTranslateX(),
        ease: "none",
      });

      ScrollTrigger.refresh();

      return () => {
        timeline.kill();
      };
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section className="work-section" id="work" aria-label="Selected Works">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {config.projects.slice(0, 6).map((project, index) => (
            <div className="work-box" key={project.id}>
              <WorkImage
                image={project.image}
                images={(project as { images?: string[] }).images}
                alt={project.title}
                link={project.link}
              />
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>
                  <div>
                    <h4>{project.title}</h4>
                    {project.statusBadge && (
                      <span className="work-status-badge">{project.statusBadge}</span>
                    )}
                  </div>
                </div>
                <div className="work-stack-pills">
                  {project.category.split("·").map((tag, tIdx) => (
                    <span key={tIdx} className="work-stack-pill">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
                {(project.liveUrl || project.github) && (
                  <div className="work-action-row">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-tag work-action-tag-live"
                        data-cursor="disable"
                      >
                        Live Site ↗
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="work-action-tag"
                        data-cursor="disable"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div className="work-box work-box-cta">
            <div className="see-all-works">
              <h3>Want to see more?</h3>
              <p>Explore all {config.projects.length} projects and engineering case studies</p>
              <Link
                to="/myworks"
                className="see-all-btn"
                data-cursor="disable"
                onClick={() => {
                  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
                  document.body.scrollTop = 0;
                  document.documentElement.scrollTop = 0;
                }}
              >
                See All Works →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
