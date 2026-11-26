---
title: "Why Regret-k Insertion Beats Greedy Routing in Heterogeneous Fleet ALNS"
date: "2026-09-19"
category: "Optimization & C++"
kind: "blog"
readTime: "6 min read"
summary: "Designing a fast C++ Adaptive Large Neighbourhood Search engine for Corporate Mobility (CVRP-PDTW) during Kriti 2026."
tags: ["C++", "ALNS", "Graph Theory", "Optimization"]
marginNote: "Placed 4th at Kriti 2026 and evolved into an ongoing C++ CVRP-PDTW metaheuristic solver."
---

Greedy insertion heuristics look deceptive at first: they construct valid pickup-and-delivery routes in milliseconds, yet they systematically paint themselves into corners when vehicles have **heterogeneous capacities** and employees have **tight time windows**.

## The Problem: CVRP-PDTW with Heterogeneous Fleet

Given employees with pickup locations, drop-off destinations, and time windows $[e_i, l_i]$, we assign them to a mixed fleet of vehicles minimizing a weighted cost-and-time objective:

$$
\min \sum_{v \in V} \left( \alpha \cdot \text{Distance}(R_v) + \beta \cdot \text{DelayPenalty}(R_v) + \gamma \cdot \text{FixedCost}_v \right)
$$

## Why Adaptive Large Neighbourhood Search (ALNS)

In **ALNS**, every iteration does two things:
1. **Destroy** $q$ requests from existing routes using Shaw relatedness removal, worst-cost removal, or random cluster removal.
2. **Repair** the unassigned pool back into feasible routes using dynamically scored insertion heuristics.

Instead of inserting the node with the smallest immediate cost delta $\Delta f_1$, **Regret-$k$ insertion** prioritizes the node that suffers the largest cost jump if we delay assigning it to its $2\text{nd}$ or $k\text{th}$ best route:

$$
\text{Regret}_k(i) = \sum_{j=2}^{k} \left( \Delta f_{i, r(j)} - \Delta f_{i, r(1)} \right)
$$

```cpp
// Core Regret-k scoring sketch inside C++ repair step
double compute_regret_k(const std::vector<double>& sorted_route_deltas, int k) {
    if (sorted_route_deltas.empty()) return -1e18;
    double best = sorted_route_deltas[0];
    double regret = 0.0;
    int limit = std::min<int>(k, sorted_route_deltas.size());
    for (int j = 1; j < limit; ++j) {
        regret += (sorted_route_deltas[j] - best);
    }
    return regret;
}
```

## Engineering Takeaways

- Pre-computing feasibility slack along each route drops inner insertion checks from $O(N)$ simulation scans down to $O(1)$ amortized checks.
- Adaptive operator weights tuned with a decay parameter $\rho \in (0, 1)$ let the solver naturally shift toward Shaw removal on tightly clustered city graphs.
