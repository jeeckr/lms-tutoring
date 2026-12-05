# Tutor pages

Source: `tutor-new/` (original template) (26 files). All routes live in `src/routes/tutor.jsx`; pages in `src/pages/tutor/`, shared pieces in `src/components/tutor/`, dummy data in `src/data/tutor.js`.

## Source -> route -> page

| Source file(s) used | Route | Page component |
| --- | --- | --- |
| `dashboard-1.2` (+ `dashboard-1.1` as the empty state) | `/tutor/dashboard` | `DashboardPage` |
| `all-class-1.2` | `/tutor/classes` | `ClassesPage` |
| `all-class-1.3` | `/tutor/classes/:classId` | `ClassDetailPage` |
| `schedule-new-class-1.2` | `/tutor/schedule-class` | `ScheduleClassPage` |
| `schedule-new-class-1.3` (prefilled) | `/tutor/schedule-class/edit` | `ScheduleClassPage editing` |
| `upload-replay-video-1.2` / `1.3` | `/tutor/upload-replay` | `UploadReplayPage` |
| `upload-note-reference-material-1.2` | `/tutor/upload-notes` | `UploadNotesPage` |
| `upload-note-reference-material-1.3` (prefilled) | `/tutor/upload-notes/edit` | `UploadNotesPage editing` |
| `create-quiz-1.2` (step 1, empty) | `/tutor/create-quiz` | `CreateQuizPage` (step "setup") |
| `create-quiz-1.3` (step 1, prefilled) | `/tutor/create-quiz/edit` | `CreateQuizPage editing` |
| `create-quiz-1.4` + `1.5` (step 2, questions) | same page, step "questions" | `QuizQuestionsStep` |
| `create-quiz-1.6` (step 3, preview and publish) | same page, step "preview" | `QuizPreviewStep` |
| `student-performance-1.2` | `/tutor/student-performance` | `StudentPerformancePage` |
| `student-performance-1.3` | `/tutor/student-performance/:studentId` | `StudentDetailPage` |
| `student-subscription-1.2` | `/tutor/student-subscription` | `StudentSubscriptionPage` |
| `student-subscription-1.3` | `/tutor/student-subscription/:studentId` | `SubscriptionDetailPage` |

## Version decisions

- **Identical files (md5 `094485da...`, 34 700 bytes):** `dashboard-1.2`, and the `1.1` file of `all-class`, `create-quiz`, `schedule-new-class`, `student-performance`, `student-subscription`, `upload-note-reference-material`, `upload-replay-video`. They are all the same copy of the dashboard (placeholder files), so they were not converted separately; the dashboard is converted once.
- **`dashboard-1.1`** (10 KB): dashboard before a subject is chosen. Merged as the empty state: with no subject selected the page shows "No Classes Displayed"; picking a subject reveals My Class (calendar), Manage Class and the two overview cards (as in `dashboard-1.2`).
- **`upload-replay-video-1.2` vs `1.3`:** identical except the back link; converted once.
- **`schedule-new-class-1.2` vs `1.3`, `upload-note-reference-material-1.2` vs `1.3`, `create-quiz-1.2` vs `1.3`:** `1.3` is the same form with values pre-filled (an "edit" state). Rendered by the same component with an `editing` prop on an `/edit` route, reached from the pencil buttons on the class detail table.
- **`create-quiz-1.4`, `1.5`, `1.6`:** one flow. `1.4` is one question form, `1.5` is five of them stacked, `1.6` is the preview and publish screen. Implemented as a three step builder in `CreateQuizPage`; the number of question forms follows "Total Questions" from step 1 (5 in the prefilled state), and questions can be added/removed.
- No source file is 0 bytes; nothing was skipped.

## Behaviour (React state, no backend)

- Dashboard: subject select toggles the content; year/month selects drive `@fullcalendar/react` (day-grid, coloured day numbers from `calendarDayStatus`, applied to whichever month is shown).
- Tables: search box filters rows, simple pagination (10 per page) via `useSearchPagination`.
- Replay / notes / schedule / quiz attachments: `react-dropzone` (`DropzoneField`), files listed with a remove button.
- Quiz builder: controlled question state (`quizModel.js`): add/remove questions, add/remove answers, single vs multiple choice, tick correct answers, preview with prev/next, publish or save draft (shows `SuccessModal`).
- Form submit buttons (Confirm Schedule, Upload Replay Video, Publish...) open a `SuccessModal`.

## Deliberate differences from the source

- Calendar uses FullCalendar v7 (the installed `@fullcalendar/react`), themed through CSS variables; weekday names are English (source used the Indonesian locale).
- Breadcrumb texts that were copy-paste leftovers in the source (`all-class-1.3` read "Home > Students Performance > View Student Subscription") now use the real trail (Home > All Classes > View Class).
- The page avatar is `tutor-profile-vector.svg` on every tutor page (the source used the student one on sub pages).
- Names, URLs and dates are fictional dummy data (`example.com`).
- Replay screen keeps the source label "Study Notes And Reference Materials" and the notes screen keeps the "Confirm Schedule" button text.
- Hidden checkbox/radio inputs use `sr-only` instead of `hidden` so they stay keyboard reachable.
