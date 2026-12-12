"""Run a repository's type check and relay actionable diagnostics to Codex."""

from __future__ import annotations

import argparse
import json
import shlex
import subprocess
import sys
from pathlib import Path


def git(cwd: Path, *args: str, check: bool = True) -> subprocess.CompletedProcess[str]:
    return subprocess.run(  # noqa: S603
        ["git", *args],  # noqa: S607
        cwd=cwd,
        capture_output=True,
        text=True,
        check=check,
    )


def has_changes(root: Path, scope: str) -> bool:
    if git(
        root, "status", "--porcelain", "--untracked-files=normal", "--", scope
    ).stdout:
        return True

    # A feature branch can be clean because the agent already committed its changes.
    for ref in ("origin/HEAD", "origin/main", "origin/master"):
        base = git(root, "merge-base", ref, "HEAD", check=False)
        if base.returncode == 0:
            return bool(
                git(
                    root,
                    "diff",
                    "--name-only",
                    base.stdout.strip(),
                    "HEAD",
                    "--",
                    scope,
                ).stdout
            )
    return True


def check_types(cwd: Path, scope: str, command: list[str]) -> str | None:
    project = cwd.name
    try:
        root = Path(git(cwd, "rev-parse", "--show-toplevel").stdout.strip())
        project = root.name if scope == "." else scope
        if not has_changes(root, scope):
            return None

        # Only the reviewed hook configuration supplies the executable and its arguments.
        result = subprocess.run(  # noqa: S603
            command,
            cwd=root / scope,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            errors="replace",
            check=False,
        )
        if result.returncode == 0:
            return None
        details = result.stdout.strip()
        if len(details) > 12_000:
            details = details[:2_000] + "\n…\n" + details[-10_000:]
    except subprocess.CalledProcessError as error:
        details = error.stderr.strip() or str(error)
    except OSError as error:
        details = str(error)
    return f"{project}: {shlex.join(command)} failed.\n{details}".rstrip()


def report(failures: list[str], *, retry: bool) -> None:
    if not failures:
        return

    diagnostics = "\n\n".join(failures)
    if retry:
        payload = {
            "systemMessage": f"Checks still failing after the Stop retry.\n{diagnostics}"
        }
    else:
        payload = {
            "decision": "block",
            "reason": (
                "Review these failed checks. Fix failures caused by this task, rerun "
                "the affected checks, and report any remaining blockers.\n"
                + diagnostics
            ),
        }
    sys.stdout.write(json.dumps(payload))


def read_retry() -> bool:
    try:
        payload = json.load(sys.stdin)
    except json.JSONDecodeError:
        return False
    return isinstance(payload, dict) and payload.get("stop_hook_active") is True


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--project", default=".")
    parser.add_argument("command", nargs=argparse.REMAINDER)
    args = parser.parse_args()
    if not args.command:
        parser.error("a check command is required")

    retry = read_retry()
    failure = check_types(Path.cwd(), args.project, args.command)
    report([failure] if failure else [], retry=retry)


if __name__ == "__main__":
    main()
