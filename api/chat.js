// Multi-provider AI Chat Service with Google Gemini, OpenRouter, OpenAI, Groq & Zero-Key Fallback

const SYSTEM_FACTS = {
  name: "Awol Ibrahim Ayalew",
  title: "Full-Stack Web & Cross-Platform Mobile Developer",
  location: "Addis Ababa, Ethiopia",
  email: "abumahilkerim@gmail.com",
  phone: "+251 918 982 161",
  experienceYears: 3,
  education: "Dire Dawa University (2021 - Present), 5th-year Software Engineering student pursuing a B.Sc. in Software Engineering",
  portfolio: "https://awol-ibrahim.vercel.app",
  linkedin: "https://www.linkedin.com/in/awolbuilds",
  github: "https://github.com/metiinie",
  roles: [
    "AfterQuery (Software Engineer - Applied AI, Nov 2026 - Present, Remote, San Francisco, US)",
    "AfterQuery (Full-Stack Software Engineer - Testing & Evaluation, Aug 2026 - Oct 2026, Remote, San Francisco, US)",
    "Addis Ababa City Administration (Civic Eye platform, Laravel + Vue.js + PostgreSQL)",
    "Qelem Meda Technologies (Software Engineering Intern, React + Node.js + PostgreSQL)",
    "Fanos Tech P.L.C (Municipal Code Enforcement Management System, Laravel + Filament)",
    "Zemenay Tech (Software Engineering Intern, Agile Sprint Delivery)"
  ],
  skills: {
    languages: "JavaScript, TypeScript, PHP, Python, HTML5, CSS3, SQL",
    frontend: "React.js, Next.js, Vue.js, React Native, Tailwind CSS, shadcn/ui, Bootstrap, Redux Toolkit",
    backend: "Node.js, NestJS, Laravel, FastAPI, Django, Flask, SQLAlchemy, Alembic, RESTful APIs",
    databases: "PostgreSQL (including Neon serverless), MySQL, SQLite, MongoDB, Firestore, Redis, Elasticsearch",
    cloud: "Docker, GCP, AWS, Serverless Cloud Functions, Kafka, RabbitMQ, CI/CD pipelines, Vercel, Render, Firebase, IIS",
    tools: "Git, Postman, VS Code, Filament, OpenCV, Playwright",
    cybersecurity: "Cybersecurity (What I Do specialized focus — completing security bootcamps & AppSec labs)"
  },
  projects: [
    {
      name: "Code Enforcement Management System (ICAMS / Denb)",
      tags: "Laravel, Filament, Next.js, PWA, Dexie.js (Offline-First)",
      desc: "Deployed live municipal government platform (https://denb.aacea.gov.et/) digitizing urban rule-violation tracking and public awareness campaigns with full audit trails and offline-first mobile synchronization."
    },
    {
      name: "Soily",
      tags: "Next.js App Router PWA, Tailwind CSS, Leaflet OSM, EN/AM/OM i18n, Playwright, Python AI Agent, SQLite",
      desc: "Plot-level agricultural decision-support AI agent for smallholder farmers: remembers each plot, recommends seasonal actions, explains why in the farmer's language (English, Amharic, Afaan Oromo), and learns from harvests without auto-modifying validated agronomic rules."
    },
    {
      name: "Enqu Made",
      tags: "Next.js (App Router, TypeScript), Tailwind CSS, shadcn/ui, FastAPI (Python 3.12), PostgreSQL, SQLAlchemy 2.0, Alembic, Argon2id, Cloudinary/S3",
      desc: "Mobile-first marketplace for Ethiopian handmade art and crafts featuring verified artisan listings, customer order tracking, admin verification/moderation/refunds/payouts, and a transparent Best-selling Artisans leaderboard in Africa/Addis_Ababa time."
    },
    {
      name: "Lib le Lib",
      tags: "React Native, Expo, NestJS, PostgreSQL",
      desc: "Privacy-first mobile support and connection platform for people living with HIV, designed with strict privacy boundaries and medical verification."
    },
    {
      name: "Civic Eye",
      tags: "Laravel, Vue.js, PostgreSQL, Geolocation",
      desc: "Community-driven public infrastructure reporting platform built for the Addis Ababa City Administration Innovation & Technology Development Bureau. Citizens submit issues with photo & GPS evidence; city administrators manage and verify repairs."
    },
    {
      name: "Safeland Cafe",
      tags: "Next.js, Node.js, WebSockets, PostgreSQL",
      desc: "Role-based QR code restaurant ordering platform in Hawassa, Ethiopia featuring real-time synchronized kitchen display (KDS), waiter, and manager dashboards."
    },
    {
      name: "Ethiopian Farmers Market Platform",
      tags: "Next.js, Node.js, Express, PostgreSQL, Prisma",
      desc: "B2B agricultural marketplace connecting smallholder farmers directly with commercial buyers (restaurants, hotels, exporters) with structured order fulfillment."
    },
    {
      name: "Face Recognition Attendance System",
      tags: "Python, OpenCV, Computer Vision, Biometric AI",
      desc: "Automated employee attendance tracking system utilizing facial recognition algorithms and an administrative control dashboard."
    },
    {
      name: "Unique Equb",
      tags: "React Native, Expo, TypeScript, Jest",
      desc: "Mobile-first digital platform modernizing traditional rotating savings and credit associations (Equb) with verifiable invariants."
    },
    {
      name: "WOOD CARVO",
      tags: "Django 5, DRF, Next.js, TypeScript, Tailwind, next-intl",
      desc: "Bespoke furniture workshop showcase in Addis Ababa with trilingual internationalization (English, Amharic, Afaan Oromo) and direct Telegram/WhatsApp inquiry flows."
    },
    {
      name: "Edmealem Ejigu Business Group",
      tags: "HTML5, CSS3, JavaScript, B2B Portal",
      desc: "Corporate web portal for an Ethiopian trading and investment conglomerate across industrial imports, agricultural exports, logistics, and hospitality."
    },
    {
      name: "Multi-Vendor Food Delivery Platform",
      tags: "React.js, Redux Toolkit, Cloud Functions",
      desc: "Real-time logistics platform connecting customers, delivery drivers, and kitchen preparation stations."
    }
  ]
};

