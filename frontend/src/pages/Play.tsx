import { useState, useCallback, useEffect, useRef, Fragment } from "react";
import { Link } from "react-router-dom";
import { Chess, Square, PieceSymbol, Color } from "chess.js";
import RedoxChessEngine from "../utils/redoxchessEngine";
import "./Play.css";

const PIECES: Record<string, string> = {
  wK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linejoin="miter" d="M22.5 11.63V6M20 8h5"/><path fill="#fff" stroke-linecap="butt" stroke-linejoin="miter" d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path fill="#fff" d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7"/><path d="M12.5 30c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0"/></g></svg>`,
  wQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15L14 11v14L7 14l2 12z"/><path stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0"/></g></svg>`,
  wR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linecap="butt" d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5"/><path d="M34 14l-3 3H14l-3-3"/><path stroke-linecap="butt" stroke-linejoin="miter" d="M31 17v12.5H14V17"/><path d="M31 29.5l1.5 2.5h-20l1.5-2.5"/><path fill="none" stroke-linejoin="miter" d="M11 14h23"/></g></svg>`,
  wB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path stroke-linejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"/></g></svg>`,
  wN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#fff" d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path fill="#fff" d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><path fill="#000" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z"/></g></svg>`,
  wP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round" d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/></svg>`,
  bK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path stroke-linejoin="miter" d="M22.5 11.63V6" stroke="#c2a4ff"/><path fill="#1a1a2e" stroke="#c2a4ff" d="M20 8h5"/><path fill="#1a1a2e" stroke="#c2a4ff" stroke-linecap="butt" stroke-linejoin="miter" d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5"/><path fill="#1a1a2e" stroke="#c2a4ff" d="M12.5 37c5.5 3.5 14.5 3.5 20 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-2.5-7.5-12-10.5-16-4-3 6 6 10.5 6 10.5v7"/><path stroke="#c2a4ff" d="M12.5 30c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0m-20 3.5c5.5-3 14.5-3 20 0"/></g></svg>`,
  bQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#1a1a2e"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path fill="#1a1a2e" stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path fill="#1a1a2e" stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" stroke-linecap="butt" d="M11 38.5a35 35 1 0 0 23 0"/><path fill="none" d="M11 29a35 35 1 0 1 23 0m-21.5 2.5h20m-21 3a35 35 1 0 0 22 0"/></g></svg>`,
  bR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#1a1a2e" stroke-linecap="butt" d="M9 39h27v-3H9v3zm3.5-7l1.5-2.5h17l1.5 2.5h-20zm-.5 4v-4h21v4H12z"/><path fill="#1a1a2e" stroke-linecap="butt" stroke-linejoin="miter" d="M14 29.5v-13h17v13H14z"/><path fill="#1a1a2e" stroke-linecap="butt" d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z"/><path fill="none" stroke-linejoin="miter" d="M12 35.5h21m-20-4h19m-18-2h17m-17-13h17M11 14h23"/></g></svg>`,
  bB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><g fill="#1a1a2e" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.35.49-2.32.47-3-.5 1.35-1.46 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path stroke-linejoin="miter" d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5"/></g></svg>`,
  bN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#c2a4ff" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"><path fill="#1a1a2e" d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21"/><path fill="#1a1a2e" d="M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.042-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4.003 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-.994-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-1.992 2.5-3c1 0 1 3 1 3"/><path fill="#c2a4ff" d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.433-9.75a.5 1.5 30 1 1-.866-.5.5 1.5 30 1 1 .866.5z"/></g></svg>`,
  bP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path fill="#1a1a2e" stroke="#c2a4ff" stroke-width="1.5" stroke-linecap="round" d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"/></svg>`,
};

const PIECE_NAMES: Record<PieceSymbol, string> = {
  p: "pawn",
  n: "knight",
  b: "bishop",
  r: "rook",
  q: "queen",
  k: "king",
};

