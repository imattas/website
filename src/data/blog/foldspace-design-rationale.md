---
author: "Ian Mattas"
pubDatetime: 2026-12-17
title: "Foldspace Algebra: Reconfiguration Under Coupled Constraints"
description: "A finite relational model of constrained rewriting, with a connectivity criterion for linear binary constraints and questions about bounded-support reconfiguration."
draft: false
tags:
  - cryptography
  - mathematics
  - graph theory
  - foldspace
---

*Research note — Genesis v0.1. I'll assume familiarity with elementary graph theory, linear algebra over finite fields, and group actions.*

I started looking into ECC after the recent [discussions around AI and P-256](/posts/ai-ecc-p256-panic). Eventually I became more interested in the mathematics than in designing another cryptographic algorithm. Foldspace is the working name for a framework I'm using to investigate constrained structural transformations. In this post I want to explain one particular question behind the design: how much simultaneous change is required to move between valid configurations?

This is closely related to existing work on reconfiguration, not a claim to have discovered a new mathematical discipline. Naomi Nishimura's [Introduction to Reconfiguration](https://doi.org/10.3390/a11040052) is a good starting point for the underlying subject.

## 1. Objects and admissible transformations

Fix a finite signature $\Sigma=(T,A,B)$ of relationship types, site labels, and relationship labels. A Fold is a tuple

$$
F=(V,L,U,E,a,b),
$$

where $V$ and $L$ are finite sets of vertex and layer identities, respectively,

$$
U\subseteq V\times L,\qquad E\subseteq U\times T\times U,
$$

and $a:U\to A$, $b:E\to B$ are total label maps. For a fixed choice of $V,L,\Sigma$, let $\mathcal F$ denote the finite set of such objects. A family is specified by a predicate $C$ and has admissible state set

$$
S=\{F\in\mathcal F:C(F)\}.
$$

The distinction between $\mathcal F$ and $S$ matters: I want to vary the constraints without changing the representation of the underlying objects.

A rewrite consists of a precondition $P_r$ and an update $u_r$. Restricting the update to admissible inputs and outputs gives a partial endomorphism $r:S\rightharpoonup S$, with

$$
\operatorname{dom}(r)=\{F\in S:P_r(F),\ u_r(F)\in S\}.
$$

For a finite set of instantiated rules $R$, the directed reconfiguration graph $\Gamma(S,R)$ has vertex set $S$ and an edge $F\to r(F)$ for every defined rule application. A word $w=(r_1,\dots,r_m)$ evaluates by partial composition,

$$
\Phi_w=r_m\circ\cdots\circ r_1.
$$

The empty word is the identity. There is no reason to assume the rules generate a group: partial maps may have proper domains, and maps need not be injective. Group actions are available in the special case of total reversible transformations.

What I'm interested in is not the complexity of a single Fold taken in isolation, but the structure of $\Gamma(S,R)$ and how it changes as we vary $C$ and $R$.

## 2. Coupling and bounded-support moves

To make this question more concrete, restrict attention to a family with no interlayer edges and with fixed identities. Suppose the admissible configurations before coupling can be expressed as a product

$$
X=X_1\times\cdots\times X_n,
$$

where each $X_i$ has an undirected local transition graph $G_i$. The product here is a special case of the Fold model, not a representation asserted for all Folds.

For $x,y\in X$, define the support of their change as

$$
\operatorname{supp}(x,y)=\{i:x_i\ne y_i\}.
$$

Choose a constraint $S\subseteq X$. Define the graph $\Gamma_k(S)$ on $S$ by joining distinct $x,y$ whenever

$$
|\operatorname{supp}(x,y)|\le k
$$

and, for every $i$ in the support, $x_i$ and $y_i$ are adjacent in $G_i$. A move may therefore change at most $k$ layers simultaneously, subject to the local adjacency rules and the global endpoint constraint. Intermediate configurations inside a simultaneous update need not belong to $S$.

For $k=1$, this is the induced subgraph of the Cartesian product of the $G_i$ on $S$. Increasing $k$ adds edges but never removes any.

For a nonempty $S$, define its connectivity threshold to be

$$
\kappa(S)=\min\{k\in\{0,\ldots,n\}:\Gamma_k(S)
\text{ is connected}\},
$$

with $\kappa(S)=\infty$ if no such $k$ exists. In particular, $\Gamma_0(S)$ has no edges and a one-element state space has threshold zero.

Even if every $G_i$ is connected, $\Gamma_1(S)$ need not be connected. Further, it is possible for $\kappa(S)$ to be infinite when the restricted local adjacency rules prevent movement even with all layers available.

A useful place to start is the case $G_i=K_2$. Then $\Gamma_k(S)$ is simply the graph on $S\subseteq\mathbb F_2^n$ with edges between distinct points of Hamming distance at most $k$.

## 3. A linear case we can characterize exactly

Let $H$ be an $m\times n$ matrix over $\mathbb F_2$. Fix $b\in\operatorname{im}H$ and impose the affine constraint

$$
S_b=\{x\in\mathbb F_2^n:Hx=b\}.
$$

Write $K=\ker H$. For each $k$, define

$$
D_k=\{d\in K:0<\operatorname{wt}(d)\le k\},\qquad
W_k=\operatorname{span}_{\mathbb F_2}(D_k).
$$

The point is that if we move from $x$ to $x+d$, the constraint is preserved precisely when $Hd=0$. Thus the admissible differences depend only on $H$, not on the starting configuration.

**Proposition.** The connected component of $x\in S_b$ in $\Gamma_k(S_b)$ is the coset $x+W_k$. Consequently,

$$
\#\pi_0(\Gamma_k(S_b))=2^{\dim K-\dim W_k},
$$

