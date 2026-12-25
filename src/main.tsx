import { createRoot } from "react-dom/client";
import { lazy, Suspense, useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Menu,
  X,
  Brain,
  Network,
  Layers,
  Sparkles,
  Box,
  CodeXml,
  Bot,
  ScanEye,
  MessagesSquare,
  TextCursorInput,
  Bookmark,
  CheckCircle2,
  Route,
  FlaskConical,
  FolderCode,
  Search,
  ChevronLeft,
} from "lucide-react";
import { topics, paths, projects } from "./data";
import "@fontsource-variable/geist/index.css";
import "./style.css";
import { Roadmaps, CareerProgress } from "./Roadmaps";
import Tutor from "./Tutor";

import { Overview, Curriculum, Library, Reading, FAQ } from "./Map";
import {
  phases,
  number,
  lessonLink,
  lessonTitle,
  phaseOf,
  sequence,
  progress,
  library,
} from "./curriculum";
import { ChevronDown } from "lucide-react";
const Tokenizer = lazy(() => import("./Tokenizer"));
const nav = [
  "Topics",
  "Roadmaps",
  "Build it",
  "Interview prep",
  "Deep dives",
  "Library",
];
const slug = (s: string) => s.toLowerCase().replaceAll(" ", "-");
const icons = [
  Brain,
  Network,
  Layers,
  Sparkles,
  TextCursorInput,
  Bot,
  ScanEye,
  MessagesSquare,
];
const descriptions = [
  "Explore the foundations of intelligent systems.",
  "Discover how machines learn from data.",
  "Dive into neural networks and hidden layers.",
  "Create new text, images and more with AI.",
  "Understand tokens and attention.",
  "Design systems that plan and act.",
  "Teach machines to interpret images.",
  "Analyze meaning in human language.",
];
const level = (i: number) =>
  [0, 1, 3, 7, 18, 19, 27, 30, 31].includes(i)
    ? "Beginner"
    : [5, 24, 28, 29, 32, 33].includes(i)
      ? "Advanced"
      : "Intermediate";