interface MoveHistory {
  from: string;
  to: string;
  piece: string;
  captured?: string;
  san: string;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const getClientPersonaFallback = (query: string): string => {
  const q = query.toLowerCase().trim();
  if (/^(hi|hello|hey|greetings|selam)/i.test(q)) {
    return "Hello! I'm Awol Ibrahim Ayalew 👋 Software Engineer - Applied AI and Full-Stack Web & Mobile Developer based in Addis Ababa. Feel free to ask me about my projects, my tech stack, or make a move on the chess board!";
  }
  if (/soily|plot|agronom/i.test(q)) {
    return "**Soily** is my plot-level agricultural decision-support AI agent for smallholder farmers. It remembers each plot, recommends seasonal actions, explains why in English, Amharic, or Afaan Oromo, and learns from harvest records without auto-modifying validated agronomic rules — built with a Next.js App Router PWA, Tailwind CSS, Leaflet OSM, Playwright, and a Python + SQLite backend. Repo: https://github.com/metiinie/Soily-Ai";
  }
  if (/enku|enqu|artisan|craft/i.test(q)) {
    return "**Enqu Made** is a mobile-first marketplace for Ethiopian handmade art and crafts with verified artisans, order tracking, admin payouts/refunds, and an Africa/Addis_Ababa Best-selling Artisans leaderboard — built with Next.js App Router (TypeScript), Tailwind + shadcn/ui, FastAPI (Python 3.12), PostgreSQL + SQLAlchemy 2.0 + Alembic, and Argon2id cookie sessions. Live: https://enqu-made.vercel.app/ · GitHub: https://github.com/metiinie/Enqu_Made";
  }
  if (/education|degree|university|student|graduat/i.test(q)) {
    return "I graduated with a **B.Sc. in Software Engineering** from **Dire Dawa University** (**Jan 2021 – Jan 2026**). While completing my degree, I delivered remote freelance and internship projects (2024 – Jan 2026), and since graduating in Jan 2026 I work both onsite and remotely.";
  }
  if (/experience|career|job|afterquery/i.test(q)) {
    return "I currently work remotely as a **Software Engineer - Applied AI** at **AfterQuery** (San Francisco, US), where I previously served as a **Full-Stack Software Engineer - Testing & Evaluation**. Since graduating in Jan 2026 I've worked onsite at **Qelem Meda Technologies** and onsite & remotely for the **Addis Ababa City Administration** (building the live Code Enforcement System), following remote student engagements at **Zemenay Tech** and **Fanos Tech** (where I built Civic Eye and Safeland Cafe).";
  }
  if (/project|portfolio|work|civic|code|safe|wood|farm/i.test(q)) {
    return "Some of my featured projects include **Code Enforcement Management System (ICAMS / Denb)** for the Addis Ababa City Administration (live at https://denb.aacea.gov.et/), **Soily** (plot-level Python AI agronomy agent), **Enqu Made** (Ethiopian handmade crafts marketplace in FastAPI & Next.js), **Lib le Lib** (privacy-first healthcare support app), **Civic Eye** (built at Fanos Tech P.L.C), and **Safeland Cafe** (built at Fanos Tech P.L.C, live at https://safe-land-cafe.vercel.app/). Click 'See All Works' on the portfolio to explore them all!";
  }
  if (/cyber|security|bootcamp|owasp/i.test(q)) {
    return "Under **What I Do**, my specialized focus is **Cybersecurity** — I'm actively completing cybersecurity bootcamps and hands-on AppSec labs alongside my production RBAC, Argon2id, and privacy-isolation engineering work.";
  }
  if (/skill|stack|technolog|react|vue|laravel|django|fastapi|python|node/i.test(q)) {
    return "My primary tech stack covers React, Next.js, Vue.js, React Native, TypeScript, Python (FastAPI, Django), Node.js, NestJS, Socket.IO, Laravel, PostgreSQL, Redis, Elasticsearch, Kafka, RabbitMQ, GCP/AWS, Playwright, Vitest, Jest, and Docker. I specialize in Applied AI workflows, high-throughput pipelines, and secure role-based systems.";
  }
  if (/contact|email|phone|hire|reach/i.test(q)) {
    return "You can reach me directly at abumahilkerim@gmail.com or by phone at +251 918 982 161. You can also connect with me on LinkedIn (https://www.linkedin.com/in/awolbuilds) or GitHub (https://github.com/metiinie).";
  }
  if (/chess|engine|play|move/i.test(q)) {
    return "I love playing chess! This page runs the Redox Chess engine compiled to WebAssembly. Make your move on the board and let's see how the game unfolds!";
  }
  return "I'm Awol Ibrahim Ayalew, Software Engineer - Applied AI at AfterQuery and Full-Stack Web & Mobile Developer. Ask me about my work, education (Dire Dawa University, Jan 2021 – Jan 2026), projects (Code Enforcement, Soily, Enqu Made, Lib le Lib, Civic Eye), tech stack, or contact info!";
};

function renderFormattedInline(text: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)]+\)|https?:\/\/[^\s)]+)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**")) {
      parts.push(<strong key={match.index}>{token.slice(2, -2)}</strong>);
    } else if (token.startsWith("[")) {
      const mdMatch = /^\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)]+)\)$/.exec(token);
      if (mdMatch) {
        const isMail = mdMatch[2].startsWith("mailto:");
        parts.push(
          <a
            key={match.index}
            href={mdMatch[2]}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            className="chat-link"
          >
            {mdMatch[1]}
          </a>
        );
      } else {
        parts.push(token);
      }
    } else {
      const cleaned = token.replace(/[.,;!?]+$/, "");
      const trailing = token.slice(cleaned.length);
      parts.push(
        <Fragment key={match.index}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="chat-link"
          >
            {cleaned}
          </a>
          {trailing}
        </Fragment>
      );
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

const Play = () => {
  const [game, setGame] = useState(() => new Chess());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [possibleMoves, setPossibleMoves] = useState<Square[]>([]);
  const [moveHistory, setMoveHistory] = useState<MoveHistory[]>([]);
  const [capturedWhite, setCapturedWhite] = useState<string[]>([]);
  const [capturedBlack, setCapturedBlack] = useState<string[]>([]);
  const [boardFlipped, setBoardFlipped] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [gameStatus, setGameStatus] = useState<string>("");
  const [playerColor] = useState<Color>("w");
  const [engineThinking, setEngineThinking] = useState(false);
  const [engineError, setEngineError] = useState<string | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<{ from: Square; to: Square } | null>(null);

  const redoxchessRef = useRef<RedoxChessEngine | null>(null);
  const gameGenerationRef = useRef(0);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Hi! I am Awol Ibrahim Ayalew 👋 Software Engineer - Applied AI at AfterQuery & Full-Stack Developer. Ask me about my projects, experience, or make a move on the chess board!",
    },
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const files = boardFlipped
    ? ["h", "g", "f", "e", "d", "c", "b", "a"]
    : ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = boardFlipped
    ? ["1", "2", "3", "4", "5", "6", "7", "8"]
    : ["8", "7", "6", "5", "4", "3", "2", "1"];

  const updateGameStatus = useCallback((g: Chess) => {
    if (g.isCheckmate()) {
      setGameStatus(g.turn() === "w" ? "Checkmate! Black wins!" : "Checkmate! White wins!");
    } else if (g.isDraw()) {
      if (g.isStalemate()) setGameStatus("Draw by stalemate");
      else if (g.isThreefoldRepetition()) setGameStatus("Draw by repetition");
      else if (g.isInsufficientMaterial()) setGameStatus("Draw by insufficient material");
      else setGameStatus("Draw");
    } else if (g.isCheck()) {
      setGameStatus(g.turn() === "w" ? "White is in check!" : "Black is in check!");
    } else {
      setGameStatus(g.turn() === "w" ? "White's turn" : "Black's turn");
    }
  }, []);

  useEffect(() => {
    updateGameStatus(game);
  }, [game, updateGameStatus]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isTyping]);

  useEffect(() => {
    window.scrollTo(0, 0);
    document.body.style.overflowY = "auto";
    let cancelled = false;
    const initEngine = async () => {
      const engine = new RedoxChessEngine();
      redoxchessRef.current = engine;
      try {
        await engine.init((reason) => {
          if (!cancelled) {
            setEngineError(reason);
            setEngineThinking(false);
          }
        });
      } catch {
        if (!cancelled) {
          setEngineError("Chess engine could not load.");
          setEngineThinking(false);
        }
      }
    };
    initEngine();
    return () => {
      cancelled = true;
      redoxchessRef.current?.quit();
      document.body.style.overflowY = "";
    };
  }, []);

  const makeMove = useCallback(
    (from: Square, to: Square, promotion: "q" | "r" | "b" | "n" = "q") => {
      setGame((prevGame) => {
        try {
          const gameCopy = new Chess(prevGame.fen());
          const move = gameCopy.move({ from, to, promotion });

          if (move) {
            if (move.captured) {
              if (move.color === "w") {
                setCapturedBlack((prev) => [...prev, move.captured!]);
              } else {
                setCapturedWhite((prev) => [...prev, move.captured!]);
              }
            }

            setMoveHistory((prev) => [
              ...prev,
              {
                from: move.from,
                to: move.to,
                piece: move.piece,
                captured: move.captured,
                san: move.san,
              },
            ]);

            setLastMove({ from, to });
            setSelectedSquare(null);
            setPossibleMoves([]);
            return gameCopy;
          }
        } catch {
          setSelectedSquare(null);
          setPossibleMoves([]);
        }
        return prevGame;
      });
    },
    []
  );

  useEffect(() => {
    if (game.turn() === "b" && !game.isGameOver() && redoxchessRef.current && !engineError) {
      const activeGen = gameGenerationRef.current;
      setEngineThinking(true);
      redoxchessRef.current.setPosition(game.fen());
      redoxchessRef.current.getBestMove((move) => {
        if (activeGen !== gameGenerationRef.current) return;
        if (move && move !== "(none)" && move.length >= 4) {
          const from = move.substring(0, 2) as Square;
          const to = move.substring(2, 4) as Square;
          const promoChar = move.length >= 5 ? move[4].toLowerCase() : "q";
          const promotion =
            promoChar === "r" || promoChar === "b" || promoChar === "n" || promoChar === "q"
              ? promoChar
              : "q";
          makeMove(from, to, promotion);
        }
        setEngineThinking(false);
      }, 12);
    }
  }, [game, engineError, makeMove]);

  const getPieceAt = (square: Square): { type: PieceSymbol; color: Color } | null => {
    return game.get(square) || null;
  };

  const handleSquareClick = (square: Square) => {
    if (engineThinking || game.turn() !== "w" || pendingPromotion || game.isGameOver()) return;
    const piece = getPieceAt(square);

    if (selectedSquare) {
      if (possibleMoves.includes(square)) {
        const selectedPiece = getPieceAt(selectedSquare);
        const isPromotion =
          selectedPiece?.type === "p" &&
          selectedPiece.color === "w" &&
          square[1] === "8";

        if (isPromotion) {
          setPendingPromotion({ from: selectedSquare, to: square });
        } else {
          makeMove(selectedSquare, square, "q");
        }
      } else if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true });
        setPossibleMoves(moves.map((m) => m.to as Square));
      } else {
        setSelectedSquare(null);
        setPossibleMoves([]);
      }
    } else if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      const moves = game.moves({ square, verbose: true });
      setPossibleMoves(moves.map((m) => m.to as Square));
    }
  };

  const handleChoosePromotion = (piece: "q" | "r" | "b" | "n") => {
    if (!pendingPromotion) return;
    const { from, to } = pendingPromotion;
    setPendingPromotion(null);
    makeMove(from, to, piece);
  };

  const resetGame = () => {
    gameGenerationRef.current += 1;
    redoxchessRef.current?.stop();
    setEngineThinking(false);
    setPendingPromotion(null);
    setGame(new Chess());
    setSelectedSquare(null);
    setPossibleMoves([]);
    setMoveHistory([]);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setLastMove(null);
    setGameStatus("White's turn");
  };

  const flipBoard = () => {
    setBoardFlipped((prev) => !prev);
  };

  const sendMessage = async () => {
    const trimmed = chatInput.trim();
    if (!trimmed || isTyping) return;

    const userMessage: ChatMessage = { role: "user", content: trimmed };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");
    setIsTyping(true);

    try {
      const historyPayload = [
        ...chatMessages.map((m) => ({
          role: m.role,
          content: m.content,
        })),
        { role: "user" as const, content: trimmed },
      ].slice(-12);

      const configuredUrl = import.meta.env.VITE_CHAT_API_URL?.trim();
      const primaryEndpoint = configuredUrl
        ? configuredUrl.endsWith("/api/chat")
          ? configuredUrl
          : `${configuredUrl.replace(/\/+$/, "")}/api/chat`
        : "/api/chat";

      const postChat = async (endpoint: string) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 10000);
        try {
          return await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: historyPayload }),
            signal: controller.signal,
          });
        } finally {
          clearTimeout(timer);
        }
      };

      let response = await postChat(primaryEndpoint).catch(() => null);
      if ((!response || !response.ok) && primaryEndpoint !== "/api/chat") {
        response = await postChat("/api/chat").catch(() => null);
      }

      if (!response || !response.ok) {
        throw new Error("Chat API unavailable");
      }

      const data = await response.json();
      if (data.choices && data.choices[0]?.message?.content) {
        setChatMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.choices[0].message.content },
        ]);
      } else {
        throw new Error("Invalid response");
      }
    } catch {
      const fallback = getClientPersonaFallback(trimmed);
      setChatMessages((prev) => [...prev, { role: "assistant", content: fallback }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const renderPiece = (piece: { type: PieceSymbol; color: Color } | null) => {
    if (!piece) return null;
    const key = `${piece.color}${piece.type.toUpperCase()}`;
    const svg = PIECES[key];
    if (!svg) return null;
    return <div className="chess-piece" dangerouslySetInnerHTML={{ __html: svg }} />;
  };

  const isSquareLight = (file: string, rank: string): boolean => {
    const fileIndex = "abcdefgh".indexOf(file);
    const rankIndex = parseInt(rank, 10) - 1;
    return (fileIndex + rankIndex) % 2 === 1;
  };

  const renderCapturedPieces = (pieces: string[], color: Color) => {
    return pieces.map((piece, index) => {
      const key = `${color}${piece.toUpperCase()}`;
      const svg = PIECES[key];
      return (
        <div
          key={index}
          className="captured-piece"
          dangerouslySetInnerHTML={{ __html: svg || "" }}
        />
      );
    });
  };

  const formatMoveHistory = () => {
    const formatted: { moveNum: number; white: string; black: string }[] = [];
    for (let i = 0; i < moveHistory.length; i += 2) {
      formatted.push({
        moveNum: Math.floor(i / 2) + 1,
        white: moveHistory[i]?.san || "",
        black: moveHistory[i + 1]?.san || "",
      });
    }
    return formatted;
  };

  return (
    <div className="play-page">
      <div className="play-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
      </div>

      <div className="chess-container">
        {/* Chat Panel */}
        <div className="chat-panel">
          <div className="chat-header">
            <span className="chat-title">💬 Talk with me</span>
          </div>
          <div className="chat-messages" aria-live="polite">
            {chatMessages.map((msg, index) => (
              <div key={index} className={`chat-message ${msg.role}`}>
                <div className="message-content">
                  {renderFormattedInline(msg.content)}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-message assistant">
                <div className="message-content typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
          <div className="chat-input-area">
            <input
              type="text"
              className="chat-input"
              placeholder="Type a message..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={handleKeyPress}
              disabled={isTyping}
              aria-label="Ask Awol a question"
              data-cursor="disable"
            />
            <button
              type="button"
              className="chat-send-btn"
              onClick={sendMessage}
              disabled={isTyping || !chatInput.trim()}
              aria-label="Send message"
              data-cursor="disable"
            >
              ➤
            </button>
          </div>
        </div>

        {/* Board Section */}
        <div className="chess-board-section">
          <div className="player-bar opponent-bar">
            <div className="player-info">
              <div className="player-avatar">
                <img src="/images/mypic.jpeg" alt="Awol" loading="lazy" decoding="async" />
              </div>
              <div className="player-details">
                <span className="player-name">Awol</span>
                <span className="player-rating">
                  {engineError
                    ? "Engine offline"
                    : engineThinking
                    ? "🤔 Thinking..."
                    : "Redox WASM · Depth 12"}
                </span>
              </div>
            </div>
            <div className="captured-pieces">
              {renderCapturedPieces(capturedWhite, "w")}
            </div>
          </div>

          <div className="chess-board-wrapper">
            <div className="chess-board" role="grid" aria-label="Chess board">
              {ranks.map((rank) =>
                files.map((file) => {
                  const square = `${file}${rank}` as Square;
                  const piece = getPieceAt(square);
                  const isLight = isSquareLight(file, rank);
                  const isSelected = selectedSquare === square;
                  const isPossibleMove = possibleMoves.includes(square);
                  const isLastMoveSquare =
                    lastMove && (lastMove.from === square || lastMove.to === square);
                  const isCheck =
                    game.isCheck() && piece?.type === "k" && piece?.color === game.turn();

                  const pieceLabel = piece
                    ? `${piece.color === "w" ? "white" : "black"} ${PIECE_NAMES[piece.type]}`
                    : "empty";

                  return (
                    <div
                      key={square}
                      role="button"
                      tabIndex={0}
                      aria-label={`${square}, ${pieceLabel}`}
                      className={`chess-square ${isLight ? "light" : "dark"} 
                        ${isSelected ? "selected" : ""} 
                        ${isLastMoveSquare ? "last-move" : ""}
                        ${isCheck ? "in-check" : ""}`}
                      onClick={() => handleSquareClick(square)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          handleSquareClick(square);
                        }
                      }}
                      data-cursor="disable"
                    >
                      {file === (boardFlipped ? "h" : "a") && (
                        <span className="coord-rank">{rank}</span>
                      )}
                      {rank === (boardFlipped ? "8" : "1") && (
                        <span className="coord-file">{file}</span>
                      )}

                      {renderPiece(piece)}

                      {isPossibleMove && (
                        <div className={`move-indicator ${piece ? "capture" : ""}`} />
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {pendingPromotion && (
              <div className="promotion-overlay" role="dialog" aria-label="Choose promotion piece">
                <div className="promotion-card">
                  <span>Promote pawn to:</span>
                  <div className="promotion-options">
                    {(["q", "r", "b", "n"] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        className="promotion-btn"
                        aria-label={`Promote to ${PIECE_NAMES[p]}`}
                        onClick={() => handleChoosePromotion(p)}
                      >
                        <span
                          className="promotion-piece-icon"
                          dangerouslySetInnerHTML={{
                            __html: PIECES[`w${p.toUpperCase()}`],
                          }}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="player-bar player-bar-bottom">
            <div className="player-info">
              <div className="player-avatar">
                <span>👤</span>
              </div>
              <div className="player-details">
                <span className="player-name">You</span>
                <span className="player-rating">
                  {playerColor === "w" ? "White" : "Black"}
                </span>
              </div>
            </div>
            <div className="captured-pieces">
              {renderCapturedPieces(capturedBlack, "b")}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="chess-side-panel right-panel">
          <div className="game-status" aria-live="polite">
            <span className={game.isCheck() ? "check" : ""}>{gameStatus}</span>
          </div>

          <div className="move-history">
            <div className="move-history-header">Moves</div>
            <div className="move-history-list">
              {formatMoveHistory().map((move, index) => (
                <div key={index} className="move-row">
                  <span className="move-num">{move.moveNum}.</span>
                  <span className="move-white">{move.white}</span>
                  <span className="move-black">{move.black}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="game-controls">
            <button type="button" onClick={resetGame} className="control-btn" data-cursor="disable">
              New Game
            </button>
            <button type="button" onClick={flipBoard} className="control-btn" data-cursor="disable">
              Flip Board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Play;
