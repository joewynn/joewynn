/* ============================================================
   PORTFOLIO CONTENT. This is the only file you need to edit.

   ADD A PROJECT:
     1. Copy one { ... } block in PROJECTS below and paste it at the top.
     2. Fill in the fields. Leave a link as "" and its button stays hidden.
     3. Commit and push. The page rebuilds cards, filters, the case board,
        the "Now building" list and the toolkit from this file.

   FIELDS
     id         short unique slug, used for #links (letters, digits, hyphens)
     title      full project name
     short      2-4 word label for the case board
     category   one of: Write-ups, Detections, Risk models, SOAR, DFIR,
                GRC, Capstone, Apps  (new values become new filters)
     status     "complete" | "in-progress" | "planned"
     featured   true = large card at the top (keep it to 3)
     summary    one or two sentences: what it is and what it proves
     highlights up to 3 short bullet points
     tools      tools / frameworks used (feeds the toolkit section)
     evidence   folder path inside the cyber-defense repo, e.g. "writeups/ann-rendezvous"
     links      repo / demo / docs: full https:// URLs or ""

   PUBLISHING EVIDENCE LINKS
     Evidence links stay hidden until SITE.evidenceLive is true, so nothing
     points at a repo that isn't public yet. Push cyber-defense, then flip it.
   ============================================================ */

window.SITE = {
  name: "Joseph Wynn",
  headline: "Detection engineering, network forensics and cyber risk",
  intro: "I turn threat research and raw telemetry into tested detections, evidence-backed investigations, and risk figures a business can act on.",
  github: "https://github.com/joewynn",
  linkedin: "",                 // e.g. "https://www.linkedin.com/in/your-handle"
  email: "",                    // e.g. "you@example.com"
  evidenceRepo: "https://github.com/joewynn/cyber-defense",
  evidenceLive: false,          // set to true once cyber-defense is public
  updated: "November 2026"
};

