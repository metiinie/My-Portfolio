import { config } from "../config";
import "./styles/PythonAISection.css";
import { FaPython } from "react-icons/fa";
import { BsCpuFill } from "react-icons/bs";
import { LuWorkflow, LuBinary, LuLayers, LuSparkles } from "react-icons/lu";

const PythonAISection = () => {
  const { pythonAndAi } = config;

  return (
    <section className="python-ai-section section-container" id="python-ai">
      <div className="python-ai-container">
        <div className="python-ai-header">
          <div className="python-ai-badge">
            <FaPython className="badge-icon python-color" />
            <span>SPECIALIZATION FOCUS</span>
            <BsCpuFill className="badge-icon ai-color" />
          </div>
          <h2>
            Python Engineering <span>&amp;</span> Applied AI
          </h2>
          <p className="python-ai-subtitle">
            {pythonAndAi.description}
          </p>
        </div>

        <div className="python-ai-content">
          <div className="python-ai-grid">
            <div className="python-ai-card">
              <div className="card-header">
                <div className="card-icon-wrap python-bg">
                  <FaPython />
                </div>
                <div>
                  <h4>Python &amp; Data Pipelines</h4>
                  <span>FastAPI, Django &amp; Cloud Scale</span>
                </div>
              </div>
              <ul className="focus-list">
                <li>
                  <LuBinary className="list-icon" />
                  <span>Desktop data capture &amp; Python APIs</span>
                </li>
                <li>
                  <LuLayers className="list-icon" />
                  <span>FastAPI, Django, SQLAlchemy &amp; Alembic</span>
                </li>
                <li>
                  <LuWorkflow className="list-icon" />
                  <span>Redis, Elasticsearch, Kafka &amp; RabbitMQ</span>
                </li>
                <li>
                  <LuBinary className="list-icon" />
                  <span>GCP/AWS serverless &amp; SQLite/PostgreSQL</span>
                </li>
              </ul>
              <div className="card-tags">
                <span>Python</span>
                <span>FastAPI</span>
                <span>Django</span>
                <span>Redis</span>
                <span>Kafka</span>
                <span>GCP / AWS</span>
              </div>
            </div>

            <div className="python-ai-card">
              <div className="card-header">
                <div className="card-icon-wrap ai-bg">
                  <BsCpuFill />
                </div>
                <div>
                  <h4>Applied AI &amp; Vision</h4>
                  <span>Agents, LLM Evals &amp; OpenCV</span>
                </div>
              </div>
              <ul className="focus-list">
                <li>
                  <LuSparkles className="list-icon" />
                  <span>LLM evaluations &amp; human-in-the-loop systems</span>
                </li>
                <li>
                  <LuWorkflow className="list-icon" />
                  <span>Explainable agronomy AI agent (Soily)</span>
                </li>
                <li>
                  <LuBinary className="list-icon" />
                  <span>OpenCV facial recognition biometrics</span>
                </li>
                <li>
                  <LuLayers className="list-icon" />
                  <span>AI-assisted dev with Claude &amp; Codex</span>
                </li>
              </ul>
              <div className="card-tags">
                <span>Applied AI</span>
                <span>LLM Evals</span>
                <span>HITL</span>
                <span>OpenCV</span>
                <span>Claude AI</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PythonAISection;
