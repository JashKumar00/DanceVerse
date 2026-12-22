# Contributing to DanceVerse

Start with the [local demo](README.md#try-attendance-locally). For a first contribution, try improving keyboard navigation on the roster or adding a test for a missing class.

- Describe the problem and give steps to reproduce it with fictional data.
- Keep the change focused. Include screenshots for visible changes and tests for changes to attendance rules.
- From the repository root run the checks below. The backend tests exercise Express and token verification with database calls replaced by test doubles.
- In your pull request, describe what changed, what you tested and any remaining limitations. Keep real student records and credentials out of issues, commits and screenshots.

```sh
npm install --prefix backend
npm test --prefix backend
npm install --prefix frontend
npm run build --prefix frontend
```
