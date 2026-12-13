---
author: "Ian Mattas"
pubDatetime: 2026-12-09
title: "Can a Public Key Decrypt ECC Ciphertext? An ECDLP Reproducibility Audit"
description: "A public-evidence and local-experiment audit of a verified MNT4-126 solve, a partial MOV/exTNFS reproduction, and tests for public-only key recovery on secp256k1."
type: "Cryptographic research audit"
identifier: "Research note: ECDLP and public-only ECIES"
tags:
  - research
  - cryptography
  - elliptic-curves
  - ECDLP
  - reproducibility
---

## Summary

I investigated whether a public elliptic-curve key and an encrypted payload are enough to recover the private scalar or plaintext, including whether several small clues can be combined into a practical attack. The result is a useful distinction between three very different claims:

1. **A solve of a particular small or structurally weak curve.** This can be real without saying anything about modern general-purpose curves.
2. **A reduction to a different hard problem.** Pairings can map some elliptic-curve discrete logarithms to finite-field discrete logarithms when the curve has a small embedding degree.
3. **A practical break of a deployed curve such as secp256k1.** I did not reproduce this. The public-only experiments documented here did not recover a standard-curve scalar or decrypt its payload.

The strongest concrete case was MNT4-126, a 126-bit pairing-friendly curve with embedding degree four. A public challenge ledger records a verified solution for the exact recipient key used in my test ECIES fixture. Independently, I verified the proof signature and reproduced a small slice of the finite-field relation-sieving stage. I did not recover the challenge scalar, solve the MOV target logarithm, or decrypt the fixture. The public proof demonstrates a solve of that MNT4 instance; it is not evidence of a general ECDLP break.

## The public-key-only question

For an elliptic-curve Diffie–Hellman encryption setup, let $G$ be a base point of prime order $n$. The recipient publishes $Q = [d]G$, where $d$ is the private scalar. The sender publishes an ephemeral point $R = [k]G$. Both sides derive the same shared point:

$$
[d]R = [k]Q = [dk]G
$$

An ECIES-style scheme derives a symmetric key from that shared point and uses it to encrypt and authenticate the payload. An attacker who knows G, Q, R, and the ciphertext can try to recover d, recover k, compute the shared point by another route, or exploit a flaw in the curve, implementation, randomness, or key derivation.

The tag on an authenticated ciphertext is valuable for checking a proposed key: a wrong key almost certainly fails authentication. It does not tell the attacker which key is right unless the attacker can generate candidates cheaply. For a 128-bit authentication tag, a random wrong key passes with probability about 2^-128 per independent attempt. Testing an enormous key space remains the expensive part.

This report focuses on the mathematical public-key-only problem. It does not assess side channels, stolen memory, weak random number generators in deployed products, protocol mistakes, or implementation bugs.

## Why an ECDLP solve does not automatically mean “ECC is broken”

The generic ECDLP asks for $d$ given $G$ and $Q = [d]G$. For an ordinary prime-order group of size $n$, generic algorithms such as Pollard rho require work on the order of $\sqrt{n}$. For a 256-bit prime-order group, that is roughly $2^{128}$ group operations. An algorithm that is better in an asymptotic sense can still be useless at that size if its constants and memory requirements are enormous.

There are curve-specific exceptions. In the MOV reduction, a bilinear pairing maps a curve logarithm into a logarithm in a finite-field multiplicative group. If the subgroup order $n$ divides $p^k - 1$ for a suitably small $k$, the resulting field can be small enough for index-calculus methods to help. That is a property of the curve parameters and embedding degree, not a universal method for arbitrary curves. The original MOV work and standard treatments describe this reduction; the key question for a particular curve is the cost of the resulting finite-field logarithm.

MNT4-126 is deliberately pairing-friendly. In the tested parameters, the subgroup order has embedding degree four, so the pairing transfers the curve problem to a discrete logarithm in a 503-bit extension field $\mathbb{F}_{p^4}$. This is a real reduction, but the extension-field logarithm still requires substantial computation.

