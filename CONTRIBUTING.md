# Contribute to CS Learn Hub

Pick an [open starter task](https://github.com/lyshuen/cslearnhub/contribute) or try a [practice question](https://cslearnhub.vercel.app/practice/) in your browser. A useful first contribution is a clearer hint, a smaller example that exposes a misconception, or a keyboard fix. For a new course, start with the [course guide](docs/COURSES.md).

Read the issue discussion before starting so you can see if someone is already working on it. If you want feedback on a teaching idea, share the question, the tempting wrong answer and what a learner could try next. A short comment on the issue is enough to start.

1. Fork the repository, create a branch and follow the [local setup](README.md#start-locally). No account or service key is needed to run the app.
2. Describe what a learner should be able to do. Reproduce the problem or add a failing test before changing the behaviour. Keep existing lesson IDs stable so learners can resume saved work.
3. Follow the [authoring guide](docs/AUTHORING.md). For curriculum changes, update the reference and evidence record, run `npm run coverage` and include the regenerated register. Keep generated indexes and local data out of Git.
4. Run `npm run check` and list anything you could not test. For release checks, follow [the testing guide](docs/TESTING.md). For interface changes, try a narrow screen and keyboard navigation.
5. Open a pull request explaining the learning goal, what changed and how you checked it. For a bug report, include a minimal example, the expected result and what you saw. Use invented data. Never attach a real learner backup, secrets or private messages.

## Reuse and credit

Contribute only work you have permission to share. Software contributions use [MIT](LICENSE). Teaching materials and lesson art follow the [content licence](CONTENT-LICENSE.md). Include a source, author, licence and summary of modifications for adaptations. Keep third-party notices intact. Link to official materials and avoid graded assignment solutions, copied lecture assets and marks suggesting endorsement.

Keep changes focused. Improvements to accessibility, local privacy and learning from mistakes are particularly welcome.
