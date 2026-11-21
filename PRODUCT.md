# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are individual residential and small-commercial property owners in Taubaté, São José dos Campos, and across the Vale do Paraíba (SP, Brazil), typically arriving via Google search or WhatsApp referrals.

They arrive with a concrete property problem and need to know which engineering service applies and whether they can trust the engineer:
- Selling, financing, recording (averbação), or obtaining a habite-se for a property with unapproved areas or missing municipal approval.
- Planning a new build, expansion, or additional floor and needing a safe, economical structural design.
- Noticing cracks, fissures, or leaks (or evaluating a used property before buying) and needing to know whether there is structural risk.
- Running an active construction project without daily technical oversight and wanting verification at critical stages.

## Product Purpose

Present Anderson Fabiano de Moura's civil engineering practice in clear Brazilian Portuguese (`pt-BR`), help property owners identify which service fits their situation, and move them smoothly into a direct WhatsApp conversation with enough context (situation and city) for Anderson to evaluate the case and issue a written fixed-price proposal.

Success means a visitor quickly recognizes their own situation, understands that they will deal directly with a CREA-SP registered engineer, and sends a clear initial quote request via WhatsApp.

## Positioning

Direct, end-to-end work with the engineer himself—no intermediaries, sales reps, or agency handoffs. Anderson Fabiano de Moura personally handles every site inspection, structural calculation, plan, report, and municipal process, issues registered ART (Anotação de Responsabilidade Técnica) on every service, and provides a written fixed-price proposal after understanding the case.

## Operating Context

- **Region served:** Taubaté, São José dos Campos, Pindamonhangaba, Tremembé, Caçapava, Jacareí, Guaratinguetá, and surrounding cities of the Vale do Paraíba, São Paulo, Brazil. Municipal regularization requirements and approval timelines vary by city hall (prefeitura).
- **Primary channel:** WhatsApp-first communication on mobile and desktop. To speed up quoting, owners share city/neighborhood, a description of the situation, photos of the property or issue, and matricula, IPTU, or existing plans if available.
- **Engagement flow:** (1) WhatsApp intake with situation, city, and photos → (2) on-site inspection when necessary → (3) written proposal with scope, timeline estimate, and fixed price → (4) delivery of project, signed report, or municipal approval with registered ART.
- **Language:** Brazilian Portuguese (`pt-BR`).

## Capabilities and Constraints

- **Confirmed service scope (residential and small-commercial):**
  - **Regularização de imóvel na prefeitura** (highlighted as most requested): property survey, plans, memorial, ART, and follow-up with the municipality through approval (sale, financing, averbação, habite-se).
  - **Projeto estrutural:** sizing of foundations, columns, beams, and slabs for new construction, expansion, or an added floor, coordinated with architecture.
  - **Laudo técnico de trincas e patologias:** on-site inspection, root-cause identification for cracks/fissures/infiltrations, risk assessment, and recommendations in a signed illustrated report.
  - **Acompanhamento de obra:** technical site visits at critical stages, execution verification, and photo report with pending items.
- **Current site capabilities:** Static single-page HTML/CSS/JS site with no build pipeline (`bun run dev` → `bun index.html`), interactive 2-step budget intake (situation A–E + city selector → suggested service + pre-filled `wa.me` link), FAQ, JSON-LD structured data (`ProfessionalService`, `Person`, `FAQPage`), and `llms.txt` / `robots.txt` / `sitemap.xml`.
- **Explicitly undecided / pending launch facts (do not treat as final until confirmed):**
  - Production domain (currently placeholder `https://www.SEUDOMINIO.com.br` in `index.html`, `robots.txt`, `sitemap.xml`, `llms.txt`).
  - WhatsApp phone number (currently placeholder `5512900000000` and `(12) 90000-0000` in `index.js`, `index.html`, `llms.txt`).
  - CREA-SP registration number (currently placeholder `000000000` / `000` marked with `class="ph"` in `index.html`).
  - Response-time SLA ("Resposta em até 1 dia útil" is provisional and pending confirmation).

## Brand Commitments

- **Name & credential identity:** **Anderson Fabiano de Moura** / **Anderson Moura · Engenharia Civil** (CREA-SP registered civil engineer, 5+ years operating in the Vale do Paraíba).
- **Voice:** Direct, plain-spoken, grounded Brazilian Portuguese. Explain engineering and regulatory concepts (such as ART and municipal approval timelines) clearly without corporate agency jargon or exaggerated promises.
- **Factual honesty:** Never invent testimonials, client claims, case studies, or fixed municipal approval deadlines; never present illustrative images as completed Anderson projects.
- **Attribution:** Keep the footer credit to **Morzen** (`https://morzen.com.br/`).

## Evidence on Hand

- **Real assets:**
  - `assets/images/anderson-moura.webp` — real portrait of Eng. Anderson Fabiano de Moura.
  - `assets/images/og-anderson-moura.jpg` — Open Graph share image.
  - `favicon.svg`, `apple-touch-icon.png`, `assets/images/whatsapp.svg` — site and channel icons.
- **Illustrative imagery (not real Anderson projects; must remain clearly disclosed as illustrative until replaced):**
  - `assets/images/obra-vale-do-paraiba.webp`
  - `assets/images/casa-concluida.webp`
  - `assets/images/fundacoes.webp`
  - `assets/images/vistoria-estrutura.webp`
- **Confirmed absences (future work must not fabricate):**
  - No real client testimonials on hand yet (`README.md` requires only real testimonials with name, neighborhood, and service).
  - No real project photos or documented case studies on hand yet.
  - No verified quantitative claims beyond "5+ years" of practice in the Vale do Paraíba.

## Product Principles

- **Lead with homeowner situations, not technical categories:** Visitors think in terms of selling an unapproved house, worrying about cracks, or starting an addition; map plain situations to the right engineering service.
- **Keep WhatsApp intake fast and useful:** Capture just enough structured context (situation and city) to open a productive conversation without blocking direct contact.
- **Anchor trust in personal accountability:** Every detail reinforces that Anderson personally conducts the visit, signs the ART, and follows the case from start to finish.
- **Never stretch the truth:** Keep pending credentials clearly provisional, keep illustrative images honestly labeled, and never fabricate testimonials or municipal approval guarantees.
