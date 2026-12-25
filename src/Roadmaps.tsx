import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  ChartNoAxesCombined,
  Database,
  Network,
  ScanEye,
  Workflow,
  Microscope,
  ClipboardList,
  Check,
  type LucideIcon,
} from "lucide-react";
import { lessonLink, lessonTitle, number } from "./curriculum";

const mlGuide =
  "https://cloud.google.com/learn/certification/machine-learning-engineer";
type Career = {
  id: string;
  role: string;
  icon: LucideIcon;
  group: string;
  work: string;
  start: string;
  skills: string;
  project: string;
  stages: [title: string, task: string, lesson: number][];
  interview: string;
  guide: [string, string];
};

export const careers: Career[] = [
  {
    id: "ai-engineer",
    role: "AI Application Engineer",
    icon: Bot,
    group: "Applications",
    work: "Build assistants that answer questions using trusted documents.",
    start: "You can write a Python function, call an API and read JSON.",
    skills: "Python · LLMs · RAG · Evaluation",
    project: "A handbook assistant with citations",
    stages: [
      [
        "Set a baseline",
        "Choose five public documents. Write ten answerable questions and five with missing answers. Save the expected sources before testing.",
        27,
      ],
      [
        "Plan the context",
        "Try the same passage in two models in the tokenizer lab. Record both counts and decide how much space to reserve for the reply.",
        18,
      ],
      [
        "Retrieve evidence",
        "Split documents into passages with source IDs. Compare keyword search with embedding search. Count how often a correct source appears in the first three results.",
        23,
      ],
      [
        "Test the assistant",
        "Generate answers with citations. Check whether each citation supports its claim and count correct refusals on missing answers. Include one failed case and your fix in the demo.",
        30,
      ],
    ],
    interview:
      "The right passage appears in search, but the answer is wrong. What would you inspect next?",
    guide: [
      "Hugging Face retrieval tutorial",
      "https://huggingface.co/learn/cookbook/en/advanced_rag",
    ],
  },
  {
    id: "data-scientist",
    role: "Data Scientist",
    icon: ChartNoAxesCombined,
    group: "Data",
    work: "Turn messy observations into a decision a team can act on.",
    start:
      "You can filter a spreadsheet and explain an average. Learn SQL joins and basic probability alongside the first stage.",
    skills: "SQL · Python · Statistics · Visualization",
    project: "A bike rental demand forecast",
    stages: [
      [
        "Frame the decision",
        "Use public bike rental records. Define when a station needs restocking and which observations would be available the evening before.",
        0,
      ],
      [
        "Explore demand",
        "Group trips by station, hour and weekday using SQL. Chart missing hours and show how you distinguish missing records from zero rentals.",
        19,
      ],
      [
        "Forecast a held-out week",
        "Compare last week’s counts with a regression model using earlier weeks only. Report mean absolute error by station on a later validation week.",
        22,
      ],
      [
        "Recommend an action",
        "Freeze the model and score a final untouched week. Write a one-page restocking recommendation with a chart, an uncertainty and a station where the forecast failed.",
        31,
      ],
    ],
    interview:
      "Average error falls, but the busiest station runs out of bikes more often. How would you change the evaluation?",
    guide: [
      "BLS data scientist profile",
      "https://www.bls.gov/ooh/math/data-scientists.htm",
    ],
  },
  {
    id: "ml-engineer",
    role: "Machine Learning Engineer",
    icon: Network,
    group: "Models",
    work: "Train, evaluate and serve models that make repeatable predictions.",
    start:
      "You can use Python, Git and arrays. Review probability and linear algebra before training.",
    skills: "Python · scikit-learn · APIs · Testing",
    project: "A support ticket routing API",
    stages: [
      [
        "Prepare examples",
        "Label sample tickets by team. Group messages from the same conversation before splitting them. Save the split and label definitions.",
        19,
      ],
      [
        "Build a baseline",
        "Compare a majority-class rule with TF-IDF and logistic regression. Package preprocessing and prediction together in a scikit-learn pipeline.",
        1,
      ],
      [
        "Choose a threshold",
        "Use validation results to send uncertain tickets to human review. Report per-team recall and the percentage of tickets sent for review on a fresh test set.",
        30,
      ],
      [
        "Serve predictions",
        "Expose a JSON endpoint. Test empty text, unfamiliar terms and normal tickets. Show that the API and offline pipeline agree on ten fixed examples.",
        32,
      ],
    ],
    interview:
      "Offline scores look strong but live predictions differ. How would you isolate a preprocessing mismatch?",
    guide: ["Google Cloud ML engineering skills", mlGuide],
  },
  {
    id: "data-engineer",
    role: "Data Engineer",
    icon: Database,
    group: "Data",
    work: "Build reliable datasets for analytics and model training.",
    start: "You can write a SQL query and read a CSV file in Python.",
    skills: "SQL · Python · Data modeling · Pipelines",
    project: "A reproducible daily feature table",
    stages: [
      [
        "Define the table",
        "Create sample order events with timestamps, customer IDs and amounts. Document the grain of each row and the rules for missing values.",
        1,
      ],
      [
        "Validate incoming data",
        "Load two batches into DuckDB. Quarantine invalid amounts and duplicate IDs. Reconcile accepted and rejected counts with the input totals.",
        19,
      ],
      [
        "Build historical features",
        "Compute trailing seven-day totals per customer using only prior events. Add a test proving tomorrow’s orders cannot alter today’s features.",
        22,
      ],
      [
        "Recover a failed run",
        "Rerun a batch and verify row counts and sums stay the same. Simulate a late event and document how to rebuild affected dates and alert on stale data.",
        32,
      ],
    ],
    interview:
      "A batch arrives two days late. Which partitions need rebuilding and how would you prevent double counting?",
    guide: [
      "Google Cloud data engineering skills",
      "https://cloud.google.com/learn/certification/data-engineer",
    ],
  },
  {
    id: "vision",
    role: "Computer Vision Engineer",
    icon: ScanEye,
    group: "Models",
    work: "Teach models to recognize objects across changing real-world conditions.",
    start:
      "You can manipulate arrays in Python and understand a training loop.",
    skills: "PyTorch · Images · Transfer learning · Inference",
    project: "A recycling sorter for three materials",
    stages: [
      [
        "Collect varied photos",
        "Photograph paper, plastic and metal on several surfaces. Record object IDs, backgrounds and lighting. Reserve entire objects for testing.",
        6,
      ],
      [
        "Train a classifier",
        "Freeze a pretrained image encoder and train a classification head. Apply augmentation to the training images only. Save a reproducible configuration.",
        2,
      ],
      [
        "Inspect failures",
        "Create a confusion matrix and a gallery of mistakes on validation photos. Try a background change and check whether predictions follow the object.",
        30,
      ],
      [
        "Benchmark a demo",
        "Run the final classifier on held-out objects. Compare latency and accuracy before and after compression on the same device. Include unfamiliar objects in the demo.",
        33,
      ],
    ],
    interview:
      "Why might a random image split inflate accuracy when you photograph the same bottle many times?",
    guide: [
      "PyTorch transfer learning tutorial",
      "https://docs.pytorch.org/tutorials/beginner/transfer_learning_tutorial.html",
    ],
  },
  {
    id: "mlops",
    role: "MLOps Engineer",
    icon: Workflow,
    group: "Infrastructure",
    work: "Keep models reproducible, observable and safe to roll back.",
    start: "You can use Git, run a Linux shell and start a small web service.",
    skills: "Docker · CI/CD · Monitoring · Model registries",
    project: "A model release and rollback pipeline",
    stages: [
      [
        "Version a training run",
        "Train a small classifier. Record the data version, code commit, random seed, dependencies and model artifact. Reproduce the score from a clean environment.",
        1,
      ],
      [
        "Automate release checks",
        "Create a CI job that tests the input schema and compares validation recall with the previous release. Show a deliberately weak candidate failing the check.",
        30,
      ],
      [
        "Package and benchmark",
        "Containerize the prediction service. Replay fixed requests against both versions and compare memory use, errors and 95th-percentile latency.",
        33,
      ],
      [
        "Rehearse a rollback",
        "Simulate a change in inputs and a latency spike. Record which alert fires, switch back to the prior artifact and verify recovery with the same requests.",
        32,
      ],
    ],
    interview:
      "What would trigger an immediate rollback, and what evidence would you gather before retraining?",
    guide: ["Google Cloud ML engineering skills", mlGuide],
  },
  {
    id: "research",
    role: "AI Research Scientist",
    icon: Microscope,
    group: "Models",
    work: "Design controlled experiments and explain what the evidence supports.",
    start:
      "Review calculus, probability, linear algebra and PyTorch. This practice track assumes prior model training experience.",
    skills: "Mathematics · PyTorch · Experiments · Writing",
    project: "A replication study of learning rates",
    stages: [
      [
        "Form a hypothesis",
        "Choose a published small-scale experiment. Cite the paper and write down one claim about convergence you can test with your compute budget.",
        21,
      ],
      [
        "Reproduce a baseline",
        "Match the architecture, preprocessing and optimizer as closely as possible. Log every departure from the paper and plot training and validation loss.",
        2,
      ],
      [
        "Isolate one variable",
        "Compare three learning rates using the same three seeds for each. Keep data splits and training budgets fixed. Report individual runs, mean and spread.",
        22,
      ],
      [
        "Write the report",
        "Evaluate the selected configuration on held-out examples. Include a figure, limitations, an alternative explanation and one command to reproduce the runs.",
        30,
      ],
    ],
    interview:
      "How would you distinguish a real improvement from random initialization or extra tuning effort?",
    guide: [
      "BLS research scientist profile",
      "https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm",
    ],
  },
  {
    id: "product",
    role: "AI Product Manager",
    icon: ClipboardList,
    group: "Applications",
    work: "Decide where AI helps users and define how a team will measure success.",
    start:
      "You can interview a user, outline a workflow and calculate percentages in a spreadsheet.",
    skills: "Discovery · Prototyping · Metrics · Responsible AI",
    project: "A launch proposal for a reply assistant",
    stages: [
      [
        "Find the bottleneck",
        "Map the steps in a support reply. Time five practice tasks with templates and define what a useful improvement would look like.",
        0,
      ],
      [
        "Prototype the workflow",
        "Use fictional tickets to compare a template with an AI draft. Specify when to request clarification and require human approval before sending.",
        5,
      ],
      [
        "Define quality gates",
        "Score replies for accuracy, tone and editing time using a written rubric. Include ambiguous requests and compare results by ticket type.",
        31,
      ],
      [
        "Make a launch decision",
        "Write a one-page proposal with evidence, costs, a limited pilot group, a stopping rule and an owner for reviewing mistakes.",
        32,
      ],
    ],
    interview:
      "Drafting time drops but complaints rise. How would you investigate and decide whether to pause the pilot?",
    guide: ["Academy case studies", "#deep-dives"],
  },
];