function findProject(namePart) {
  const target = namePart.toLowerCase();
  return SYSTEM_FACTS.projects.find((proj) => proj.name.toLowerCase().includes(target));
}

// Built-in intelligent persona generator when no external API key is configured or when APIs are unreachable
function generatePersonaResponse(userMessage) {
  const query = (userMessage || "").toLowerCase().trim();

  // Greetings
  if (/^(hi|hello|hey|hola|greetings|selam|halo|good\s*(morning|afternoon|evening))/i.test(query)) {
    return `Hello! I'm ${SYSTEM_FACTS.name} 👋 Full-Stack Web and Cross-Platform Mobile Developer based in ${SYSTEM_FACTS.location}.\n\nGreat to meet you! Feel free to ask me about my engineering work at AfterQuery, projects like Soily, Enku Made, Civic Eye, or Safeland Cafe, my tech stack, or make a move and let's play chess!`;
  }

  // Who are you / about
  if (/who are you|about you|tell me about yourself|introduce|bio/i.test(query)) {
    return `I am ${SYSTEM_FACTS.name}, a Software Engineer - Applied AI at AfterQuery and Full-Stack Web & Cross-Platform Mobile Developer with ${SYSTEM_FACTS.experienceYears} years of experience building secure, role-based systems and high-throughput AI data pipelines.\n\nI'm pursuing my B.Sc. in Software Engineering at Dire Dawa University and have delivered platforms ranging from Applied AI agents (Soily) and artisan marketplaces (Enqu Made) to municipal systems like Civic Eye for the Addis Ababa City Administration.`;
  }

  // Specific project queries
  if (/soily|plot|agronom/i.test(query)) {
    const p = findProject("Soily");
    return `**Soily — Plot-Level Agricultural Decision-Support Agent:**\n\n• **Principles:** Plot-first. Decision-driven. Explainable. Harvest-informed.\n• **Tech Stack:** ${p.tags}\n• **What it does:** ${p.desc}\n• **GitHub:** https://github.com/metiinie/Soily-Ai`;
  }

  if (/enku|enqu|artisan|handmade|craft/i.test(query)) {
    const p = findProject("Enqu Made");
    return `**Enqu Made — Ethiopian Handmade Art & Crafts Marketplace:**\n\n• **Tech Stack:** ${p.tags}\n• **What it does:** ${p.desc}\n• **Live Link:** https://enqu-made.vercel.app/\n• **GitHub:** https://github.com/metiinie/Enqu_Made`;
  }

  if (/civic\s*eye/i.test(query)) {
    const p = findProject("Civic Eye");
    return `**Civic Eye** is one of my key government projects:\n\n• **Client:** Addis Ababa City Administration (Innovation & Technology Development Bureau)\n• **Tech Stack:** ${p.tags}\n• **What it does:** ${p.desc}\n• **Outcome:** Successfully delivered with official completion certification.`;
  }

  if (/code\s*enforcement|denb|icams/i.test(query)) {
    const p = findProject("Code Enforcement");
    return `**Code Enforcement Management System (ICAMS / Denb):**\n\n• **Client:** Addis Ababa City Government (via Fanos Tech)\n• **Tech Stack:** ${p.tags}\n• **What it does:** ${p.desc}\n• **Key Features:** Offline-first IndexedDB synchronization via Dexie.js so field officers can inspect properties even without active mobile data.\n• **Live Link:** https://denb.aacea.gov.et/\n• **GitHub:** https://github.com/metiinie/Code-Enforcement`;
  }

  if (/safe\s*land|cafe|qr\s*order/i.test(query)) {
    const p = findProject("Safeland Cafe");
    return `**Safeland Cafe Ordering System:**\n\n• **Location:** Hawassa, Ethiopia\n• **Tech Stack:** ${p.tags}\n• **Architecture:** Zero-download QR code table ordering synchronized with live kitchen display systems (KDS) via WebSockets for zero order bottlenecks.`;
  }

  if (/wood\s*carvo|furniture/i.test(query)) {
    const p = findProject("WOOD CARVO");
    return `**WOOD CARVO Showcase & Inquiry Platform:**\n\n• **Location:** Addis Ababa, Ethiopia\n• **Tech Stack:** ${p.tags}\n• **Highlights:** Trilingual support (English, Amharic, Afaan Oromo), Django REST Framework backend, Next.js edge caching, and automated Telegram broadcasting for incoming customer inquiries.`;
  }

  if (/farmers\s*market|agriculture|farm/i.test(query)) {
    const p = findProject("Ethiopian Farmers Market");
    return `**Ethiopian Farmers Market Platform:**\n\n• **Tech Stack:** ${p.tags}\n• **Impact:** Facilitates B2B transactions connecting smallholder farmers directly with commercial buyers (hotels, restaurants, wholesalers), structuring trade and delivery verification.`;
  }

  if (/edmealem|corporate/i.test(query)) {
    const p = findProject("Edmealem");
    return `**Edmealem Ejigu Business Group Portal:**\n\n• **Tech Stack:** ${p.tags}\n• **Overview:** A high-performance corporate web portal representing an Ethiopian trading and investment conglomerate across industrial imports, agricultural exports, and hospitality.\n• **Live Link:** https://edmialem-ejigu.vercel.app/`;
  }

  if (/face\s*recognition|attendance|opencv|biometric/i.test(query)) {
    const p = findProject("Face Recognition");
    return `**Face Recognition Attendance System:**\n\n• **Tech Stack:** ${p.tags}\n• **Engineering:** Utilizes OpenCV facial detection and embeddings to automate employee clock-ins with anti-spoofing checks and an administrative monitoring dashboard.`;
  }

  if (/lib\s*le\s*lib|hiv/i.test(query)) {
    const p = findProject("Lib le Lib");
    return `**Lib le Lib Platform:**\n\n• **Tech Stack:** ${p.tags}\n• **Purpose:** Privacy-first mobile support and peer connection for individuals living with HIV, engineered with strict data compartmentalization and medical verification gates.`;
  }

  if (/unique\s*equb|equb|savings/i.test(query)) {
    const p = findProject("Unique Equb");
    return `**Unique Equb Digital Management:**\n\n• **Tech Stack:** ${p.tags}\n• **Concept:** Digitizes traditional Ethiopian rotating savings groups (Equb) with algorithmic lottery distribution, invariant state validation, and full audit logs.`;
  }

  // All Projects
  if (/project|portfolio|work|what have you built|case stud/i.test(query)) {
    return `Here are some of my standout engineering projects:\n\n1. **Code Enforcement Management System (ICAMS / Denb)** — Deployed live municipal violation tracking platform with offline-first PWA (https://denb.aacea.gov.et/)\n2. **Soily** — Plot-level agricultural decision-support AI agent (Next.js PWA, Leaflet OSM, Python AI Agent, SQLite)\n3. **Enqu Made** — Mobile-first Ethiopian handmade crafts marketplace (Next.js, shadcn/ui, FastAPI Python 3.12, PostgreSQL)\n4. **Lib le Lib** — Privacy-first HIV support & verification mobile platform (React Native, Expo, NestJS, PostgreSQL)\n5. **Civic Eye** — Public infrastructure reporting platform for Addis Ababa City Administration (Laravel, Vue.js, PostgreSQL)\n6. **Safeland Cafe** — Real-time QR ordering and live kitchen KDS in Hawassa (Next.js, Node.js, WebSockets)\n\nYou can also click **See All Works** on this portfolio for in-depth case studies!`;
  }

  if (/cyber|security|bootcamp|owasp/i.test(query)) {
    return `My specialized focus in **What I Do** is **Cybersecurity** — I'm actively completing cybersecurity bootcamps and hands-on AppSec labs (OWASP, auth & API hardening) alongside my production work implementing RBAC, Argon2id sessions, audit trails, and strict privacy isolation.`;
  }

  // Skills / Tech stack
  if (/skill|tech\s*stack|stack|technolog|language|framework|python|django|fastapi|react|vue|laravel|node/i.test(query)) {
    return `My core technical stack includes:\n\n• **Languages:** ${SYSTEM_FACTS.skills.languages}\n• **Frontend:** ${SYSTEM_FACTS.skills.frontend}\n• **Backend:** ${SYSTEM_FACTS.skills.backend}\n• **Databases & Caching/Search:** ${SYSTEM_FACTS.skills.databases}\n• **Cloud, Messaging & DevOps:** ${SYSTEM_FACTS.skills.cloud}\n• **What I Do (Specialized Focus):** ${SYSTEM_FACTS.skills.cybersecurity}\n\nPython and Applied AI are core production skills (Soily AI, Face Recognition, Enqu Made, AfterQuery).`;
  }

  // Experience / Jobs / Internships
  if (/experience|career|job|intern|company|companies|work history|afterquery/i.test(query)) {
    return `My professional software engineering background:\n\n• **AfterQuery (Remote, San Francisco, US)** — Software Engineer - Applied AI (Nov 2026 – Present): Scaling web (Next.js) and desktop (Python) data-capturing workflows, high-throughput pipelines (GCP/AWS, Redis, Elasticsearch, Kafka, RabbitMQ), and LLM evaluation / HITL systems.\n• **AfterQuery (Remote, San Francisco, US)** — Full-Stack Software Engineer - Testing & Evaluation (Aug 2026 – Oct 2026): Full-stack testing and evaluation apps with TypeScript, React, Node.js, SQL, REST APIs, input validation, and RBAC.\n• **Addis Ababa City Administration (IT Bureau)** — Fullstack Developer (Freelance): Delivered the Civic Eye platform.\n• **Qelem Meda Technologies** — Software Engineering Intern: Production fullstack features with React, Node.js, and PostgreSQL.\n• **Fanos Tech P.L.C** — Fullstack Developer (Freelance): Built the municipal Code Enforcement System.\n• **Zemenay Tech** — Software Engineering Intern: Client-facing agile sprint development.`;
  }

  // Education / University / Degree
  if (/education|degree|university|college|study|graduat|school|student/i.test(query)) {
    return `I am currently in school as a **5th-year Software Engineering student** pursuing my B.Sc. in Software Engineering at **Dire Dawa University**.\n\nMy studies have established deep foundations in data structures, algorithms, database systems, distributed architectures, and agile engineering practices alongside my real-world software delivery.`;
  }

  // Contact / Hire / Phone / Email
  if (/contact|email|phone|hire|reach|call|telegram|message|interview/i.test(query)) {
    return `I'd love to connect with you! Here is how you can reach me:\n\n• 📧 **Email:** [${SYSTEM_FACTS.email}](mailto:${SYSTEM_FACTS.email})\n• 📱 **Phone:** ${SYSTEM_FACTS.phone}\n• 📍 **Location:** ${SYSTEM_FACTS.location}\n• 🔗 **LinkedIn:** [${SYSTEM_FACTS.linkedin}](${SYSTEM_FACTS.linkedin})\n• 🐙 **GitHub:** [${SYSTEM_FACTS.github}](${SYSTEM_FACTS.github})\n\nYou can also drop a message using the Contact section on the homepage!`;
  }

  // Chess questions
  if (/chess|move|game|board|king|queen|knight|bishop|pawn|checkmate|engine|redox/i.test(query)) {
    return `I love chess! This page is running the **Redox Chess engine** in WebAssembly alongside my AI persona.\n\nJust like in software engineering, chess is all about positional control, calculating trade-offs, and anticipating your opponent's moves. Make a move on the board and let's play!`;
  }

  // Default intelligent response
  return `Thanks for asking! As a Software Engineer - Applied AI at AfterQuery and Full-Stack Web & Cross-Platform Mobile Developer, I specialize in translating complex business requirements into clean, practical, and scalable software.\n\nYou can ask me specifically about:\n• My Applied AI & engineering work at **AfterQuery**\n• Flagship projects (**Soily**, **Enqu Made**, **Civic Eye**, **Code Enforcement**, **Safeland Cafe**, **WOOD CARVO**)\n• My tech stack (Next.js, React, TypeScript, Python, FastAPI, Laravel, PostgreSQL, Redis, Kafka, GCP/AWS)\n• Contact details or hiring availability. What would you like to know?`;
}

