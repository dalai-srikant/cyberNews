export const categories = ['All', 'Threats', 'Vulnerabilities', 'Breaches', 'Research', 'Policy']

export const articles = [
  {
    id: 1,
    title: 'Critical Zero-Day in Apache Log4Shell 2.0 Puts 3 Million Servers at Risk',
    slug: 'critical-zero-day-apache-log4shell-2',
    excerpt: 'Security researchers have discovered a critical remote code execution vulnerability in Apache Log4Shell 2.0, affecting millions of enterprise servers worldwide. Proof-of-concept exploits are already circulating on underground forums.',
    content: `Security researchers at CyberWatch Labs have uncovered a devastating zero-day vulnerability in Apache Log4Shell 2.0 that could allow attackers to execute arbitrary code on vulnerable systems with no authentication required.

The vulnerability, tracked as CVE-2024-44228, received a CVSS score of 10.0—the highest possible severity rating. Affected systems include enterprise Java applications, cloud services, and distributed computing platforms.

**Technical Details**

The flaw exists in the JNDI lookup feature of Log4Shell's message formatting engine. An attacker can craft a malicious log message that triggers a remote class load, leading to full system compromise. The attack requires no special privileges and can be triggered through any logged user input—including HTTP headers, form fields, and API parameters.

**Scope of Impact**

Initial scanning by Shodan researchers identified over 3.2 million publicly accessible servers running vulnerable versions. Major cloud providers including AWS, Azure, and GCP have confirmed that some managed services were affected, though patches were deployed within hours of disclosure.

**Mitigation**

Apache has released version 2.17.1 which addresses this vulnerability. Organizations should immediately upgrade all Log4Shell instances and scan logs for exploitation attempts using the following indicators:
- Look for \`\${jndi:\` in application logs
- Block outbound LDAP/RMI traffic at the network perimeter
- Enable WAF rules to filter malicious payloads

The security community is urging all organizations to treat this with the utmost urgency, comparing its potential impact to the original Log4Shell vulnerability from 2021.`,
    category: 'Vulnerabilities',
    severity: 'critical',
    author: 'Marcus Chen',
    authorRole: 'Senior Threat Analyst',
    date: '2024-01-15T08:30:00Z',
    readTime: 6,
    tags: ['log4shell', 'zero-day', 'apache', 'rce', 'critical'],
    featured: true,
    imageUrl: null,
    views: 48291,
  },
  {
    id: 2,
    title: 'LockBit 4.0 Ransomware Deploys AI-Enhanced Targeting Against Financial Sector',
    slug: 'lockbit-4-ransomware-ai-financial',
    excerpt: 'The notorious LockBit ransomware group has unveiled a fourth iteration of their malware featuring machine learning algorithms that autonomously identify high-value targets within compromised networks.',
    content: `The LockBit ransomware group has released version 4.0 of their ransomware-as-a-service platform, featuring AI-driven lateral movement capabilities that dramatically increase the speed and effectiveness of their attacks.

**New Capabilities**

LockBit 4.0 introduces several alarming new features:

1. **AI-Powered Target Selection**: Machine learning models analyze network topology in real-time to prioritize high-value servers, databases, and backup systems for encryption.

2. **Polymorphic Code**: The malware regularly mutates its signature to evade antivirus detection, with observed mutation cycles as short as 30 minutes.

3. **Multi-Extortion Platform**: A new integrated portal allows affiliates to manage triple extortion schemes—encryption, data theft, and DDoS attacks—from a single dashboard.

4. **Wiper Capability**: A destructive module can permanently destroy systems if ransom negotiations fail, eliminating recovery possibilities.

**Recent Attacks**

In the past 30 days, LockBit 4.0 has been attributed to attacks on:
- A major European investment bank (€180M ransom demand)
- Three U.S. regional healthcare networks
- A cryptocurrency exchange processing $2B daily volume

**Defense Recommendations**

Organizations should prioritize offline, immutable backups, implement network segmentation, and deploy behavior-based EDR solutions that can detect anomalous lateral movement patterns.`,
    category: 'Threats',
    severity: 'critical',
    author: 'Sarah Kovacs',
    authorRole: 'Threat Intelligence Lead',
    date: '2024-01-14T11:45:00Z',
    readTime: 8,
    tags: ['lockbit', 'ransomware', 'ai', 'financial', 'apt'],
    featured: false,
    imageUrl: null,
    views: 35847,
  },
  {
    id: 3,
    title: 'NSA Confirms Nation-State Attack Compromised Open Source Supply Chain',
    slug: 'nsa-nation-state-supply-chain-attack',
    excerpt: 'The National Security Agency has issued a rare public advisory confirming that a sophisticated nation-state actor has successfully injected malicious code into widely-used open source packages downloaded by millions of developers.',
    content: `The NSA and CISA issued a joint advisory today confirming that APT41, a Chinese state-sponsored threat group, successfully compromised the build systems of three widely-used open source packages, injecting backdoors that affected an estimated 14,000 downstream applications.

**Affected Packages**

The compromised packages, which have been removed from their respective repositories, include a popular HTTP client library with 2.3 billion weekly downloads, an authentication middleware used in 40,000+ npm packages, and a cryptographic utility library present in major banking applications.

**Attack Methodology**

The attackers used a sophisticated multi-stage approach:

1. Compromised developer accounts via spear-phishing campaigns
2. Modified CI/CD pipeline configurations to inject malicious code during build
3. Signed malicious releases with legitimate developer keys
4. Distributed backdoored packages through official package registries

The backdoor, analyzed by CISA researchers, established encrypted C2 communications with servers in multiple countries and had the capability to exfiltrate secrets, credentials, and intellectual property.

**Response**

GitHub, npm, and PyPI have implemented new security measures including mandatory 2FA for all package maintainers and real-time supply chain monitoring. Organizations are advised to audit their dependency trees using updated SBOM tools.`,
    category: 'Threats',
    severity: 'critical',
    author: 'James O\'Brien',
    authorRole: 'National Security Correspondent',
    date: '2024-01-13T14:00:00Z',
    readTime: 7,
    tags: ['supply-chain', 'nsa', 'apt41', 'open-source', 'nation-state'],
    featured: false,
    imageUrl: null,
    views: 62103,
  },
  {
    id: 4,
    title: 'Google Project Zero Discovers 47 Critical Vulnerabilities Across Major Browsers',
    slug: 'google-project-zero-browser-vulnerabilities',
    excerpt: 'Google\'s elite security research team Project Zero has released its annual browser security report, revealing 47 critical vulnerabilities affecting Chrome, Firefox, Safari, and Edge in coordinated disclosure.',
    content: `Google Project Zero's annual browser security research report reveals an unprecedented discovery of 47 critical vulnerabilities across the four major web browsers, all responsibly disclosed and patched before publication.

**Vulnerability Breakdown**

- Chrome/Chromium: 18 critical vulnerabilities (12 RCE, 4 sandbox escapes, 2 info disclosure)
- Firefox: 14 critical vulnerabilities (8 RCE, 3 use-after-free, 3 type confusion)
- Safari/WebKit: 11 critical vulnerabilities (7 RCE, 2 cross-origin data leaks, 2 UXSS)
- Edge: 4 critical vulnerabilities (all inherited from Chromium)

**Most Alarming Findings**

The research team discovered a new class of speculative execution attacks they've dubbed "SpectreV4+" that can leak sensitive memory contents across browser tabs and even between different origins, bypassing existing Spectre mitigations.

Additionally, researchers found that all browsers were vulnerable to a novel JavaScript JIT compiler attack that could achieve reliable code execution through carefully crafted web content.

**Browser Vendor Response**

All vendors received 90-day advance notice and have released patches. Users are strongly advised to update immediately. The research highlights the ongoing challenge of securing complex, high-performance JavaScript engines against determined adversaries.`,
    category: 'Research',
    severity: 'high',
    author: 'Dr. Aisha Patel',
    authorRole: 'Security Researcher',
    date: '2024-01-12T09:00:00Z',
    readTime: 9,
    tags: ['browser', 'project-zero', 'vulnerabilities', 'chrome', 'firefox'],
    featured: false,
    imageUrl: null,
    views: 28934,
  },
  {
    id: 5,
    title: 'MOVEit Transfer Breach 2.0: 847 Organizations Exposed, 400M Records Stolen',
    slug: 'moveit-transfer-breach-400m-records',
    excerpt: 'A second wave of attacks exploiting previously unknown vulnerabilities in MOVEit Transfer has exposed 847 organizations across 32 countries, with threat actors claiming to have stolen over 400 million personal records.',
    content: `A new wave of attacks exploiting freshly discovered vulnerabilities in Progress Software's MOVEit Transfer application has resulted in one of the largest data breaches in history, affecting government agencies, healthcare providers, and Fortune 500 companies across the globe.

**Scale of the Breach**

The threat actors, believed to be the Cl0p ransomware group, have published an initial tranche of stolen data on their dark web portal including:
- Full names, SSNs, and financial records for 127 million U.S. citizens
- Medical records and insurance information for 43 million patients
- Employee data from 312 major corporations
- Government personnel files from agencies in 8 countries

**Vulnerability Details**

Three new SQL injection vulnerabilities (CVE-2024-5806, CVE-2024-5807, CVE-2024-5808) were used in combination to achieve unauthenticated remote code execution and database exfiltration. Progress Software released emergency patches but attackers had already automated exploitation at scale.

**Affected Industries**

Government: 23% | Healthcare: 31% | Finance: 18% | Education: 15% | Technology: 13%

**Regulatory Response**

The FTC, HHS, and multiple state attorneys general have opened investigations. The EU's data protection authorities are coordinating a joint enforcement action. Estimated regulatory fines could exceed $10 billion based on GDPR and HIPAA violation scales.`,
    category: 'Breaches',
    severity: 'critical',
    author: 'Rachel Thompson',
    authorRole: 'Data Breach Reporter',
    date: '2024-01-11T16:20:00Z',
    readTime: 10,
    tags: ['moveit', 'data-breach', 'cl0p', 'ransomware', 'gdpr'],
    featured: false,
    imageUrl: null,
    views: 91523,
  },
  {
    id: 6,
    title: 'CISA Issues Emergency Directive: Critical Infrastructure Under Active Attack',
    slug: 'cisa-emergency-directive-critical-infrastructure',
    excerpt: 'CISA has issued Emergency Directive 24-01, mandating all federal agencies patch critical vulnerabilities in OT/ICS systems within 48 hours amid evidence of active exploitation targeting power grids and water treatment facilities.',
    content: `The Cybersecurity and Infrastructure Security Agency has issued Emergency Directive 24-01, its most urgent classification, following confirmed attacks on operational technology systems managing critical national infrastructure.

**Current Threat Landscape**

CISA has confirmed active exploitation of vulnerabilities in industrial control systems at:
- 4 regional power grid management facilities
- 2 municipal water treatment plants
- A major natural gas pipeline operator

The threat actors have demonstrated the ability to manipulate physical processes—adjusting chemical dosing in water treatment and interfering with power distribution controls—though protective systems prevented catastrophic outcomes.

**Technical Analysis**

The attacks leverage a combination of:
1. Unpatched vulnerabilities in Schneider Electric SCADA systems (CVE-2024-1234)
2. Default credentials in OT network devices
3. Air-gap bridging malware spread via compromised engineering workstations

Threat attribution points to VOLT TYPHOON, a Chinese state-sponsored group known to pre-position in critical infrastructure for strategic deterrence purposes.

**Mandatory Actions**

All federal agencies must within 48 hours:
- Apply all available patches to OT/ICS systems
- Audit and rotate all credentials for operational technology
- Implement network segmentation between IT and OT environments
- Enable comprehensive logging on all ICS/SCADA systems`,
    category: 'Policy',
    severity: 'critical',
    author: 'David Morrison',
    authorRole: 'Government Affairs Editor',
    date: '2024-01-10T12:00:00Z',
    readTime: 7,
    tags: ['cisa', 'critical-infrastructure', 'ot', 'ics', 'volt-typhoon'],
    featured: false,
    imageUrl: null,
    views: 44218,
  },
  {
    id: 7,
    title: 'New AI-Generated Deepfake Malware Can Bypass Behavioral Analysis Engines',
    slug: 'ai-deepfake-malware-bypass-behavioral-analysis',
    excerpt: 'Security researchers have documented a new class of AI-generated malware that uses adversarial machine learning to mimic legitimate software behavior, successfully evading all tested behavioral analysis and sandboxing solutions.',
    content: `In a concerning development for the cybersecurity industry, researchers at MIT Lincoln Laboratory have documented what they're calling "chameleon malware"—AI-generated malicious code that adapts its behavior in real-time to blend in with legitimate software activity.

**How It Works**

The malware employs a generative adversarial network (GAN) trained on millions of legitimate software behavior profiles. When executed in a sandbox or under behavioral monitoring:

1. The malware's AI component detects the analysis environment through timing side-channels
2. It switches to a benign behavioral profile while maintaining persistence mechanisms
3. After escaping the sandbox and reaching a real system, it resumes malicious operations
4. Continuously retrains on new behavioral data to stay ahead of detection updates

**Testing Results**

Researchers tested against 15 enterprise EDR/XDR solutions and achieved:
- 94% sandbox evasion rate
- 87% bypass rate against behavioral analysis engines
- 100% bypass rate against signature-based detection

**Industry Response**

Major security vendors have been notified and are working on counter-AI detection approaches. The research suggests the cybersecurity industry may need to fundamentally rethink detection architectures as AI-powered attacks become mainstream.

Dr. Sarah Chen of MIT stated: "This represents a fundamental shift in the threat landscape. We are entering an era where AI defends against AI."`,
    category: 'Research',
    severity: 'high',
    author: 'Dr. Sarah Chen',
    authorRole: 'AI Security Researcher',
    date: '2024-01-09T10:30:00Z',
    readTime: 8,
    tags: ['ai', 'malware', 'deepfake', 'edr', 'research'],
    featured: false,
    imageUrl: null,
    views: 33671,
  },
  {
    id: 8,
    title: 'Microsoft Patches Actively Exploited Windows Kernel Zero-Day on Emergency Basis',
    slug: 'microsoft-patches-windows-kernel-zero-day',
    excerpt: 'Microsoft released an out-of-band security update patching a Windows kernel elevation of privilege vulnerability that has been under active exploitation by at least two separate threat actor groups for the past three weeks.',
    content: `Microsoft released an emergency out-of-band security update to address CVE-2024-21338, a Windows kernel elevation of privilege vulnerability that has been actively exploited in the wild by sophisticated threat actors.

**Vulnerability Details**

The vulnerability exists in the Windows Ancillary Function Driver for WinSock (afd.sys) and allows an authenticated local attacker to escalate privileges to SYSTEM level. The flaw stems from an improper validation of the length field in socket API calls, leading to a heap-based buffer overflow.

CVSS Score: 7.8 (High)
Attack Vector: Local | Attack Complexity: Low | Privileges Required: Low | User Interaction: None

**Exploitation in the Wild**

Two distinct threat groups have been observed exploiting this vulnerability:
1. **LAZARUS GROUP (North Korea)**: Deploying FudModule rootkit as part of an ongoing financial cybercrime campaign targeting cryptocurrency exchanges
2. **Unknown APT**: Targeting defense contractors and aerospace companies in what appears to be an espionage operation

**Affected Systems**

All supported versions of Windows are affected:
- Windows 10 (all versions)
- Windows 11 (all versions)
- Windows Server 2016, 2019, 2022

**Immediate Action Required**

Apply the security update KB5034441 immediately. For systems where immediate patching is not possible, restrict local user access and monitor for privilege escalation attempts.`,
    category: 'Vulnerabilities',
    severity: 'high',
    author: 'Alex Rivera',
    authorRole: 'Vulnerability Reporter',
    date: '2024-01-08T14:15:00Z',
    readTime: 6,
    tags: ['microsoft', 'windows', 'kernel', 'zero-day', 'lazarus'],
    featured: false,
    imageUrl: null,
    views: 51089,
  },
  {
    id: 9,
    title: 'Dark Web Market "ShadowBay" Breached; 2.8 Billion Credentials Leaked',
    slug: 'shadowbay-dark-web-market-credentials-leaked',
    excerpt: 'In an ironic twist, one of the largest dark web credential marketplaces has itself been breached, with a hacktivist group leaking 2.8 billion stolen credentials back into the public domain.',
    content: `A hacktivist group known as "WhiteHat Collective" claims to have breached ShadowBay, one of the largest dark web markets for stolen credentials, and has published the entire database containing 2.8 billion username and password combinations.

**The Database**

The leaked database contains credentials aggregated from thousands of separate breaches dating back to 2018, organized by:
- Platform (social media, banking, email, gaming)
- Breach date
- Credential freshness scores
- Verified/active status

Analysis by HaveIBeenPwned researchers indicates approximately 340 million unique email addresses, with a significant portion representing active accounts.

**Impact Assessment**

Troy Hunt of HaveIBeenPwned has begun ingesting the data and reports:
- 340M unique email addresses
- 1.2B previously unseen password hashes
- 89M credentials verified as active in the past 90 days
- Coverage across 12,000+ websites

**Key Platforms Represented**

Major email providers (Gmail, Outlook, Yahoo), social networks (Facebook, Twitter/X, LinkedIn, Instagram), gaming platforms (Steam, Epic, PlayStation), and over 3,000 enterprise SaaS applications.

**What You Should Do**

1. Check HaveIBeenPwned immediately
2. Enable multi-factor authentication on all accounts
3. Use a password manager and ensure unique passwords everywhere
4. Monitor financial accounts for suspicious activity`,
    category: 'Breaches',
    severity: 'high',
    author: 'Nina Blackwell',
    authorRole: 'Dark Web Intelligence',
    date: '2024-01-07T09:45:00Z',
    readTime: 7,
    tags: ['dark-web', 'credentials', 'breach', 'password', 'haveibeenpwned'],
    featured: false,
    imageUrl: null,
    views: 78344,
  },
  {
    id: 10,
    title: 'Quantum Computing Breakthrough Threatens Current Encryption Standards',
    slug: 'quantum-computing-threatens-encryption',
    excerpt: 'IBM announces a 1,000-qubit quantum computer has successfully factored 2048-bit RSA keys in under 24 hours, accelerating the timeline for "Q-Day" and prompting urgent calls for post-quantum cryptography migration.',
    content: `IBM Research has announced a landmark achievement: their 1,121-qubit Condor quantum processor has demonstrated the ability to factor 2048-bit RSA keys—the foundation of most internet encryption—in approximately 18 hours, dramatically accelerating the feared "Q-Day" scenario.

**What This Means**

RSA-2048 encryption currently protects:
- HTTPS/TLS connections (virtually all web traffic)
- Digital signatures on software and documents
- VPN connections
- Banking and financial transaction security
- Government communications

**The Timeline Has Changed**

Previous estimates suggested Q-Day—the point where quantum computers can break current encryption—was 10-15 years away. This breakthrough suggests organizations may have as little as 3-5 years before adversaries with access to such systems could retroactively decrypt collected encrypted traffic (a strategy known as "harvest now, decrypt later").

**Post-Quantum Cryptography**

NIST has already standardized post-quantum algorithms:
- **CRYSTALS-Kyber**: Key encapsulation
- **CRYSTALS-Dilithium**: Digital signatures
- **FALCON**: Digital signatures (compact)
- **SPHINCS+**: Stateless hash-based signatures

**Migration Imperative**

Cybersecurity experts are calling for immediate action:
1. Inventory all cryptographic implementations
2. Develop PQC migration roadmap
3. Implement crypto-agility for rapid algorithm switching
4. Begin migrating highest-sensitivity systems immediately`,
    category: 'Research',
    severity: 'medium',
    author: 'Prof. Elena Vasquez',
    authorRole: 'Cryptography Expert',
    date: '2024-01-06T16:00:00Z',
    readTime: 10,
    tags: ['quantum', 'encryption', 'cryptography', 'rsa', 'post-quantum'],
    featured: false,
    imageUrl: null,
    views: 55892,
  },
]

export const categoryColors = {
  Threats: { bg: 'bg-red-500/20', text: 'text-red-400', border: 'border-red-500/30' },
  Vulnerabilities: { bg: 'bg-orange-500/20', text: 'text-orange-400', border: 'border-orange-500/30' },
  Breaches: { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30' },
  Research: { bg: 'bg-cyan-500/20', text: 'text-cyan-400', border: 'border-cyan-500/30' },
  Policy: { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' },
}

export const severityColors = {
  critical: { text: 'text-red-400', bg: 'bg-red-400/10', border: 'border-red-400/30', label: 'CRITICAL' },
  high: { text: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/30', label: 'HIGH' },
  medium: { text: 'text-yellow-400', bg: 'bg-yellow-400/10', border: 'border-yellow-400/30', label: 'MEDIUM' },
  low: { text: 'text-green-400', bg: 'bg-green-400/10', border: 'border-green-400/30', label: 'LOW' },
}
