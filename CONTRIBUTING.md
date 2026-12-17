# Contributing: our Git workflow

## 1. Before you start a task

```bash
git switch main
git pull                                  # always start from the latest main
git switch -c feature/destinations-list   # ← copy the branch name from your issue title
```

**Branch name = issue title.** Every issue is named after its branch, e.g. `feature/layout-navbar-footer`. Copy it exactly.

## 2. While you work

- Only edit files in **your own feature folders** (see the table in the README).
- Commit small, working steps:

```bash
git status
git add src/features/destinations
git commit -m "feat(destinations): add search by name"
git push -u origin feature/destinations-list   # first push; after that just `git push`
```

### Commit message format

```
<type>(<feature>): <what you did, in present tense>
```

| type       | when                                      |
| ---------- | ----------------------------------------- |
| `feat`     | a new feature or UI                       |
| `fix`      | a bug fix                                 |
| `style`    | CSS / visual changes only                 |
| `refactor` | code change that doesn't change behaviour |
| `docs`     | README / comments                         |
| `chore`    | config, dependencies                      |

Examples: `feat(events): add countdown timer`, `fix(layout): close mobile menu after click`.

## 3. Keep your branch up to date

If `main` has changed while you were working:

```bash
git switch main
git pull
git switch feature/destinations-list
git merge main            # fix any conflicts, test, then commit
```

## 4. Open a Pull Request

1. Push your branch and click **Compare & pull request** on GitHub.
2. Fill in the template. Write **`Closes #<issue-number>`** so the issue closes automatically when merged.
3. Add screenshots (desktop + phone) of what you built.
4. Request a review from **one teammate**.

Before you request a review:

- [ ] `npm run lint` shows no errors
- [ ] `npm run build` works
- [ ] It looks right on a phone (DevTools → device toolbar) and in dark mode
- [ ] I only changed files in my own folders

## 5. Reviewing a teammate's PR

- Run their code: `git fetch && git switch <their-branch> && npm install && npm run dev`
- Leave at least two comments: one thing that's good, one thing to improve.
- **Approve** when it's ready, or **Request changes** with clear reasons.
- The **author** merges after approval (**Squash and merge**), then deletes the branch.

## 6. After your PR is merged

```bash
git switch main
git pull
git branch -d feature/destinations-list
```

Then pick up your next issue. 🎉
