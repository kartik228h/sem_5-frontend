# ExamPortal (`sem_5-frontend`)

A lightweight, static frontend for **ExamPortal**, an online examination portal built with plain HTML5, CSS3, and vanilla JavaScript.

## Overview

The project currently implements the candidate entry flow across two pages:

1. **Candidate Sign-In (`login page/login.html`)** — Collects the candidate's full name, candidate ID, and date of birth, then navigates to the instructions page.
2. **Exam Instructions (`instruction_page/instruction.html`)** — Presents the exam rules and requires the candidate to accept the terms before proceeding to the exam portal.

## Project Structure

```text
sem_5-frontend/
├── login page/
│   ├── login.html          # Candidate sign-in page
│   ├── login.js            # Form submit handler redirecting to instruction_page
│   └── style.css           # Stylesheet for the sign-in page
└── instruction_page/
    ├── instruction.html    # Pre-exam instructions and terms acceptance page
    ├── instruction .js     # Placeholder script (currently empty, not linked)
    └── instruction.css     # Stylesheet for the instructions page
```

## Getting Started

No build tools, package managers, or runtime dependencies are required.

### Option 1: Open directly in a browser
Open `login page/login.html` in any modern web browser.

### Option 2: Serve with a local static server
Running a local server from the `sem_5-frontend/` directory avoids file-protocol quirks:

```bash
# Python 3
python3 -m http.server 8000
```

Then visit `http://localhost:8000/login%20page/login.html`.

## Features

- **Zero dependencies**: Pure HTML, CSS, and vanilla JS.
- **Responsive layout**: Adapts cleanly to mobile viewports (`<= 480px` on login, `<= 520px` on instructions).
- **Accessible markup**: Semantic landmarks (`<main>`, `<section>`, `<footer>`), `aria-labelledby`, `aria-live="polite"` status region (`#form-message`), keyboard `:focus-visible` rings, and `@media (prefers-reduced-motion: reduce)` support.
- **Consistent visual system**: Shared typography (`Inter`, `"Segoe UI"`, `Arial`), color palette (`#3478d4` primary accent, `#17243b` ink, `#f4f7fb` background), and card-based layout.

## Current Limitations / Roadmap

- **Exam Portal page (`exam_portal.html`)**: Referenced by `instruction_page/instruction.html` (`action="../exam_portal.html"`), but not yet created.
- **Authentication & State**: `login page/login.js` redirects directly to the instructions page without backend verification or persisting candidate details across pages.
- **Instructions Script**: `instruction_page/instruction .js` is currently empty and not yet linked in `instruction.html`.
- **Feedback Region**: `#form-message` in `login.html` is styled (`.form-message.is-visible`) and ready for validation/error messages once authentication logic is added.
