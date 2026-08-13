# DevGraph

> An interactive developer network explorer powered by Next.js, TypeScript and CognoDB.

DevGraph is a small graph-based application that helps users explore relationships between developers, skills and projects.

Instead of treating developers as isolated records, DevGraph models the connections between people and the things they know or have worked on. This makes it possible to explore the developer network through graph traversals and discover related developers, skills and projects.

---

## Demo

**Live application:**  
https://dev-graph-neon.vercel.app/

**GitHub repository:**  
https://github.com/RiddheshNaik05/devGraph

---

## Use Case

Finding developers based only on profile information can be limiting.

For example, suppose we want to find developers who could collaborate with Sarah Chen.

A traditional search might look for developers whose profiles contain:

- React
- TypeScript
- Next.js

But the more interesting question is:

> "Which developers are connected to Sarah through shared skills and projects?"

In DevGraph, these connections are represented directly in the graph.

For example:

```text
Sarah Chen
    │
    ├── HAS_SKILL ──> React
    │                    │
    │                    └── HAS_SKILL ──> Rahul Sharma
    │
    └── WORKED_ON ──> Analytics Platform
                         │
                         └── WORKED_ON ──> Emma Thompson
```

## Why a Graph Database?

DevGraph is intentionally modeled as a graph because the most valuable
questions in the application are about relationships and connections,
rather than isolated records.

...
