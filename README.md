# AD Hybrid Lab Tutorial

A hands-on course for learning on-premises Active Directory from scratch and connecting it to Microsoft 365 (Microsoft Entra ID). You build everything in a private Hyper-V lab on your own PC.

All names, domains, IP addresses and phone numbers belong to a fictional **Contoso University** (`contoso.edu`, `students.contoso.edu`, AD domain `ad.contoso.edu`). Replace them with your own.

## How to use it

Open `index.html` in a browser. It starts with a 10-stage learning path; each stage links to its own tutorial page, and the pages link to each other with Previous / Next buttons. Everything works offline except the web fonts.

## Contents

| File | What it is |
|---|---|
| `index.html` | Learning path, plus three reference chapters: building AD, local admin and LAPS, connecting AD to Microsoft 365 |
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
| `tut.css`, `tut.js` | Shared styles and the Copy buttons on code blocks |

Each tutorial page lists the time it takes, which machines to use, a "Ready when" check, step-by-step commands with expected output, a troubleshooting table and a short quiz.

## Requirements for the lab

- Windows 11 Pro or Enterprise with Hyper-V, 16 GB RAM or more, about 150 GB free disk
- Windows Server 2025 and Windows 11 Enterprise evaluation ISOs (free from the Microsoft Evaluation Center)
- For stage 9 onward: a Microsoft 365 trial tenant and a cheap domain you own. Never use a production tenant or a real organisation's domain.

The commands have not been run end to end in a lab yet. If what you see differs from a page's expected output, start with that page's troubleshooting table.
