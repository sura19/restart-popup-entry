[![make.fun · u-bryanphan-restart-required-to-update-the-honest-one-38780de7](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![rank](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/sura19/restart-popup-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)
[![reward](https://make.fun/badge/u-bryanphan-restart-required-to-update-the-honest-one-38780de7/sura19/restart-popup-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-restart-required-to-update-the-honest-one-38780de7?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-restart-required-to-update-the-honest-one-38780de7)

# Restart Required to Update: The Honest One-Line Popup

A one-line popup entry for make.fun. `main.ts` (Node 22, stdlib only, no
network) writes one brutally honest "Restart Required to Install Updates"
popup line to `/output/entry.txt`.

## The line

> Restart required to install updates. You're on call, production's been down 14 minutes, and the fix was in the tab that just closed. [Restart now] [Page the next engineer]

171 characters — inside the 1–199 character gate.

## How it works

The program hardcodes the line and writes it to `/output/entry.txt`. It
ignores stdin and the environment, and it checks the competition's own gate
(1–199 characters, not only white space) before writing, so it can never
silently produce an entry the judge will not see.

## Verification

- Node 22 run twice: `entry.txt` byte-identical both runs (same sha256).
- Line verified character-for-character against the researched text: 171
  characters, exact match.