window.PROJECTS = [
  {
    id: "formbook-attack-flow",
    title: "FormBook phishing campaign: ATT&CK attack flow",
    short: "FormBook attack flow",
    category: "Write-ups",
    status: "complete",
    featured: true,
    summary: "A real FormBook infostealer campaign modelled as a connected MITRE ATT&CK attack flow, from the phishing email to credential theft and C2, showing order, dependencies and where one control breaks the chain.",
    highlights: [
      "47 actions across 11 tactics, with AND conditions marking choke points",
      "Confidence rating on every mapping, with the reasoning recorded",
      "Audited and corrected in a documented QA pass"
    ],
    tools: ["MITRE ATT&CK", "Attack Flow", "STIX 2.1"],
    evidence: "writeups/formbook-attack-flow",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "vendor-risk-agent",
    title: "Vendor Risk Agent",
    short: "Vendor risk agent",
    category: "Apps",
    status: "complete",
    featured: true,
    summary: "An agentic third-party risk pipeline that enriches vendor signals against NVD, EPSS, CISA KEV and SEC EDGAR, with a FAIR-aligned engine that estimates expected annual loss.",
    highlights: [
      "7-node LangGraph pipeline with a verifier step",
      "LLM-as-a-judge evaluation against a 20-case golden dataset",
      "Langfuse tracing and OpenTelemetry for every run"
    ],
    tools: ["LangGraph", "FastAPI", "Neo4j", "DuckDB", "FAIR", "CISA KEV", "EPSS"],
    evidence: "",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "saasguard",
    title: "SaaSGuard",
    short: "SaaSGuard",
    category: "Apps",
    status: "complete",
    featured: true,
    summary: "Raw product and sales events turned into a calibrated 90-day churn probability, a composite risk tier, SHAP explanations, and a guarded AI brief, all deployed as a live API.",
    highlights: [
      "Calibrated XGBoost with an out-of-time validation split",
      "LLM summaries checked against a feature whitelist before release",
      "Scheduled drift monitoring that opens GitHub issues automatically"
    ],
    tools: ["XGBoost", "dbt", "DuckDB", "FastAPI", "SHAP", "GitHub Actions"],
    evidence: "",
    links: {
      repo: "https://github.com/joewynn/saasguard",
      demo: "https://saasguard.up.railway.app/docs",
      docs: "https://joewynn.github.io/SaaSGuard/"
    }
  },
  {
    id: "ann-rendezvous",
    title: "Ann's Rendezvous: PCAP investigation",
    short: "Ann's Rendezvous PCAP",
    category: "Write-ups",
    status: "complete",
    featured: false,
    summary: "A network-forensics case: attributed a suspect's laptop by MAC, host name and DHCP lease, then rebuilt three emails and a hidden map attachment from a 2,487-frame capture.",
    highlights: [
      "Facts separated from inferences, with confidence stated",
      "UTC timeline correlating headers, capture times and server dates",
      "Indicator tables for addresses, hosts, IPs and files"
    ],
    tools: ["Wireshark", "tshark", "ngrep"],
    evidence: "writeups/ann-rendezvous",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "sentryflow",
    title: "SentryFlow: real-time fraud detection",
    short: "SentryFlow fraud engine",
    category: "Apps",
    status: "complete",
    featured: false,
    summary: "A fraud decision engine combining XGBoost and Isolation Forest on the IEEE-CIS dataset, with rules risk managers can edit and test against history before they go live.",
    highlights: [
      "22.1% recall at 0.36% false-positive rate, AUROC 0.835",
      "Shadow backtests and two-person approval for rule changes",
      "Fast decision path with explanations computed in the background"
    ],
    tools: ["XGBoost", "Isolation Forest", "FastAPI", "Redis", "ZenML"],
    evidence: "",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "grand-river-hunts",
    title: "Grand River Health Network: threat-hunt program",
    short: "Healthcare hunt program",
    category: "Detections",
    status: "in-progress",
    featured: false,
    summary: "A hub-and-spoke hunting program for a multi-site healthcare network: CIM-normalised telemetry, four hypothesis-driven hunts, and a handover pipeline that keeps life-safety devices out of automatic containment.",
    highlights: [
      "Hunts for cross-clinic lateral movement, medical-device beaconing and kiosk drift",
      "Clinical-impact tagging before any automated response",
      "Next: run the hunts against real attack data and record the results"
    ],
    tools: ["Splunk", "CIM", "tstats", "MITRE ATT&CK"],
    evidence: "detections/splunk",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "formbook-sigma",
    title: "FormBook detections pipeline",
    short: "FormBook Sigma rules",
    category: "Detections",
    status: "planned",
    featured: false,
    summary: "Sigma rules for the choke points in the FormBook attack flow, each tested in CI against true-positive and false-positive samples, with an ATT&CK coverage layer generated on every merge.",
    highlights: [],
    tools: ["Sigma", "GitHub Actions", "ATT&CK Navigator"],
    evidence: "detections/sigma",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "llm-red-team",
    title: "LLM red-team of the Vendor Risk Agent",
    short: "LLM red-team",
    category: "Apps",
    status: "planned",
    featured: false,
    summary: "Adversarial evaluation of my own agent: indirect prompt injection planted in OSINT inputs, mapped to the OWASP LLM Top 10 and enforced as a CI gate.",
    highlights: [],
    tools: ["garak", "promptfoo", "OWASP LLM Top 10"],
    evidence: "",
    links: { repo: "", demo: "", docs: "" }
  },
  {
    id: "botsv1-defacement",
    title: "BOTSv1 web defacement investigation",
    short: "BOTSv1 investigation",
    category: "Write-ups",
    status: "planned",
    featured: false,
    summary: "A full incident write-up of the Boss of the SOC v1 web defacement: scanning, brute force, upload and defacement, with a timeline, indicators and the detections that would have caught each step.",
    highlights: [],
    tools: ["Splunk", "SPL", "Sysmon"],
    evidence: "writeups/botsv1-web-defacement",
    links: { repo: "", demo: "", docs: "" }
  }
];