// 1. Google Gemini API (Free tier from https://aistudio.google.com)
async function callGemini(apiKey, messages) {
  const systemMsg = messages.find((m) => m.role === "system");
  const chatMsgs = messages.filter((m) => m.role !== "system");

  const contents = chatMsgs.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }]
  }));

  if (contents.length === 0) {
    contents.push({ role: "user", parts: [{ text: "Hello" }] });
  }

  const payload = {
    contents,
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 350
    }
  };

  if (systemMsg && systemMsg.content) {
    payload.systemInstruction = {
      parts: [{ text: systemMsg.content }]
    };
  }

  // Models to attempt (Gemini 2.5 Flash, 2.0 Flash, 1.5 Flash)
  const models = ["gemini-2.0-flash", "gemini-1.5-flash", "gemini-2.5-flash"];

  for (const model of models) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const data = await response.json();
      if (response.ok && data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        return {
          ok: true,
          status: 200,
          data: {
            choices: [
              {
                message: {
                  role: "assistant",
                  content: data.candidates[0].content.parts[0].text
                }
              }
            ]
          }
        };
      }
    } catch {
      // try next model
    }
  }

  return { ok: false, status: 500, error: "Gemini models unreachable" };
}

// 2. OpenRouter API (Free models supported, e.g. meta-llama/llama-3.2-3b-instruct:free)
async function callOpenRouter(apiKey, messages) {
  const models = [
    "google/gemini-2.0-flash-exp:free",
    "meta-llama/llama-3.2-3b-instruct:free",
    "meta-llama/llama-3.1-8b-instruct:free",
    "openrouter/auto"
  ];

  for (const model of models) {
    try {
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "https://awol-ibrahim.vercel.app",
          "X-Title": "Awol Ibrahim Portfolio"
        },
        body: JSON.stringify({
          model,
          messages,
          temperature: 0.7,
          max_tokens: 350
        })
      });
      const data = await response.json();
      if (response.ok && data.choices && data.choices[0]?.message?.content) {
        return { ok: true, status: 200, data };
      }
    } catch {
      // try next model
    }
  }
  return { ok: false, status: 500, error: "OpenRouter request failed" };
}

