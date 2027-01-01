# CS50 Cybersecurity · Cyber Defense Lab

31 December 2026 · **Original plan** · [Local implementation](cs50cyber-implementation.md) · [Lesson register](cs50cyber.csv) · [Official course](https://cs50.harvard.edu/cybersecurity/) · [Framework](../COURSES.md)

A dispatcher loses access to the city’s ticketing system just as the morning ferries arrive. How can the help desk get her back to work without giving an impostor the same access? Learners make a decision, see its consequences, then explain which evidence would change their minds.

The city connects all five weeks. Its identity service, document archive, transit network, booking application and visitor guide share a cast of fictional residents. No programming prerequisite. Each case supplies a fresh evidence packet so a returning learner can start anywhere.

| Official unit | Lab | Concepts | Investigation | Total |
| --- | --- | ---: | ---: | ---: |
| [0 · Accounts](#area-0) | Identity Control Center | 01–12 | 13–14 | 14 |
| [1 · Data](#area-1) | Data Protection Lab | 15–28 | 29–30 | 16 |
| [2 · Systems](#area-2) | Network Operations Center | 31–46 | 47–48 | 18 |
| [3 · Software](#area-3) | Secure Software Studio | 49–64 | 65–66 | 18 |
| [4 · Privacy](#area-4) | Privacy Observatory | 67–76 | 77–78 | 12 |
| [Final project](#area-5) | Incident Investigation Bureau | — | 79–84 | 6 |
| **Total** | **68 concepts + 10 case lessons + 6 project milestones** | | | **84** |

## Scope and evidence

The five topic tables map all 132 entries in Harvard’s weekly summaries, counting repeated topics in their respective weeks and grouped terms as one entry. A topic can span lessons. The notes add detail such as NIST guidance, WebAuthn and HTTP response headers. The 84-lesson division is a Hub design decision. The labels and scenarios below describe planned learning activities.

**Assignment boundary.** Each public assignment page identifies the unit and links to an edX-authenticated form. The questions and marking criteria were unavailable. Each pair below is original preparation at the published unit level. Question-level alignment remains unverified. Keep official work, submission and grading on Harvard’s system. Recheck the briefs and accessible objectives before publication.

| Source | First lesson and evidence | Second lesson and success criterion |
| --- | --- | --- |
| [Assignment 0](https://cs50.harvard.edu/cybersecurity/assignments/0/) | [13](#lesson-13) · Reconcile an approval alert with a support call | [14](#lesson-14) · Restore legitimate access while denying an unverified requester |
| [Assignment 1](https://cs50.harvard.edu/cybersecurity/assignments/1/) | [29](#lesson-29) · Classify exposure after a laptop goes missing | [30](#lesson-30) · Recover only from a copy with adequate provenance |
| [Assignment 2](https://cs50.harvard.edu/cybersecurity/assignments/2/) | [47](#lesson-47) · Compare causes of a transit disruption | [48](#lesson-48) · Reopen safely with a measurable rollback condition |
| [Assignment 3](https://cs50.harvard.edu/cybersecurity/assignments/3/) | [65](#lesson-65) · Document blocking issues in a booking release | [66](#lesson-66) · Verify the revised release against changed evidence |
| [Assignment 4](https://cs50.harvard.edu/cybersecurity/assignments/4/) | [77](#lesson-77) · Trace what a visitor discloses | [78](#lesson-78) · Preserve route planning after optional consent is refused |
| [Final project](https://cs50.harvard.edu/cybersecurity/project/) | [79–81](#lesson-79) · Establish eligibility, sources and mechanism | [82–84](#lesson-82) · Recommend safeguards, storyboard and rehearse a cited briefing |

## How each lesson plays

1. **Try** asks for a prediction on a reversible simulation. Reveal the recorded result and a text equivalent after the choice.
2. **Guide** changes one variable. Ask the learner to identify the decisive evidence and explain how it affects the result.
3. **Apply** gives a fresh case and a concrete deliverable. Validate the decision and supporting evidence independently. Accept alternative choices that meet the stated constraints. Provide a new case after a worked solution.
4. **Review** lists four authoring prompts in order. Change a boundary condition, interpret a record, correct a misconception and transfer the idea to a new situation. Author a distinct fixture and explanation for each prompt.

The 252 core steps and 336 reviews yield **588 activities**. Prerequisite links guide recommendations. Keep direct access available. Budget 6–10 minutes per concept and 12–20 per case lesson. Research and recording time sits outside the six project workshops.


<a id="area-0"></a>

## Week 0 · Securing Accounts · Identity Control Center

[Official outline](https://cs50.harvard.edu/cybersecurity/weeks/0/) · [Notes](https://cs50.harvard.edu/cybersecurity/notes/0/) · [Assignment 0](https://cs50.harvard.edu/cybersecurity/assignments/0/) → [13](#lesson-13) and [14](#lesson-14) · Suspicious approvals

Lesson | Official outline topics
--- | ---
[01](#lesson-01) | Additional synthesis · risk and usability
[02](#lesson-02) | Authentication · Authorization · Usernames
[03](#lesson-03) | Passwords · Dictionary Attacks · Brute-Force Attacks
[04](#lesson-04) | Lecture notes · NIST guidance and account safeguards
[05](#lesson-05) | Credential Stuffing · Password Managers
[06](#lesson-06) | Two-Factor Authentication (2FA) · Multi-Factor Authentication: Knowledge; Possession; Inherence
[07](#lesson-07) | One-Time Password (OTP) · SIM Swapping
[08](#lesson-08) | Keylogging
[09](#lesson-09) | Social Engineering · Phishing
[10](#lesson-10) | Machine-in-the-Middle Attacks
[11](#lesson-11) | Single Sign-On (SSO)
[12](#lesson-12) | Passkeys

<a id="lesson-01"></a>

### 01 · Security and usability

**What is worth protecting?**

`cs50cyber-risk` · Concept · Identity dashboard · Requires none

- **Try** — Rank a ferry pass and a payroll account.
- **Guide** — Compare likely harm, effort, reward and inconvenience.
- **Apply** — Choose controls for a library kiosk and justify one remaining risk.
- **Review** — low impact · effort chart · zero risk claim · clinic.

<a id="lesson-02"></a>

### 02 · Authentication and authorization

**Can every signed-in employee issue refunds?**

`cs50cyber-identity` · Concept · Identity dashboard · Requires [01](#lesson-01)

- **Try** — Match usernames to staff cards.
- **Guide** — Separate an identity claim, verification and permission.
- **Apply** — Grant a new dispatcher only the actions required by the role.
- **Review** — guest · role matrix · shared username · volunteer.

<a id="lesson-03"></a>

### 03 · Passwords and guessing risk

**Why does a familiar password make a poor secret?**

`cs50cyber-passwords` · Concept · Identity dashboard · Requires [02](#lesson-02)

- **Try** — Rank fictional password policy cards.
- **Guide** — Contrast dictionary and brute-force risk at a conceptual level.
- **Apply** — Choose a policy for a new service and identify one predictable pattern it misses.
- **Review** — common phrase · risk labels · complexity myth · school portal.

<a id="lesson-04"></a>

### 04 · NIST guidance and sign-in safeguards

**Can a security policy lock out its owner?**

`cs50cyber-policy` · Concept · Identity dashboard · Requires [03](#lesson-03)

- **Try** — Move a delay slider on recorded sign-in attempts.
- **Guide** — Compare throttling, blocklists and recovery against dated guidance.
- **Apply** — Balance access and abuse prevention for a shared help desk with a safe recovery path.
- **Review** — accessibility · delay graph · forced rotation · kiosk.

<a id="lesson-05"></a>

### 05 · Credential stuffing and password managers

**What happens when one service reports a breach?**

`cs50cyber-reuse` · Concept · Identity dashboard · Requires [03](#lesson-03)

- **Try** — Follow reused account labels through a fictional city.
- **Guide** — Compare unique generated credentials, vault protection and backup access.
- **Apply** — Prioritize replacement and session review for three affected accounts.
- **Review** — unique login · reuse map · unprotected vault · household.

<a id="lesson-06"></a>

### 06 · 2FA and MFA

**Do two steps mean two factors?**

`cs50cyber-factors` · Concept · Identity dashboard · Requires [02](#lesson-02)

- **Try** — Group knowledge, possession and inherence cards.
- **Guide** — Compare independent factors with two knowledge checks.
- **Apply** — Assemble two distinct factors and an accessible fallback for a cashier.
- **Review** — lost device · factor grid · two PINs · remote worker.

<a id="lesson-07"></a>

### 07 · One-time passwords and SIM swapping

**Who receives the next code after a number transfer?**

`cs50cyber-otp` · Concept · Identity dashboard · Requires [06](#lesson-06)

- **Try** — Compare delivery indicators on two mock phones.
- **Guide** — Distinguish SMS, authenticator codes and backup codes.
- **Apply** — Choose a safer recovery route after a number transfer and explain the limitation of OTPs.
- **Review** — expired code · delivery path · SMS trust · traveller.

<a id="lesson-08"></a>

### 08 · Keylogging and device trust

**Should you sign in from this terminal?**

`cs50cyber-endpoint` · Concept · Identity dashboard · Requires [02](#lesson-02)

- **Try** — Read a simulated endpoint warning.
- **Guide** — Separate device compromise from connection security.
- **Apply** — Sequence safe device replacement, reporting and account recovery for a public terminal.
- **Review** — offline device · alert history · HTTPS assumption · hotel.

<a id="lesson-09"></a>

### 09 · Social engineering and phishing

**Is an urgent request trustworthy?**

`cs50cyber-social` · Concept · Identity dashboard · Requires [02](#lesson-02)

- **Try** — Mark unusual details in a fictional support message.
- **Guide** — Compare display names, destinations and independent verification.
- **Apply** — Handle a new invoice request using a known contact channel and report the evidence.
- **Review** — real urgency · sender card · reply trap · payroll.

<a id="lesson-10"></a>

### 10 · Machine-in-the-middle risk

**Does a lock icon identify the intended service?**

`cs50cyber-relay` · Concept · Identity dashboard · Requires [09](#lesson-09)

- **Try** — Compare mock address bars with a trusted bookmark.
- **Guide** — Trace which site receives approval and why a relayed code can fail to protect it.
- **Apply** — Reject a mismatched destination and explain how to resume safely.
- **Review** — valid certificate · origin diagram · lock myth · student portal.

<a id="lesson-11"></a>

### 11 · Single sign-on

**Which applications depend on one identity provider?**

`cs50cyber-sso` · Concept · Identity dashboard · Requires [02](#lesson-02)

- **Try** — Toggle provider availability on a service map.
- **Guide** — Compare centralized revocation with shared dependency risk.
- **Apply** — Plan staff offboarding with separate checks for active app sessions.
- **Review** — outage · trust graph · local session · contractor.

<a id="lesson-12"></a>

### 12 · Passkeys and recovery

**What changes if a phone disappears?**

`cs50cyber-passkeys` · Concept · Identity dashboard · Requires [06](#lesson-06), [10](#lesson-10)

- **Try** — Switch between enrolled device cards.
- **Guide** — Compare site-bound sign-in, device unlock and account recovery.
- **Apply** — Design a passkey rollout with a verified alternative for users without a second device.
- **Review** — lost phone · enrolment list · biometric sharing · shared tablet.

<a id="lesson-13"></a>

### 13 · Case 0 · Suspicious approvals

**What can the identity desk establish?**

`cs50cyber-alarm` · Investigate · Incident inbox + Identity dashboard · Requires [05](#lesson-05), [07](#lesson-07), [09](#lesson-09)

- **Try** — Sort synthetic alerts by time.
- **Guide** — Cross-check a login, a help call and a number change.
- **Apply** — Submit a timeline with two supported observations and one unresolved question.
- **Review** — clock drift · event order · assumed culprit · another branch.

<a id="lesson-14"></a>

### 14 · Case 0 · Restore access

**How can the owner regain access safely?**

`cs50cyber-restore` · Decide · Incident inbox + Identity dashboard · Requires [13](#lesson-13), [11](#lesson-11), [12](#lesson-12)

- **Try** — Predict which sessions survive a reset.
- **Guide** — Review session revocation, verified recovery and MFA re-enrolment.
- **Apply** — Restore the fictional account, reject an unverified request and document a fallback.
- **Review** — no spare key · session list · reset alone · new employee.

<a id="area-1"></a>

## Week 1 · Securing Data · Data Protection Lab

[Official outline](https://cs50.harvard.edu/cybersecurity/weeks/1/) · [Notes](https://cs50.harvard.edu/cybersecurity/notes/1/) · [Assignment 1](https://cs50.harvard.edu/cybersecurity/assignments/1/) → [29](#lesson-29) and [30](#lesson-30) · Missing laptop

Lesson | Official outline topics
--- | ---
[15](#lesson-15) | Passwords · Hashing
[16](#lesson-16) | One-Way Hash Functions · Cryptographic Hash Functions
[17](#lesson-17) | Dictionary Attacks · Brute-Force Attacks · Rainbow Tables · Salting
[18](#lesson-18) | Cryptography · Codes · Ciphers · Cryptanalysis
[19](#lesson-19) | Encryption · Decryption · Keys · Secret-Key Cryptography
[20](#lesson-20) | Public-Key Cryptography · RSA
[21](#lesson-21) | Key Exchange · Diffie-Hellman
[22](#lesson-22) | Digital Signatures
[23](#lesson-23) | Passkeys
[24](#lesson-24) | Encryption in Transit · End-to-End Encryption
[25](#lesson-25) | Deletion · Secure Deletion
[26](#lesson-26) | Full-Disk Encryption · Encryption at Rest
[27](#lesson-27) | Ransomware
[28](#lesson-28) | Quantum Computing

<a id="lesson-15"></a>

### 15 · Password storage and hashing

**Should support be able to retrieve a password?**

`cs50cyber-storage` · Concept · Data custody board · Requires [03](#lesson-03)

- **Try** — Compare three mock account records.
- **Guide** — Distinguish verification from recoverable storage.
- **Apply** — Select a password verifier for a club and design a reset flow that never returns the original.
- **Review** — forgotten password · record fields · plaintext log · forum.

<a id="lesson-16"></a>

### 16 · One-way and cryptographic hash functions

**What can a digest tell us?**

`cs50cyber-digest` · Concept · Data custody board · Requires [15](#lesson-15)

- **Try** — Match file cards with published digest labels.
- **Guide** — Separate a change indicator from proof of origin.
- **Apply** — Decide whether to accept a download when the reference source is untrusted.
- **Review** — identical copy · digest pair · authenticity claim · app update.

<a id="lesson-17"></a>

### 17 · Salting and password reuse risk

**Why store a different salt for each account?**

`cs50cyber-salt` · Concept · Data custody board · Requires [15](#lesson-15), [16](#lesson-16)

- **Try** — Compare fictional storage policy summaries.
- **Guide** — Identify dictionary, brute-force and rainbow-table risks and the role of unique salts.
- **Apply** — Select a maintained password-storage library policy and state why weak passwords still matter.
- **Review** — same password · policy table · secret salt myth · membership site.

<a id="lesson-18"></a>

### 18 · Codes, ciphers and cryptography

**Does unreadable text imply confidentiality?**

`cs50cyber-language` · Concept · Data custody board · Requires [01](#lesson-01)

- **Try** — Sort labels for encoding, decoding and encryption.
- **Guide** — Distinguish representation from protected data and introduce cryptanalysis only as a discipline.
- **Apply** — Classify three file descriptions and flag an unsupported privacy claim.
- **Review** — public codebook · format labels · encoding myth · medical form.

<a id="lesson-19"></a>

### 19 · Secret-key cryptography

**Who needs access to the shared key?**

`cs50cyber-shared` · Concept · Data custody board · Requires [18](#lesson-18)

- **Try** — Place key custody cards beside an encrypted archive.
- **Guide** — Trace authorized encryption and decryption responsibilities.
- **Apply** — Assign custody for a two-office archive and plan for staff turnover.
- **Review** — lost key · access diagram · key beside file · backup team.

<a id="lesson-20"></a>

### 20 · Public-key cryptography and RSA

**Which material may a recipient publish?**

`cs50cyber-public` · Concept · Data custody board · Requires [19](#lesson-19)

- **Try** — Place public and private key labels.
- **Guide** — Distinguish recipient confidentiality from sender identity using an RSA role diagram.
- **Apply** — Choose a verified recipient directory and identify who retains private material.
- **Review** — wrong recipient · key directory · reversed roles · supplier.

<a id="lesson-21"></a>

### 21 · Key exchange and Diffie–Hellman

**Does a shared session establish identity?**

`cs50cyber-exchange` · Concept · Data custody board · Requires [20](#lesson-20)

- **Try** — Read a connection diagram with separate identity and session indicators.
- **Guide** — Distinguish agreement on a secret from authentication.
- **Apply** — Select an authenticated channel for a remote meeting and identify the trust anchor.
- **Review** — unknown peer · session diagram · agreement myth · telehealth.

<a id="lesson-22"></a>

### 22 · Digital signatures

**What does a valid signature establish?**

`cs50cyber-signatures` · Concept · Data custody board · Requires [16](#lesson-16), [20](#lesson-20)

- **Try** — Compare publisher identity and file status badges.
- **Guide** — Separate integrity, authenticity and secrecy.
- **Apply** — Decide whether to distribute an update with a valid signature from an unexpected publisher.
- **Review** — expired trust · signer card · confidentiality claim · contract.

<a id="lesson-23"></a>

### 23 · Passkeys and WebAuthn

**What stays on the authenticator?**

`cs50cyber-webauthn` · Concept · Data custody board · Requires [12](#lesson-12), [22](#lesson-22)

- **Try** — Place registration and sign-in events in order.
- **Guide** — Follow an origin-bound challenge and signed response.
- **Apply** — Explain a new device login using the correct site, verifier and private-key holder.
- **Review** — synced device · challenge sequence · reusable response · staff portal.

<a id="lesson-24"></a>

### 24 · Encryption in transit and end to end

**Can the messaging provider read the content?**

`cs50cyber-transit` · Concept · Data custody board · Requires [19](#lesson-19), [20](#lesson-20)

- **Try** — Toggle delivery models on a message path.
- **Guide** — Identify endpoints, intermediaries and visible metadata.
- **Apply** — Select a channel for confidential notes and name one exposed detail.
- **Review** — cloud backup · path markers · provider assumption · legal aid.

<a id="lesson-25"></a>

### 25 · Deletion and secure disposal

**Which copies remain after emptying the bin?**

`cs50cyber-erase` · Concept · Data custody board · Requires [18](#lesson-18)

- **Try** — Remove a file icon from an inventory.
- **Guide** — Distinguish logical deletion, retention and media-specific sanitization.
- **Apply** — Make a disposal checklist covering local media, replicas and scheduled expiry.
- **Review** — legal hold · copy inventory · trash myth · leased device.

<a id="lesson-26"></a>

### 26 · Encryption at rest and full-disk encryption

**When does a stolen laptop expose files?**

`cs50cyber-disk` · Concept · Data custody board · Requires [19](#lesson-19), [25](#lesson-25)

- **Try** — Compare locked, powered-off and open sessions.
- **Guide** — Trace device access and separate recovery-key custody.
- **Apply** — Choose protection for a fleet and document one unlocked-session risk.
- **Review** — sleep mode · state diagram · open session · field tablet.

<a id="lesson-27"></a>

### 27 · Ransomware and recovery

**Is the most recent backup usable?**

`cs50cyber-ransom` · Concept · Data custody board · Requires [26](#lesson-26)

- **Try** — Inspect fictional backup health cards.
- **Guide** — Compare isolated copies, restore tests and recovery points.
- **Apply** — Choose a clean restore point and verify a sample record before reopening.
- **Review** — stale copy · restore log · sync equals backup · library.

<a id="lesson-28"></a>

### 28 · Quantum computing and migration planning

**Which records must stay confidential for decades?**

`cs50cyber-quantum` · Concept · Data custody board · Requires [20](#lesson-20), [21](#lesson-21)

- **Try** — Sort records by retention period.
- **Guide** — Compare data lifetimes with supplier support and migration schedules.
- **Apply** — Build a prioritized inventory for a long-lived archive with owners and review dates.
- **Review** — expired record · lifetime chart · instant obsolescence · city deeds.

<a id="lesson-29"></a>

### 29 · Case 1 · Missing laptop

**Which data might be exposed?**

`cs50cyber-vault` · Investigate · Incident inbox + Data custody board · Requires [24](#lesson-24), [26](#lesson-26)

- **Try** — Open a lost-device report.
- **Guide** — Combine power state, disk policy, synced copies and held keys.
- **Apply** — Produce an exposure table separating protected, accessible and unknown records.
- **Review** — uncertain state · inventory · blanket assurance · loan device.

<a id="lesson-30"></a>

### 30 · Case 1 · Archive recovery

**Can the city recover a trustworthy copy?**

`cs50cyber-recovery` · Decide · Incident inbox + Data custody board · Requires [29](#lesson-29), [22](#lesson-22), [27](#lesson-27)

- **Try** — Compare two restore reports.
- **Guide** — Check custody, trusted provenance and retention.
- **Apply** — Select a restore candidate and document a failed check that would stop release.
- **Review** — missing signature · backup history · latest wins · clinic.

<a id="area-2"></a>

## Week 2 · Securing Systems · Network Operations Center

[Official outline](https://cs50.harvard.edu/cybersecurity/weeks/2/) · [Notes](https://cs50.harvard.edu/cybersecurity/notes/2/) · [Assignment 2](https://cs50.harvard.edu/cybersecurity/assignments/2/) → [47](#lesson-47) and [48](#lesson-48) · Transit outage

Lesson | Official outline topics
--- | ---
[31](#lesson-31) | Encryption · Wi-Fi · Wi-Fi Protected Access
[32](#lesson-32) | HTTP · Machine-in-the-Middle Attacks · Packet Sniffing
[33](#lesson-33) | Cookies · Session Hijacking
[34](#lesson-34) | HTTPS · TLS
[35](#lesson-35) | Certificate · X.509 · Certificate Authority (CA)
[36](#lesson-36) | SSL Stripping · HSTS
[37](#lesson-37) | VPN
[38](#lesson-38) | SSH
[39](#lesson-39) | Port · IP Address
[40](#lesson-40) | Port Scanning · Penetration Testing · Ethical Hacking
[41](#lesson-41) | Firewall
[42](#lesson-42) | Deep Packet Inspection · Proxy
[43](#lesson-43) | Malware · Virus · Worm
[44](#lesson-44) | Botnet · Denial-of-Service Attack (DoS) · Distributed Denial-of-Service Attack (DDoS)
[45](#lesson-45) | Antivirus
[46](#lesson-46) | Automatic Updates · Zero-Day Attacks

<a id="lesson-31"></a>

### 31 · Wi-Fi and WPA

**Where does wireless protection stop?**

`cs50cyber-wifi` · Concept · Network simulator · Requires [24](#lesson-24)

- **Try** — Trace a tablet to an access point.
- **Guide** — Distinguish link encryption from protection across the internet.
- **Apply** — Choose a staff network policy and identify the next unprotected boundary.
- **Review** — guest access · link diagram · WPA covers all · café.

<a id="lesson-32"></a>

### 32 · HTTP and packet visibility

**What can an observer see?**

`cs50cyber-http` · Concept · Network simulator · Requires [31](#lesson-31), [10](#lesson-10)

- **Try** — Read a pre-rendered fictional request.
- **Guide** — Identify packet sniffing and intermediary risks using redacted field labels.
- **Apply** — Mark sensitive fields on a new HTTP diagram and recommend a protected channel.
- **Review** — public page · visibility table · hidden form · booking.

<a id="lesson-33"></a>

### 33 · Cookies and session hijacking

**Why can a session outlive sign-in?**

`cs50cyber-session` · Concept · Network simulator · Requires [32](#lesson-32), [02](#lesson-02)

- **Try** — Follow an expiry clock on a mock session.
- **Guide** — Connect session credentials to permissions and revocation.
- **Apply** — Choose a response for a lost signed-in device and verify the old session ended.
- **Review** — expired cookie · session ledger · local logout · borrowed tablet.

<a id="lesson-34"></a>

### 34 · HTTPS and TLS

**What does an encrypted connection protect?**

`cs50cyber-tls` · Concept · Network simulator · Requires [32](#lesson-32)

- **Try** — Compare mock HTTP and HTTPS views.
- **Guide** — Trace integrity, confidentiality and server identity boundaries.
- **Apply** — Explain what a protected connection changes for an untrustworthy shop.
- **Review** — wrong domain · channel states · trusted content myth · donation site.

<a id="lesson-35"></a>

### 35 · X.509 certificates and trust

**Why did the browser stop?**

`cs50cyber-cert` · Concept · Network simulator · Requires [34](#lesson-34)

- **Try** — Inspect synthetic issuer, hostname and date cards.
- **Guide** — Follow a certificate authority chain to a trusted root.
- **Apply** — Classify a certificate warning and select a safe handoff to the service owner.
- **Review** — clock error · trust chain · ignore warning · school site.

<a id="lesson-36"></a>

### 36 · HSTS and downgrade risk

**What happens before a secure connection starts?**

`cs50cyber-strict` · Concept · Network simulator · Requires [35](#lesson-35)

- **Try** — Replay a recorded navigation with and without a remembered policy.
- **Guide** — Explain SSL stripping risk and the scope of strict transport rules.
- **Apply** — Choose a rollout checklist including the first visit and affected subdomains.
- **Review** — new browser · navigation trace · redirect assumption · shop.

<a id="lesson-37"></a>

### 37 · VPN trust boundaries

**Which observer changes when a tunnel opens?**

`cs50cyber-vpn` · Concept · Network simulator · Requires [34](#lesson-34)

- **Try** — Move a route through a VPN gateway.
- **Guide** — Distinguish tunnel endpoints, provider visibility and HTTPS.
- **Apply** — Compare two paths for a remote office and name a remaining trust dependency.
- **Review** — split tunnel · route diagram · anonymity myth · airport.

<a id="lesson-38"></a>

### 38 · SSH and host identity

**Should a changed host identity be accepted?**

`cs50cyber-ssh` · Concept · Network simulator · Requires [35](#lesson-35)

- **Try** — Compare a saved identity with a maintenance notice.
- **Guide** — Separate server verification from user authentication.
- **Apply** — Pause a remote administration request until a known owner confirms the change.
- **Review** — planned rebuild · identity log · blind approval · lab host.

<a id="lesson-39"></a>

### 39 · IP addresses and ports

**Which service is intended for visitors?**

`cs50cyber-ports` · Concept · Network simulator · Requires [32](#lesson-32)

- **Try** — Match a fictional address and service directory.
- **Guide** — Separate host addressing from service endpoints.
- **Apply** — Label public and internal services on an approved inventory and justify one restriction.
- **Review** — shared address · service map · port equals identity · branch.

<a id="lesson-40"></a>

### 40 · Port scanning, penetration testing and ethics

**What did the owner actually authorize?**

`cs50cyber-scope` · Concept · Network simulator · Requires [39](#lesson-39)

- **Try** — Read a fictional assessment letter.
- **Guide** — Distinguish service inventories, scanning reports and a scoped ethical assessment.
- **Apply** — Reject an out-of-scope request and draft a clarification with owner and time limits.
- **Review** — expired consent · scope grid · implied permission · contractor.

<a id="lesson-41"></a>

### 41 · Firewalls and least privilege

**Which connections support the service?**

`cs50cyber-firewall` · Concept · Network simulator · Requires [39](#lesson-39)

- **Try** — Toggle rules on a paper network.
- **Guide** — Compare intended flows with allowed directions and default policy.
- **Apply** — Choose a rule set that permits bookings and keeps staff-only records private.
- **Review** — return traffic · flow matrix · overbroad allow · library.

<a id="lesson-42"></a>

### 42 · Proxies and deep packet inspection

**What information does a gateway need?**

`cs50cyber-proxy` · Concept · Network simulator · Requires [41](#lesson-41)

- **Try** — Compare two simulated gateway dashboards.
- **Guide** — Distinguish forwarding, content inspection and privacy costs.
- **Apply** — Choose the least intrusive monitoring policy that satisfies a stated need.
- **Review** — encrypted stream · metadata table · collect everything · school.

<a id="lesson-43"></a>

### 43 · Malware, viruses and worms

**How do the incident descriptions differ?**

`cs50cyber-malware` · Concept · Network simulator · Requires [08](#lesson-08)

- **Try** — Group fictional incident reports.
- **Guide** — Separate host-dependent infection from self-propagation at a conceptual level.
- **Apply** — Classify a report with incomplete evidence and choose a containment owner.
- **Review** — unknown cause · event timeline · all malware alike · lab.

<a id="lesson-44"></a>

### 44 · Botnets, DoS and DDoS

**Is a traffic spike enough to identify an attack?**

`cs50cyber-availability` · Concept · Network simulator · Requires [43](#lesson-43)

- **Try** — Compare service load and event schedules.
- **Guide** — Separate single-source disruption, distributed demand and possible botnet involvement.
- **Apply** — Prepare an availability response with provider escalation and a legitimate-traffic check.
- **Review** — ticket sale · capacity chart · attribution leap · news site.

<a id="lesson-45"></a>

### 45 · Antivirus and endpoint alerts

**Does a clean result settle the case?**

`cs50cyber-antivirus` · Concept · Network simulator · Requires [43](#lesson-43)

- **Try** — Compare alert confidence and file provenance.
- **Guide** — Weigh false positives, missed detections and independent evidence.
- **Apply** — Choose quarantine or review for a new alert and record the evidence needed to release it.
- **Review** — trusted publisher · scan status · clean equals safe · design office.

<a id="lesson-46"></a>

### 46 · Automatic updates and zero-day risk

**What if an update is unavailable?**

`cs50cyber-patches` · Concept · Network simulator · Requires [45](#lesson-45)

- **Try** — Sort a fleet by support and exposure.
- **Guide** — Compare staged updates, rollback and temporary safeguards.
- **Apply** — Schedule a patch rollout with a fallback for a device awaiting vendor guidance.
- **Review** — unsupported OS · fleet chart · no patch means no action · hospital.

<a id="lesson-47"></a>

### 47 · Case 2 · Transit outage

**Which services are affected?**

`cs50cyber-outage` · Investigate · Incident inbox + Network simulator · Requires [41](#lesson-41), [44](#lesson-44), [46](#lesson-46)

- **Try** — Read synthetic uptime and gateway cards.
- **Guide** — Compare a planned change, demand surge and endpoint alert.
- **Apply** — Build a timeline and rank two plausible causes with one discriminating observation.
- **Review** — missing sample · dependency map · early attribution · school.

<a id="lesson-48"></a>

### 48 · Case 2 · Reopen the network

**When can ticket sales resume?**

`cs50cyber-reopen` · Decide · Incident inbox + Network simulator · Requires [47](#lesson-47), [33](#lesson-33), [36](#lesson-36)

- **Try** — Select a limited recovery group.
- **Guide** — Compare visitor access with internal isolation and health signals.
- **Apply** — Approve or delay reopening from a new health report and state a rollback trigger.
- **Review** — partial recovery · health graph · homepage alone · stadium.

<a id="area-3"></a>

## Week 3 · Securing Software · Secure Software Studio

[Official outline](https://cs50.harvard.edu/cybersecurity/weeks/3/) · [Notes](https://cs50.harvard.edu/cybersecurity/notes/3/) · [Assignment 3](https://cs50.harvard.edu/cybersecurity/assignments/3/) → [65](#lesson-65) and [66](#lesson-66) · Booking release

Lesson | Official outline topics
--- | ---
[49](#lesson-49) | Phishing · Code Injection
[50](#lesson-50) | Cross-Site Scripting (XSS): Reflected; Stored
[51](#lesson-51) | Cross-Site Scripting (XSS): Reflected; Stored
[52](#lesson-52) | Character Escapes
[53](#lesson-53) | SQL Injection · Prepared Statements
[54](#lesson-54) | Command Injection · system · eval
[55](#lesson-55) | Developer Tools · Client-Side Validation · Server-Side Validation
[56](#lesson-56) | Cross-Site Request Forgery (CSRF) · GET · POST
[57](#lesson-57) | Arbitrary Code Execution (ACE) · Remote Code Execution (RCE)
[58](#lesson-58) | Buffer Overflow · Stack Overflow
[59](#lesson-59) | Cracking · Reverse Engineering · Malware Analysis
[60](#lesson-60) | Open-Source Software · Closed-Source Software
[61](#lesson-61) | App Stores · Package Managers · Operating Systems
[62](#lesson-62) | Open Worldwide Application Security Project (OWASP) · Bug Bounty
[63](#lesson-63) | Common Vulnerabilities and Exposures (CVE) · Common Vulnerability Scoring System (CVSS)
[64](#lesson-64) | Exploit Prediction Scoring System (EPSS) · Known Exploited Vulnerabilities Catalog (KEV)

<a id="lesson-49"></a>

### 49 · Phishing and code injection

**When does user content become a software concern?**

`cs50cyber-boundaries` · Concept · Release review desk · Requires [09](#lesson-09)

- **Try** — Compare a deceptive message with an unsafe rendering report.
- **Guide** — Separate social persuasion from software interpreting data as instructions.
- **Apply** — Assign each report to an owner and select the correct defensive control.
- **Review** — plain text · trust boundary · training alone · noticeboard.

<a id="lesson-50"></a>

### 50 · Reflected cross-site scripting

**Where did the displayed text originate?**

`cs50cyber-reflected` · Concept · Release review desk · Requires [49](#lesson-49)

- **Try** — Follow a labelled search term into one response.
- **Guide** — Identify the immediate reflection and untrusted output context.
- **Apply** — Choose safe text rendering for a new search preview and specify the visible result.
- **Review** — empty input · response map · trust URL · translation tool.

<a id="lesson-51"></a>

### 51 · Stored cross-site scripting

**Can yesterday’s text affect today’s reader?**

`cs50cyber-stored` · Concept · Release review desk · Requires [50](#lesson-50)

- **Try** — Replay a harmless comment across two accounts.
- **Guide** — Trace storage and later display across separate views.
- **Apply** — List all views requiring safe rendering and test a second reader with benign punctuation.
- **Review** — moderated text · storage path · trust database · review site.

<a id="lesson-52"></a>

### 52 · Character escapes and HTTP response headers

**Which component decides how a document is interpreted?**

`cs50cyber-escaping` · Concept · Release review desk · Requires [50](#lesson-50), [51](#lesson-51)

- **Try** — Switch a mock preview between text and markup.
- **Guide** — Compare contextual output encoding, content type and browser policy headers.
- **Apply** — Select safe rendering and a supporting header for a new plain-text attachment.
- **Review** — ampersand · header card · one escape everywhere · receipt.

<a id="lesson-53"></a>

### 53 · SQL injection and prepared statements

**How should a database receive a name with punctuation?**

`cs50cyber-queries` · Concept · Release review desk · Requires [49](#lesson-49)

- **Try** — Compare query templates and separate value slots.
- **Guide** — Distinguish SQL structure from bound data.
- **Apply** — Choose a parameterized lookup that preserves an apostrophe and keeps the template fixed.
- **Review** — empty name · binding map · manual quoting · library.

<a id="lesson-54"></a>

### 54 · Command injection and dynamic evaluation

**Does this feature need to execute instructions?**

`cs50cyber-commands` · Concept · Release review desk · Requires [49](#lesson-49)

- **Try** — Sort task descriptions by required capability.
- **Guide** — Recognize risks associated with system and eval and compare constrained APIs.
- **Apply** — Replace a proposed shell-based file operation with a dedicated library action and limited permissions.
- **Review** — spaces in name · capability chart · validation alone · export tool.

<a id="lesson-55"></a>

### 55 · Developer tools and validation

**Can the server rely on the form?**

`cs50cyber-validation` · Concept · Release review desk · Requires [49](#lesson-49)

- **Try** — Compare two recorded client states in a mock inspector.
- **Guide** — Separate client-side guidance from server-side validation and authorization.
- **Apply** — Define server checks for a booking limit and an unauthorized refund.
- **Review** — missing field · request summary · disabled button · shop.

<a id="lesson-56"></a>

### 56 · GET, POST and cross-site request forgery

**What proves a user intended a change?**

`cs50cyber-requests` · Concept · Release review desk · Requires [33](#lesson-33), [55](#lesson-55)

- **Try** — Sort read and change requests in a mock browser.
- **Guide** — Explain ambient cookies, CSRF tokens and why POST alone is insufficient.
- **Apply** — Specify a protected update flow and the expected outcome when intent evidence is missing.
- **Review** — expired token · request sequence · GET changes state · profile.

<a id="lesson-57"></a>

### 57 · Arbitrary and remote code execution

**Why does a component boundary matter?**

`cs50cyber-execution` · Concept · Release review desk · Requires [54](#lesson-54)

- **Try** — Read two fictional vendor impact statements.
- **Guide** — Compare ACE with RCE and identify the service’s permissions.
- **Apply** — Prioritize containment for a service with excessive access and name one permission to remove.
- **Review** — local only · privilege map · remote equals admin · print queue.

<a id="lesson-58"></a>

### 58 · Buffer and stack overflows

**Which resource ran out of space?**

`cs50cyber-memory` · Concept · Release review desk · Requires [57](#lesson-57)

- **Try** — Compare fixed-size storage and call-stack diagrams.
- **Guide** — Separate out-of-bounds writes from excessive call depth and discuss overlapping terminology.
- **Apply** — Match two failure reports with bounds checks, depth limits or memory-safe components.
- **Review** — exact fit · stack diagram · all crashes identical · importer.

<a id="lesson-59"></a>

### 59 · Reverse engineering, cracking and malware analysis

**Which activity has a legitimate defensive purpose?**

`cs50cyber-analysis` · Concept · Release review desk · Requires [57](#lesson-57)

- **Try** — Classify high-level analyst requests.
- **Guide** — Distinguish authorized product review, malware reporting and unauthorized bypass.
- **Apply** — Write a safe escalation note for an unknown package with evidence and scope limits.
- **Review** — unclear licence · request log · permission assumption · device vendor.

<a id="lesson-60"></a>

### 60 · Open-source and closed-source software

**Does source visibility guarantee review?**

`cs50cyber-source` · Concept · Release review desk · Requires [46](#lesson-46)

- **Try** — Compare fictional maintenance histories.
- **Guide** — Weigh transparency, independent audits and vendor support.
- **Apply** — Choose a supported component using two evidence points and one caveat.
- **Review** — abandoned release · maintenance table · published equals safe · nonprofit.

<a id="lesson-61"></a>

### 61 · App stores, package managers and operating systems

**Who delivers fixes to this device?**

`cs50cyber-supply` · Concept · Release review desk · Requires [60](#lesson-60)

- **Try** — Trace an app update through a supplier chain.
- **Guide** — Compare source provenance, OS permissions and dependency support.
- **Apply** — Select an approved installation source and identify an unmaintained dependency.
- **Review** — withdrawn package · dependency tree · store guarantees safety · school fleet.

<a id="lesson-62"></a>

### 62 · OWASP and bug bounties

**Where should a reported defect go?**

`cs50cyber-disclosure` · Concept · Release review desk · Requires [49](#lesson-49), [40](#lesson-40)

- **Try** — Read a fictional disclosure policy.
- **Guide** — Connect OWASP guidance with reporting channels and explicit program scope.
- **Apply** — Route an existing report privately with minimum evidence and a request for acknowledgment.
- **Review** — no bounty · scope table · public disclosure first · vendor.

<a id="lesson-63"></a>

### 63 · CVE and CVSS

**Does an identifier say how urgent a fix is?**

`cs50cyber-severity` · Concept · Release review desk · Requires [62](#lesson-62), [61](#lesson-61)

- **Try** — Match advisory identifiers to affected product versions.
- **Guide** — Separate a vulnerability record from technical severity.
- **Apply** — Deduplicate three notices and explain whether the city actually uses an affected version.
- **Review** — unaffected version · advisory table · ID equals score · kiosk.

<a id="lesson-64"></a>

### 64 · EPSS and KEV

**Which update deserves the first maintenance window?**

`cs50cyber-priority` · Concept · Release review desk · Requires [63](#lesson-63)

- **Try** — Compare dated risk cards.
- **Guide** — Distinguish predicted exploitation likelihood, known exploitation, severity and local exposure.
- **Apply** — Order a patch queue and defend one exception using asset importance and compensating controls.
- **Review** — missing estimate · risk matrix · absence means safe · clinic.

<a id="lesson-65"></a>

### 65 · Case 3 · Booking release review

**Can the release candidate protect bookings?**

`cs50cyber-review` · Investigate · Incident inbox + Release review desk · Requires [52](#lesson-52), [53](#lesson-53), [56](#lesson-56), [64](#lesson-64)

- **Try** — Open fictional acceptance-test results.
- **Guide** — Map failed checks to rendering, permissions and request intent.
- **Apply** — File a release decision with two blocking findings and evidence needed for approval.
- **Review** — partial tests · release board · client checks alone · permit portal.

<a id="lesson-66"></a>

### 66 · Case 3 · Verify the fix

**What evidence would change your decision?**

`cs50cyber-retest` · Decide · Incident inbox + Release review desk · Requires [65](#lesson-65), [64](#lesson-64)

- **Try** — Compare a revised release against the original review.
- **Guide** — Check benign edge cases, access boundaries and supplier notices.
- **Apply** — Accept or reject a changed build with a regression check and rollback owner.
- **Review** — new advisory · comparison grid · green badge alone · ticket shop.

<a id="area-4"></a>

## Week 4 · Preserving Privacy · Privacy Observatory

[Official outline](https://cs50.harvard.edu/cybersecurity/weeks/4/) · [Notes](https://cs50.harvard.edu/cybersecurity/notes/4/) · [Assignment 4](https://cs50.harvard.edu/cybersecurity/assignments/4/) → [77](#lesson-77) and [78](#lesson-78) · City guide

Lesson | Official outline topics
--- | ---
[67](#lesson-67) | Web Browsing History · Logs
[68](#lesson-68) | HTTP Headers
[69](#lesson-69) | Fingerprinting
[70](#lesson-70) | Session Cookies · Tracking Cookies
[71](#lesson-71) | Tracking Parameters · Third-Party Cookies
[72](#lesson-72) | Private Browsing · Supercookies
[73](#lesson-73) | DNS · DNS over HTTPS (DoH) · DNS over TLS (DoT)
[74](#lesson-74) | Virtual Private Network (VPN) · Tor
[75](#lesson-75) | Permissions · Location-Based Services
[76](#lesson-76) | Additional synthesis · privacy by design

<a id="lesson-67"></a>

### 67 · Browsing history and logs

**Who still knows about a visit?**

`cs50cyber-history` · Concept · Privacy inspector · Requires [32](#lesson-32)

- **Try** — Clear a fictional browser history.
- **Guide** — Separate device records, network observations and server logs.
- **Apply** — Build a retention map for a second visit and specify which records the visitor controls.
- **Review** — shared device · log timeline · local deletion · library.

<a id="lesson-68"></a>

### 68 · HTTP request headers

**What travels with a page request?**

`cs50cyber-headers` · Concept · Privacy inspector · Requires [67](#lesson-67)

- **Try** — Reveal simulated User-Agent and Referer fields.
- **Guide** — Compare origin-only, full and omitted referrer information.
- **Apply** — Choose a referrer policy for a sensitive service and predict what a linked site receives.
- **Review** — direct visit · header table · hidden path myth · school.

<a id="lesson-69"></a>

### 69 · Browser fingerprinting

**Can ordinary settings distinguish a visitor?**

`cs50cyber-fingerprint` · Concept · Privacy inspector · Requires [68](#lesson-68)

- **Try** — Group fictional devices by shared attributes.
- **Guide** — Observe how combinations narrow groups without collecting real device values.
- **Apply** — Explain two similar profiles and why uniqueness in a sample cannot prove identity.
- **Review** — matching twins · group sizes · certain attribution · computer lab.

<a id="lesson-70"></a>

### 70 · Session and tracking cookies

**Which storage supports the basket?**

`cs50cyber-cookies` · Concept · Privacy inspector · Requires [33](#lesson-33), [67](#lesson-67)

- **Try** — Follow fictional Set-Cookie and return events.
- **Guide** — Separate purpose, scope and lifetime of session and tracking identifiers.
- **Apply** — Keep a shopping basket usable while removing unnecessary tracking and define a check.
- **Review** — expired session · cookie table · all cookies alike · library loan.

<a id="lesson-71"></a>

### 71 · Tracking parameters and third-party cookies

**What still links two visits after a cookie is blocked?**

`cs50cyber-tracking` · Concept · Privacy inspector · Requires [70](#lesson-70)

- **Try** — Trace a tagged link and an embedded third-party request.
- **Guide** — Compare URL identifiers with cross-site storage.
- **Apply** — Choose a clean share link that retains the destination and explain one remaining disclosure.
- **Review** — necessary parameter · request chain · blocking solves all · event invite.

<a id="lesson-72"></a>

### 72 · Private browsing and supercookies

**What disappears when a private window closes?**

`cs50cyber-private` · Concept · Privacy inspector · Requires [69](#lesson-69), [71](#lesson-71)

- **Try** — Compare before and after storage cards.
- **Guide** — Distinguish local isolation from persistent identifiers and external records.
- **Apply** — Correct a privacy claim for a shared computer and give one residual risk.
- **Review** — saved download · storage timeline · invisible online · school kiosk.

<a id="lesson-73"></a>

### 73 · DNS, DoH and DoT

**Who sees a name lookup?**

`cs50cyber-dns` · Concept · Privacy inspector · Requires [32](#lesson-32)

- **Try** — Move a fictional lookup between resolver paths.
- **Guide** — Compare ordinary DNS, DNS over HTTPS and DNS over TLS at the observer level.
- **Apply** — Label who still learns the requested name after changing resolver settings.
- **Review** — cached lookup · resolver map · hidden from resolver · home network.

<a id="lesson-74"></a>

### 74 · VPN and Tor privacy

**Where does trust move with a different route?**

`cs50cyber-routes` · Concept · Privacy inspector · Requires [37](#lesson-37), [73](#lesson-73)

- **Try** — Switch a sample connection between direct, VPN and Tor views.
- **Guide** — Trace observer roles and account identity independently of routing.
- **Apply** — Choose a route for a stated privacy goal and explain why signing in changes the result.
- **Review** — logged-in user · visibility matrix · perfect anonymity · public Wi-Fi.

<a id="lesson-75"></a>

### 75 · Permissions and location-based services

**Does the weather widget need continuous access?**

`cs50cyber-permissions` · Concept · Privacy inspector · Requires [67](#lesson-67)

- **Try** — Compare coarse, precise and manual location options.
- **Guide** — Relate permission duration to purpose and consent.
- **Apply** — Set minimum permissions for a transit reminder and provide a denial fallback.
- **Review** — permission revoked · permission log · always allow · local news.

<a id="lesson-76"></a>

### 76 · Privacy across a data lifecycle

**What should the service stop collecting?**

`cs50cyber-consent` · Concept · Privacy inspector · Requires [71](#lesson-71), [75](#lesson-75)

- **Try** — Remove fields from a mock analytics summary.
- **Guide** — Combine purpose, consent, retention and deletion into one inventory.
- **Apply** — Redesign an attendance report with aggregate counts and a justified retention period.
- **Review** — small group · data flow · consent forever · community centre.

<a id="lesson-77"></a>

### 77 · Case 4 · The city guide

**Which parties learn about a visitor?**

`cs50cyber-footprint` · Investigate · Incident inbox + Privacy inspector · Requires [68](#lesson-68), [69](#lesson-69), [72](#lesson-72), [74](#lesson-74), [76](#lesson-76)

- **Try** — Read synthetic page, redirect and location records.
- **Guide** — Join evidence across headers, trackers and permission prompts.
- **Apply** — Build a disclosure map with recipients, purposes and one unknown downstream use.
- **Review** — no cookies · recipient list · first party only · museum.

<a id="lesson-78"></a>

### 78 · Case 4 · Private by default

**Can visitors plan a route without being tracked?**

`cs50cyber-redesign` · Decide · Incident inbox + Privacy inspector · Requires [77](#lesson-77), [75](#lesson-75)

- **Try** — Disable optional collection in a mock guide.
- **Guide** — Compare functionality and disclosure before and after each change.
- **Apply** — Demonstrate a usable itinerary after permission denial and write a plain-language notice.
- **Review** — no consent · change report · broken fallback · park guide.

<a id="area-5"></a>

## Final project · Incident Investigation Bureau

[Official final project instructions](https://cs50.harvard.edu/cybersecurity/project/) · Check the current rules before choosing a case and again before submission.

- **Eligibility.** Choose a publicly documented real incident or disclosed issue tied to a course topic. Harvard announces a change for submissions on or after **1 January 2027**. The incident must then be less than 12 months old and have an associated CVE. The earlier brief uses a 24-month window and requests the CVE when available. Check when the incident occurred, independently of when the article appeared. Default the planned workshop to the newer requirements.
- **Presentation.** Prepare a strictly 7–10 minute English video or screencast for a technically informed audience. Include spoken narration, which may use an automated voice. Appearing on camera is optional. Explain the failure and relevant technology and finish with recommendations.
- **Opening.** Say and display on slide one the presenter’s name, edX and GitHub usernames, recording date, incident month and year, and applicable CVE. Location is optional. Explain aloud why this topic was chosen and how it connects to the course. The Hub uses placeholders for personal identifiers.
- **Handoff.** Harvard requires an unlisted YouTube video in regular video format. Check the one-month recording and upload window relative to the project form. Submit through the official project page. The Hub exports a local outline and self-review checklist only.

A possible eight-minute rehearsal allocates one minute to the opening, one to the timeline, three to the technology, one to impact and two to recommendations. The proposed second source, peer feedback and rehearsal are Hub learning aids.


<a id="lesson-79"></a>

### 79 · Select an eligible incident

**Does the incident meet the current brief?**

`cs50cyber-topic` · Project · Report builder · Requires [14](#lesson-14), [30](#lesson-30), [48](#lesson-48), [66](#lesson-66), [78](#lesson-78)

- **Try** — Sort dated fictional candidate summaries.
- **Guide** — Check occurrence date, submission date, course connection and associated CVE against the official rules.
- **Apply** — Nominate a documented incident with a public source, eligible date, applicable identifier and reason for choosing it.
- **Review** — cutoff date · eligibility grid · publication date · alternate topic.

<a id="lesson-80"></a>

### 80 · Corroborate the public record

**Which claims can an audience verify?**

`cs50cyber-evidence` · Project · Report builder · Requires [79](#lesson-79)

- **Try** — Compare a news report and a vendor notice.
- **Guide** — Separate reported facts, disputed accounts, inference and unknowns.
- **Apply** — Build a cited chronology with a primary source and a second account and flag a limitation.
- **Review** — revised advisory · source dates · rumour as fact · new source.

<a id="lesson-81"></a>

### 81 · Explain the failure

**Which protection was expected to work?**

`cs50cyber-mechanism` · Project · Report builder · Requires [80](#lesson-80)

- **Try** — Place a failed control on a fictional service diagram.
- **Guide** — Connect intended behaviour, documented failure and observed consequence without reproducing an attack.
- **Apply** — Draw a labelled diagram and explain the technology and specific failure in your own words.
- **Review** — unknown cause · control diagram · jargon alone · peer question.

<a id="lesson-82"></a>

### 82 · Assess impact and recommend safeguards

**What would reduce the same harm elsewhere?**

`cs50cyber-impact` · Project · Report builder · Requires [81](#lesson-81)

- **Try** — Rank affected groups on a case board.
- **Guide** — Separate observed effects from plausible risks and match each to controls.
- **Apply** — Recommend prevention and recovery measures with an owner, trade-off and verification method.
- **Review** — uncertain scale · impact table · generic advice · smaller organization.

<a id="lesson-83"></a>

### 83 · Plan the technical presentation

**Can an informed viewer follow the explanation?**

`cs50cyber-storyboard` · Project · Report builder · Requires [80](#lesson-80), [82](#lesson-82)

- **Try** — Arrange opening, incident, technology, evidence and recommendations cards.
- **Guide** — Budget a narrated 7–10 minutes in English with a compliant opening and closing.
- **Apply** — Prepare a timed storyboard with citations and placeholder identity fields and rehearse the opening.
- **Review** — missing date · timing chart · read slides only · shorter rehearsal.

<a id="lesson-84"></a>

### 84 · Rehearse and review the final report

**Would this briefing stand up to questions?**

`cs50cyber-briefing` · Project · Report builder · Requires [83](#lesson-83)

- **Try** — Review a fictional recording checklist.
- **Guide** — Check narration, timing, required disclosures, recommendation quality and permitted sharing.
- **Apply** — Deliver a private rehearsal, obtain feedback, correct one weakness and export the final checklist.
- **Review** — over time · review notes · no voiceover · follow-up question.

## Implementation handoff

Use the [shared course guide](../COURSES.md) and [lab builder](../../src/curriculum/lab.ts) when implementation begins. Proposed course ID `cs50cyber`, opening lesson `cs50cyber-risk`, tool `sandbox`. Start in draft. The register extends the [AI Lab register](cs50ai.csv) with an instrument, official topic tags and a weekly URL. Each lesson and concept share an ID. Use version 1 and the existing seven trial keys from `try` through `review-4`. Resolve dependencies by ID. Preserve identifiers across content edits.

### Security Sandbox

- **Security dashboard.** Show fictional service availability, confidentiality, integrity and access separately. A learner can inspect uncertainty and cost. Avoid a single score that rewards denying every request.
- **Incident inbox.** Open a dated packet of reports, user needs and policy constraints. Keep original records immutable. A second packet changes one relevant fact for the decision lesson.
- **Network simulator and privacy inspector.** Use small predefined graphs, event timelines and equivalent tables. Show observer, data class, purpose and retention. Keep all scenarios local with synthetic identifiers. Provide keyboard controls, undo, replay, reset and reduced motion.
- **Evidence notebook.** Save the scenario ID and version, chosen evidence, decision, uncertainty and reflection by stable lesson ID. Keep case drafts separate from progress. Support returning after a reload, guest backup and restore, selective clearing and export. Validate size and fields using the shared draft limits.
- **Report builder.** Organize public citations, a chronology, an accessible diagram description, recommended actions and a timing checklist. Export locally as Markdown. Store no credentials, actual identifiers for the presenter, recordings or private incident files. Leave personal slide details to the learner’s own editor.
- **Boundaries.** Use prewritten fictional observations and defensive policy choices. No system probing, live traffic, credential collection or attack execution. Teach the roles of established cryptographic protections through trust and custody diagrams. The real-world project relies on published evidence only.

### Worked example · 48 · Return to service

A health card shows a responsive ticket page, a failed checkout and no evidence yet that staff records remain isolated. Ask whether the service should fully reopen. Guide the learner to distinguish page availability from transaction success and access control. In the independent case, checkout succeeds and the isolation check passes, but refund processing remains offline.

Accept a limited reopening with refunds explicitly disabled, a named monitoring owner and a rollback trigger if policy permits partial service. Also accept a delay if the supplied accessibility or refund obligation requires full service. Reject unrestricted reopening based on a green homepage alone. On retry, vary which service is mandatory. Three hints point to the missing signal, compare two evidence cards and finally show a reasoned decision for a different outage.

### Assessment and release checks

| Evidence | What can be checked in the browser | What needs judgment |
| --- | --- | --- |
| Scenario | Outcome, selected evidence, boundary condition and alternative valid states | Quality of a free-text rationale |
| Investigation | Two linked lesson IDs, supported findings, constraints, changed case and recovery check | Proportionality, unresolved uncertainty and clarity |
| Project | Required fields, source links, dates, identifier format and rehearsal duration | Source reliability, actual eligibility, technical accuracy, delivery and official acceptance |

A completed pair records practice. Keep independent review status separate. For each case, ask whether the evidence supports the claim, the decision meets user needs, a residual risk is explained and a follow-up check is specified. Report missing evidence with a concrete revision prompt.

Before release, compare the lesson register against refreshed official outlines, notes and authorized assignment objectives. Exercise wrong, correct, alternate, partial and revealed answers. Verify keyboard use, narrow-screen reflow, text alternatives, interrupted work, no unintended requests, backup compatibility and export privacy. Test both full guest paths and all 168 individual desktop and phone journeys. Run registration proof and repository verification. The current five-course baseline is 436 lessons and 3,120 activities. The proposed addition would bring it to **520 lessons and 3,708 activities**. Keep status planned until implementation and technical testing. Record independent learner observations separately.
