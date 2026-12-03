---
author: "Ian Mattas"
pubDatetime: 2026-12-03
title: "BadNode: Invalid Redis Vector Set Data Can Break HNSW Memory Safety"
description: "Research into duplicate HNSW node identifiers in Redis Vector Set deserialization, the resulting use-after-free risk, and the limits of the reported impact."
type: "Vulnerability research"
identifier: "CWE-416: Use After Free"
tags:
  - research
  - redis
  - memory-safety
  - vulnerability
---

## What it is

BadNode is my research into how malformed serialized Vector Set data can undermine the memory safety of Redis's HNSW graph implementation. The issue is that deserialization did not reject duplicate internal node identifiers. Those identifiers are later used to resolve graph links, so accepting duplicates can leave the in-memory graph inconsistent.

In the reported scenario, removing a node can leave another node with a stale reference. A later graph operation may then access freed memory. My repository describes controlled testing that reached code execution in some configurations; the Redis issue discussion independently documents a process-crash denial-of-service path. Those outcomes should be kept distinct, and the reported impact depends on the deployment and runtime configuration.

## Why it matters

Redis may be used to store data that applications rely on for availability and correctness. A malformed Vector Set accepted during restore or replication can corrupt the assumptions made by later graph operations. Depending on how an attacker can supply that data and how Redis is configured, the result may range from a process crash to more serious memory corruption.

This is not a claim of operating-system privilege escalation or container escape. Any code execution would run with the permissions already held by the Redis process.

## Affected component and conditions

- **Product / component:** Redis Vector Sets, including HNSW graph deserialization
- **Affected versions:** The repository identifies Redis unstable as the assessed code; it does not establish a complete affected-version range.
- **Required conditions:** A deployment must accept attacker-influenced serialized or restored Vector Set data, or otherwise expose the relevant commands to a party able to supply malformed data. Authentication, ACLs, replication, and configuration affect exposure.
- **Attacker prerequisites:** The exact access needed depends on how the malformed data enters the server.

## Technical details

The HNSW deserializer reconstructs graph nodes and resolves stored links by node identifier. Duplicate identifiers make that lookup ambiguous: identifier-level checks can appear consistent even when the final pointer relationships are not reciprocal. The graph can then retain a link to a node after it has been removed and freed.

The core defensive rule is to reject invalid serialized graph state before it becomes live state. Duplicate identifiers should be treated as corrupt input, and graph links should be validated against the resolved nodes before the index is used.

## Demonstration and scope

My proof of concept and notes are published in the [BadNode directory of my research repository](https://github.com/imattas/pocs/tree/main/BadNode). I am not including a ready-to-run payload here. The public Redis issue describes a malformed-data path to a process crash, while my repository reports broader memory-corruption testing under specific configurations. The code-execution claim should therefore be read as a result from those reported test conditions, not as a universal outcome for every Redis deployment.

## Mitigation

- Apply an upstream fix when it is included in the Redis version you deploy.
- Restrict `RESTORE` and Vector Set commands to trusted, authenticated clients using Redis ACLs.
- Limit network access to Redis and carefully control replication and backup restore sources.
- Treat serialized data from untrusted sources as untrusted input.

The proposed Redis change rejects duplicate identifiers and other invalid serialized node values before loading the graph. At the time of writing, the linked pull request is a proposal; check its status and your vendor's release notes before assuming a particular release contains the fix.

## References

- [Redis issue #15385](https://github.com/redis/redis/issues/15385)
- [Proposed Redis fix, pull request #15456](https://github.com/redis/redis/pull/15456)
- [My BadNode research and proof of concept](https://github.com/imattas/pocs/tree/main/BadNode)
- [CWE-416: Use After Free](https://cwe.mitre.org/data/definitions/416.html)
- [Redis security documentation](https://redis.io/docs/latest/operate/oss_and_stack/management/security/)
