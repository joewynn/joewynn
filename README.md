# Joseph Wynn

**Detection engineering · Network forensics · Cyber risk**

I turn threat research and raw telemetry into tested detections, evidence-backed investigations, and risk figures a business can act on.

🌐 **Portfolio:** [joewynn.github.io](https://joewynn.github.io)

---

## Featured work

| Project | What it shows |
|---|---|
| **FormBook phishing campaign: ATT&CK attack flow** | A real infostealer campaign modelled as a 47-step ATT&CK flow across 11 tactics, with dependencies, choke points and a confidence rating on every mapping |
| **Vendor Risk Agent** | Agentic third-party risk monitoring: enrichment from NVD, EPSS, CISA KEV and SEC EDGAR, plus FAIR-aligned loss estimates |
| **[SaaSGuard](https://github.com/joewynn/saasguard)** | Calibrated churn prediction with SHAP explanations and guarded AI summaries, deployed as a [live API](https://saasguard.up.railway.app/docs) |
| **Ann's Rendezvous: PCAP investigation** | Network forensics: host attribution from DHCP, three emails and a hidden attachment rebuilt from a 2,487-frame capture |
| **SentryFlow** | Real-time fraud decisions combining XGBoost and Isolation Forest, with rules risk managers can backtest before release |

## Now building

- **Healthcare threat-hunt program** (in progress): hypothesis-driven Splunk hunts for a multi-site hospital network
- **FormBook detections pipeline**: Sigma rules tested in CI, with an ATT&CK coverage layer
- **LLM red-team of the Vendor Risk Agent**: indirect prompt-injection tests mapped to the OWASP LLM Top 10
- **BOTSv1 investigation**: a full incident write-up of a web defacement

## Toolkit

Splunk · Wireshark · tshark · Sigma · MITRE ATT&CK · STIX 2.1 · Python · FastAPI · LangGraph · XGBoost · dbt · DuckDB · GitHub Actions

---

<details>
<summary><b>About this repository</b> (how the site is built and updated)</summary>

This repo is the source of the portfolio site. It's a single static page with no framework, build step or dependencies.

```
index.html     layout, styling and rendering
projects.js    all content: site details and the project list
.nojekyll      serve files as-is
```

**Add a project:** copy an entry in `projects.js`, fill it in, and push. GitHub Pages republishes in a few minutes, and the case board, filters, roadmap and toolkit update on their own.

**Preview locally:** open `index.html` in a browser.

**Deployment:** Settings → Pages → Deploy from a branch → `main` / `(root)`.

Code: MIT. Project descriptions and write-ups © Joseph Wynn.

</details>