// 3. OpenAI or Groq Compatible API
async function callOpenAICompatible(url, apiKey, model, messages) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
        max_tokens: 350
      })
    });
    const data = await response.json();
    return { ok: response.ok, status: response.status, data };
  } catch (err) {
    return { ok: false, status: 500, error: err.message };
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0) {
    return res.status(400).json({ error: "Messages must be a non-empty array" });
  }

  const userMessages = messages.filter((m) => m.role === "user");
  const lastUserPrompt = userMessages[userMessages.length - 1]?.content || "";

  // 1. Try Google Gemini API (Recommended free tier)
  const geminiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY;
  if (geminiKey) {
    const geminiRes = await callGemini(geminiKey, messages);
    if (geminiRes.ok) {
      return res.status(200).json(geminiRes.data);
    }
    console.warn("Gemini call failed, checking next provider...");
  }

  // 2. Try OpenRouter API
  const openRouterKey = process.env.OPENROUTER_API_KEY;
  if (openRouterKey) {
    const openRouterRes = await callOpenRouter(openRouterKey, messages);
    if (openRouterRes.ok) {
      return res.status(200).json(openRouterRes.data);
    }
    console.warn("OpenRouter call failed, checking next provider...");
  }

  // 3. Try OpenAI API
  const openAIKey = process.env.OPENAI_API_KEY;
  if (openAIKey) {
    const openAIRes = await callOpenAICompatible(
      "https://api.openai.com/v1/chat/completions",
      openAIKey,
      "gpt-4o-mini",
      messages
    );
    if (openAIRes.ok && openAIRes.data?.choices?.[0]?.message?.content) {
      return res.status(200).json(openAIRes.data);
    }
  }

  // 4. Try Groq API (if key is present)
  const groqKey = process.env.GROQ_API_KEY;
  if (groqKey) {
    const groqRes = await callOpenAICompatible(
      "https://api.groq.com/openai/v1/chat/completions",
      groqKey,
      "llama-3.3-70b-versatile",
      messages
    );
    if (groqRes.ok && groqRes.data?.choices?.[0]?.message?.content) {
      return res.status(200).json(groqRes.data);
    }
  }

  // 5. Zero-Key Fallback: Always respond with Awol's intelligent persona
  // This guarantees the portfolio chat NEVER breaks or shows a 500 error to clients!
  const fallbackAnswer = generatePersonaResponse(lastUserPrompt);
  return res.status(200).json({
    choices: [
      {
        message: {
          role: "assistant",
          content: fallbackAnswer
        }
      }
    ],
    mode: "knowledge-engine"
  });
}
