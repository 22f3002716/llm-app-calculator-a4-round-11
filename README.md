# Scientific Calculator App

This is a simple web-based scientific calculator built with HTML, CSS, and TypeScript. The core calculation logic is written in TypeScript for better type safety and clarity, then compiled to JavaScript for browser execution.

## Features
- Enter mathematical expressions in the input box.
- Calculate the result by clicking the 'Calculate' button.
- Clear the input and result with the 'Clear' button.

## How to Run
1. Open `index.html` in a web browser.
2. Enter a mathematical expression (e.g., `2 + 3 * (4 / 2)`) in the input box.
3. Click 'Calculate' to see the result.
4. Use 'Clear' to reset the input and output.

## Development
- The calculation logic is in `logic.ts`.
- `logic.ts` is compiled to `logic.js` which is included in the HTML.
- To modify logic, edit `logic.ts` and recompile using TypeScript compiler (`tsc`).

## License
This project is licensed under the MIT License.

---

*Note: For simplicity, this calculator uses JavaScript's `Function` constructor for evaluating expressions. Do not use with untrusted input in production environments.*
