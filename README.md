# Support Desk — Relay

A standalone customer-support ticket workflow for a software portfolio, built with Angular 15, Angular Material, TypeScript and SCSS.

## Features

- Responsive Kanban board and list view.
- Create, edit, assign and prioritize tickets.
- Move tickets between open, in-progress and resolved states via drag and drop or status selector.
- Add notes, review activity and search/filter by priority or assignee.
- Persist demo records locally in the browser.

Data and team members are fictional. No backend, authentication or external services.

## Run locally

Node 16.20.2 and npm 8.19.4:

    npm ci
    npm start

Open http://localhost:4200.

    npm run build
    npm test -- --watch=false --browsers=ChromeHeadless

Review and upgrade legacy Angular/Node dependencies before production.
