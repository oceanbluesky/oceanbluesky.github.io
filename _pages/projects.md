---
layout: page
title: projects
permalink: /projects/
description: Selected mechanical design, space hardware and mechatronics projects.
nav: true
nav_order: 1
horizontal: false
_styles: >
  .post-header .post-title {
    font-weight: 700;
    color: #000000;
    text-transform: uppercase;
  }
---

<!-- pages/projects.md -->
<div class="projects">
{% assign sorted_projects = site.projects | sort: "importance" %}
  <div class="row row-cols-1 row-cols-md-3">
    {% for project in sorted_projects %}
      {% include projects.liquid %}
    {% endfor %}
  </div>
</div>
