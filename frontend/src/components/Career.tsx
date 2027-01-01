import "./styles/Career.css";
import { config } from "../config";
import { FaGraduationCap, FaAward, FaCertificate, FaCheckCircle } from "react-icons/fa";

const getDisplayYear = (period: string) => {
  if (period.includes("Present")) return "NOW";
  const matches = period.match(/\b(20\d{2})\b/g);
  return matches ? matches[matches.length - 1] : period;
};

const getWorkModeInfo = (location: string) => {
  if (/onsite\s*&\s*remote/i.test(location)) {
    return { label: "Onsite & Remote", tone: "hybrid" };
  }
  if (/remote\s*\(while student\)/i.test(location)) {
    return { label: "Remote · Student", tone: "student" };
  }
  if (/^onsite/i.test(location)) {
    return { label: "Onsite", tone: "onsite" };
  }
  return { label: "Remote", tone: "remote" };
};

const formatPlaceOnly = (location: string) => {
  return location
    .replace(/^(Onsite\s*&\s*Remote|Onsite|Remote\s*\(While Student\)|Remote)\s*·\s*/i, "")
    .trim();
};

const Career = () => {
  const { education, certifications, experiences } = config;

  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>

        {/* Experience Timeline */}
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          {experiences.map((exp, index) => {
            const mode = getWorkModeInfo(exp.location);
            const place = formatPlaceOnly(exp.location);
            return (
              <div key={index} className="career-info-box">
                <div className="career-info-in">
                  <div className="career-role">
                    <h4>{exp.position}</h4>
                    <h5>{exp.company}</h5>
                    <div className="career-meta-row">
                      <span className="career-meta-text">
                        {exp.period} &bull; {place}
                      </span>
                      <span className={`career-mode-badge career-mode-${mode.tone}`}>
                        {mode.label}
                      </span>
                    </div>
                  </div>
                  <h3>{getDisplayYear(exp.period)}</h3>
                </div>
                <div className="career-details">
                  <p>{exp.description}</p>
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="career-tech-pills">
                      {exp.technologies.slice(0, 6).map((tech, tIdx) => (
                        <span key={tIdx} className="career-tech-pill">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Credentials: Education & Certifications */}
        <div className="career-credentials">
          {education && (
            <div className="education-section">
              <div className="credentials-subhead">
                <FaGraduationCap className="credentials-subhead-icon" />
                <h3>Education</h3>
              </div>

              <div className="education-card">
                <div className="edu-header">
                  <div>
                    <h4 className="edu-title">{education.degree}</h4>
                    <span className="edu-institution">
                      {education.institution} &bull; {education.location}
                    </span>
                  </div>
                  <span className="edu-period">{education.period}</span>
                </div>

                <ul className="edu-highlights">
                  {education.highlights.map((highlight, hIdx) => (
                    <li key={hIdx}>
                      <FaCheckCircle className="edu-bullet-icon" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {certifications && certifications.length > 0 && (
            <div className="certifications-section">
              <div className="credentials-subhead">
                <FaAward className="credentials-subhead-icon" />
                <h3>Certifications</h3>
              </div>

              <div className="certs-grid">
                {certifications.map((cert, cIdx) => (
                  <div key={cIdx} className="cert-item-card">
                    <div>
                      <div className="cert-item-header">
                        <div className="cert-icon-badge">
                          <FaCertificate />
                        </div>
                        <span className="cert-period-badge">{cert.period}</span>
                      </div>
                      <h4>{cert.title}</h4>
                      <div className="cert-item-org">{cert.organization}</div>
                    </div>
                    <p>{cert.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Career;