and $\kappa(S_b)$ is the least $k$ for which $W_k=K$.

**Proof.** Any walk from $x$ consists of additions of elements of $D_k$. Its endpoint has the form $x+\sum_j d_j$ and therefore lies in $x+W_k$. Conversely, every $w\in W_k$ is a sum of elements of $D_k$. Adding these elements successively stays within $S_b$, since each belongs to $\ker H$, and each step changes at most $k$ coordinates. Thus $x+w$ is reachable from $x$. Every nonempty affine fiber $S_b$ is a coset of $K$, so its components are indexed by the cosets of $W_k$ in $K$. The component count and threshold follow. $\square$

Equivalently, after choosing an origin in $S_b$, the graph is a Cayley graph of the additive group of $K$ with generating set $D_k$. This is an elementary application of linear algebra and Cayley graphs, not a new theorem about codes.

There is also a direct description of the threshold in terms of bases. When $K\ne 0$,

$$
\kappa(S_b)=\min_{\mathcal B}
\max_{v\in\mathcal B}\operatorname{wt}(v),
$$

where $\mathcal B$ ranges over the bases of $K$. Indeed, a spanning subset of vectors of weight at most $k$ contains a basis, and any such basis already spans $K$.

This is different from the minimum distance of the code $K$. The minimum distance tells us when a nontrivial move first becomes possible; the threshold tells us when those moves suffice to connect the entire fiber.

## 4. An example: the binary Hamming code

The [binary Hamming code](https://www-users.cse.umn.edu/~reiner/Classes/Math5251_12_LinearEncodingDecoding.pdf) gives a small example that is useful for checking the definitions. Take the parity-check matrix

$$
H=
\begin{pmatrix}
0&0&0&1&1&1&1\\
0&1&1&0&0&1&1\\
1&0&1&0&1&0&1
\end{pmatrix}.
$$

Its columns are the seven nonzero elements of $\mathbb F_2^3$, in binary numerical order. Since the rank is three, $\dim\ker H=4$ and there are sixteen admissible configurations in $S_0$.

No nonzero vector of weight one or two belongs to the kernel: no column is zero, and no two columns are equal. Thus $\Gamma_1(S_0)$ and $\Gamma_2(S_0)$ both consist of sixteen isolated vertices.

Let $e_i$ denote the $i$-th coordinate vector. Consider the four vectors

$$
\begin{aligned}
v_1&=e_1+e_2+e_3,\\
v_2&=e_1+e_4+e_5,\\
v_3&=e_2+e_4+e_6,\\
v_4&=e_3+e_4+e_7.
\end{aligned}
$$

Each belongs to $\ker H$, because the corresponding three columns sum to zero. They are independent: coordinates five, six, and seven force the coefficients of $v_2,v_3,v_4$ to vanish in any linear dependence, after which the coefficient of $v_1$ must vanish as well.

We now have four independent kernel vectors of weight three. Therefore $W_3=K$ and $\kappa(S_0)=3$.

An exhaustive computational check of all $2^7$ binary configurations and reachability using the eligible differences gives the following results. The results agree with the proof:

| Maximum support $k$ | Nonzero admissible differences | Component count |
| --- | ---: | ---: |
| 1 | 0 | 16 |
| 2 | 0 | 16 |
| 3 | 7 | 1 |

The interesting distinction is between the size of the valid state set and the geometry imposed by our moves. The constraint does not change between the three rows; only the permitted support changes.

As another example, consider the code $K$ spanned by $(1,1,0,0,0)$ and $(0,0,1,1,1)$. Its minimum nonzero weight is two, but the weight-two vectors span only a one-dimensional subspace. The connectivity threshold is three. So knowing the minimum distance is not enough to determine connectivity.

## 5. Where the linear argument stops working

The proof above relies on translation invariance. For nonlinear constraints or local graphs other than $K_2$, the permitted differences from one state need not be permitted from another. The coset characterization then no longer follows.

There are several questions I'd like to investigate in those more general settings:

- **Path lifting.** Given a projection onto some subset of coordinates, when can a walk in the projected graph be lifted to a walk in the constrained graph starting at a specified preimage?
- **Connectivity thresholds.** Which properties of a constraint family determine or bound $\kappa(S)$? Can the threshold be computed efficiently from a succinct representation of the constraints?
- **Invariants.** Which functions remain constant along all bounded-support transitions, and when does a collection of invariants characterize entire connected components?
- **Distances.** Can we relate shortest paths in the constrained graph to distances in the individual layer graphs, or bound the distortion introduced by coupling?

These questions need to be investigated in the context of existing reconfiguration theory, coding theory, constraint satisfaction, and graph products. I don't want to rename a known result and call that a discovery. The linear examples above provide a baseline against which more general cases can be compared.

## 6. Why this model?

I chose finite relational objects because their representation, constraints, and transformation rules can be varied independently. The finite setting also lets me enumerate small examples exactly, search for counterexamples, and compare the computational model against formal definitions.

The current plan is to use Python and SageMath for exact experiments, Lean 4 for formal proofs, and Rust for larger computational searches. I want the formal semantics to determine the implementation, not the other way around.

The motivation is still public-key cryptography, but there isn't a cryptosystem specified here. Neither the size of the state space nor the difficulty of a particular search provides a cryptographic security argument. Even the linear example illustrates that strong algebraic structure can replace an apparently large reachability search with a simple spanning argument.

For now I'm interested in the mathematics of the reconfiguration problems themselves. If we can find useful results outside the cases already understood, there may be something worth developing further. If not, that's a result too.

The repository is private while I work on the initial definitions and proofs. Feedback on the formulation, particularly pointers to relevant existing results, is welcome.
