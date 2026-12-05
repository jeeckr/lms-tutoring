# Student pages (area: `student`)

Sources: `student-new` (original template) (primary), `student` (older template folder) (older iterations) and
the cleaned reference pages (cleaned reference). Everything is registered in `src/routes/student.jsx`.

## Source -> route -> component

| Source file(s) | Route | Page component |
| --- | --- | --- |
| `student-new/dashboard-1.html` (merged: `join-class-1.2`, `replay-class-1.1`, `upcoming-class-1.1`) | `/student/dashboard` | `DashboardPage` |
| `student-new/join-class-1.4.html` (merged: `replay-class-1.3`, `upcoming-class-1.3`) | `/student/my-subject` | `MySubjectPage` |
| `student-new/replay-class-1.4.html` (merged: `quiz-1.1`, `replay-video-1.1`, `mainpage-filter-by-day-1.1`) | `/student/my-subject/replay-class` | `ClassDetailPage variant="replay"` |
| `student-new/upcoming-class-1.4.html` | `/student/my-subject/upcoming-class` | `ClassDetailPage variant="upcoming"` |
| `student-new/quiz-1.3.html` (+ `dist/student-my-subject-quiz.html`) | `/student/quiz` | `QuizIntroPage` |
| `student-new/quiz-1.4.html` (+ `dist/student-my-subject-quiz-start.html`) | `/student/quiz/attempt` | `QuizAttemptPage` |
| `student-new/quiz-1.5.html` (+ `dist/student-my-subject-quiz-finish.html`) | `/student/quiz/result` | `QuizResultPage` |
| `student-new/quiz-1.6.html` (+ `dist/student-my-subject-quiz-view-answer.html`) | `/student/quiz/answers` | `QuizAnswersPage` |
| `student-new/subject-enrolment-1.1.html` (merged: `profile-1.html`) | `/student/profile` | `ProfilePage` |
| `student-new/subject-enrolment-timetable-1.2.html` | `/student/subject-details` | `SubjectDetailsPage` |
| `student-new/subject-enrolment-1.2.html` | `/student/enrolment` | `EnrolmentTypePage` |
| `student-new/subject-enrolment-1.5.html` (merged: `1.4`, `greyed-out-1.1`, `greyed-out-1.2`) | `/student/enrolment/classes` | `EnrolmentClassesPage` |
| `student-new/subject-enrolment-1.6.html` | `/student/enrolment/timetable` | `EnrolmentTimetablePage` |
| `student-new/subject-enrolment-1.8.html` (merged: `1.7`) | `/student/enrolment/summary` | `EnrolmentSummaryPage` |
| `student-new/subject-enrolment-1.9.html` | `/student/enrolment/payment` | `EnrolmentPaymentPage` |

Shared building blocks live in `src/components/student/` (`StudentShell`, `SectionTitle`, `TabBar`, `ReplayTile`,
`ReplayVideoModal`, ...), grouped per feature in `dashboard/`, `subject/`, `quiz/`, `profile/`, `enrolment/`.
All dummy data is in `src/data/student.js`.

## Version decisions

- **Dashboard**: `join-class-1.2`, `replay-class-1.1` and `upcoming-class-1.1` are the dashboard with different link
  targets (the "Join Now" / "Continue Learning" buttons). One dashboard page; "Join Now" and "Continue Learning" go to
  `/student/my-subject`.
- **My Subject**: `join-class-1.4`, `replay-class-1.3` and `upcoming-class-1.3` have identical markup (the headings say
  "Quiz" in the source, a copy-paste leftover; the page is titled "My Subject"). Its cards link to the two class detail
  routes.
- **Class detail**: `replay-class-1.4` and `upcoming-class-1.4` differ only in the hero state ("Replay Class" vs
  "UPCOMING CLASS"), so they share `ClassDetailPage` with a `variant` prop. `quiz-1.1`, `replay-video-1.1`
  (same page without the Quiz button) and `mainpage-filter-by-day-1.1` are the same screen and were skipped as separate pages.
  The old "This class lives has ended" message on the upcoming state was reworded to "has not started yet".
- **Quiz flow**: 1.3 (intro) -> 1.4 (question) -> 1.5 (result) -> 1.6 (view answers) are four steps of one flow, so four
  routes. The attempt page is a controlled form (one question at a time, 12 questions); the chosen answers travel through
  router state to the result page (score computed) and to the answers page (correct = green, wrong choice = red).
  the cleaned reference pages quiz pages are the same markup and add nothing new.
- **Profile**: `profile-1` and `subject-enrolment-1.1` share a layout; `1.1` is newer (card links to the enrolment flow)
  and was used. Real-looking values (name, NRIC, email) were replaced with dummy data.
- **Enrolment**: `1.4` (nothing selected) and `1.5` (groups selected, payment sidebar with Continue) are two states of
  the same page, merged into one stateful page. `greyed-out-1.1` is byte-identical to `1.4`; `greyed-out-1.2` adds the
  disabled "12 month" plan (kept as a greyed-out radio). Group C is shown greyed out (clash) to cover the greyed-out
  state. `1.7` (summary without pro-rating) and `1.8` (with the pro-rated block) are merged: the block can be dismissed
  with its close button.
- **Skipped**: `subject-enrolment-timetable-1.1.html` (0 bytes). Everything in the older `student/` folder
  (`2`..`9`, `16`..`20`, dashboards `10`..`15`) is an earlier iteration of screens already present in `student-new`
  (several files are byte-identical to each other) and was not converted. the cleaned reference pages student pages
  (`student-join-class*`, `student-profile`, `student-subject-enrolment-*`, replay/upcoming quiz) are older versions of the same screens.

## Behaviour notes

- Tabs, modal, carousels (arrow buttons rotate the list), search and selects are React state.
- Calendars use `@fullcalendar/react` v7 (plugins from `@fullcalendar/react/daygrid` and `/timegrid`, classic theme with
  CSS-variable overrides in `components/student/subject/calendar.css`). No separate Swiper was needed: the source had
  no Swiper in the student pages.
- Source text changes: brand mentions removed, "referral code" became "Referral code", "Expired Date::" fixed, the
  Payment page's FPX logo is a button that returns to the profile (the source had no pay action).
- Footers: every student screen uses `PortalLayout footer`.

## Dummy data and polish notes (revision)

- `src/data/student.js` builds all dates relative to today (helpers `at`, `fmtDateTime`) and uses six fixed tutors
  (`TUTORS`, illustrations `/assets/images/people/tutor-1..6.svg`, one per tutor). Quizzes come from a small per-subject
  question bank; quiz pages read `?id=` (`getQuiz`).
- `TabBar` is a pill segmented control (rounded active segment). `ArrowButton` is a fixed circle with a `disabled` state.
- Filters, tabs, selects and search on the dashboard, my-subject, class detail and enrolment pages filter the dummy data.
- Note: never use `grid-cols-12 gap-10` without a `lg:` prefix on the x gap; 11 gaps exceed a phone width and cause horizontal scroll.
