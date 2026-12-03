# Architecture — ExamPortal (`sem_5-frontend`)

## 1. Architectural Style

`sem_5-frontend` is a **static Multi-Page Application (MPA)** built with vanilla HTML5, CSS3, and client-side JavaScript. Each route is an independent HTML document with its own stylesheet and script, connected via relative URLs and standard browser navigation.

There is no build pipeline, bundler, framework, or backend service in this repository.

---

## 2. Directory & Module Breakdown

| Path | Role | Details |
| :--- | :--- | :--- |
| `login page/login.html` | Sign-in view | Semantic card layout with `#login` form (`candidateName`, `candidateId`, `dateOfBirth`), `#form-message` live region, and privacy note. |
| `login page/login.js` | Sign-in controller | Attaches a `submit` listener to `#login`, prevents default form submission, and navigates to `../instruction_page/instruction.html`. |
| `login page/style.css` | Sign-in styling | Defines typography, ambient radial-gradient background, `.login-card`, form controls, `.form-message` states, mobile breakpoint (`480px`), and reduced-motion rules. |
| `instruction_page/instruction.html` | Instructions view | Displays 6 numbered exam rules in `<ol class="instruction-list">` and `.acceptance-form` requiring `termsAccepted` checkbox before submitting via `GET` to `../exam_portal.html`. |
| `instruction_page/instruction.css` | Instructions styling | Shares design tokens with `style.css`; adds `.content-card`, CSS-counter-driven `.instruction-list` badges, `.acceptance-form`, `.portal-notice`, and mobile breakpoint (`520px`). |
| `instruction_page/instruction .js` | Reserved script | Currently empty (0 bytes) and not yet referenced by `instruction.html`. |

---

## 3. Navigation & Data Flow

```mermaid
flowchart LR
    A["login page/login.html"] -->|"Form submit<br/>(login.js redirect)"| B["instruction_page/instruction.html"]
    B -->|"Brand link<br/>(../login%20page/login.html)"| A
    B -->|"GET ?termsAccepted=yes<br/>(action=../exam_portal.html)"| C["exam_portal.html<br/>(Planned / Not yet implemented)"]
```

### Flow Details

1. **Candidate Sign-In (`login.html` + `login.js`)**
   - HTML5 `required` attributes enforce non-empty values for `candidateName`, `candidateId`, and `dateOfBirth` before the `submit` event fires.
   - `login.js` intercepts `submit` with `event.preventDefault()` and performs a client-side redirect (`window.location.href = '../instruction_page/instruction.html'`).
   - Form field values are not yet stored in `sessionStorage`/`localStorage` or sent to an API.

2. **Exam Instructions (`instruction.html`)**
   - The `<form class="acceptance-form">` uses native HTML `GET` submission (`action="../exam_portal.html" method="get"`).
   - The `termsAccepted` checkbox (`value="yes"`, `required`) prevents submission until checked.
   - Upon submission, the browser navigates to `../exam_portal.html?termsAccepted=yes`.

---

## 4. Styling & Design System

Both pages duplicate a consistent set of design tokens in their respective CSS files (no shared CSS file is currently extracted):

- **Typography**: `Inter, "Segoe UI", Arial, sans-serif` with `font-synthesis: none` and `text-rendering: optimizeLegibility`.
- **Color Palette**:
  - Background: `#f4f7fb` with soft blue (`rgba(198, 226, 255, 0.46)`) and mint (`rgba(201, 244, 232, 0.38)`) radial gradients.
  - Primary Accent: `#3478d4` (hover `#286bc4`, tint `#eaf3ff`).
  - Ink / Text: `#17243b` (headings), `#34425a` (labels), `#46546a` (body list), `#728096` (subtitles).
  - Borders & Surfaces: `rgba(255, 255, 255, 0.96–0.97)` cards with `1px solid #e8edf4` and `20px` border radius.
- **Accessibility & Motion**:
  - Focus indicators via `:focus-visible` and input `:focus` box-shadows.
  - `@media (prefers-reduced-motion: reduce)` disables transitions and smooth scrolling.

---

## 5. Known Gaps & Extension Points

1. **Missing Target Page**: `../exam_portal.html` does not exist yet and needs to be created to complete the flow.
2. **Shared Assets**: `style.css` and `instruction.css` share base styles (`.page-shell`, `.brand`, `.submit-button`, `.page-footer`, `:root`). Extracting a shared `common.css` would eliminate duplication as more pages are added.
3. **Directory & File Naming**: `login page/` and `instruction .js` contain spaces; renaming them to `login_page/` and `instruction.js` avoids URL encoding (`%20`) issues.
4. **Client State / API Integration**: `login.js` and `#form-message` provide natural extension points for API authentication and persisting candidate session data.
