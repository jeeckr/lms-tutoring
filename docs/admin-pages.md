# Admin pages conversion

All screens use `AdminLayout` (navbar, sidebar from `src/components/layout/adminMenu.js`, content area).
Routes are registered in `src/routes/admin.jsx`, dummy data lives in `src/data/admin.js`,
reusable pieces in `src/components/admin/`, page components in `src/pages/admin/`.

## Source file -> route -> component

| Source file(s) | Route | Page component |
| --- | --- | --- |
| `dashboard-1.1.html` | `/admin/dashboard` | `Dashboard` |
| `user-management-student-view-1.1.html` | `/admin/users/students` | `StudentList` |
| `user-management-student-view-1.2.html` | `/admin/users/students/:studentId` | `StudentDetail` |
| `user-management-student-view-1.3.html` | `/admin/users/students/:studentId/subjects/:subjectId` | `StudentSubjectDetail` |
| `user-management-parent-view-1.1.html` | `/admin/users/parents` | `ParentList` |
| `user-management-parent-view-1.2.html` | `/admin/users/parents/:parentId` | `ParentDetail` |
| `user-management-parent-view-1.3.html` | `/admin/users/parents/:parentId/children/:childId` | `ParentChildDetail` |
| `user-management-parent-edit-1.2.html` | `/admin/users/parents/:userId/edit` | `UserForm` (role=parent, mode=edit) |
| `user-management-tutor-view-1.1.html` | `/admin/users/tutors` | `TutorList` |
| `user-management-tutor-view-1.2.html` | `/admin/users/tutors/:tutorId` | `TutorDetail` |
| `user-management-tutor-view-1.3.html` | `/admin/users/tutors/:tutorId/replays/:groupId` | `TutorReplayDetail` |
| `subscription-view-1.1.html` | `/admin/subscriptions` | `SubscriptionList` |
| `subscription-view-1.2.html` | `/admin/subscriptions/:subscriptionId` | `SubscriptionDetail` |
| `classes-view-1.1.html`, `classes-edit-1.1.html` | `/admin/classes` | `ClassList` |
| `classes-view-1.2.html`, `classes-edit-1.2.html` | `/admin/classes/:classId` | `ClassDetail` |
| `classes-edit-1.3.html` | `/admin/classes/:classId/edit` | `ClassForm` (mode=edit) |
| `classes-add-1.2.html` | `/admin/classes/new` | `ClassForm` (mode=add) |
| `study-materials-replay-video-view-1.1.html` | `/admin/study-materials/replay-video` | `MaterialList` (kind=replay) |
| `study-materials-replay-video-view-1.2.html` | `/admin/study-materials/replay-video/:groupId` | `MaterialDetail` (kind=replay) |
| `study-materials-notes-and-materials-view-1.1.html` | `/admin/study-materials/notes` | `MaterialList` (kind=notes) |
| `study-materials-notes-and-materials-view-1.2.html` | `/admin/study-materials/notes/:groupId` | `MaterialDetail` (kind=notes) |
| `students-performance-1.1.html` | `/admin/students-performance` | `StudentsPerformance` |
| `report-1.1.html` | `/admin/report` | `ReportOverview` |
| `report-revenue-1.2.html` | `/admin/report/revenue` | `ReportRevenue` |
| `report-student-performance-1.2.html` | `/admin/report/student-performance` | `ReportStudentPerformance` |
| `report-replay-usage-1.2.html` | `/admin/report/replay-usage` | `ReportReplayUsage` |
| `report-class-attendance-1.2.html` | `/admin/report/class-attendance` | `ReportClassAttendance` |
| `customer-support-1.1.html` | `/admin/customer-support` | `CustomerSupport` |

## Routes added without a matching source screen

The original list pages have "Add New ..." and "Edit" buttons whose screens were never built (or, for the parent edit
page, the body was empty). To avoid dead buttons, they open small forms built from one shared component
(`EntityForm`):

| Route | Component |
| --- | --- |
| `/admin/users/students/new`, `/admin/users/students/:userId/edit` | `UserForm` (role=student) |
| `/admin/users/parents/new` | `UserForm` (role=parent) |
| `/admin/users/tutors/new`, `/admin/users/tutors/:userId/edit` | `UserForm` (role=tutor) |
| `/admin/subscriptions/new`, `/admin/subscriptions/:subscriptionId/edit` | `SubscriptionForm` |

Forms have no backend: submitting returns to the list.

## Versions merged / skipped

- `classes-view-1.1` and `classes-edit-1.1` are byte-identical (md5), as are `classes-view-1.2` and `classes-edit-1.2`;
  each pair is converted once. In the source, the list's View link points at `classes-edit-1.2`, i.e. the detail view.
- `classes-edit-1.3` is the real edit form; `classes-add-1.2` is the add form. Both share `ClassForm`
  (the subject select is locked in edit mode, as in the source).
- `user-management-parent-view-1.1` / `1.2` / `1.3` are three different steps of one flow (list, parent detail, child
  payment history), so they became three routes. Same for the student (1.1 list, 1.2 detail, 1.3 subject log) and tutor
  (1.1 list, 1.2 subjects, 1.3 replay details) flows.
- `user-management-parent-edit-1.2.html` contained only the page header and an empty content block; it became a regular
  edit form (name, email, status).
- `subscription-renew-1.3.html` is an empty (0 byte) file. Renew, Refund and Cancel (listed in the task list but never
  built) are implemented as confirmation modals (`ConfirmModal`) on the subscription detail page.
- Study materials: replay video and notes pages differ only by title and column label, so one `MaterialList` and one
  `MaterialDetail` serve both (`materialKinds.js` holds the differences). The pencil icon opens an `UploadModal`
  (react-dropzone) and the trash icon opens a delete confirmation; both only change local state.
- Customer support has no detail screen in the source (the View link pointed at a class page); View opens a read-only
  `TicketModal`.
- `students-performance-1.1` (list under the sidebar) and `report-student-performance-1.2` (report table) are different
  screens and are both kept; the sidebar gained a "Students Performance" entry.

## Other decisions

- jQuery and the inline sidebar script are gone: the sidebar and its mobile drawer come from `AdminLayout`.
- The date overlay script of the class form is replaced by React state (`formatDate` in `EntityForm`).
- The donut chart on the dashboard is an SVG component (`DonutProgress`); the bars are plain divs from data.
- Sidebar paths (`adminMenu.js`): Students/Parents/Tutors -> `/admin/users/...`, Subscriptions, Classes, Replay Video,
  Notes & Materials, Students Performance, Report, Customer Support all point at the list screens above.
  The old placeholder "Sub Menu" entry of Study Materials was replaced by Replay Video and Notes & Materials.
- Several source tables had inconsistent columns (for example "Replay Access Status" cells containing Paid/Unpaid);
  the dummy data was made consistent with the headers.
- No pagination existed in the source, so no `Pagination` component was created.
- All personal data is fictional (`example.com` addresses, invented names).

## Dummy data and list behaviour (revision)

- `src/data/admin.js` is built from base tables (tutors, students, parents, classes, groups, enrollments,
  subscriptions) so lists, details and reports agree; dates are relative to today. Detail pages look the record up by
  route id (`getStudentDetail`, `getParentDetail`, `getTutorDetail`, `getClassDetail`, `getSubscriptionDetail`,
  `getMaterialGroup`, `getReplayDetail`...). Unknown ids fall back to the first record.
- Lists have sortable headers (click a header with a `key`) and an optional status/subject filter (`FilterTabs`,
  `filterKey` prop of `SearchableDataTable`) next to the search box.
- Tutors use `/assets/images/people/tutor-1..6.svg` as avatars.
