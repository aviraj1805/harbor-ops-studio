# Customer health and renewal risk

A renewal conversation starts with three questions. Can the team get the evidence it needs? Can it rely on the service during agreed hours? Can multiple people across shifts use it? Review a rolling 28-day window weekly. The score is a proposed leading indicator that the CSO should calibrate against actual renewal decisions.

## Three measures
**Mission outcome · 35%.** Count eligible started patrols with supervisor-accepted evidence divided by eligible starts. Join mission IDs to the shift evidence log. Deduplicate retries under one exercise ID. Classify pre-start safety holds separately so operators can make a safe decision. Retain failed and interrupted starts in the denominator and review reasons with the pilot.

**Service availability · 25%.** Divide available scheduled service minutes by agreed service minutes. Sample a test feed and VMS ingest heartbeat once per minute during agreed monitoring windows. Both must pass. Exclude pre-agreed maintenance from both counts. Mark telemetry gaps unknown and investigate them before publishing the score.

**Operator adoption · 40%.** Divide distinct rostered operators who completed a meaningful planning or incident handoff exercise by eligible rostered operators. Join pseudonymous activity IDs to the shift roster. Count each person once. Exclude test accounts and observers. Logins alone cannot establish proficiency.

## Worked scorecard
Use raw percentages and weight them before rounding. In a fictional month, 18 of 20 missions delivered evidence, 990 of 1,000 minutes were available and 4 of 10 operators participated. The score is 0.35 × 90 + 0.25 × 99 + 0.40 × 40 = 72.25. The 40% adoption rate triggers the at-risk override despite a weighted score in the watch band. Start with the six operators outside the workflow and inspect shift access.

## Decisions and data quality
Proposed bands are healthy at 85 or above, watch from 70 to below 85, and at risk below 70. Adoption below 50% overrides the band to at risk. A critical safety issue suspends field use independently of score. With a zero denominator, incomplete telemetry or fewer than five eligible mission starts, label the score insufficient evidence. Show counts beside percentages.

The success manager reviews the score with the shift lead weekly. Falling availability goes to IT with timestamps. Falling mission outcomes go to Operations for a case review. Low adoption with stable service starts the recovery sequence. At the monthly sponsor review, show trend, shift coverage, time to verified visual and objections to renewal. Revisit weights after two review cycles.
