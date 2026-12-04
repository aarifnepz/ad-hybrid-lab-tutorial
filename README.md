# AD Hybrid Lab Tutorial

A hands-on course for learning on-premises Active Directory from scratch and connecting it to Microsoft 365 (Microsoft Entra ID). You build everything in a private Hyper-V lab on your own PC.

All names, domains, IP addresses and phone numbers belong to a fictional **Contoso University** (`contoso.edu`, `students.contoso.edu`, AD domain `ad.contoso.edu`). Replace them with your own.

## How to use it

Open `index.html` in a browser, or the published GitHub Pages site. The home page shows the 10-stage learning path; each stage has its own tutorial page with a stage sidebar, an "On this page" outline, and a button to mark it complete (progress is stored in your browser only). Everything works offline except the web fonts.

## Analytics and search

The live site counts page visits and "mark complete" clicks anonymously with [GoatCounter](https://www.goatcounter.com) (no cookies, no personal data). The counter address is the `GOATCOUNTER` setting at the top of `assets/site.js`; leave it empty to turn counting off. Nothing is counted when you open the files locally.

The home page and stage pages also show public totals from GoatCounter (visitors, how many marked each stage complete, how many finished all 10 stages). Each number stays hidden until it reaches 10 (`SHOW_FROM` in `assets/site.js`), and GoatCounter refreshes the totals every few hours. `sitemap.xml` lists every page in every language for search engines.

**Live site:** https://aarifnepz.github.io/ad-hybrid-lab-tutorial/

## Languages

English (site root), Spanish (`es/`), Brazilian Portuguese (`pt-br/`), German (`de/`), French (`fr/`) and Turkish (`tr/`). Every page has a language menu that keeps you on the same page. Commands and code stay in English in every language; Windows and Microsoft interface names are kept in English with the translated name in brackets. The translations were machine-assisted, so corrections from native speakers are very welcome.

## Found a problem?

Use the **Report a problem** link at the bottom of any page. It opens a short GitHub issue form with the page, section and language already filled in. Please don't include passwords, keys, real domain names or other personal data.

## Contents

| File | What it is |
|---|---|
| `index.html` | Course home: overview, lab diagram, the learning path with progress, requirements |
| `reference.html` | Three reference chapters: building AD, local admin and LAPS, connecting AD to Microsoft 365 |
| `stage-1.html` | Foundations: IP addressing, DNS, DHCP, ports, Windows Server and PowerShell basics |
| `stage-2.html` | Build the lab: Hyper-V, NAT network, VMs, preparing the first server |
| `stage-3.html` | Your first domain controller: forest, health checks, DNS, time sync |
| `stage-4.html` | Redundancy: DHCP, second DC, replication, sites |
| `stage-5.html` | Directory objects: OUs, UPN suffixes, groups (AGDLP), single and bulk users, delegation |
| `stage-6.html` | Clients and Group Policy: password policies, domain join, GPOs, loopback, troubleshooting |
| `stage-7.html` | Local admin, UAC and Windows LAPS |
| `stage-8.html` | Secure, back up, operate: admin tiering, Recycle Bin, auditing, hardening, backups |
| `stage-9.html` | Microsoft 365 hybrid: test tenant, Entra Connect Sync, licensing, mail DNS, lifecycle |
| `stage-10.html` | What comes next: MFA, Graph phone methods, Conditional Access, hybrid join, Intune |
| `assets/` | Shared styles, script (theme toggle, Copy buttons, outline, progress) and favicon |

Each tutorial page lists the time it takes, which machines to use, a "Ready when" check, step-by-step commands with expected output, a troubleshooting table and a short quiz.

## Requirements for the lab

- Windows 11 Pro or Enterprise with Hyper-V, 16 GB RAM or more, about 150 GB free disk
- Windows Server 2025 and Windows 11 Enterprise evaluation ISOs (free from the Microsoft Evaluation Center)
- For stage 9 onward: a Microsoft 365 trial tenant and a cheap domain you own. Never use a production tenant or a real organisation's domain.

The commands have not been run end to end in a lab yet. If what you see differs from a page's expected output, start with that page's troubleshooting table.
