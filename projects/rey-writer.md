---
id: 'rey-writer'
startedAt: '2020-07-11'
endedAt: '2020-09-11'
isCurrent: false
isArchived: true
type: 'personal'
displayName: 'Rey Writer'
summary: 'Rey Writer is a sophisticated personal blogging platform designed to showcase compelling narratives and literary content with an emphasis on visual elegance and readability. The platform combines a responsive frontend experience with robust backend infrastructure to deliver stories in a minimalist, distraction-free environment.'
role: 'Full Stack Developer'
companyName: 'Personal Project'
industry: 'Publishing / Content Creation'
tags:
  - 'Angular'
  - 'TypeScript'
  - 'Firebase'
  - 'Responsive Design'
  - 'ESLint'
  - 'Prettier'
  - 'Babel'
  - 'Web Performance'
  - 'Firebase Hosting'
  - 'Google Cloud Platform (GCP)'
  - 'Cloud Database'
  - 'Firebase Database'
  - 'NoSQL Database'
  - 'Content Management'
  - 'Publishing Platform'
  - 'Document Persistence'
  - 'Autosave'
  - 'Real-Time Synchronization'
  - 'Editor Architecture'
  - 'Reader Experience'
  - 'Typography'
  - 'Separation of Concerns'
metadata:
  assistantContext: >-
    Rey Writer is an Angular, TypeScript, and Firebase publishing platform Miguel designed around separate authoring and reading experiences. The editor owns document state, organization, autosave, and synchronization, while Angular services isolate Firebase persistence from UI components. Published documents pass through a focused view model before rendering so editing controls never leak into the reader experience. Typography, spacing, and responsive content width create a distraction-free reading surface. The separation allows richer editorial tools and a redesigned reader interface to evolve independently without migrating stored documents or operating a custom content backend.
thumbnail:
  src: 'assets/project-images/rey-writer/thumbnail.jpg'
  alt: 'Rey Writer project thumbnail'
artwork:
  src: 'assets/project-images/rey-writer/artwork.jpg'
  alt: 'Rey Writer project artwork'
links: []
---

## Writing and reading are different products

Rey Writer is a publishing platform built around a separation that many content tools blur: authors need controls, drafts, and synchronized state; readers need typography, hierarchy, and almost nothing else.

## The authoring side

Angular manages the editable document state and the interface used to create and organize content. Services isolate Firebase persistence from components, so autosave and synchronization can evolve without turning the editor into a collection of database calls.

Firebase removes the need to operate a custom content backend while still providing durable, synchronized documents. The stored model remains concerned with content and publishing state rather than the exact component tree used by the editor.

## The reading side

Published documents pass through a focused view model before rendering. Authoring controls never leak into the reader-facing composition. Typography, spacing, and content width carry the design, giving long-form writing enough structure without wrapping every paragraph in interface chrome.

## Why the separation matters

The platform can add richer editorial tools without making published pages heavier. It can also revise the reading experience without migrating stored documents. Rey Writer demonstrates a full-stack principle through a visual one: the cleanest reading interface often depends on a very explicit boundary behind it.
