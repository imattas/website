---
author: "Ian Mattas"
pubDatetime: 2026-12-03
title: "iCUE2SYSTEM: Client Trust and Package Data in the iCUE Updater"
description: "A local privilege-boundary failure in Corsair iCUE 5.52.93 involving path-based client checks and package metadata accepted by a SYSTEM service."
type: "Vulnerability analysis"
identifier: "CWE-863: Incorrect Authorization; CWE-829: Inclusion of Functionality from Untrusted Control Sphere"
tags:
  - research
  - windows
  - privilege-escalation
  - corsair-icue
---

## What it is

iCUE2SYSTEM is my analysis of a local privilege-boundary failure in Corsair's iCUE update service. In the iCUE 5.52.93 installation I assessed, the service used a process executable path as a signal of client trust and accepted a package root chosen by the client. A standard local user could run code inside a non-elevated iCUE process and influence package metadata consumed by the privileged service.

The underlying lesson is that a process path does not establish the security identity of the person making a request. A privileged service also should not use package instructions from a location the requesting user can modify.

## Why it matters

The update service runs as `NT AUTHORITY\SYSTEM`. If it accepts a request from a user-controlled process and performs package actions based on user-controlled metadata, the package workflow can cross the boundary between a standard account and a privileged Windows service.

My proof of concept demonstrated a fixed identity-check command running at SYSTEM integrity. That is evidence of the privilege boundary being crossed in the assessed build; it does not establish that every iCUE release is affected or that every possible command or configuration was tested.

## Affected component and conditions

- **Product / component:** Corsair iCUE 5, `iCUEUpdateService`
- **Assessed release:** iCUE 5.52.93; service binary version 5.52.93.0
- **Required configuration:** iCUE and its update service installed and running
- **Attacker prerequisites:** Ability to run code locally as a standard, non-administrative user

## Technical details

The update service exposes a local Qt Remote Objects endpoint. Its client validation relied on the executable's location, which can describe where a process image was loaded from but does not prove which user controls that process or what authority it should have. The package manager also accepted a client-selected root and processed metadata from that location.

These weaknesses combine at a trust boundary: user-controlled package data reaches an operation performed by a SYSTEM service. The safer design authenticates and authorizes each caller using its security token, selects trusted package locations on the server side, and validates package contents before any privileged action.

## Demonstration and coordination

The [iCUE2SYSTEM research directory](https://github.com/imattas/pocs/tree/main/iCUE2SYSTEM) contains my proof-of-concept source. I reproduced the identity-check result on iCUE 5.52.93 and observed the output identify `NT AUTHORITY\SYSTEM` (SID `S-1-5-18`) at System Mandatory Level. The demonstration used a private copy of package data and did not establish compatibility with other iCUE releases.

I reported the issue to Corsair on October 26, 2026. My notes record that Corsair resolved it on October 28 and that I published the research that day. No CVE was assigned in the material available for this writeup. Check Corsair's current release information for the fixed build; I have not verified the issue against later releases.

## Mitigation

- Use a current Corsair-supported iCUE release.
- Update through Corsair's official distribution channels.
- Privileged services should authenticate the caller's Windows token and authorize each operation.
- Keep package roots and metadata used by privileged services writable only by trusted principals, and validate them before execution.

## References

- [iCUE2SYSTEM research and proof of concept](https://github.com/imattas/pocs/tree/main/iCUE2SYSTEM)
- [Corsair iCUE release notes](https://www.corsair.com/lm/en/explorer/gamer/accessories/icue-release-notes-5697/)
- [CWE-863: Incorrect Authorization](https://cwe.mitre.org/data/definitions/863.html)
- [CWE-829: Inclusion of Functionality from Untrusted Control Sphere](https://cwe.mitre.org/data/definitions/829.html)
