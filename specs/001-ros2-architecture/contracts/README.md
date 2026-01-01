# Content Contracts: ROS 2 Architecture Module

## Overview
This directory contains the "contracts" for the ROS 2 Architecture module. Since this is a documentation project, these contracts define the content specifications and interfaces rather than API contracts.

## Content Specifications

### Chapter Structure Contract
Each chapter must adhere to the following structure:

```markdown
---
title: Chapter Title
description: Brief description of the chapter content
tags: [relevant, tags, for, search]
---

# Chapter Title

## Learning Objectives
- Objective 1
- Objective 2
- Objective 3

## Main Content
[Main content with appropriate headings and examples]

## Summary
[Key takeaways from the chapter]

## Exercises/Questions
[Optional exercises or questions for students]
```

### Diagram Specification Contract
All diagrams must be specified with:
- Clear title and description
- Appropriate alt text for accessibility
- SVG format preferred for scalability
- Docusaurus-compatible markup

### Code Example Contract
All code examples must:
- Be minimal and illustrative (not full implementations)
- Include appropriate comments explaining key concepts
- Follow ROS 2 and Python best practices
- Be compatible with ROS 2 Humble Hawksbill
- Include expected output where applicable

### Cross-Reference Contract
Internal references between chapters must use Docusaurus-style markdown links:
- `[Link text](./relative-path-to-target.md)`
- Avoid hardcoded URLs that might break
- Use consistent naming conventions for anchors