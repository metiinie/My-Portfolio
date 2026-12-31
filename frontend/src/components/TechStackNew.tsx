import { useState } from "react";
import "./styles/TechStackNew.css";

interface TechItem {
  name: string;
  badge: string;
  color: string;
  icon?: string;
  url: string;
  invertOnDark?: boolean;
}

// Inverted pyramid matching current production & Applied AI stack: 12 -> 10 -> 8 -> 6 -> 4 -> 2
const techStack: TechItem[][] = [
  // Row 1 - 12 items (Core Languages & Primary Frameworks)
  [
    { name: "JavaScript", badge: "JS", color: "#F7DF1E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
    { name: "TypeScript", badge: "TS", color: "#3178C6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg", url: "https://typescriptlang.org" },
    { name: "PHP", badge: "PHP", color: "#777BB4", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg", url: "https://www.php.net" },
    { name: "Python", badge: "PY", color: "#3776AB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg", url: "https://python.org" },
    { name: "React.js", badge: "RE", color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://react.dev" },
    { name: "Next.js", badge: "NX", color: "#FFFFFF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg", url: "https://nextjs.org", invertOnDark: true },
    { name: "Vue.js", badge: "VU", color: "#42B883", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg", url: "https://vuejs.org" },
    { name: "React Native", badge: "RN", color: "#61DAFB", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg", url: "https://reactnative.dev" },
    { name: "Laravel", badge: "LV", color: "#FF2D20", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg", url: "https://laravel.com" },
    { name: "FastAPI", badge: "FA", color: "#009688", url: "https://fastapi.tiangolo.com" },
    { name: "Node.js", badge: "ND", color: "#5FA04E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg", url: "https://nodejs.org" },
    { name: "NestJS", badge: "NS", color: "#E0234E", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nestjs/nestjs-original.svg", url: "https://nestjs.com" },
  ],
  // Row 2 - 10 items (Backend, Styling, Databases & Search/Cache)
  [
    { name: "Django", badge: "DJ", color: "#44B78B", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/django/django-plain.svg", url: "https://djangoproject.com", invertOnDark: true },
    { name: "Flask", badge: "FL", color: "#FFFFFF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg", url: "https://flask.palletsprojects.com", invertOnDark: true },
    { name: "Tailwind", badge: "TW", color: "#38BDF8", url: "https://tailwindcss.com" },
    { name: "Redux", badge: "RX", color: "#764ABC", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redux/redux-original.svg", url: "https://redux-toolkit.js.org" },
    { name: "PostgreSQL", badge: "PG", color: "#4169E1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg", url: "https://postgresql.org" },
    { name: "MySQL", badge: "MY", color: "#4479A1", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg", url: "https://mysql.com" },
    { name: "SQLite", badge: "SQ", color: "#60A5FA", url: "https://sqlite.org" },
    { name: "MongoDB", badge: "MG", color: "#47A248", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg", url: "https://mongodb.com" },
    { name: "Redis", badge: "RD", color: "#DC382D", url: "https://redis.io" },
    { name: "Elastic", badge: "ES", color: "#00BFB3", url: "https://www.elastic.co" },
  ],
  // Row 3 - 8 items (Cloud, Messaging & Deployment)
  [
    { name: "Docker", badge: "DK", color: "#2496ED", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg", url: "https://docker.com" },
    { name: "GCP", badge: "GC", color: "#4285F4", url: "https://cloud.google.com" },
    { name: "AWS", badge: "AW", color: "#FF9900", url: "https://aws.amazon.com" },
    { name: "Kafka", badge: "KF", color: "#E5E7EB", url: "https://kafka.apache.org" },
    { name: "RabbitMQ", badge: "RM", color: "#FF6600", url: "https://www.rabbitmq.com" },
    { name: "Firebase", badge: "FB", color: "#FFCA28", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg", url: "https://firebase.google.com" },
    { name: "Vercel", badge: "VC", color: "#FFFFFF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vercel/vercel-original.svg", url: "https://vercel.com", invertOnDark: true },
    { name: "Render", badge: "RN", color: "#46E3B7", url: "https://render.com" },
  ],
  // Row 4 - 6 items (Tooling, Testing & Vision)
  [
    { name: "Git", badge: "GT", color: "#F05032", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg", url: "https://git-scm.com" },
    { name: "GitHub", badge: "GH", color: "#FFFFFF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg", url: "https://github.com", invertOnDark: true },
    { name: "Playwright", badge: "PW", color: "#45BA4B", url: "https://playwright.dev" },
    { name: "OpenCV", badge: "CV", color: "#5C3EE8", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg", url: "https://opencv.org" },
    { name: "Postman", badge: "PM", color: "#FF6C37", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg", url: "https://postman.com" },
    { name: "Jest", badge: "JT", color: "#C21325", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg", url: "https://jestjs.io" },
  ],
  // Row 5 - 4 items (Markup, ORMs & Admin)
  [
    { name: "HTML5", badge: "H5", color: "#E34F26", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
    { name: "CSS3", badge: "C3", color: "#1572B6", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
    { name: "SQLAlchemy", badge: "SA", color: "#D71F00", url: "https://www.sqlalchemy.org" },
    { name: "Filament", badge: "FM", color: "#F59E0B", url: "https://filamentphp.com" },
  ],
  // Row 6 - 2 items (Offline & Security)
  [
    { name: "PWA / Dexie", badge: "DX", color: "#C2A4FF", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg", url: "https://dexie.org" },
    { name: "AppSec / OWASP", badge: "SC", color: "#34D399", url: "https://owasp.org" },
  ],
];

const TechBadgeIcon = ({ item }: { item: TechItem }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.icon && !imgFailed) {
    return (
      <img
        src={item.icon}
        alt={item.name}
        className={item.invertOnDark ? "tech-icon-invert" : undefined}
        loading="lazy"
        decoding="async"
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <div
      className="tech-glyph-fallback"
      style={{ color: item.color, borderColor: `${item.color}44` }}
      aria-hidden="true"
    >
      {item.badge}
    </div>
  );
};

const TechStackNew = () => {
  return (
    <section className="techstack-new" aria-label="Tech Stack and Tooling">
      <div className="techstack-video-container">
        <video autoPlay loop muted playsInline className="techstack-video">
          <source src="/video/video.webm" type="video/webm" />
        </video>
        <div className="techstack-overlay"></div>
      </div>

      <div className="techstack-content">
        <h2>Tech Stack &amp; Tooling</h2>

        <div className="techstack-pyramid">
          {techStack.map((row, rowIndex) => (
            <div key={rowIndex} className="techstack-row">
              {row.map((tech, techIndex) => (
                <a
                  key={techIndex}
                  href={tech.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="techstack-item"
                  title={tech.name}
                  data-cursor="disable"
                >
                  <TechBadgeIcon item={tech} />
                  <span>{tech.name}</span>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackNew;
