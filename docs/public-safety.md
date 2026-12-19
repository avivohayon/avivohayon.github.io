# Public-safety check

Articles here describe work done at my employer. They teach the method and never name internal repos, services, tickets, tools or colleagues (Dani Shemesh, credited on purpose, is the exception). No internal scores either.

A pre-push hook (`.githooks/pre-push`) runs `npm run safety`, which scans every file for terms from a **private list kept outside this repo** (default `~/.config/holdout/banned-terms`, override with `BANNED_TERMS_FILE`). The list is never committed, because the list itself would leak the names. CI does not run this check for the same reason.

Enable the hook once per clone: `git config core.hooksPath .githooks`.