## The public MNT4-126 solve claim

The ecdlp.live challenge page identifies MNT4-126 as a 126-bit pairing-curve challenge. Its public proof record #2787 reports that the key was solved and provides an offline-verification bundle and signature. The proof bundle’s derived public key matches the recipient public key in my generated ECIES fixture. I independently checked the signature against that key, the curve membership and subgroup order, and the fixture match.

A valid signature under the challenge key is strong evidence that the solver obtained the corresponding scalar, assuming the signature scheme was not forged. The proof is useful because it is checkable from public information. It does not publish the scalar, the shared point [d]R, the finite-field logarithm, the computation transcript, or the decrypted fixture plaintext. Signature verification verifies the public claim; it does not reproduce the cryptanalytic work.

That distinction is central. A proof-of-possession can establish that one key on one parameter set was solved without providing a reusable attack on other curves or the material needed to decrypt a separate ciphertext.

## Test fixture and pairing reduction

I generated a public-only ECIES fixture on MNT4-126. The fixture contains the curve parameters, generator G, recipient public key Q, ephemeral point R, HKDF-SHA-256 metadata, AES-256-GCM nonce, associated data, ciphertext, and tag. It intentionally omits both private scalars and the plaintext. The recipient key is the same public key appearing in proof #2787.

Using the public pairing reduction, I constructed a finite-field instance of the form:

$$
g_{\mathrm{base}}^d = z_{\mathrm{target}} \quad\text{in } \mathbb{F}_{p^4}^{*}
$$

where the unknown exponent d is the recipient scalar. The local checks verified the extension-field representation, embedding degree, subgroup membership, pairing properties, and equality of the reduction target with the required relation. These checks confirm that the reduction is wired correctly; they are not a solution to the field logarithm.

## Relation-sieving experiment: what combined, and what did not

I then tested whether relation collection could move the reduced field problem toward a logarithm. The local exTNFS sieve produced accepted relations on eight supported special-q values. I renumbered the rows against the generated ideal keys and computed their rank over the subgroup-order field.

| Quantity | Local sample |
| --- | ---: |
| Accepted relation rows | 593 |
| Distinct ideal columns | 5,429 |
| Independent rows (rank) | 302 |
| Remaining unconstrained ideal logs in this sample | At least 5,127 |

The additional special-q batch added 34 independent rows; its other 34 rows were dependent in this sample. This is useful validation: the sieve can produce nontrivial relations, the renumbering stage handles them, and the rank rises when new independent equations arrive.

It is not close to determining all the factor-base logarithms. Rank 302 across 5,429 columns leaves a large underdetermined system, before accounting for the extra Schirokauer-map terms used by the number-field method. A complete index-calculus computation needs enough relations, filtering and sparse linear algebra, known logarithms, and descent of the target into elements whose logarithms are available. A relation count or a pairing reduction alone does not finish the attack.

The published challenge proof is consistent with a complete solve by someone else. The partial local relation run is not an independent reproduction of that complete solve. It yielded no d, no [d]R, and no plaintext.

## Tests for clues that could combine on secp256k1

The user’s proposed idea was to inspect many parts of the problem for small biases, then combine them to shrink the search. I tested several finite families of such clues against fresh uniform secp256k1 instances. Training examples were kept separate from holdout examples to catch predictors that only memorize their sample.

### Coordinate bits and weak scalar clues

A previous probe screened raw public-point coordinate bits and a large set of pairwise coordinate-bit products for scalar parity, a scalar high bit, and a GLV-related carry. Top training scores were around 53–54%; the selected predictors did not beat the majority baseline reliably on disjoint holdout keys. A follow-up applied selected weak coordinate-bit predictors to known random multiples of public keys, looking for a way to accumulate clues about the scalar. On 10,000 fresh holdout keys and 10,000 known random multiples, the measured predictions were at or below their majority baselines.

These results only reject the tested feature families and sample sizes. They do not rule out arbitrary mathematical algorithms, larger interactions, side channels, or a future theoretical improvement.

