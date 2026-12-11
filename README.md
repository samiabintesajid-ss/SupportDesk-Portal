# SupportDesk

SupportDesk is a responsive, browser-based support ticket portal built with plain HTML, CSS, and JavaScript. It includes ticket filtering, ticket creation, conversations, attachments, and resolved-ticket workflows without requiring a framework or backend.

## Features

- View sample support tickets in an All, Open, In Progress, or Resolved view
- Search tickets by ID, subject, or category
- Create tickets with:
  - Optional requester name
  - Required subject and description
  - Category and priority
  - Optional PNG, JPG, JPEG, or PDF attachment
- View ticket conversations and metadata
- Add replies to active tickets
- Mark tickets as resolved or reopen resolved tickets
- Use responsive layouts for desktop and mobile screens
- Receive temporary confirmation messages after key actions

## Project Structure

```text
.
├── index.html   # Application markup and page views
├── style.css    # Layout, components, status styles, and responsive rules
├── script.js    # Ticket data and in-browser application behavior
└── README.md
```

## Getting Started

No build tools or package installation are required.

1. Clone or download this project.
2. Keep `index.html`, `style.css`, and `script.js` in the same directory.
3. Open `index.html` in a modern web browser.


For the best local development experience, you can open the live prototype link:

Then visit `https://www.figma.com/proto/nQIn2U1fZrAb3rO9arnUyw/Support-Portal?node-id=3-2&t=20n0UlDzsOS8Ec6M-1&scaling=contain&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=3%3A2&show-proto-sidebar=1`.


## Usage

### Browse and Filter Tickets

Use the sidebar or status pills to filter by status. The search field matches ticket IDs, subjects, and categories. The clear-filters action restores the complete ticket list.

### Create a Ticket

Select **+ New Ticket**, enter a subject and description, choose a category and priority, and optionally add a file. Selecting **Submit Ticket** creates a new Open ticket and opens its conversation.

### Manage a Ticket

Open a ticket card to view its messages and details. A ticket can be:

- Replied to while active
- Marked as **Resolved**
- Reopened from the resolved state

Resolved tickets display a resolved notice and hide the reply form.

## Data Persistence

Ticket records are held in browser memory through the `tickets` array in `script.js`. Changes remain only until the page is refreshed. The portal does not currently connect to a database or API.

## Browser Compatibility

SupportDesk uses standard HTML, CSS, and vanilla JavaScript APIs. A current version of Chrome, Edge, Firefox, or Safari is recommended.

## Customization

- Edit sample tickets and conversations in `script.js`
- Change colors and design tokens in `:root` in `style.css`
- Update the page markup or labels in `index.html`
- Adjust the responsive breakpoint in the `@media (max-width: 820px)` rule in `style.css`
