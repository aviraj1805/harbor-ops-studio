# Connecting the VMS and security operations center

I’d ask the VMS administrator to open a closed training case and find its recording. That tells me which identifiers the security operations center (SOC) already uses. I’d keep that case queue in place. The first technical milestone is for a second operator to retrieve the correct clip from it.

## What connects to what
**Video.** A supported payload feed reaches FlytBase. The Live Streaming Flink makes the selected feed available to a compatible VMS. IT registers one training channel and tests authenticated viewing and recording. FlytBase documents Genetec and Milestone examples. The port’s vendor, version, licenses, codec support and network path still need confirmation. Check transport encryption separately from stream authentication.

**Case record.** For the pilot, the operator enters the SOC case ID, mission reference, VMS camera label, UTC interval, observation and reviewer in the existing case. I’d start with that manual entry because we can test whether the next shift has enough information before committing to an adapter. If volume justifies automation, confirm vendor support, deduplicate by source event ID, cap retries and send unresolved items for manual review. The pilot retains flight authority.

## What I’d ask IT and Operations to prove
**Week 1.** Get a test tenant, camera channel and sample case form. Agree the network path, credential owner, viewer roles, retention and acceptance limits. Ask what the control room does today when a feed goes dark.

**Week 2.** Connect a test source in staging. Check playback as an assigned operator and attempt it with an unassigned test account. Verify clock sync, recording, bandwidth at expected viewer count and credential rotation. Store credentials in the approved secret store.

**Week 3.** Send ten synthetic events and match ten unique cases to ten recordings. Interrupt one feed, replay a duplicate and record recovery time. Propose no more than five seconds of clock mismatch and a five-second p95 display delay. Confirm both with Operations against its current baseline.

**Week 4.** Have a supervisor retrieve a clip without the installer’s help. IT signs off on access and recording, Operations on handoff, and the CSO on retention. If permissions or playback fail, disable the test channel, revoke its credentials and return to the existing process pending a retest.

A live picture with an empty archive sends me first to recording policy and licensing. A playable clip in the wrong case sends me to the timestamps and case ID. Those failures need different owners.

## Vendor references
[FlytBase live streaming integrations](https://docs.flytbase.com/flinks-and-flows/flinks/flinks-live-streaming) · [Authenticated RTSP setup](https://docs.flytbase.com/flinks-and-flows/flinks/flinks-live-streaming/introduction-to-secured-rtsp-streaming/setting-up-authenticated-rtsp-streaming)
