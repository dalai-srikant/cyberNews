const bcrypt = require('bcryptjs')
const { query } = require('./index')

const articles = [
  {
    title: 'Critical Zero-Day in Apache Log4Shell 2.0 Puts 3 Million Servers at Risk',
    slug: 'critical-zero-day-apache-log4shell-2',
    excerpt: 'Security researchers have discovered a critical remote code execution vulnerability in Apache Log4Shell 2.0, affecting millions of enterprise servers worldwide.',
    content: 'Security researchers at CyberWatch Labs have uncovered a devastating zero-day vulnerability in Apache Log4Shell 2.0 that could allow attackers to execute arbitrary code on vulnerable systems with no authentication required. The vulnerability, tracked as CVE-2024-44228, received a CVSS score of 10.0.',
    category: 'Vulnerabilities',
    severity: 'critical',
    author: 'Marcus Chen',
    author_role: 'Senior Threat Analyst',
    tags: ['log4shell', 'zero-day', 'apache', 'rce', 'critical'],
    featured: true,
    views: 48291,
    read_time: 6,
  },
  {
    title: 'LockBit 4.0 Ransomware Deploys AI-Enhanced Targeting Against Financial Sector',
    slug: 'lockbit-4-ransomware-ai-financial',
    excerpt: 'The notorious LockBit ransomware group has unveiled a fourth iteration of their malware featuring machine learning algorithms that autonomously identify high-value targets.',
    content: 'The LockBit ransomware group has released version 4.0 of their ransomware-as-a-service platform, featuring AI-driven lateral movement capabilities that dramatically increase the speed and effectiveness of their attacks.',
    category: 'Threats',
    severity: 'critical',
    author: 'Sarah Kovacs',
    author_role: 'Threat Intelligence Lead',
    tags: ['lockbit', 'ransomware', 'ai', 'financial', 'apt'],
    featured: false,
    views: 35847,
    read_time: 8,
  },
  {
    title: 'NSA Confirms Nation-State Attack Compromised Open Source Supply Chain',
    slug: 'nsa-nation-state-supply-chain-attack',
    excerpt: 'The National Security Agency has issued a rare public advisory confirming that a sophisticated nation-state actor has successfully injected malicious code into widely-used open source packages.',
    content: 'The NSA and CISA issued a joint advisory today confirming that APT41, a Chinese state-sponsored threat group, successfully compromised the build systems of three widely-used open source packages, injecting backdoors affecting an estimated 14,000 downstream applications.',
    category: 'Threats',
    severity: 'critical',
    author: 'James O\'Brien',
    author_role: 'National Security Correspondent',
    tags: ['supply-chain', 'nsa', 'apt41', 'open-source', 'nation-state'],
    featured: false,
    views: 62103,
    read_time: 7,
  },
  {
    title: 'Google Project Zero Discovers 47 Critical Vulnerabilities Across Major Browsers',
    slug: 'google-project-zero-browser-vulnerabilities',
    excerpt: 'Google\'s elite security research team Project Zero has released its annual browser security report, revealing 47 critical vulnerabilities affecting Chrome, Firefox, Safari, and Edge.',
    content: 'Google Project Zero\'s annual browser security research report reveals an unprecedented discovery of 47 critical vulnerabilities across the four major web browsers, all responsibly disclosed and patched before publication.',
    category: 'Research',
    severity: 'high',
    author: 'Dr. Aisha Patel',
    author_role: 'Security Researcher',
    tags: ['browser', 'project-zero', 'vulnerabilities', 'chrome', 'firefox'],
    featured: false,
    views: 28934,
    read_time: 9,
  },
  {
    title: 'MOVEit Transfer Breach 2.0: 847 Organizations Exposed, 400M Records Stolen',
    slug: 'moveit-transfer-breach-400m-records',
    excerpt: 'A second wave of attacks exploiting previously unknown vulnerabilities in MOVEit Transfer has exposed 847 organizations across 32 countries, with threat actors claiming to have stolen over 400 million personal records.',
    content: 'A new wave of attacks exploiting freshly discovered vulnerabilities in Progress Software\'s MOVEit Transfer application has resulted in one of the largest data breaches in history.',
    category: 'Breaches',
    severity: 'critical',
    author: 'Rachel Thompson',
    author_role: 'Data Breach Reporter',
    tags: ['moveit', 'data-breach', 'cl0p', 'ransomware', 'gdpr'],
    featured: false,
    views: 91523,
    read_time: 10,
  },
  {
    title: 'CISA Issues Emergency Directive: Critical Infrastructure Under Active Attack',
    slug: 'cisa-emergency-directive-critical-infrastructure',
    excerpt: 'CISA has issued Emergency Directive 24-01, mandating all federal agencies patch critical vulnerabilities in OT/ICS systems within 48 hours.',
    content: 'The Cybersecurity and Infrastructure Security Agency has issued Emergency Directive 24-01, its most urgent classification, following confirmed attacks on operational technology systems managing critical national infrastructure.',
    category: 'Policy',
    severity: 'critical',
    author: 'David Morrison',
    author_role: 'Government Affairs Editor',
    tags: ['cisa', 'critical-infrastructure', 'ot', 'ics', 'volt-typhoon'],
    featured: false,
    views: 44218,
    read_time: 7,
  },
  {
    title: 'New AI-Generated Deepfake Malware Can Bypass Behavioral Analysis Engines',
    slug: 'ai-deepfake-malware-bypass-behavioral-analysis',
    excerpt: 'Security researchers have documented a new class of AI-generated malware that uses adversarial machine learning to mimic legitimate software behavior.',
    content: 'In a concerning development for the cybersecurity industry, researchers at MIT Lincoln Laboratory have documented what they\'re calling "chameleon malware" that adapts its behavior in real-time to blend in with legitimate software activity.',
    category: 'Research',
    severity: 'high',
    author: 'Dr. Sarah Chen',
    author_role: 'AI Security Researcher',
    tags: ['ai', 'malware', 'deepfake', 'edr', 'research'],
    featured: false,
    views: 33671,
    read_time: 8,
  },
  {
    title: 'Microsoft Patches Actively Exploited Windows Kernel Zero-Day on Emergency Basis',
    slug: 'microsoft-patches-windows-kernel-zero-day',
    excerpt: 'Microsoft released an out-of-band security update patching a Windows kernel elevation of privilege vulnerability under active exploitation by two separate threat actor groups.',
    content: 'Microsoft released an emergency out-of-band security update to address CVE-2024-21338, a Windows kernel elevation of privilege vulnerability that has been actively exploited in the wild by sophisticated threat actors including Lazarus Group.',
    category: 'Vulnerabilities',
    severity: 'high',
    author: 'Alex Rivera',
    author_role: 'Vulnerability Reporter',
    tags: ['microsoft', 'windows', 'kernel', 'zero-day', 'lazarus'],
    featured: false,
    views: 51089,
    read_time: 6,
  },
  {
    title: 'Dark Web Market "ShadowBay" Breached; 2.8 Billion Credentials Leaked',
    slug: 'shadowbay-dark-web-market-credentials-leaked',
    excerpt: 'In an ironic twist, one of the largest dark web credential marketplaces has itself been breached, with a hacktivist group leaking 2.8 billion stolen credentials back into the public domain.',
    content: 'A hacktivist group known as "WhiteHat Collective" claims to have breached ShadowBay, one of the largest dark web markets for stolen credentials, and has published the entire database containing 2.8 billion username and password combinations.',
    category: 'Breaches',
    severity: 'high',
    author: 'Nina Blackwell',
    author_role: 'Dark Web Intelligence',
    tags: ['dark-web', 'credentials', 'breach', 'password', 'haveibeenpwned'],
    featured: false,
    views: 78344,
    read_time: 7,
  },
  {
    title: 'Quantum Computing Breakthrough Threatens Current Encryption Standards',
    slug: 'quantum-computing-threatens-encryption',
    excerpt: 'IBM announces a 1,000-qubit quantum computer has successfully factored 2048-bit RSA keys in under 24 hours, accelerating the timeline for "Q-Day".',
    content: 'IBM Research has announced a landmark achievement: their 1,121-qubit Condor quantum processor has demonstrated the ability to factor 2048-bit RSA keys—the foundation of most internet encryption—in approximately 18 hours, dramatically accelerating the feared "Q-Day" scenario.',
    category: 'Research',
    severity: 'medium',
    author: 'Prof. Elena Vasquez',
    author_role: 'Cryptography Expert',
    tags: ['quantum', 'encryption', 'cryptography', 'rsa', 'post-quantum'],
    featured: false,
    views: 55892,
    read_time: 10,
  },
]

