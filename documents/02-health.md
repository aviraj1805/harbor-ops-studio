# Customer health and renewal risk

Suppose the dock works almost every time, but the same four people handle every case. I’d want to know what happens when those four are off shift. That’s why I’d give operator participation the largest weight in this ten-person pilot. The weights below are a starting proposal for the port.

## What I’d count over 28 days
**Mission outcome (35%).** Of the patrol exercises started, how many produced evidence the supervisor accepted? Match mission IDs to the shift evidence log. Count retries under the original exercise and include interrupted starts. Record pre-start safety holds separately so the measure gives the pilot room to call a hold.

**Availability (25%).** Of the agreed monitoring minutes, how many had both a working source feed and successful VMS ingest? Check each minute. Remove agreed maintenance from both counts. Investigate missing telemetry before publishing the result.

**Adoption (40%).** Of eligible staff on the shift roster, how many independently completed a planning or incident-handoff exercise? Match activity records to the roster, count each person once and leave out observers and test accounts. A login won’t tell the supervisor whether someone can hand off a case.

## One example I’d take to the sponsor
Illustrative figures: 18 of 20 missions delivered usable evidence (90%), 990 of 1,000 service minutes were available (99%), and 4 of 10 operators used the workflow (40%). The weighted score is 0.35 × 90 + 0.25 × 99 + 0.40 × 40 = **72.25 out of 100**.

My proposed bands are healthy at 85 or above, watch from 70 to below 85, and at risk below 70. I’d also flag any month with adoption below 50% as at risk. Here that rule matters: six colleagues have yet to use the workflow. I’d ask which shifts they cover and whether their accounts can open a case.

## How I’d use the score
Review it weekly with the shift lead. If availability drops, give IT the failed intervals. If mission outcomes drop, review a rejected case with Operations to see what was missing. If adoption drops, observe a handover. Report “insufficient evidence” for missing telemetry, a zero denominator or fewer than five starts. A critical safety issue pauses field use regardless of score.

At the monthly CSO meeting, put the counts beside the score and ask whether the team now gets usable evidence sooner. After two reviews, revisit whether the thresholds match the customer’s experience. Renewal remains a conversation with the sponsor.
