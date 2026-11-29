export interface SamplePreset {
  id: string;
  name: string;
  badge: string;
  description: string;
  content: string;
}

export const SAMPLE_PRESETS: SamplePreset[] = [
  {
    id: 'ai-enterprise-msa',
    name: 'Enterprise AI Master Services Agreement',
    badge: 'Legal & IP Risk',
    description: 'High-stakes enterprise AI vendor contract containing SSNs, API keys, wire accounts, and uncapped indemnity traps.',
    content: `MASTER AI SERVICES & DATA PROCESSING AGREEMENT

This Agreement is entered into between Apex BioLabs Inc. (represented by Dr. Elena Vance, Contact: elena.vance@apexbiolabs.io, Phone: +1 (415) 891-4420, Tax EIN: 94-3829104) and Meridian Quantum Corp. (represented by Marcus Sterling, Contact: m.sterling@meridianquantum.ai, Wire Account: ACCT-88492019, API Production Token: sk-live9981204918239012389012).

1. FINANCIAL COMMITMENT & ESCROW
Apex BioLabs Inc. agrees to pay an initial licensing commitment of $2,450,000.00 USD upon execution, plus a quarterly compute retainer of $380,000.00 USD routed to IBAN-US889102938123.

2. INTELLECTUAL PROPERTY & MODEL WEIGHTS ASSIGNMENT
Customer hereby irrevocably assigns to Vendor all right, title, and interest in any derivative model weights, fine-tuned embeddings, prompt telemetry, and background intellectual property generated or accessed during the engagement.

3. UNCAPPED INDEMNIFICATION & LIABILITY
Customer shall defend, indemnify, and hold harmless Meridian Quantum Corp. against any and all claims, damages, or regulatory penalties with unlimited financial liability, waiving any cap on consequential or punitive damages.

4. EXCLUSIVITY & AUTO-RENEWAL
This Agreement shall automatically renew for successive 36-month exclusive terms unless Customer provides written termination notice within a strict 5-day window prior to anniversary.`
  },
  {
    id: 'clinical-trial-nda',
    name: 'Clinical Trial & Patient Telemetry NDA',
    badge: 'Healthcare HIPAA PII',
    description: 'Biotech clinical data sharing agreement with patient identifiers, SSNs, grant amounts, and unilateral termination.',
    content: `CLINICAL TELEMETRY & BIOMARKER SHARING ADDENDUM

Parties: Synthetix Health LLC (Principal Investigator: Dr. Arthur Pendelton, Email: a.pendelton@synthetixhealth.org, Direct: 650-443-9981, SSN: 412-88-9021) and Horizon Ventures LP (Audit Contact: compliance@horizonventures.vc, Vault Key: 0x99f8a71b22c84910a882bc91).

1. CLINICAL GRANT & MILESTONE FUNDING
Horizon Ventures LP shall disburse $1,850,000.00 USD for Phase-II biomarker validation and $620,000.00 USD for cloud genomics processing under account ACCT-44019283.

2. DATA OWNERSHIP & DERIVATIVE DIAGNOSTICS
All patient cohort embeddings and derivative diagnostic weights trained on Synthetix Health LLC clinical data shall become the exclusive intellectual property of Horizon Ventures LP in perpetuity.

3. ASYMMETRIC LIABILITY & TERMINATION
Horizon Ventures LP may terminate this Addendum immediately for convenience without refund, whereas Synthetix Health LLC assumes unlimited liability for any third-party regulatory inquiry.`
  },
  {
    id: 'fintech-acquisition-term-sheet',
    name: 'Cross-Border Fintech Acquisition Term Sheet',
    badge: 'M&A Financial Secrets',
    description: 'Confidential M&A term sheet containing escrow keys, executive compensation, and restrictive covenants.',
    content: `CONFIDENTIAL BINDING ACQUISITION TERM SHEET

Acquirer: Meridian Quantum Corp. (Lead Counsel: Elena Vance, Email: evance@meridian-legal.com, Phone: (212) 555-0194)
Target: Apex BioLabs Inc. (Founder SSN: 558-21-3349, Treasury Wallet: 0x44a9019283bcdef0192837465a, Escrow Ref: ACCT-77120934).

1. PURCHASE PRICE & EARNOUT
Total consideration of $18,500,000.00 USD in cash at closing plus $4,200,000.00 USD in contingent earnout tied to proprietary model deployment.

2. FULL IP & CODEBASE ASSIGNMENT
Target assigns all proprietary algorithms, source code, and pre-existing tooling without carve-out, and founders accept unlimited personal indemnification liability for 10 years post-closing.`
  }
];
