<!-- docs/standards/pull-requests.md. Keep it short and true. -->

**<What the user gains, in one line>**

Gap: `<id>` <!-- or Closes #N. If partial: what is left. -->

### Before
<!-- What was missing or wrong. -->

### Approach
<!-- Base UI part used, the API, why the change is this wide and no wider. Any departure from a SHOULD, with the reason. -->

### Tests
<!-- Each new test: name and the invariant it guards. Visual baselines added or changed, and why. -->

### Verification
<!-- What ran and where (bun run check, bun run test:visual, CI) and what did NOT run. Never report a check that did not run as passed. -->

- [ ] `bun run check`
- [ ] `bun run test:visual`
- [ ] `docs/parity.md` regenerated and `docs/gaps.md` row removed (component PRs)
- [ ] Docs page in `site/` matches the change, or the PR changes no component

### Accessibility
<!-- UI changes: keyboard path tested, accessible names, worst-point contrast on gradient faces. -->

### Screenshots
<!-- Visual changes: both themes. -->
