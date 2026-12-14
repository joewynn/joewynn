# Joseph Wynn

**Detection Engineering, Threat Hunting and Cyber Risk**

I turn threat research and raw telemetry into tested detections, evidence-backed investigations, and risk figures a business can act on.

**Portfolio:** [joewynn.github.io](https://joewynn.github.io) · **Evidence and write-ups:** [cyber-defense](https://github.com/joewynn/cyber-defense) · **LinkedIn:** [joseph-mwangoka](https://www.linkedin.com/in/joseph-mwangoka)

---

## Threat Hunting & Detection Engineering

- **[Cold Room, Warm Night](https://github.com/joewynn/cyber-defense/blob/main/writeups/botsv4-incident-investigation/research-post.md)**: an overnight burst of Modbus writes to a cold-room PLC, traced to a remotely controlled engineering workstation and tested against rival explanations. A density model flagged the controlling session about 40 minutes before impact (on replay), a rule confirmed at impact, and risk-based alerting joined them into one page.
  *Threat hunting · OT / ICS · ML detection · Risk-based alerting*
- **[Encoded PowerShell on a privileged workstation](https://github.com/joewynn/cyber-defense/blob/main/writeups/splunk-es-detection-to-response/README.md)**: a hash-only detection redesigned to score behaviour, then worked in Splunk ES 8.7 and SOAR from first finding to a blocked payload, with containment held for analyst approval.
  *Detection engineering · Risk-based alerting · SOAR · Behavioural scoring*

## Threat Intel & Research

- **[FormBook phishing campaign as an ATT&CK attack flow](https://github.com/joewynn/cyber-defense/blob/main/writeups/formbook-attack-flow/README.md)**: a real infostealer campaign modelled as 47 connected actions across 11 tactics, with choke points and a confidence rating on every mapping.
  *Threat intel · Attack flow · Choke-point analysis*

## DFIR

- **[Ann's Rendezvous](https://github.com/joewynn/cyber-defense/blob/main/writeups/ann-rendezvous/README.md)**: a 2,487-frame capture used to attribute a laptop, recover plaintext logins, rebuild three emails and carve a hidden map from an attachment.
  *DFIR · Network forensics · Artifact carving*
- **[HackMe, Inc.](https://github.com/joewynn/cyber-defense/blob/main/writeups/hack-me-wlan-attack/README.md)**: an 802.11 capture that explains a sysadmin's lockout: WEP key recovery, a deauthentication flood and a spoofed station on the management interface.
  *DFIR · 802.11 wireless · Layer-2 intrusion*

## AI & Risk Engineering

- **Vendor Risk Agent**: a third-party risk pipeline enriching vendor signals from NVD, EPSS, CISA KEV and SEC EDGAR, with FAIR-aligned loss estimates and LLM-as-a-judge evaluation against a golden dataset.
  *LLM evaluation · Vulnerability intel · FAIR quantification*
- **[SentryFlow](https://github.com/joewynn/sentryflow-risk-policy-engine)**: real-time fraud decisions combining XGBoost and Isolation Forest, with rules backtested on history before release.
  *ML detection · Rule backtesting · False-positive tuning*

---

## Toolkit

| | |
|---|---|
| **SIEM & detection** | Splunk SPL · Splunk ES (RBA) · Splunk MLTK · Detection unit tests |
| **Telemetry & forensics** | Sysmon · Zeek · Modbus / OT · Wireshark / tshark · tcpdump |
| **Intel, IR & automation** | MITRE ATT&CK (+ ICS) · STIX 2.1 / Attack Flow · Splunk SOAR · ACH |
| **AI, ML & risk** | Python · XGBoost / Isolation Forest · LangGraph · FAIR / EPSS / KEV |
