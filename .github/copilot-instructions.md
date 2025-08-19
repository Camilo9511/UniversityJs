# Copilot Instructions for AI Coding Agents

## Project Overview
This codebase is a collection of JavaScript exercises and examples, organized by topic (e.g., arrays, functions, OOP, error handling). It is intended for learning and practicing core JavaScript concepts, not as a production application.

## Directory Structure & Key Files
- Top-level `.js` files: Each file demonstrates a specific JavaScript concept (e.g., `Arrays.js`, `Bucles.js`, `Objects.js`).
- `FuncionesFlechas/`, `ManejoErrores/`, `POO/`, `Practice/`: Subdirectories group related exercises (e.g., arrow functions, error handling, OOP, practice problems).
- Example: `POO/Polimorfismo.js` shows class inheritance and polymorphism patterns.

## Patterns & Conventions
- Each file is self-contained and may not import/export modules.
- OOP examples use ES6 `class` syntax, with inheritance and method overriding.
- Error handling is demonstrated using `try/catch/finally` blocks (see `ManejoErrores/TryCatch.js`).
- Variable and function names are in Spanish, matching the educational context.
- No build system, package manager, or external dependencies are present.

## Developer Workflows
- **Run code:** Use Node.js to execute any `.js` file directly, e.g.:
  ```
  node ManejoErrores/TryCatch.js
  node POO/Polimorfismo.js
  ```
- **Debugging:** Use `console.log` or `console.error` for output. For browser-based output, use `alert` or `document.write`.
- **No tests or build scripts** are present; focus is on manual execution and inspection.

## Integration Points
- No external APIs or libraries are used.
- All code is standalone JavaScript, suitable for both Node.js and browser environments (with minor adjustments for output methods).

## Examples
- **OOP:** `POO/Polimorfismo.js` demonstrates polymorphism with `Empleados` and `Gerente` classes.
- **Error Handling:** `ManejoErrores/TryCatch.js` shows strict mode, custom errors, and error object usage.

## Guidance for AI Agents
- When adding new examples, follow the pattern of one concept per file.
- Use Spanish for identifiers and comments to match existing code.
- Avoid introducing dependencies or build tools unless explicitly requested.
- Reference existing files for style and structure.