type Props = {
  completed: string[];
  update: (next: string[]) => void;
  lessons: number[];
  slug?: string;
};
function count(c: Career, completed: string[]) {
  return c.stages.filter((_, i) => completed.includes(c.id + "/" + i)).length;
}
export function CareerProgress({ completed }: { completed: string[] }) {
  const started = careers.filter((c) => count(c, completed) > 0);
  return (
    <section>
      <div className="heading">
        <h2>Career roadmaps</h2>
        <a href="#roadmaps">
          All roles <ArrowRight size={16} />
        </a>
      </div>
      {started.length ? (
        started.map((c) => (
          <a className="step" key={c.id} href={"#roadmaps/" + c.id}>
            {c.role} · {count(c, completed)}/{c.stages.length} <ArrowRight />
          </a>
        ))
      ) : (
        <a className="step" href="#roadmaps">
          Choose a role and build a portfolio project <ArrowRight />
        </a>
      )}
    </section>
  );
}

export function Roadmaps({ completed, update, lessons, slug }: Props) {
  const [group, filter] = useState("All roles");
  const role = careers.find((c) => c.id === slug);
  if (!role)
    return (
      <section className="careers">
        <div className="eyebrow">Career guide</div>
        <h2>AI career roadmaps</h2>
        <p>
          Choose the work you enjoy. Each roadmap takes you from a starting
          skill to a project you can discuss in an interview.
        </p>
        <div className="samples" aria-label="Filter roles" role="group">
          {["All roles", ...new Set(careers.map((c) => c.group))].map((g) => (
            <button
              key={g}
              aria-pressed={g === group}
              onClick={() => filter(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="trio">
          {careers.map((c, i) => {
            if (group !== "All roles" && c.group !== group) return null;
            const Icon = c.icon;
            const done = count(c, completed);
            return (
              <a
                key={c.id}
                href={"#roadmaps/" + c.id}
                className={"panel careerCard tone" + (i % 4)}
              >
                <div className="row">
                  <span className="symbol">
                    <Icon />
                  </span>
                  <ArrowUpRight size={20} />
                </div>
                <h3>{c.role}</h3>
                <p>{c.work}</p>
                <small>{c.skills}</small>
                <div className="careerFoot">
                  {done
                    ? done + " of " + c.stages.length + " milestones complete"
                    : "View roadmap"}
                  <ArrowRight size={16} />
                </div>
              </a>
            );
          })}
        </div>
      </section>
    );
  const done = count(role, completed);
  return (
    <article className="roadmap">
      <a href="#roadmaps">← All career roadmaps</a>
      <h2>{role.role}</h2>
      <p>{role.work}</p>
      <div className="panel">
        <div className="eyebrow">Portfolio project</div>
        <h3>{role.project}</h3>
        <small>{role.skills}</small>
        <progress
          aria-label="Project milestones"
          value={done}
          max={role.stages.length}
        />
        <div role="status">
          {done} of {role.stages.length} milestones complete
        </div>
      </div>
      <h3>Before you start</h3>
      <p>{role.start}</p>
      <a href={role.guide[1]}>
        {role.guide[0]} <ArrowUpRight size={16} />
      </a>
      <h3>Project milestones</h3>
      <small>
        Check off each task when you have the work to show. Your progress stays
        in this browser.
      </small>
      <ol className="milestones">
        {role.stages.map(([title, task, id], i) => {
          const key = role.id + "/" + i;
          const checked = completed.includes(key);
          return (
            <li key={key}>
              <span className={checked ? "achieved" : ""}>
                {checked ? <Check size={18} /> : number(i)}
              </span>
              <h3>{title}</h3>
              <p>{task}</p>
              <a href={lessonLink(id)}>
                {lessons.includes(id) ? "Review" : "Learn"} · {lessonTitle(id)}{" "}
                <ArrowRight size={16} />
              </a>
              {id === 18 && (
                <a href="#tokenizer">
                  Open tokenizer lab <ArrowRight size={16} />
                </a>
              )}
              <label>
                <input
                  type="checkbox"
                  checked={checked}
                  aria-label={"Completed " + title}
                  onChange={() =>
                    update(
                      checked
                        ? completed.filter((k) => k !== key)
                        : [...completed, key],
                    )
                  }
                />{" "}
                {checked ? "Completed" : "Mark complete"}
              </label>
            </li>
          );
        })}
      </ol>
      <div className="panel">
        <div className="eyebrow">Interview practice</div>
        <h3>{role.interview}</h3>
        <p>
          Use your project to explain one choice, the evidence behind it and
          what you would change. Include a reproducible example and a failure
          case in your portfolio.
        </p>
        <a href="#interview-prep">
          Practice more questions <ArrowRight size={16} />
        </a>
      </div>
      <a className="btn" href="#dashboard">
        My Learning <ArrowRight />
      </a>
    </article>
  );
}
