---
id: 'sales'
displayName: 'Unified Sales Experience'
summary: 'Unified Mercado Libre and Mercado Pago sales into one seamless seller experience, replacing a fragmented journey with a single page for marketplace orders and payment activity. The integration delivered a high-impact product change through a deliberately simple, maintainable implementation.'
role: 'Senior Software Engineer'
industry: 'E-commerce & Fintech'
tags:
  - 'Platform Integration'
  - 'React'
  - 'Cross-Platform Integration'
  - 'Shared Architecture'
  - 'Seller Experience'
  - 'Cross-platform Data'
  - 'Simple Architecture'
  - 'Cross-Team Collaboration'
  - 'Product Transformation'
  - 'Mercado Pago'
  - 'Marketplace Orders'
  - 'Payment Data'
  - 'Domain Ownership'
  - 'API Contracts'
  - 'Frontend Architecture'
  - 'System Integration'
  - 'Distributed Teams'
  - 'Maintainability'
  - 'E-commerce'
  - 'Fintech'
  - 'Seller Platforms'
  - 'Amazon Web Services (AWS)'
  - 'Google Cloud Platform (GCP)'
  - 'PostgreSQL'
links: []
---

## Sellers did not care which company boundary owned the data

Marketplace sales lived in Mercado Libre while their payment activity lived in Mercado Pago. Sellers experienced both as one business, yet had to move between products and mentally reconstruct what they sold, how it was paid, and what required attention.

The technical boundary was real: separate teams, codebases, responsibilities, and data representations. The product boundary did not need to be.

## Integrate the journey, not the organizations

As a senior engineer on the sales team, I worked across both platforms to identify the smallest contract that could support one coherent seller experience. Mercado Libre continued to own marketplace orders. Mercado Pago continued to own payment information. The sales page composed the information each system was already responsible for instead of duplicating domain logic in a third place.

That decision preserved independent evolution. A payment rule could change inside Mercado Pago without turning the sales frontend into a payment engine, and the marketplace could evolve order behavior without requiring a full platform merger.

## One page absorbs the complexity

The resulting page presents marketplace orders and their payment context as one journey, even though the underlying domains remain independently owned.

![Mercado Libre Sales - Unified Seller Dashboard](assets/project-images/mercadolibre/sales-01.png)

The interaction below captures the essential outcome: sellers can move through a single sales workflow without needing to understand which platform supplied each piece of information.

![Mercado Libre Sales - Unified Seller Experience](assets/project-images/mercadolibre/sales-02.gif)

The project was a useful reminder that a high-impact integration does not need to become a new platform. Sometimes the strongest architecture is the one that respects existing ownership, adds one explicit seam, and removes complexity from the user instead of moving it into another engineering layer.
