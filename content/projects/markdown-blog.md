---
title: "Markdown Blog Engine"
slug: "markdown-blog"
date: "2025-06-22"
description: "A blog system powered by markdown files and Next.js dynamic routing."
tags: ["Markdown", "Next.js", "Blog"]
---

## Overview
A lightweight blogging platform that allows writing posts in **Markdown** with automatic rendering into pages.

## Features
- Write posts in Markdown format
- Syntax highlighting for code blocks
- Tag-based filtering
- SEO-friendly routes for each post

## How It Works
Blog posts are stored as `.md` files. The system uses `gray-matter` to extract metadata (title, date, tags)  
and `marked` to render the content into HTML.

## Future Improvements
- Add a comment system
- Add RSS feed support
