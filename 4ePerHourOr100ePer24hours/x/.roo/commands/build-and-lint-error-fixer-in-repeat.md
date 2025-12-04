---
description: "runs the npm run build and lint commands, gets all the build errors and lint errors and warnings and creates detailed tasks and subtasks to fix em all on repeat (running npm run build till no build errors and npm run lint till no errors and warnings)"
---

the goal is to fix all build/lint errors/warnings

A. build errors fixing loop until no build errors

A.1. run npm run build
A.2. create tasks and subtasks for each build error
A.3. repeat from point (1) above until no build errors

once A. completes with a final npm run build run without build errors we continue to B.

B. lint errors/warnings fixing loop until a. no errors and b. no warnings

B.1. run npm run lint
B.2. create tasks and subtasks for each lint error/warning
B.3. repeat from point (B.1.) above until no lint errors/warnings

once B. completes with a final npm run lint run without linting errors/warnings:
we do a final check again with npm run build and npm run lint to catch any further build/lint errors/warnings poped up and if they poped up we start over again

till finally both npm run build and lint runs without any error/warning

IMPORTANT: we don't suppress eslint rules and we don't stop until both build/lint finish without errors/warnings
MOST IMPORTANT: we don't nuke functionality, we only gracefully fix errors and warnings and if you don't know how to fix something ask me!!!