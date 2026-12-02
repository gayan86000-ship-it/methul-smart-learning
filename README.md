# මෙතුල් Smart Learning

A mobile-first learning app for Methul, supporting Grade 6 and Grade 7.

## Subjects currently included
- Mathematics — English
- Science — English
- English Language — English
- Sinhala — Sinhala
- History — Sinhala
- Information Technology (IT) — English
- Civic Education — English

## Learning features
- Grade 6 and Grade 7 subject libraries
- Original lesson explanations, examples and practice questions
- Multiple-choice practice after lessons
- Daily mixed quiz and subject practice
- Grade-specific mixed practice exam (up to two questions per selected subject)
- Lesson completion tracking and recent quiz history
- Recent quiz accuracy and subject-level practice indicators
- Direct official e-Thaksalawa course links for each selected grade and subject
- Printable progress report and JSON backup/restore
- AI teacher endpoint (8 questions/day app limit; optional Gemini API provider, Cloudflare Workers AI fallback)
- Links to official Ministry of Education e-Thaksalawa resources
- Installable PWA and offline app shell

## Open the app
https://gayan86000-ship-it.github.io/methul-smart-learning/

## Official learning resources
Use the official e-Thaksalawa course catalogues for the correct grade and medium:
- Grade 6 Sinhala medium: https://e-thaksalawa.moe.gov.lk/lcms/course/index.php?categoryid=41
- Grade 6 English medium: https://e-thaksalawa.moe.gov.lk/lcms/course/index.php?categoryid=30
- Grade 7 Sinhala medium: https://e-thaksalawa.moe.gov.lk/lcms/course/index.php?categoryid=44
- Grade 7 English medium: https://e-thaksalawa.moe.gov.lk/lcms/course/index.php?categoryid=33

Use the official catalogue for the current sequence, teacher instructions and available past papers.

## Important curriculum note
The app's lesson library is being expanded in stages. The lessons written inside the app are original study explanations and practice activities; they are not a complete or officially certified copy of every lesson in the national syllabus yet. The full topic-by-topic coverage must be checked against the correct grade, medium and current Ministry/NIE textbook or module. Official e-Thaksalawa resources are linked rather than copied wholesale. For the 2026 school year, this app must follow the existing Grade 6 and Grade 7 syllabuses. The Cabinet decision of 2026-09-28 postponed the Grade 6 reform rollout to 2027; new Grade 6 modules must not be mixed into 2026 lessons. Topic-by-topic official syllabus mapping is still in progress.

Progress is stored locally on the device. Use the JSON backup control before changing phones or clearing browser data. Cloud sync and a parent dashboard are not yet available. The AI teacher runs as a separate Cloudflare Worker. Gemini API support is deployed but requires the owner to add a GEMINI_API_KEY Worker secret before Gemini becomes active; until then the app uses the existing Cloudflare Workers AI provider. Live end-to-end Gemini testing remains pending.

This project is independent of all Alawala Aluminium repositories.
