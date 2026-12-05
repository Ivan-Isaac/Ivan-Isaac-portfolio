import { useState } from "react";
import {
  Mail,
  FileDown,
  Check,
  Copy,
  MapPin,
  Award,
  Terminal,
} from "lucide-react";

export default function App() {
  const [copied, setCopied] = useState(false);

  const email = "ivanisaacwork20@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const skills = [
    {
      category: "Programming Languages",
      items: ["Python", "Rust", "Dart", "C++", "Java", "JavaScript", "SQL", "HTML/CSS"],
    },
    {
      category: "Frameworks & AI Libraries",
      items: ["Flutter", "Flask", "PyTorch", "YOLOv8", "face-api.js"],
    },
    {
      category: "Databases & Architecture",
      items: ["SQLite (SQLCipher)", "Redis", "RESTful APIs", "Relational DBs", "JSON Schema"],
    },
    {
      category: "Security & Authentication",
      items: ["JWT Validation", "libsodium / Sodium Data Encryption"],
    },
    {
      category: "Developer Tools & OS",
      items: ["Git", "GitHub", "Linux (Debian/Mint)", "Windows"],
    },
    {
      category: "Hardware & Prototyping",
      items: ["Circuit & Battery Management", "Electronic Troubleshooting", "3D Modeling/Printing (Tinkercad)"],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 antialiased selection:bg-zinc-900 selection:text-white">
      {/* Minimalist Sticky Top Bar */}
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-zinc-200">
        <div className="max-w-3xl mx-auto px-6 h-14 flex items-center justify-between text-sm">
          <a href="#" className="font-mono font-semibold tracking-tight text-zinc-950">
            IIL.
          </a>
          <nav className="flex items-center gap-6 text-zinc-600">
            <a href="#projects" className="hover:text-zinc-950 transition-colors">
              Projects
            </a>
            <a href="#experience" className="hover:text-zinc-950 transition-colors">
              Experience
            </a>
            <a href="#skills" className="hover:text-zinc-950 transition-colors">
              Skills
            </a>
            <a href="#education" className="hover:text-zinc-950 transition-colors">
              Education
            </a>
          </nav>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-16 space-y-16">
        {/* 1. HERO SECTION */}
        <section className="space-y-5">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
              <MapPin className="w-3.5 h-3.5" />
              <span>Penampang, Sabah</span>
              <span>•</span>
              <span>+6016-5879724</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950">
              Ivan Isaac Lupang
            </h1>
            <p className="text-lg text-zinc-600 font-medium">
              Software Engineering Graduate • Applied AI, Backend Security &amp; Cross-Platform Systems
            </p>
          </div>

          <p className="text-zinc-700 leading-relaxed max-w-2xl">
            Software Engineering graduate from Universiti Malaysia Sarawak with a foundation in
            Electrical &amp; Electronic Engineering. Experienced in building edge-computed AI tools,
            real-time computer vision apps, and encrypted Rust REST APIs.
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="/resume/Ivan_Isaac_Lupang_Resume.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-zinc-950 text-white rounded-md hover:bg-zinc-800 transition-colors"
            >
              <FileDown className="w-4 h-4" />
              Resume PDF
            </a>

            <a
              href="https://github.com/ivan-isaac"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-md hover:bg-zinc-100 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
              </svg>
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/ivan-isaac-lupang-0018b4255"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-md hover:bg-zinc-100 transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
              </svg>
              LinkedIn
            </a>

            <button
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-zinc-800 bg-zinc-50 border border-zinc-200 rounded-md hover:bg-zinc-100 transition-colors cursor-pointer"
              title="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-zinc-950" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{email}</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* 2. PROJECTS SECTION */}
        <section id="projects" className="pt-12 border-t border-zinc-200 space-y-6 scroll-mt-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Projects
          </h2>

          <div className="p-6 rounded-lg border border-zinc-200 bg-zinc-50/60 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-lg font-semibold text-zinc-950">
                AuthentiScan – AI Counterfeit Detection App
              </h3>
              <span className="text-xs font-mono text-zinc-500">
                Academic Final Year Project (UNIMAS)
              </span>
            </div>

            <ul className="list-disc list-outside ml-4 space-y-2 text-sm text-zinc-700 leading-relaxed">
              <li>
                Engineered a real-time counterfeit detection mobile application using{" "}
                <strong className="font-medium text-zinc-900">Flutter and Dart</strong>, interfaced
                with an asynchronous{" "}
                <strong className="font-medium text-zinc-900">Python Flask</strong> micro-service.
              </li>
              <li>
                Achieved <strong className="font-medium text-zinc-900">sub-5-second</strong>{" "}
                end-to-end inference latency across multipart image streams by structuring
                non-blocking network requests between client and server.
              </li>
              <li>
                Fine-tuned a <strong className="font-medium text-zinc-900">YOLOv8</strong> computer
                vision model using PyTorch, achieving a{" "}
                <strong className="font-medium text-zinc-900">
                  99.1% Mean Average Precision (mAP50)
                </strong>{" "}
                for identifying macroscopic hardware anomalies.
              </li>
              <li>
                Designed a state-driven graphical interface featuring a custom canvas coordinate
                inverse-scaling engine, ensuring AI bounding boxes render accurately across varying
                mobile screen resolutions.
              </li>
              <li>
                Implemented client-side UI state management and strict JSON schema validation,
                paired with sandboxed, authenticated image ingestion pipelines on the server.
              </li>
            </ul>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Flutter", "Dart", "Python Flask", "PyTorch", "YOLOv8", "JSON Schema"].map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 text-xs font-mono text-zinc-700 bg-white border border-zinc-200 rounded"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 3. WORK EXPERIENCE SECTION */}
        <section id="experience" className="pt-12 border-t border-zinc-200 space-y-6 scroll-mt-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Work Experience
          </h2>

          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h3 className="text-lg font-semibold text-zinc-950">
                  Software Engineering Intern
                </h3>
                <p className="text-sm font-medium text-zinc-700">
                  Sri Komputer Sdn. Bhd. • Kota Kinabalu, Sabah
                </p>
              </div>
              <span className="text-xs font-mono text-zinc-500">03/2025 – 08/2025</span>
            </div>

            <ul className="list-disc list-outside ml-4 space-y-2.5 text-sm text-zinc-700 leading-relaxed">
              <li>
                Engineered an automated check-in web application using HTML5, CSS, and JavaScript,
                leveraging browser camera streams to enable sub-second QR code verification and
                instant attendance record synchronization.
              </li>
              <li>
                Architected an edge-computed facial recognition attendance tool, migrating inference
                from a Python backend to client-side JavaScript (
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded">
                  face-api.js
                </code>
                ) to eliminate server bandwidth costs, backed by an encrypted{" "}
                <strong className="font-medium text-zinc-900">SQLCipher SQLite</strong> database.
              </li>
              <li>
                Formulated the end-to-end system design, Entity Relationship Diagrams (ERDs), and
                frontend mockups for a client-facing web and mobile delivery tracking system,
                mapping out <strong className="font-medium text-zinc-900">Redis</strong> caching and
                secure <strong className="font-medium text-zinc-900">JWT</strong> validation
                frameworks.
              </li>
              <li>
                Developed high-performance backend REST APIs in{" "}
                <strong className="font-medium text-zinc-900">Rust</strong>, integrating{" "}
                <code className="font-mono text-xs bg-zinc-100 px-1 py-0.5 rounded">libsodium</code>{" "}
                encryption and secure connection pooling to protect sensitive data across relational
                databases.
              </li>
              <li>
                Liaised with external stakeholders during technical requirement-gathering sessions,
                translating business workflows into formal system architectures and technical
                proposals.
              </li>
            </ul>
          </div>
        </section>

        {/* 4. TECHNICAL SKILLS SECTION */}
        <section id="skills" className="pt-12 border-t border-zinc-200 space-y-6 scroll-mt-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Technical Skills
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map((group) => (
              <div key={group.category} className="space-y-2">
                <h3 className="text-sm font-semibold text-zinc-900">{group.category}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs font-mono text-zinc-700 bg-zinc-50 border border-zinc-200 rounded"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-xs font-mono text-zinc-500 flex items-center gap-2">
            <Terminal className="w-3.5 h-3.5" />
            <span>Spoken Languages: English (Professional), Malay (Fluent)</span>
          </div>
        </section>

        {/* 5. EDUCATION & CERTIFICATES SECTION */}
        <section id="education" className="pt-12 border-t border-zinc-200 space-y-6 scroll-mt-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-zinc-500">
            Education &amp; Certificates
          </h2>

          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h3 className="text-base font-semibold text-zinc-950">
                  Bachelor of Software Engineering with Honours
                </h3>
                <p className="text-sm text-zinc-700">
                  Universiti Malaysia Sarawak • Kota Samarahan, Sarawak
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500 sm:text-right">
                <div>2022 – 2026</div>
                <div>CGPA 3.33</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <div>
                <h3 className="text-base font-semibold text-zinc-950">
                  Diploma in Electrical and Electronic Engineering
                </h3>
                <p className="text-sm text-zinc-700">
                  Politeknik Kota Kinabalu • Kota Kinabalu, Sabah
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-500 sm:text-right">
                <div>2018 – 2021</div>
                <div>CGPA 3.45</div>
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <Award className="w-4 h-4 text-zinc-700 mt-0.5 shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-zinc-950">
                    Google AI Professional Certificate via Coursera
                  </h3>
                  <p className="text-xs font-mono text-zinc-500">
                    Credential ID: 5WK0WHX2INCT
                  </p>
                </div>
              </div>
              <span className="text-xs font-mono text-zinc-500">Sep 2026</span>
            </div>
          </div>
        </section>

        {/* MINIMALIST FOOTER */}
        <footer className="pt-12 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              {email}
            </a>
          </div>
          <p className="font-mono">© {new Date().getFullYear()} Ivan Isaac Lupang</p>
        </footer>
      </main>
    </div>
  );
}