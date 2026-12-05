# Auth + parent pages

Source: the original template top-level `1-home.html` ... `16-password-success.html` and `parent/`.

| Source file(s) | Route | Page component |
| --- | --- | --- |
| 1-home.html | `/home` | `pages/auth/LandingPage` |
| 2-create-acc.html | `/create-account` | `CreateAccountPage` |
| 3-sign-up-form.html | `/sign-up` | `SignUpPage` |
| 4-verification.html | `/verify-email` | `VerifyEmailPage` |
| 5-account-type.html | `/account-type` | `AccountTypePage` |
| 6-create-parent-account.html | `/create-parent-account` | `CreateParentAccountPage` |
| 7-parent-account-success.html | `/parent-account-success` | `ParentAccountSuccessPage` |
| 8-create-student-account.html | `/create-student-account` | `CreateStudentAccountPage` |
| 9-student-account-success.html | `/student-account-success` | `StudentAccountSuccessPage` |
| 10-create-tutor-account.html | `/create-tutor-account` | `CreateTutorAccountPage` |
| (7 reused for tutors) | `/tutor-account-success` | `TutorAccountSuccessPage` |
| 11-login-page.html | `/login` | `LoginPage` |
| 12-login-acc.html | `/login/email` | `LoginEmailPage` |
| 13-login-verification.html | `/login/verify` | `LoginVerificationPage` |
| 14-forgot-password.html | `/forgot-password` | `ForgotPasswordPage` |
| 15-reset-password.html | `/reset-password` | `ResetPasswordPage` |
| 16-password-success.html | `/password-success` | `PasswordSuccessPage` |
| parent/1-parent-home.html + parent/3-parent-home-2.html | `/parent/home` | `pages/parent/ParentHomePage` |
| parent/2-parent-profile.html | `/parent/profile` | `ParentProfilePage` |

## Decisions

- No numbered duplicates exist in this area; the only merge is `parent/1-parent-home` (no child selected, "No Progress Shown") and `parent/3-parent-home-2` (a child selected, attendance / learning overview). They are two states of one page: clicking a child card selects it (`?child=<id>` also preselects, used by the "View Progress" links on the profile page).
- `4-verification` and `13-login-verification` are identical markup; both use the shared `VerifyCodeForm` (6 auto-advancing inputs, paste support, resend timer) with different routes.
- Tutor sign-up originally pointed at the parent success page; a tutor variant (`/tutor-account-success`) reuses `WelcomeCard` with tutor copy.
- Fixes to source bugs: inputs used `type="text"` for passwords (now `password`); `12-login-acc` heading said "Create an Account" (now "Log into account"); verification heading typo "four email" (now "your email"); tutor form label "Parent Name" (now "Tutor Name"); duplicate "Child's Attendance Record" block became "Learning Overview"; the undefined `bg-gray-secondary` / `bg-gray-primary` classes (never in the Tailwind config) are replaced by `bg-gray-700` (#232323, the commented-out intended colour) and the portal's `bg-primary`.
- Account type "Admin" card links to `/login`; `login/verify` leads to `/account-type` as in the source flow; student success continues to `/student/dashboard`; other success pages go to `/home`.
- Brand text changed to NovaLearn+; the old logo images use `<Logo/>`; inline SVG blobs replaced with local assets or iconify icons; the WhatsApp base64 icon is `logos:whatsapp-icon`; the empty toggle buttons on the profile are real switches.
- Forms are controlled with `components/auth/useForm` + `validators` (no backend). Demo data lives in `src/data/auth.js` and `src/data/parent.js`.
