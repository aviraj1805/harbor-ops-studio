# Connecting the VMS and security operations center

Preserve the operator’s existing incident queue. The first integration succeeds when a supervisor can open a training case, find the matching recording and explain who reviewed it. Assume a VMS with an RTSP-compatible ingest option. Confirm vendor, version, licensing, supported codecs, concurrency and network topology with IT before choosing a connector.

## Two paths with distinct owners
**Video path.** A supported drone payload feed reaches FlytBase. The Live Streaming Flink exposes the selected feed for the approved VMS ingest configuration. IT registers a dedicated training camera and tests authenticated playback and recording. Genetec and Milestone are documented examples. The installed VMS remains a discovery question. Check transport encryption separately from authentication and approve the network path before production.

**Incident path.** The SOC retains its case ID and timestamps. For the pilot, the operator records that ID, the FlytBase mission reference, VMS camera label, UTC interval, observation and reviewer in the existing case. IT can later evaluate a vendor-supported event adapter. Obtain event contracts and permissions first. Deduplicate by source event ID, retry transient failures with a bounded queue and route exhausted items to manual reconciliation. Keep flight decisions under pilot control.

## Week-by-week implementation
**Week 1 — Discover.** IT supplies test tenant, VMS channel, identity owners, retention schedule and network review. Operations supplies the current case form and escalation path. Agree proposed acceptance thresholds and document dependencies.

**Week 2 — Commission in staging.** The engineer and VMS administrator pair the approved test source and validate viewer permissions, time synchronization, credential rotation and disconnect reporting. Restrict access to assigned operators. Keep credentials in the approved secret store. Inspect vendor-approved endpoints and bandwidth against measured concurrent streams.

**Week 3 — Test end to end.** Generate ten synthetic alerts. Require ten distinct cases and ten matching recordings. Propose a five-second maximum UTC mismatch and a five-second p95 display delay, subject to baseline and sponsor agreement. Replay a duplicate, interrupt the feed, rotate credentials and try playback as an unassigned viewer. Capture timestamps, case references, recovery time and the access-denial result.

**Week 4 — Accept or roll back.** IT signs access and recording evidence, Operations signs the handoff and CSO accepts the retention policy. If playback or permissions fail, disable the pilot channel, revoke its credentials and revert to the established VMS workflow. Preserve test evidence under policy. Retry only after the issue owner demonstrates recovery.

## Failure triage
A visible live feed with no recording points first to VMS licensing or recording policy. A clip attached to the wrong case calls for checking clocks and correlation fields. For intermittent playback compare ingest and source timestamps, then test capacity with the planned viewer count. If permissions drift, suspend the affected account and review access logs with IT.

## Vendor references
[FlytBase live streaming integrations](https://docs.flytbase.com/flinks-and-flows/flinks/flinks-live-streaming) · [Authenticated RTSP setup](https://docs.flytbase.com/flinks-and-flows/flinks/flinks-live-streaming/introduction-to-secured-rtsp-streaming/setting-up-authenticated-rtsp-streaming)