async function seed() {
  console.log('[seed] Creating tables...')

  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id            SERIAL PRIMARY KEY,
      email         TEXT UNIQUE NOT NULL,
      name          TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      role          VARCHAR(20) DEFAULT 'analyst',
      created_at    TIMESTAMPTZ DEFAULT NOW()
    )
  `)

  const { rows: userRows } = await query('SELECT COUNT(*) FROM users')
  if (parseInt(userRows[0].count) === 0) {
    console.log('[seed] Seeding demo users...')
    const users = [
      { email: 'admin@cybernews.io',   name: 'Admin User',    password: 'admin123',  role: 'admin' },
      { email: 'analyst@cybernews.io', name: 'Threat Analyst', password: 'analyst123', role: 'analyst' },
    ]
    for (const u of users) {
      const hash = await bcrypt.hash(u.password, 10)
      await query(
        'INSERT INTO users (email, name, password_hash, role) VALUES ($1, $2, $3, $4)',
        [u.email, u.name, hash, u.role]
      )
    }
    console.log('[seed] Demo users created.')
  }

  await query(`
    CREATE TABLE IF NOT EXISTS articles (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT,
      content TEXT,
      category VARCHAR(50),
      severity VARCHAR(20) DEFAULT 'medium',
      author VARCHAR(100),
      author_role VARCHAR(100),
      tags TEXT[],
      featured BOOLEAN DEFAULT false,
      views INTEGER DEFAULT 0,
      read_time INTEGER DEFAULT 5,
      published_at TIMESTAMPTZ DEFAULT NOW(),
      created_at TIMESTAMPTZ DEFAULT NOW()
    )
  `)

  const { rows } = await query('SELECT COUNT(*) FROM articles')
  if (parseInt(rows[0].count) > 0) {
    console.log('[seed] Articles already seeded, skipping.')
    return
  }

  console.log('[seed] Seeding articles...')
  for (const article of articles) {
    await query(
      `INSERT INTO articles
        (title, slug, excerpt, content, category, severity, author, author_role, tags, featured, views, read_time)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
      [
        article.title, article.slug, article.excerpt, article.content,
        article.category, article.severity, article.author, article.author_role,
        article.tags, article.featured, article.views, article.read_time,
      ]
    )
  }
  console.log(`[seed] Seeded ${articles.length} articles.`)
}

module.exports = { seed }
