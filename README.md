# Harbor Ops Studio

A Solutions Engineer case study for the Port of Los Angeles security operations team, prepared by Aviraj Virape. The working hypothesis is that a drone program earns renewal when multiple shifts can turn an observation into evidence a supervisor can retrieve.

**[Open the live workspace](https://aviraj1805.github.io/harbor-ops-studio/)** · **[Open the facilitator view](https://aviraj1805.github.io/harbor-ops-studio/#meeting)**

## Review the six deliverables

[Download the six-page submission packet](Harbor-Ops-Case-Study.pdf). Each page covers one task and links back to the working demo.

| Task | Written deliverable | Interactive demonstration |
| --- | --- | --- |
| 1 | [Onboarding process](documents/01-onboarding.md) | Choose a fictional circuit, complete readiness checks and rehearse a patrol. |
| 2 | [Customer health framework](documents/02-health.md) | Vary mission success, availability and active operators. Observe the adoption override. |
| 3 | [Adoption strategy and four outreach emails](documents/03-adoption.md) | Choose a discovery finding to see the associated intervention. |
| 4 | [20-minute meeting guide](documents/04-meeting.md) | Use six timed presenter segments, the patrol rehearsal and a synthetic incident handoff. |
| 5 | [VMS and SOC integration plan](documents/05-integration.md) | Interrupt simulated ingest, create an event, restore the feed and replay it. Verify one case with one recording. |
| 6 | [Customer growth plan](documents/06-growth.md) | Change inspection results and test the proposed funding gates. |

## A three-minute reviewer walkthrough

1. Open **Patrol rehearsal**. Select the basin circuit and complete its three checks. Start the rehearsal. Hold it to see the operator decision recorded.
2. Open **Incident review**. Generate and acknowledge an alert. Inspect the training image, write what you can verify, then hand off the case. The log carries the case ID and observation.
3. Open **Customer health**. With four active operators the account is at risk. Move participation to eight and explain which risk changed. Then inspect **Integration lab** to test a missing recording.

## Run and maintain

Open `index.html` directly, or run `python -m http.server 8000` from the repository and visit `http://localhost:8000`. The checked-in site has no runtime package dependencies. GitHub Pages serves the root of `main`.

- `studio.js` implements browser-local exercises. Navigation preserves rehearsal state. Refresh starts a fresh session.
- `studio.css` supplies responsive and print styles.
- `documents/` contains editable Markdown originals with inline vendor and FAA sources.
- After editing an original, install Python Markdown with `python -m pip install Markdown` and run `python build.py` to refresh `playbooks.js`.
- For an individual printable deliverable, open **Field playbooks**, expand the document and select **Print document**.

## Scope and assumptions

The diagram, camera view, cases, scores and targets are fictional. The workspace uses no actual port layout, customer data, aircraft controls or external integrations. The proposal identifies the VMS, hardware compatibility, permissions and success thresholds for validation with the customer. Published FlytBase capabilities and proposed customer-specific work are described in the relevant playbooks.
