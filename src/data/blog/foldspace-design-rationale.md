---
author: "Ian Mattas"
pubDatetime: 2026-12-17
title: "Foldspace Algebra: The Idea Behind the Design"
description: "Why I started Foldspace, how its layered structures and coupled transformations work, and what I hope to discover about the mathematics behind public-key cryptography."
draft: false
tags:
  - cryptography
  - mathematics
  - post-quantum
  - foldspace
---

**Technical research note | Genesis v0.1 | December 2026**

## Abstract

Foldspace Algebra (FSA) is an experimental mathematical framework based on layered structures and the transformations that can be applied to them. The main idea is to see what happens when different layers of a structure have their own relationships and are constrained by one another. Specifically, how does changing the way layers interact change what is possible across the entire structure?

The project originally came from an interest in developing a new type of asymmetric cryptography, but I wanted to explore the mathematics behind it first instead of just designing another encryption algorithm. This paper explains how Foldspace is defined, why we chose this design, what makes it interesting, and what still needs to be researched.

## 1. Where the idea came from

### 1.1 Why start with the math?

I started getting more into elliptic curve cryptography (ECC) after seeing the AI-related work and discussions around 256-bit ECC, which I wrote about in [AI, ECC, and the P-256 Panic](/posts/ai-ecc-p256-panic). This got me interested in how ECC, particularly curves like P-256, actually works and why the mathematics behind it is considered so difficult. From there, I started looking into other public-key cryptographic systems, including RSA and post-quantum cryptography. What interested me the most was the mathematical problem behind each algorithm. The algorithm itself is only part of the system; the underlying mathematics is what gives it its intended security properties.

This made me wonder whether it would be possible to develop a different mathematical framework that could eventually have its own applications in cryptography.

Instead of starting with how encryption, decryption, or signatures would work, I wanted to start with the actual mathematics. Is there an interesting problem here in the first place? Can we precisely define it? Can we prove anything about it?

If the answer turns out to be no, designing an entire cryptosystem around it would not make much sense. The math needs to come first.

### 1.2 Why structures instead of just numbers?

The idea behind Foldspace is to work with entire structures and the relationships between their components. Rather than treating a structure as just another number or vector, we explicitly represent what is connected to what, which layer it belongs to, and how it is allowed to change.

Graphs seemed like a good starting point because we already have a lot of mathematics and algorithms for working with them. They're also fairly easy to represent and experiment with.

However, I wanted to be able to investigate several different structures together, especially situations where a change that is valid in one structure might not be valid across the entire system. This is why we introduced layers and constraints between those layers.

The layers aren't there just to make the math more complicated. They're there so we can actually change how different parts of a system interact and see what happens.

### 1.3 Why this design instead of the alternatives?

| Alternative | Why we chose a different starting point |
|---|---|
| Numbers or matrices | They can represent relationships, but I wanted those relationships to be explicit in the object itself. |
| Single-layer graphs | Layers give us a direct way to represent separate subsystems and study how they interact. |
| Hypergraphs | They allow more general relationships, but pairwise typed edges keep the first version simpler. |
| Reversible operations only | Some transformations are only valid in certain states. We shouldn't force them all to be reversible. |
| Unconstrained graph rewriting | Explicit constraints let us study how restrictions change the behavior of the system. |
| Continuous geometry | Finite objects are easier to enumerate exactly, test, and formally reason about during early development. |

This doesn't mean any of these alternatives are worse. In fact, several of them could be useful for analyzing Foldspace or extending it later. These are design trade-offs, not results from a benchmark.

### 1.4 The main idea

The most interesting part to me is the possibility that the behavior of an entire system could be significantly different from the behavior of each of its components individually.

To investigate that, we separated the design into three parts:

- **Representation:** What does the structure consist of?
- **Admissibility:** Which configurations are considered valid?
- **Dynamics:** What operations are we allowed to perform?

The point of separating these is that we can change one part without having to redesign everything else. For example, we could take the exact same structure and transformation rules, change its constraints, and compare how the resulting state spaces differ.

That's the main direction of the research. We still need to establish whether it leads to anything mathematically new.

## 2. What exactly is a Fold?

A Fold is the fundamental object in Foldspace. For a finite signature Σ = (T, A, B), we define it as

$$
F=(V,L,U,E,a,b),
$$

where:

- V is a finite set of vertex identities.
- L is a finite set of layer identities.
- U ⊆ V × L is the set of occupied sites.
- E ⊆ U × T × U is the set of directed, typed relationships.
- a: U → A assigns labels to sites.
- b: E → B assigns labels to relationships.

The reason we separate vertex identities from occupied sites is that a vertex doesn't necessarily have to exist in every layer. This allows both uniform and nonuniform structures without needing two separate mathematical definitions.

Relationships can exist within a layer or between different layers. A relationship can also have a type and a label, so we aren't limited to a graph where every connection means the same thing.

We then have a predicate C(F) that determines whether a Fold is valid for a particular family. The predicate isn't part of the Fold itself. This was intentional: I want to be able to take the same Fold and study it under completely different sets of constraints.

## 3. How transformations work

For a given family of valid Folds, let S be its state space. A transformation r is defined as a partial function:

$$
r:S\rightharpoonup S.
$$

Why a partial function? Because not every transformation should work on every possible state. An operation is only defined when its preconditions are satisfied and the resulting state is still valid.

For example, a rule might relocate an edge, change a label, or modify multiple layers at once. If the resulting Fold violates a constraint, that transition is not allowed.

We call a sequence of transformations a **Fold Word**. Given w = (r₁, …, rₖ), its evaluation is

