# Queue

The work list, in roadmap order. The coordinator reads it on every wake and starts the next item whose wait is met whenever a writer place is free. One line per item: what it is, its lane, what it waits on, and where it stands (waiting, building, in review, merged). A slice's rows end with its slice-end row (Slice end in `staged-path`), written with the slice's first row, so the slice end starts from the queue like any item.

| Item | Lane | Waits on | Status |
|---|---|---|---|
| [FIRST ITEM] | [LANE] | nothing | waiting |

Kinds of first item a project often starts with: [OPEN FLAKES DOWN TO THE CAP], [APPROVED PICTURES FOR EVERY SCREEN], [ONE LIST OF SCREENS THAT EVERY WHOLE-SITE CHECK READS], [UPTIME CHECK AND ONE-COMMAND ROLLBACK].
