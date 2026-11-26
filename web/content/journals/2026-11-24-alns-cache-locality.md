---
date: "2026-11-24"
location: "IIT Guwahati"
mood: "Building"
tags: ["alns", "cpp", "optimization"]
---

Refactored the Regret-k repair loop in my C++ CVRP-PDTW solver using flat index arrays instead of nested `std::vector` heap allocations. Seeing noticeably tighter iteration budgets on larger 500-node benchmarks.