function useSaved<T>(key: string, initial: T) {
  const [value, set] = useState<T>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "null") ?? initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* Session remains usable when storage is disabled. */
    }
  }, [value, key]);
  return [value, set] as const;
}
function Brand() {
  return (
    <a className="brand" href="#home">
      <span className="logo" />
      AiVerse <span>Academy</span>
    </a>
  );
}
function Header({ page, name }: { page: string; name: string }) {
  const [open, set] = useState(false);
  const [drop, show] = useState("");
  useEffect(() => {
    const close = (e: Event) => {
      if (!(e.target as Element).closest("header")) {
        show("");
        set(false);
      }
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          show("");
          set(false);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show("");
      }}
    >
      <div className="wrap bar">
        <Brand />
        <nav className={open ? "open" : ""}>
          {nav.map((n) =>
            n === "Topics" || n === "Library" ? (
              <div className="navbox" key={n}>
                <button
                  aria-expanded={drop === n}
                  onClick={() => show(drop === n ? "" : n)}
                >
                  {n}
                  <ChevronDown size={14} />
                </button>
                {drop === n && (
                  <div
                    className="fly"
                    onClick={() => {
                      show("");
                      set(false);
                    }}
                  >
                    {n === "Topics"
                      ? phases.map((p, i) => (
                          <a key={i} href={"#phase/" + i}>
                            <span>{number(i)}</span>
                            {p.title}
                            <small>{p.ids.length} lessons</small>
                          </a>
                        ))
                      : library.map(([title, , to]) => (
                          <a key={to} href={"#" + to}>
                            {title}
                          </a>
                        ))}
                    <a href={"#" + slug(n)}>
                      View {n === "Topics" ? "full curriculum" : "library"}{" "}
                      <ArrowRight size={16} />
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <a
                key={n}
                aria-current={slug(n) === page ? "page" : undefined}
                onClick={() => set(false)}
                href={"#" + slug(n)}
              >
                {n}
              </a>
            ),
          )}
          {open && (
            <a
              href={name ? "#profile" : "#dashboard"}
              onClick={() => set(false)}
            >
              {name ? "Profile" : "My Learning"}
            </a>
          )}
        </nav>
        <div className="actions">
          <a className="signin" href={name ? "#profile" : "#dashboard"}>
            {name ? "Profile" : "My Learning"}
          </a>
          <a className="btn small" href={name ? "#dashboard" : "#profile"}>
            {name ? "Dashboard" : "Get Started"} <ArrowUpRight size={16} />
          </a>
          <button
            className="menu"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => set(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
function Hero({ finished }: { finished: number[] }) {
  return (
    <section className="hero">
      <div className="wrap intro">
        <div className="copy">
          <a className="pill" href="#playground">
            <Sparkles size={15} /> Interactive AI learning
          </a>
          <h1>
            Learn AI.
            <br />
            Build the <span>Future.</span>
          </h1>
          <p>
            Your journey into artificial intelligence starts here. Explore AI
            concepts, master machine learning, and build real-world projects.
          </p>
          <div className="buttons">
            <a
              className="btn"
              href={lessonLink(
                sequence.find((i) => !finished.includes(i)) ?? 0,
              )}
            >
              {finished.length ? "Resume learning" : "Start Learning"}{" "}
              <ArrowRight />
            </a>
            <a className="btn outline" href="#topics">
              <BookOpen /> Curriculum
            </a>
            <a className="labLink" href="#tokenizer">
              <TextCursorInput size={18} /> Tokenizer
            </a>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <svg viewBox="0 0 560 480">
            <ellipse
              cx="280"
              cy="240"
              rx="272"
              ry="146"
              fill="none"
              stroke="#c7c5dd"
              strokeDasharray="5 6"
              transform="rotate(-24 280 240)"
            />
            <path
              d="M45 125 Q60 200 354 365 T520 300"
              stroke="#dedcef"
              fill="none"
              strokeDasharray="4 6"
            />
          </svg>
          <div className="mascot" />
          <i>
            <CodeXml />
          </i>
          <i>
            <Sparkles />
          </i>
          <i>
            <Box />
          </i>
          <b />
          <b />
          <b />
          <b />
          <b />
        </div>
      </div>
    </section>
  );
}
function Heading({
  title,
  to,
  label,
}: {
  title: string;
  to?: string;
  label?: string;
}) {
  return (
    <div className="heading">
      <h2>{title}</h2>
      {to && (
        <a href={"#" + to}>
          {label}
          <ArrowRight size={17} />
        </a>
      )}
    </div>
  );
}
function Cards({ ids, courses = false }: { ids: number[]; courses?: boolean }) {
  return (
    <div className="cards">
      {ids.map((i) => {
        const Icon = icons[i] ?? icons[[0, 2, 4, 3, 5][phaseOf(i)]];
        return (
          <a key={i} className={"topic tone" + (i % 4)} href={"#lesson/" + i}>
            <div className="row">
              <span className="symbol">
                <Icon />
              </span>
              <ArrowUpRight size={19} />
            </div>
            <h3>{courses ? topics[i][1] : topics[i][0]}</h3>
            <p>
              {courses
                ? topics[i][0] + " · " + level(i)
                : (descriptions[i] ?? topics[i][1])}
            </p>
          </a>
        );
      })}
    </div>
  );
}
function Catalog({ courses, done }: { courses: boolean; done: number[] }) {
  const [q, query] = useState(""),
    [filter, set] = useState("All levels");
  const ids = sequence
    .filter((i) => topics[i])
    .filter(
      (i) =>
        topics[i]
          .slice(0, 3)
          .join(" ")
          .toLowerCase()
          .includes(q.trim().toLowerCase()) &&
        (filter === "All levels" ||
          level(i) === filter ||
          (filter === "Completed" && done.includes(i))),
    );
  return (
    <>
      <Heading title={courses ? "Courses" : "Explore AI"} />
      <div className="filters">
        <label>
          <Search size={19} />
          <input
            placeholder={courses ? "Search courses" : "Search topics"}
            aria-label="Search"
            type="search"
            value={q}
            onChange={(e) => query(e.target.value)}
          />
        </label>
        <select
          aria-label="Filter"
          value={filter}
          onChange={(e) => set(e.target.value)}
        >
          {[
            "All levels",
            "Beginner",
            "Intermediate",
            "Advanced",
            "Completed",
          ].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
      {ids.length ? (
        <Cards ids={ids} courses={courses} />
      ) : (
        <p>No matching lessons. Try another search or level.</p>
      )}
    </>
  );
}
function Paths({ done }: { done: number[] }) {
  return (
    <section>
      <Heading title="Learning Paths" to="roadmaps" label="Career roadmaps" />
      <div className="trio">
        {paths.map((p, i) => (
          <a key={i} className="panel" href={"#path/" + i}>
            <Route />
            <h3>{p.name}</h3>
            <small>
              {p.level} · {p.ids.length} lessons · {p.ids.length * 3} min
            </small>
            <p>{p.ids.map((j) => topics[j][0]).join(" → ")}</p>
            <progress
              value={p.ids.filter((j) => done.includes(j)).length}
              max={p.ids.length}
            />
          </a>
        ))}
      </div>
    </section>
  );
}
function Projects() {
  return (
    <section>
      <Heading title="Learn by Building" />
      <div className="trio">
        {projects.map(([title, desc], i) => (
          <a className="panel" key={i} href={"#project/" + i}>
            <FolderCode />
            <h3>{title}</h3>
            <p>{desc}</p>Open project <ArrowRight size={16} />
          </a>
        ))}
      </div>
    </section>
  );
}
function Project({ id }: { id: number }) {
  const [steps, set] = useSaved<number[]>("project" + id, []);
  return (
    <article>
      <a href="#projects">← Projects</a>
      <h2>{projects[id][0]}</h2>
      <p>{projects[id][1]}</p>
      {id === 3 && (
        <a href="#tokenizer">
          Open tokenizer lab <ArrowRight size={16} />
        </a>
      )}
      {projects[id].slice(2).map((s, i) => (
        <label className="step" key={i}>
          <input
            type="checkbox"
            checked={steps.includes(i)}
            onChange={() => set(toggle(steps, i))}
          />
          {s}
        </label>
      ))}
      <a href="#resources">Browse resources →</a>
    </article>
  );
}
function Playground() {
  const [temp, set] = useState(1),
    [sample, pick] = useState("");
  const weights = [0.55, 0.32, 0.1, 0.03].map((v) => v ** (1 / temp)),
    words = ["tea", "coffee", "milk", "soup"];
  const probs = weights.map((v) => v / weights.reduce((a, b) => a + b));
  return (
    <article>
      <FlaskConical />
      <h2>AI Playground</h2>
      <a href="#tokenizer">
        Open tokenizer lab <ArrowRight size={16} />
      </a>
      <h3>Next-token sampling</h3>
      <p>
        Move the temperature slider to see how it changes the odds of each word.
        These are illustrative probabilities, calculated locally.
      </p>
      <div className="panel">
        <h3>
          I poured a cup of <em>{sample || "…"}</em>
        </h3>
        <label>
          Temperature · {temp.toFixed(1)}
          <input
            type="range"
            min=".1"
            max="2"
            step=".1"
            value={temp}
            onChange={(e) => {
              set(+e.target.value);
              pick("");
            }}
          />
        </label>
        {words.map((w, i) => (
          <div className="prob" key={w}>
            {w}
            <progress max={1} value={probs[i]} />
            {(100 * probs[i]).toFixed(1)}%
          </div>
        ))}
        <button
          className="btn"
          onClick={() => {
            let r = Math.random();
            pick(words[probs.findIndex((v) => (r -= v) <= 0)] ?? words[3]);
          }}
        >
          Sample a word <Sparkles />
        </button>
      </div>
    </article>
  );
}
const toggle = (a: number[], i: number) =>
  a.includes(i) ? a.filter((j) => j !== i) : [...a, i];
function App() {
  const [hash, go] = useState(location.hash);
  useEffect(() => {
    const change = () => {
      go(location.hash);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  const [page, raw, track] = (hash.slice(1) || "home").split("/");
  const id = Number(raw),
    path = paths[Number(track)];
  const [name, rename] = useSaved("learner", ""),
    [done, complete] = useSaved<number[]>("done", []),
    [saved, save] = useSaved<number[]>("saved", []);
  const [guess, answer] = useState<number | null>(null);
  useEffect(() => answer(null), [hash]);
  const [milestones, setMilestones] = useSaved<string[]>(
    "academy.careers.v1",
    [],
  );
  const finished = progress(done);
  function content() {
    switch (page) {
      case "topics":
      case "phase":
        return (
          <Curriculum done={finished} selected={phases[id] ? id : undefined} />
        );
      case "roadmaps":
        return (
          <Roadmaps
            slug={raw}
            lessons={finished}
            completed={milestones}
            update={setMilestones}
          />
        );
      case "library":
        return <Library />;
      case "glossary":
      case "interview-prep":
      case "deep-dives":
      case "case":
        return <Reading page={page} id={id} />;
      case "explore":
      case "courses":
        return <Catalog courses={page === "courses"} done={done} />;
      case "learning-paths":
        return <Paths done={done} />;
      case "build-it":
      case "projects":
        return <Projects />;
      case "project":
        if (projects[id]) return <Project id={id} />;
        break;
      case "tokenizer":
        return (
          <Suspense
            fallback={<article role="status">Loading tokenizer…</article>}
          >
            <Tokenizer />
          </Suspense>
        );
      case "playground":
        return <Playground />;
      case "path": {
        const p = paths[id];
        if (!p) break;
        return (
          <article>
            <a href="#learning-paths">← Learning Paths</a>
            <h2>{p.name}</h2>
            <p>
              {p.level} · {p.ids.length * 3} min ·{" "}
              {p.ids.filter((i) => done.includes(i)).length} of {p.ids.length}{" "}
              complete
            </p>
            {p.ids.map((j, i) => (
              <a className="step" key={j} href={"#lesson/" + j + "/" + id}>
                {done.includes(j) ? <CheckCircle2 /> : i + 1} {topics[j][1]}{" "}
                <ArrowRight />
              </a>
            ))}
          </article>
        );
      }
      case "lesson": {
        const t = topics[id];
        if (!t) break;
        const inMap = track === "map";
        const position = sequence.indexOf(id);
        const phase = phaseOf(id);
        const next = path ? path.ids[path.ids.indexOf(id) + 1] : undefined;
        return (
          <article>
            <div className="row">
              <a
                href={
                  inMap
                    ? "#phase/" + phase
                    : path
                      ? "#path/" + track
                      : "#courses"
                }
              >
                <ChevronLeft size={17} />
                {inMap ? phases[phase].title : path?.name || "Courses"}
              </a>
              <button onClick={() => save(toggle(saved, id))}>
                <Bookmark
                  size={18}
                  fill={saved.includes(id) ? "currentColor" : "none"}
                />{" "}
                {saved.includes(id) ? "Saved" : "Save"}
              </button>
            </div>
            {inMap && (
              <div className="eyebrow crumb">
                Phase {number(phase)} · Lesson {position + 1} of{" "}
                {sequence.length}
              </div>
            )}
            <h2>{t[1]}</h2>
            <small>
              {t[0]} · {level(id)}
            </small>
            <p>{t[2]}</p>
            <div className="panel">{t[3]}</div>
            {(id === 18 || id === 4) && (
              <a className="btn outline" href="#tokenizer">
                Try the tokenizer <ArrowRight />
              </a>
            )}
            <Tutor context={t.slice(0, 4).join("\n")} />
            <h3>{t[4]}</h3>
            {[0, 1].map((i) => (
              <button
                className={
                  "step " +
                  (guess === i ? (guess === t[7] ? "correct" : "wrong") : "")
                }
                key={i}
                onClick={() => {
                  answer(i);
                  if (i === t[7] && !done.includes(id)) complete([...done, id]);
                }}
              >
                {t[5 + i]}
              </button>
            ))}
            {guess !== null && (
              <p role="status">
                {guess === t[7]
                  ? "Correct! Lesson complete."
                  : "Take another look at the example and try again."}
              </p>
            )}
            {inMap ? (
              <div className="row paging">
                <a
                  href={
                    position ? lessonLink(sequence[position - 1]) : "#topics"
                  }
                >
                  ← {position ? "Previous" : "Curriculum"}
                </a>
                <a
                  className="btn"
                  href={
                    position + 1 < sequence.length
                      ? lessonLink(sequence[position + 1])
                      : "#dashboard"
                  }
                >
                  {position + 1 < sequence.length
                    ? "Next lesson"
                    : "My learning"}{" "}
                  <ArrowRight />
                </a>
              </div>
            ) : (
              done.includes(id) && (
                <a
                  className="btn"
                  href={
                    next !== undefined
                      ? "#lesson/" + next + "/" + track
                      : path
                        ? "#path/" + track
                        : "#dashboard"
                  }
                >
                  {next !== undefined
                    ? "Next lesson"
                    : path
                      ? "Return to path"
                      : "My learning"}{" "}
                  <ArrowRight />
                </a>
              )
            )}
          </article>
        );
      }
      case "profile":
        return (
          <article>
            <h2>{name ? "Edit profile" : "Local learner profile"}</h2>
            <p>
              Your profile, bookmarks and progress stay in this browser. Anyone
              using this browser can access them.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const n = String(
                  new FormData(e.currentTarget).get("name"),
                ).trim();
                if (n) {
                  rename(n);
                  location.hash = "dashboard";
                }
              }}
            >
              <input
                name="name"
                required
                maxLength={36}
                pattern=".*\S.*"
                defaultValue={name}
                aria-label="Display name"
                placeholder="Display name"
              />
              <button className="btn">
                Continue <ArrowRight />
              </button>
            </form>
          </article>
        );
      case "dashboard":
        return (
          <>
            <Heading
              title={name ? "Welcome, " + name : "My learning"}
              to="profile"
              label="Profile"
            />
            <p>
              {finished.length} of {sequence.length} lessons completed
            </p>
            <CareerProgress completed={milestones} />
            <Overview done={finished} />
            <Paths done={done} />
            <Heading title="Bookmarks" />
            {saved.length ? (
              <Cards ids={saved} />
            ) : (
              <a href="#courses">Browse lessons to save →</a>
            )}
          </>
        );
      case "resources":
        return (
          <article>
            <h2>Resources</h2>
            {[
              ["Teachable Machine", "https://teachablemachine.withgoogle.com/"],
              [
                "Google Machine Learning Crash Course",
                "https://developers.google.com/machine-learning/crash-course",
              ],
              ["PyTorch Tutorials", "https://pytorch.org/tutorials/"],
              [
                "Hugging Face LLM Course",
                "https://huggingface.co/learn/llm-course/",
              ],
            ].map(([n, url]) => (
              <a
                className="step"
                href={url}
                key={n}
                target="_blank"
                rel="noreferrer"
              >
                {n}
                <ArrowUpRight />
              </a>
            ))}
          </article>
        );
      default:
        return (
          <>
            <Overview done={finished} />
            <Reading page="deep-dives" id={0} />
            <Projects />
            <Library />
            <FAQ />
            <section className="cta">
              <h2>Start with the basics</h2>
              <div className="starters">
                {sequence.slice(0, 3).map((i) => (
                  <a className="step" key={i} href={lessonLink(i)}>
                    {lessonTitle(i)}
                    <ArrowRight />
                  </a>
                ))}
              </div>
            </section>
          </>
        );
    }
    return <a href="#home">Return home</a>;
  }
  return (
    <>
      <Header key={hash} page={page} name={name} />
      <main>
        {page === "home" && <Hero finished={finished} />}
        <div className="wrap body" key={hash}>
          {content()}
        </div>
      </main>
      <footer className="wrap">
        <Brand />
        <a href="http://localhost:5173/learn">
          AiVerse interactive course <ArrowUpRight size={15} />
        </a>
        <a href="#dashboard">My Learning</a>
        <a href="#topics">Curriculum</a>
        <a href="#interview-prep">Interview prep</a>
        <a href="#resources">Resources</a>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
