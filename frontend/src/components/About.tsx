import "./styles/About.css";
import { config } from "../config";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">{config.about.title}</h3>
        <p className="para">
          {config.about.description}
        </p>
        {config.about.story && config.about.story.length > 0 && (
          <div className="about-story">
            {config.about.story.map((paragraph, idx) => (
              <p key={idx} className="about-story-para">
                {paragraph}
              </p>
            ))}
          </div>
        )}
        <div className="about-roles">
          {config.developer.roles.map((role) => (
            <span key={role} className="about-role-pill">
              {role}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
