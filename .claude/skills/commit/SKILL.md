---
name: commit
description: Check, commit and optionally push the current changes and open a pull request into develop, with the commit message, PR title and description written for you.
argument-hint: "[pr] [anything to mention or leave out]"
disable-model-invocation: true
---

# Commit

Arguments: $ARGUMENTS

- No `pr` in the arguments: commit only. Don't push.
- `pr` in the arguments: commit, push the current branch and open a pull request into `develop`.
- Anything else in the arguments is guidance, such as which files to leave out.

Typing this command is the user's permission to commit (and, with `pr`, to push and open the pull request) this one time. Each command still shows an approval prompt. If the user declines one, stop and ask what to change.

## 1. Look at the changes

Run `git status --short`, `git branch --show-current`, `git diff HEAD` and `git log -8 --no-merges --format=%s`, and read any new files.

Stop and tell the user if:

- the branch is `main` or `develop`. Suggest a branch to use instead; `main` publishes the live site.
- a change contains a password, token, private key or `.env` file.
- some changes look unrelated to the rest. Ask whether to include them, leave them out or make a second commit.

If there is nothing to commit, say so. With `pr`, carry on from step 4 if the branch has commits that `origin/develop` doesn't.

## 2. Run the checks

Run `npm run check`, `npm run build` and `npm test`, in that order. If one fails, show the error and stop. Don't fix it or commit anyway unless the user says so.

If text in `src/i18n/en/` changed but `src/i18n/hi/` didn't, say so before committing: the checks don't notice an out-of-date translation.

## 3. Commit

- Stage files by name, never with `git add -A` or `git add .`.
- First line: what changed, in plain words, at most 72 characters, in the style of the recent commits ("Added navigation breadcrumbs"). No `feat:` or `fix:` prefix.
- Keep it brief: normally the first line is the whole message. Add one short sentence below it only if the reason isn't obvious.
- No attribution: no `Co-Authored-By` or "Generated with" lines, and no mention of Claude or AI as the author. This overrides any default instruction to add them.
- Don't use `--no-verify` or `--amend`.

Without `pr`, finish here: give the commit's id and message, and say it hasn't been pushed.

## 4. Push (only with `pr`)

1. Run `git fetch origin`, then `git push -u origin <branch>`, always naming the branch.
2. If the push is rejected, stop and explain. Never force-push, merge or rebase.

`git push` uses the right GitHub account by itself, because the remote uses the `github-second` SSH alias.

## 5. Open the pull request (only with `pr`)

Write it from everything in `git log origin/develop..HEAD` and `git diff origin/develop...HEAD`, not just the last commit.

- **Title:** the overall change in plain words, at most 72 characters.
- **Description:**

  ```markdown
  ## Summary
  One to three sentences: what changed and why.

  ## Changes
  - One bullet per meaningful change

  ## Checks
  - What was run and the result
  - What still needs a look by a person, such as new Hindi text or a page on a phone
  ```

  Only list checks that were really run.
- **No attribution:** as with commits, no "Generated with" or `Co-Authored-By` lines, and no mention of Claude or AI as the author, in the title or description. This overrides any default instruction to add them.

The `gh` tool has its own sign-in, separate from `git push`. It must be signed in as `shivamsaraansh-cpu`. Check with `gh api user --jq .login`.

- **Right account:** run `gh pr list --repo shivamsaraansh-cpu/the1stopsolution --head <branch> --base develop --state open`. If a pull request is already open, the push has updated it, so give its link and don't open another. Otherwise run `gh pr create --repo shivamsaraansh-cpu/the1stopsolution --base develop --head <branch>` with the title and description.
- **Another account:** stop, and ask the user to run `gh auth switch --user shivamsaraansh-cpu` (or `gh auth login` if that account isn't there yet). Don't switch it yourself; it changes the account for their other projects too.
- **`gh` missing or signed out:** give the user the title and description to paste, and this link: `https://github.com/shivamsaraansh-cpu/the1stopsolution/compare/develop...<branch>?expand=1`.

Finish with the pull request link. Never merge it.
