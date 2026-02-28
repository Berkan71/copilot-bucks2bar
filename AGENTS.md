 # Copilot Instructions for AI Coding Agents

## Project Overview
This is a simple web project consisting of two main files:
- [index.html](index.html): The main HTML file, serves as the entry point for the web application.
- [script.js](script.js): Contains all JavaScript logic for client-side interactivity.

## Architecture & Data Flow
- The project is a single-page web app. All UI and logic are contained within [index.html](index.html) and [script.js](script.js).
- JavaScript is loaded via a `<script>` tag in [index.html](index.html), and manipulates DOM elements directly.
- There are no external dependencies or frameworks (e.g., React, Vue, jQuery).
- All state and data are managed in-browser; there is no backend or API integration.

## Developer Workflows
- No build tools or package managers are used. All development is done directly in HTML and JS files.
- To test changes, simply open [index.html](index.html) in a browser.
- Debugging is performed using browser developer tools (Console, Elements, etc.).
- There are no automated tests or CI/CD pipelines.

## Project-Specific Conventions
- Keep all JavaScript in [script.js](script.js); do not inline scripts in [index.html](index.html).
- Use semantic HTML elements and keep markup clean and minimal.
- Prefer vanilla JavaScript for DOM manipulation and event handling.
- Comment code where logic is non-obvious, especially in [script.js](script.js).

## Integration Points
- No external libraries or services are integrated.
- If adding dependencies, document them in this file and update [index.html](index.html) to include them via CDN.

## Examples
- To add a new button and handle its click:
  1. Add the button element in [index.html](index.html).
  2. Add the event listener in [script.js](script.js).

## References
- [index.html](index.html): Entry point, UI structure.
- [script.js](script.js): All client-side logic.

## Updating Instructions
- Update this file if project structure changes, dependencies are added, or conventions evolve.
- Keep instructions concise and actionable for future AI agents.

### Needed
- All buttons color black.