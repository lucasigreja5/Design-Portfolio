---
name: prepare-handoff
description: >-
  Standard routine for preparing a project for cross-machine handoff. Use whenever
  the user asks to "prepare for handoff", "create handoff", or run the handoff
  routine: updates and verifies handoff/history docs, creates a `<project>-handoff-<ddmmyy>-<HHMM>.zip`
  archive, saves it to `<workspaceParent>\Handoffs` (the sibling `Handoffs` folder next to the workspace),
  and uploads it to Google Drive under `Antigravity/Handoffs`.
---

# Prepare Project Handoff Routine

Follow this exact 4-step workflow whenever the user asks to **prepare for handoff** (for a single project or across multiple projects).

> **PowerShell Tip (Windows):** Always invoke PowerShell with `powershell -NoProfile`. When running multi-line logic or loops with `$variables`, write a temporary `.ps1` script in `<appDataDir>\brain\<conversation-id>\scratch\` and run `powershell -NoProfile -ExecutionPolicy Bypass -File "<script>.ps1"` to avoid shell quoting issues.

---

## 0. Pre-Check (Skip When Already Up-to-Date)

Unless the user explicitly requests a fresh handoff regardless of state:
1. Check `git status --porcelain` and `git log -n 1 --format="%H %ci %s"` (if Git is initialized).
2. Check `<workspaceParent>\Handoffs` for existing `<project>-handoff-*.zip` archives.
3. If the working tree is clean, there are no commits newer than the latest `<project>-handoff-*.zip` in `<workspaceParent>\Handoffs`, and the latest commit is already a handoff docs commit, report that no new handoff is needed for that project and skip it.

---

## 1. Update & Verify Handoff Files

1. **Check Workspace State:** Inspect `git status -sb` (if Git is initialized), `VERSION` / `VERSIONS.md`, `CHANGELOG.md`, `HANDOFF.md` (or `PROJECT_HANDOFF.md`), `README.md`, and `docs/` (or `handoffs/`).
2. **Update Handoff Doc (`HANDOFF.md` or `PROJECT_HANDOFF.md`):** Ensure current version, status, file manifest, technical invariants, and next steps reflect the latest work.
3. **Update Conversation History (`docs/CONVERSATION_HISTORY.md` or project history doc):** Append a concise chronological summary of the current session's decisions, changes, and verification results.
4. **Export Sanitized Transcript (`docs/history/conversation_log.json`):**
   - Read `<appDataDir>\brain\<conversation-id>\.system_generated\logs\transcript_full.jsonl` (falling back to `transcript.jsonl`).
   - Keep only `USER_INPUT` and `PLANNER_RESPONSE` entries (excluding `SYSTEM_MESSAGE`, `GENERIC`, and internal `thinking`).
   - Strip machine-specific absolute home/workplace paths (Windows user profile folders, macOS home directories, OneDrive/org paths) AND redact all API keys, OAuth tokens, GitHub/Figma tokens, private keys, personal phone numbers, and private Google Drive URLs before committing so zero secrets or private metadata enter Git history.
5. **Run Sensitivity Scan (Mandatory):**
   - If `scripts\check-sensitive.ps1` (Windows) or `./scripts/check-sensitive.sh` (macOS/Linux) exists in the repo, run it (`powershell -NoProfile -ExecutionPolicy Bypass -File "scripts\check-sensitive.ps1"`) and confirm `[PASS]` (`0` findings) before committing or zipping. Stop and report if `[FAIL]`.
   - If the repo has no scanner script, verify that no `.env`, `.env.local`, API keys, tokens, private keys, or absolute local home/OneDrive paths were added to tracked files.
6. **Commit Doc Updates Locally (if Git repo):**
   - Stage and commit updated handoff/history files (and any intended workspace changes) cleanly so the archived repo has a clean working tree.
   - **Never run `git push` automatically** unless explicitly requested by the user.

---

## 2. Build `<project>-handoff-<ddmmyy>-<HHMM>.zip`

1. Derive `<project>` from the workspace directory name (e.g., `DesignPortfolio`), `<ddmmyy>` from the current local date (e.g., `011226`), and `<HHMM>` from the current 24-hour local time when the archive is created (e.g., `1815`).
2. Build the archive in `<appDataDir>\brain\<conversation-id>\scratch\<project>-handoff-<ddmmyy>-<HHMM>.zip` using `System.IO.Compression.ZipFile` / `ZipArchive`, **excluding** `.env`, `.env.local`, `.DS_Store`, and any `*.zip` files, with all entries rooted cleanly under `<project>/` using forward slashes (`/`).
3. Verify the ZIP byte size and file count.

---

## 3. Save to Local Handoffs Folder

Copy the verified ZIP from scratch to the sibling `Handoffs` directory next to the workspace folder:
```text
<workspaceParent>\Handoffs\<project>-handoff-<ddmmyy>-<HHMM>.zip
```
*(Create the `Handoffs` directory if it does not exist. On Windows inside the sandbox, run the copy step with `BypassSandbox: true`.)*

---

## 4. Upload to Google Drive (`Antigravity/Handoffs`)

Use the `gdrive` CLI (following the `gdrive` skill):
1. Locate the `Antigravity` folder in Google Drive (`gdrive readonly search --name-exact "Antigravity"`).
2. Locate the `Handoffs` folder inside `Antigravity` (`gdrive readonly ls <antigravityId>`); create it via `gdrive mutate mkdir "Handoffs" --parent <antigravityId>` if missing.
3. Upload the scratch ZIP via:
   ```powershell
   gdrive mutate upload "<scratchDir>\<project>-handoff-<ddmmyy>-<HHMM>.zip" --parent <handoffsFolderId>
   ```
4. Run `gdrive readonly url <uploadedFileId>` and report both the local `.zip` path and the Google Drive URL for each project.