### Direct shared-secret prediction

I also tested whether a depth-10 decision tree over 1,024 raw coordinate bits from both Q and R could predict selected bits of x([dk]G). I generated 8,000 independent uniform secp256k1 pairs, using 4,000 for training and 4,000 for holdout. The tree fit the training data much better than it generalized. Holdout accuracies for selected shared-x bits were 51.18%, 51.62%, and 49.58%; the respective majority baselines were 50.30%, 50.10%, and 50.80%.

A separate screen tested all 262,144 products of one coordinate bit from Q and one from R. Some training scores reached 53–54%, but the holdout results were no better than the majority baselines. There was no reusable public-feature predictor in these experiments.

### Small curves and known plaintext

On a deliberately small ordinary curve, exhaustive or constraint-based search recovered toy scalars and authenticated toy ciphertexts. This is a useful correctness check: the public inputs and tag can validate a candidate, and the recovery code works when the group is small enough to search. It says nothing about a 256-bit prime-order group.

In an idealized random-tag model, knowing the exact plaintext makes false candidates even easier to reject. It still does not produce the correct shared point. The validation step is cheap compared with generating candidates across a cryptographic-size key space.

## Results at a glance

| Question | Finding |
| --- | --- |
| Did a public proof record verify a solve for the exact MNT4 fixture key? | Yes. The signature and key/fixture match verify. |
| Did the public bundle reveal the scalar or decrypt the fixture? | No. |
| Did the local MOV construction validate? | Yes. It produced a checked 503-bit finite-field DLP instance. |
| Did local exTNFS relation collection solve that target? | No. The measured sample had rank 302 over 5,429 ideal columns. |
| Did the tested secp256k1 coordinate clues recover a scalar or shared point? | No. Holdout tests showed no reliable advantage over baseline. |
| Did this investigation find a new weakness in general ECDLP? | No. |

## Limitations and reproducibility

The numerical secp256k1 tests are finite experiments, not proofs that no useful predictor exists. The relation-rank result describes the collected sample, not every relation available to exTNFS. The MNT4 proof is public and independently verifiable, but I did not reproduce the solver’s complete computation. The experiment scripts, fixture-generation code, raw relation logs, and rank inputs used in this investigation are not yet included in the website repository. The reported local measurements should therefore be treated as documented results pending release of that companion artifact bundle.

A strong follow-up release should include the exact source revision and tool versions, fixture generator, public fixture, proof-verification command, sieve parameters, captured relations, renumbered matrix, rank script, and checksums. That would let another researcher reproduce each stage and see precisely where the computation stops.

## Conclusion

The evidence supports a real solve of one small, pairing-friendly MNT4-126 instance and a known mathematical reason that such a curve can reduce to a finite-field logarithm. It does not support the claim that public keys and ciphertexts on general-purpose prime-field curves can now be decrypted without the private key.

Combining weak clues is a sound research strategy only when the clues are measurable, generalize to new keys, and reduce the remaining work enough to beat known attacks. The tested secp256k1 clues did not meet those conditions. The most concrete result here is an audit trail separating a verifiable special-curve solve from an unreproduced end-to-end pipeline and from the much broader claim of breaking general ECDLP.

## References

- [MNT4-126 challenge parameters and description](https://ecdlp.live/curve/mnt4-126)
- [Verified proof #2787 and offline verification bundle](https://ecdlp.live/proof/2787)
- [Menezes, Okamoto, and Vanstone, “Reducing elliptic curve logarithms to logarithms in a finite field” (1993)](https://doi.org/10.1109/18.259647)
- [Menezes, Okamoto, and Vanstone, STOC paper (1991)](https://doi.org/10.1145/103418.103434)
- [Oisin Robinson, exTNFS higher-dimensional sieving research software](https://github.com/oisinresearch/latsieve)
- [IETF RFC 9380: Hashing to Elliptic Curves](https://www.rfc-editor.org/rfc/rfc9380)
