# Master Implementation & Architecture Plan

**Project:** OIS / Keeper Infrastructure & CRM Optimization  
**Target Environment:** Antigravity  
**Status:** In Progress / Planning  

---

## 0. Base Architecture & Context

*   **OIS Architecture:** Decoupled Architecture. Laravel API (Backend) + React (Frontend).
*   **Deployment:** Frontend hosted on Netlify, Backend on Hetzner / DigitalOcean infrastructure.
*   **Core Systems:** Fireberry (Powerlink CRM), Keeper Buffer Queue, WordPress Multi-sites, System Dash Monitoring.

---

## 1. CRM Optimization & Fault Tolerance (Keeper / Powerlink)

- [ ] **Async Lead Processing Protocol**
  - Implement Message Queues for instant `202 Accepted` response (< 100ms) to clients.
- [ ] **Resilience & Circuit Breakers**
  - Enforce a strict 5-second HTTP execution timeout on all CRM API calls.
  - Implement **Circuit Breaker** pattern to freeze direct writes when CRM degradations occur.
  - Apply **Exponential Backoff** algorithm for retries in `lead_insert_queue`.
- [ ] **Payment Protection & Ghost Orders**
  - Asynchronously process payment webhooks in Laravel; send immediate success status to gateways.
  - Auto-generate **Ghost Orders** inside Keeper Buffer when CRM HTTP 504 timeouts persist to protect financial records.
- [ ] **Traffic & Latency Analytics**
  - Conduct RPS/RPM audit on incoming webhooks and traffic flow.
  - Implement precise timestamp matching and delta calculation between Keeper ingestion and CRM persistence.
  - Build analytical module over 90-day execution log to calculate CRM Hard Limits for dynamic Traffic Shaping.

---

## 2. Infrastructure, Monitoring & MCP Integration

- [ ] **DigitalOcean MCP Server Integration**
  - Connect `@modelcontextprotocol/server-digitalocean` via API Token.
  - Enable direct LLM monitoring for Droplets (CPU, RAM, Network I/O) and automated alerts.
- [ ] **Marketing Team Custom MCP Server**
  - Design architecture for Marketing MCP Server.
  - Expose tools for UTM-analytics retrieval, broadcast controls, and conversion metric aggregation via AI interfaces.
- [ ] **Rule-Based AI Log Agent & LLM Reporting**
  - Connect AI Agent to `System dash` logs mapped against repository Runbooks.
  - Output automated incident diagnostics in **Cause → Fix** format directly to Discord technical channels.
  - Pipeline automatic log summarization to generate high-level technical/business reports for Eliran.
- [ ] **Persistent Terminal History**
  - Enforce persistent terminal history (`HISTSIZE=-1`) with timestamps across all nodes and dev environments (`.bashrc` / `.zshrc`).

---

## 3. Security, Knowledge Engineering & Process Management

- [ ] **Knowledge Base MCP Server**
  - Build custom Knowledge Base MCP Server to stream company architecture specs directly to Cursor / Claude Code.
- [ ] **Fireberry MCP Hybrid Setup**
  - Integrate official Fireberry MCP server (`@fireberry/mcp-server` from [GitHub](https://github.com/fireberry/mcp-server)) for automated schema retrieval (`get_object_schema`).
  - Embed strict system prompt guardrails prohibiting LLM direct write methods (`create_record`) outside Keeper queues.
- [ ] **High-Value Test Matrix (CI/CD)**
  - Integrate automated end-to-end tests covering 4 critical vectors: Payment Async Isolation, CRM Timeout Simulation (Ghost Order generation), Traffic Limit Enforcement, and Schema Validation.