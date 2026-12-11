# Implementation Notes — SupportDesk 

## 1. Approach

Designed a standalone support ticket portal (**SupportDesk**) for a simulated environment covering the three core views: **Ticket List**, **Create Ticket**, and **Ticket Conversation**. The workflow started with user journey mapping and low-fidelity wireframes, followed by a shared visual system (color tokens, typography, spacing, and reusable components) and high-fidelity screens with clear navigation so users can move through the full journey without dead ends.

## 2. Tools Used

* **Figma:** Low-fidelity wireframes, design foundations (color and typography), reusable components, high-fidelity desktop screens, and interactive prototype flow.

* **HTML5, CSS3 & Vanilla JavaScript:** Interactive front-end prototype (`index.html`, `style.css`, `script.js`) for live filtering, search, ticket creation, replies, status changes, and alternate states.

* **Git & GitHub / GitHub Pages:** Version control, repository documentation, and live browser hosting.

## 3. Key Features

* **Ticket List View:** Left sidebar status counts synced with top filter pills (`All`, `Open`, `In Progress`, `Resolved`), real-time search by ticket ID or keyword, scannable metadata (category, last updated, priority, status badge), and an empty state with a **Clear Filters** button.

* **Create Ticket View:** Clean form with an optional **Your Name** field, required **Subject** and **Description** fields with validation error messages, **Category** selector, **Priority** radio options (`Low`, `Medium`, `High`), file attachment dropzone with removable file tag, and **Cancel** / **← Back to Tickets** exit paths.

* **Ticket Conversation View:** Chronological message thread with customer and support agent avatars and timestamps, a live reply form with validation, a **Ticket Information** sidebar (`Status`, `Priority`, `Category`, `Created`, `Assignee`), and **Mark as Resolved** / **Reopen Ticket** state toggling.

## 4. Accessibility & Acceptance Checks

* **No Dead Ends:** Every screen includes clear back, cancel, or filter-reset actions to return or continue smoothly.

* **Clear Labels & Contrast:** Form inputs use explicit `<label>` elements and required indicators (`*`), and status badges pair written labels with high-contrast colors.

* **Responsive Layout:** Adapts cleanly across desktop and smaller screens while preserving core controls and readability.