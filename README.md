# AiVerse Academy

A light-mode React and TypeScript frontend for exploring AI through short lessons, quizzes, guided learning paths, projects and a sampling experiment.

## Local development

Use Node.js 24 and run `npm ci` followed by `npm run dev`. Open the local URL printed by Vite. No environment variables are required.

Run `npm run build` to type-check and generate the static site in `dist/`. Run `npm run preview` to inspect that build. Navigation uses hash routes.

## Data and scope

Course content lives in `src/data.ts`. The original mascot is in `public/logo.jpg`. This frontend stores one local profile, completed lessons, bookmarks and project steps in browser localStorage. Clearing site data removes that progress. The playground samples a fixed example distribution locally.

## AiVerse integration

Run the AiVerse project with npm run dev and open /academy/ for the integrated site. The original interactive course at /learn and Academy lessons both use Vox. Profile and progress data remain local to the browser and origin.

The server handles POST /api/chat with mode academy. Configure ACADEMY_GROQ_API_KEY in AiVerse's ignored .env.local for OpenAI GPT-OSS 20B via Groq. Alternatively, omit that setting and configure OPENAI_API_KEY for direct GPT-6 Luna. Restart Vite after changing settings. Set the corresponding server secret separately for deployment. Never prefix these keys with VITE_. Only the lesson, question and recent conversation are sent when using Vox.

LearnAI is the editable Academy source. Run node sync.mjs from LearnAI to refresh the sibling AiVerse copy. This replaces the seven Academy source files under src/academy, academy/index.html and public/academy-logo.jpg, so reconcile any edits in those files first. The standalone LearnAI Vite server proxies tutor requests to localhost:5173. Use the integrated build for production.

## Curriculum

Open /academy/#topics for all 18 lessons across five phases. The sequence in src/curriculum.ts uses IDs 0 through 7 for readings and 8 through 17 for interactive lessons in AiVerse. Use /academy/ on the AiVerse origin to share browser progress across both lesson types. The standalone preview has separate browser storage.