$$
\Phi_w(F)=r_k\circ\cdots\circ r_1(F).
$$

Each intermediate state must be valid for the sequence to be defined. An empty word leaves the Fold unchanged.

One of the more important design decisions was allowing coupled transformations to happen atomically. Instead of making a change to one layer and then another, the rule checks the component preconditions on the original state and applies compatible changes together.

This matters because making two changes simultaneously can be valid even if making either change individually isn't.

Not every transformation is necessarily reversible. We can use group actions when the transformations are total and reversible, but we don't assume every system has that property.

## 4. Coupled transformation geometry

There are essentially two different graphs involved here. There is the graph representing the relationships within a Fold, and there is a larger graph representing all valid Folds and the transitions between them.

We describe the transformation system using S (valid states), R (permitted rule instances), and c (transition costs). Each valid Fold is a vertex in the larger graph. Each permitted transformation is an edge.

Here's a really simple example of why coupling matters.

Imagine two layers with two fixed vertices in each layer. Each layer has one directed edge between its vertices. The edge can face one of two directions, which we'll represent as 0 or 1.

Let the orientations of the two layers be x and y.

| Configuration | Valid states | Connected components | Diameter |
|---|---|---:|---:|
| Independent layers | 00, 01, 10, 11 | 1 | 2 |
| Require x = y; individual flips only | 00, 11 | 2 | Disconnected |
| Require x = y; simultaneous flip allowed | 00, 11 | 1 | 1 |

Without the constraint, we can get from any state to another by reversing edges individually. Once we require x = y, we can no longer change either layer by itself:

```text
00 -> 10 -> 11
      invalid

00 -------> 11
  coupled flip
```

The only way to move directly between these states using flips is to change both layers together.

This is obviously a very small example, but it demonstrates what I want to investigate on a much larger scale. When can local changes produce global changes? When do constraints disconnect a system? When can a path in one layer be extended to a valid path through the entire system? How many layers have to change together?

## 5. Invariants, distance and computational complexity

An invariant is a function I for which

$$
I(r(F))=I(F)
$$

for every admissible application of the specified rules.

For example, relocating an edge preserves the total number of edges, but adding an edge doesn't. This is why we have to specify which transformations an invariant applies to rather than just calling it an invariant of Foldspace in general.

We can also define a distance between two Folds as the minimum total cost of a valid transformation sequence connecting them. Costs are nonnegative, and the distance is infinity if no valid sequence exists. The distance doesn't necessarily have to be symmetric; that depends on reversibility and the costs.

Another interesting property is the number of possible configurations. Let N = |V||L| be the number of available sites, k the number of occupied sites, t the number of relationship types, α the number of site labels, and β the number of relationship labels. In the unconstrained model, the number of labeled Folds is

$$
\binom{N}{k}\alpha^k(1+\beta)^{tk^2}.
$$

We choose k occupied sites, assign their labels, and then either leave each possible typed directed edge absent or assign it one of β labels. This count allows self-loops and assumes no additional constraints.

That number can get extremely large, but the important thing is that a large state space does not automatically mean a hard mathematical problem. There might be a much more efficient way to solve the problem than going through possible states.

This is why we'll investigate reachability, canonicalization, transformation distance, path lifting, and their computational complexity separately. We need to actually establish what is difficult, under which assumptions, and why.

## 6. Why the implementation is split up

I don't want the implementation to define the mathematics. It should be the other way around.

The plan is to use Python and SageMath for the reference model and experiments, Lean 4 and Mathlib for formal definitions and proofs, and Rust for a faster computational engine.

Python allows us to investigate small examples and check whether our definitions actually behave the way we expect. Lean gives us a way to check general mathematical proofs. Rust allows us to scale computations without having to change the meaning of the underlying model. The Rust engine must agree with the reference implementation using shared test cases and differential tests.

We also need deterministic serialization and reproducible experiments. If an experiment takes too long, we can't just say that a particular state is unreachable. We have to distinguish an incomplete search from a proven result.

FoldScript and Foldspace Studio are planned tools for describing and visualizing these experiments. Neither changes the mathematics itself.

## 7. Potential cryptographic applications

Eventually, I would like to see whether Foldspace provides a useful mathematical foundation for asymmetric cryptography.

The important question is whether there is a properly defined problem that gives legitimate users a computational advantage while remaining difficult for others to solve, over a clearly specified distribution of instances.

We haven't established that yet. We also haven't established that Foldspace is quantum resistant or that any proposed construction would be secure. This is exactly why we're developing the math before committing to a public-key algorithm.

If it turns out that there is no useful cryptographic application, that doesn't necessarily mean the research failed. We could still find interesting mathematical results about coupled structures and their transformations.

## 8. Conclusion

The main reason I wanted to design Foldspace this way was to investigate the interaction between structures, rather than only the structures themselves.

By separating the objects, constraints, and transformations, we can look at what changes when layers become dependent on each other. We can run experiments, formulate conjectures, look for counterexamples, and attempt to formally prove the results.

Foldspace has significant overlap with existing mathematics, particularly graph rewriting, layered graphs, and reconfiguration theory. Whether we can find something that goes beyond those existing fields is still an open research question.

The goal isn't just to make a complicated encryption algorithm. I want to understand the mathematics first, see what properties we can actually establish, and then determine whether there is a good reason to build cryptography around it.

## Primary specification

[1] *Foldspace Algebra — DESIGN.md*, Genesis v0.1, §§ 1–6, 7–14, 23. Internal project specification. This note covers the proposed design and its motivation, not a completed literature review or verified experimental results.
