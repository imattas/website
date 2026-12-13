---
author: "Ian Mattas"
pubDatetime: 2026-12-03
title: "TransletShell: What TemplatesImpl Deserialization Means in OpenJDK"
description: "A review of TemplatesImpl deserialization behavior, its default being disabled in updated JDKs, and the limits of the reported research."
type: "Security behavior research"
identifier: "CWE-502: Deserialization of Untrusted Data"
tags:
  - research
  - java
  - openjdk
  - deserialization
---

## What it is

TransletShell documents security-sensitive behavior in OpenJDK's internal XSLTC `TemplatesImpl` implementation. In a controlled runtime test, deserializing a crafted template and reaching translet initialization could execute code with the permissions of the Java process when the compatibility behavior was enabled.

This writeup is careful about the classification: Oracle's release notes describe disabling this deserialization behavior by default while allowing applications to re-enable it for compatibility. Oracle characterized the re-enabled behavior as an intentional compatibility feature. My research did not demonstrate a bypass of the newer default protection, so this post does not present it as a newly confirmed OpenJDK vulnerability.

## Why it matters

Java deserialization can be dangerous when an application accepts untrusted object data and later processes objects with behavior that has side effects. If an application both accepts untrusted serialized input and enables this `TemplatesImpl` compatibility path, the Java process may execute code while handling that data.

Any resulting access is limited by the permissions and controls of the Java process. The research did not demonstrate a privilege escalation, sandbox escape, or a universal remote attack against Java applications. Application-specific reachability and configuration matter.

## Affected component and conditions

- **Product / component:** OpenJDK's internal `com.sun.org.apache.xalan.internal.xsltc.trax.TemplatesImpl` implementation in the `java.xml` module
- **Relevant configuration:** Updated JDK releases disable deserialization of this class by default. Oracle documents a system property that can explicitly re-enable it for compatibility.
- **Required conditions:** An application must deserialize untrusted data that reaches this class and must have the behavior enabled. The application must also process the resulting template in a way that triggers initialization.
- **Attacker prerequisites:** The attacker needs a path to supply serialized data to the application; that exposure varies by application.

## Technical details

`TemplatesImpl` represents an internal XSLTC template implementation. The reported behavior arises when serialized template state is accepted and later used to initialize a translet. That lifecycle can execute code within the Java process, which is why accepting untrusted serialized objects deserves careful scrutiny.

Oracle's mitigation changes the default: deserialization of this internal class is rejected unless compatibility is explicitly enabled. This default protection helps applications that do not need the legacy behavior. Applications that turn it back on should treat serialized input as trusted-only and assess their use of Java serialization and XML transformation together.

## Demonstration and scope

My [TransletShell research directory](https://github.com/imattas/pocs/tree/main/TransletShell) contains the project notes and proof-of-concept source. My controlled test showed code execution with the Java process identity when the relevant behavior was enabled. In the updated default configuration, the runtime rejected the deserialization with `UnsupportedOperationException`.

I did not demonstrate a bypass of that default, a production-service exploit, a privilege escalation, or a sandbox escape. Oracle's documentation frames the property as a compatibility control; readers should not interpret the project name or the code-execution result as proof that every Java application is remotely vulnerable.

## Mitigation

- Keep supported JDK distributions updated.
- Leave `TemplatesImpl` deserialization disabled unless an application has a specific compatibility need.
- Avoid deserializing untrusted Java object streams; where serialization is required, use strict allow-lists and input validation.
- Review any application-specific deserialization filters and XML transformation flows.

## References

- [TransletShell research and proof of concept](https://github.com/imattas/pocs/tree/main/TransletShell)
- [Oracle JDK 27.0.1 release notes: Templates class deserialization](https://www.oracle.com/java/technologies/javase/27-0-1-relnotes.html)
- [Oracle JDK 17.0.21 release notes](https://www.oracle.com/java/technologies/javase/17-0-21-relnotes.html)
- [CWE-502: Deserialization of Untrusted Data](https://cwe.mitre.org/data/definitions/502.html)
