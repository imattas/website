---
author: "Ian Mattas"
pubDatetime: 2026-12-09
title: "AI, ECC, and the P-256 Panic"
description: "AI labs say they found weaknesses in cryptography, but the technical details are still hidden. Here is what is known, what is speculation, and why the post-quantum transition matters either way."
tags:
  - AI
  - cryptography
  - cybersecurity
  - post-quantum
---

There is a lot of talk right now about AI finding weaknesses in cryptography. Some of that talk makes it sound like the internet has already been cracked open.

That is not what the public evidence says.

The claims are serious. If a widely used cryptographic algorithm became practically breakable, the consequences could be huge. But as of December 9, 2026, we still do not have the technical details needed to judge exactly what was found, what systems are affected, or whether an attack is practical.

That gap matters. A scary headline is not the same thing as a demonstrated attack.

## What has actually been said

Anthropic and OpenAI say their unreleased models separately found weaknesses in some of the mathematics used by cryptography that protects the internet. They say the findings were reported to the U.S. government, do not affect NIST’s post-quantum standards, and are not an immediate threat to the public. They have not published the methods or exact discovery timelines.

The U.S. government has also said the discoveries affect some cryptography currently in use, while its assessment with the companies is that they do not present an immediate and widespread threat.

That is meaningful. It is also not enough information to independently assess the result. We do not have a paper, attack code, affected algorithms, concrete attack costs, or a clear explanation of what “weakness” means here.

In cryptography, “broken” can mean very different things. It might mean an attack is theoretically better than the old best attack but still impossible to run. It might mean a security margin shrank. Or it might mean an attack can recover real keys in realistic conditions. Those are not the same situation.

## Why P-256 keeps coming up

P-256 is a widely used elliptic curve. It helps with tasks such as establishing secure connections and verifying digital signatures. Because the announcements do not name the affected cryptography, people are trying to infer the answer from the surrounding government guidance and migration recommendations.

At the mathematical level, a public key is often written $Q = [d]G$: $G$ is a public base point, $d$ is the private scalar, and $Q$ is the public point derived from it. The security question is whether an attacker can recover $d$ from $G$ and $Q$ at realistic cost.

One prominent theory is that some 256-bit elliptic curve systems, including P-256, may have become weaker than previously believed. Bruce Schneier relayed an unnamed source saying P-256 was “broken,” while also saying he did not know the details. The word “broken” needs context: cryptographers may use it for a major theoretical improvement even when no practical key recovery is possible.

That report is worth knowing about, but it is not a public technical demonstration. The companies’ joint statement does not identify P-256, and no public attack details establish that P-256 keys can be recovered in practice.

There is another important distinction: P-256 is not all of ECC. ECC is a family of systems using different curves and parameters. Even if one curve or one use of a curve is weakened, that would not automatically prove every elliptic-curve system is broken. The details decide the scope.

## The theories and conspiracy claims

When a government tells sensitive systems to move quickly but does not explain the technical finding, people will fill in the blanks. Some of those explanations are plausible hypotheses. Others are conspiracy claims. None should be treated as fact without evidence.

### Theory: AI found a classical attack against 256-bit elliptic curves

This is the most discussed technical interpretation. People point to the government’s guidance and the attention paid to curve sizes, then infer that the undisclosed result may apply to P-256 or related systems.

It could fit some of the public signals. But fitting the signals is not proof. No public paper or reproducible attack currently establishes that P-256, Curve25519, or all ECC can be practically broken.

### Theory: the attack is real but not practical yet

This is also possible. An algorithm can have a much better theoretical running time and still require far more computing power than anyone can build. A result can be important to cryptographers and still not let an attacker read messages or forge signatures today.

That is one reason the word “break” causes confusion. A paper showing improved math is not automatically an operational attack.

### Theory: the curve was deliberately backdoored

Some online posts claim that P-256 was intentionally weakened when it was standardized, or that the new finding proves someone planted a secret trapdoor years ago.

The public information does not prove that. A newly found weakness would not, by itself, show that anyone knew about it in advance or deliberately introduced it. Anthropic has previously published work on reconstructing the origins of NIST curve parameters; that is a separate question from whether an attack exists, and from whether anyone intentionally designed a backdoor.

### Theory: agencies or companies are hiding a crisis

The private coordination and limited disclosure have fueled claims that governments already know the internet is compromised. The confirmed statements do show that the labs reported findings to the government and that details are being withheld. They do not establish that attackers are currently exploiting a practical break or that mass decryption is happening.

There are legitimate reasons to coordinate disclosure for cryptographic vulnerabilities. There are also legitimate reasons to ask for clearer public information. Both things can be true.

## My take: people are over-exaggerating it

The situation could be very bad if a widely used cryptographic system were truly practical to break. That is exactly why the warnings deserve attention.

But right now, people are making confident claims from incomplete information. We still do not know enough to measure how big this is, despite the dramatic headlines and online theories. Saying “P-256 is broken” without saying what attack works, under what conditions, and at what cost is not a useful description.

The right response is not to ignore the warnings. It is also not to pretend the worst-case theory has already been proven.

## Move to post-quantum crypto anyway

The long-term direction is clear: systems should move to standardized post-quantum cryptography, and organizations should make that transition faster. These standards are designed around different mathematical problems from the classical public-key systems discussed in the current claims.

That does not mean every person can open a settings menu and switch their phone to a new algorithm. Software vendors, cloud providers, certificate authorities, network operators, and device makers have to build and deploy support. The rest of us should install updates and use products that continue to receive security support.

The migration is a practical upgrade that makes sense even while the exact AI finding remains undisclosed. Cryptography is embedded everywhere, so the hard part is not just inventing replacement algorithms. It is updating the internet without breaking compatibility or leaving old systems behind.

## What would change my mind

A public technical report would make this discussion much clearer. I would want to see which algorithms are affected, whether the result targets the mathematics or a specific implementation, what resources an attacker needs, and whether researchers outside the original teams can reproduce it.

Until then, I think people should be blunt about the uncertainty. There are real warnings and a real reason to speed up post-quantum migration. There is not enough public evidence to claim that P-256 or ECC as a whole has been practically broken.

## References

- [Joint statement from Anthropic and OpenAI on recent advances in cryptography](https://www.anthropic.com/news/joint-statement-cryptography)
- [U.S. government joint statement on recent cryptographic and cybersecurity capabilities](https://www.whitehouse.gov/wp-content/uploads/2026/12/Encryption-Statement.pdf)
- [Bruce Schneier on AI’s cryptography breakthroughs](https://www.schneier.com/essays/archives/2026/12/ais-cryptography-breakthroughs-present-a-danger-and-an-opportunity.html)
- [Anthropic’s published cryptography findings on HAWK and reduced-round AES](https://www.anthropic.com/research/discovering-cryptographic-weaknesses)
- [MinIO’s advisory distinguishing public claims from demonstrated practical attacks](https://dl.min.io/security/informational/MSB-2026-001-potential-impact-of-ai-assisted-cryptanalysis-claims)
