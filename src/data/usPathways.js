export const US_PATHWAYS = [
  {
    id: 'cap-exempt-h1b',
    category: 'US',
    badge: 'No Lottery',
    title: 'Cap-Exempt H-1B',
    subtitle: 'Year-round filing with universities, non-profits & research labs',
    timeline: '2–4 Months (15 days w/ Premium)',
    workAuth: 'Full-time (Concurrent allowed)',
    prTrack: 'High (EB-2 / EB-3)',
    summary:
      'Skip the March lottery entirely. Qualifying non-profits, universities, and government research organizations can sponsor H-1B petitions at any time of year.',
    highlights: [
      'Zero annual numerical cap or lottery wait',
      'Concurrent H-1B strategy: work part-time for a cap-exempt employer while holding a second H-1B for a private tech company',
      'Eligible for 6 years + infinite extensions with an approved I-140',
    ],
    eligibility: [
      'Bachelor’s degree or higher in a specialty occupation field',
      'Job offer from an accredited university, non-profit affiliated with a university, or non-profit/government research org',
    ],
    steps: [
      'Target research institutions, university hospitals, and non-profit R&D labs (e.g., MITRE, SRI, university labs).',
      'Secure Prevailing Wage Determination and Labor Condition Application (LCA).',
      'File Form I-129 with Premium Processing for a 15-business-day decision.',
      'Optional: Once approved, a private company can file a concurrent cap-exempt H-1B.',
    ],
  },
  {
    id: 'day-1-cpt',
    category: 'US',
    badge: 'Immediate Work',
    title: 'Day 1 CPT Universities',
    subtitle: 'Maintain F-1 status while working full-time from semester one',
    timeline: '2–6 Weeks (Admission)',
    workAuth: 'Full-time or Part-time CPT',
    prTrack: 'Indirect (Keeps you in US for future H-1B/O-1)',
    summary:
      'Enroll in an accredited executive Master’s or Doctoral program where practical internship/employment is an integral, mandatory part of the curriculum from Day 1.',
    highlights: [
      'Bridge the gap between OPT expiration and future H-1B lottery attempts',
      'Must be regionally accredited (HLC, MSCHE, WSCUC, SACSCOC)',
      'Notable institutions: Harrisburg University, University of the Cumberlands, Westcliff, Monroe College, Trine University',
    ],
    eligibility: [
      'Valid F-1 status (or timely SEVIS transfer before 60-day grace period ends)',
      'Job role directly related to the degree curriculum',
      'Strict attendance at mandatory on-site weekend residencies',
    ],
    steps: [
      'Verify regional accreditation and avoid programs with >12 months of full-time CPT (which forfeits future OPT).',
      'Apply and transfer your SEVIS record before your current grace period expires.',
      'Obtain employer Cooperative Agreement and DSO CPT authorization on Form I-20 before working.',
      'Keep syllabi, residency flight/hotel receipts, and coursework logs to prevent future USCIS RFEs.',
    ],
  },
  {
    id: 'o1a-visa',
    category: 'US',
    badge: 'Merit-Based',
    title: 'O-1A Extraordinary Ability',
    subtitle: 'No lottery, no wage level floor, unlimited extensions',
    timeline: '1–3 Months',
    workAuth: 'Employer or Agent-sponsored',
    prTrack: 'Direct path to EB-1A',
    summary:
      'Designed for founders, engineers, researchers, and product leaders who have risen to the top of their field. You only need to satisfy 3 of 8 USCIS criteria.',
    highlights: [
      'High approval rates for startup founders (can be sponsored by your own startup via a board/agent)',
      'No prevailing wage requirement and no 6-year maximum cap',
      'Strong overlap with EB-1A Green Card evidence',
    ],
    eligibility: [
      'Meet at least 3 of 8 USCIS criteria: Original contributions, High remuneration, Critical role, Judging others’ work, Scholarly articles, Press coverage, Memberships, or Awards',
    ],
    steps: [
      'Audit your profile against the 8 USCIS O-1A criteria (hackathons judged, patents, high salary, VC backing, open-source impact).',
      'Gather 5–8 independent expert recommendation letters.',
      'Obtain an advisory opinion letter from a relevant peer group.',
      'File Form I-129 with Premium Processing.',
    ],
  },
  {
    id: 'eb2-niw',
    category: 'US',
    badge: 'Self-Petition PR',
    title: 'EB-2 NIW (National Interest Waiver)',
    subtitle: 'Lock in a Green Card priority date without an employer or PERM',
    timeline: '6–14 Months (I-140)',
    workAuth: 'Priority Date lock (EAD only when PD is current)',
    prTrack: 'Direct Green Card (EB-2)',
    summary:
      'Self-petition for an Employment-Based 2nd Preference Green Card by proving your work has substantial merit and national importance.',
    highlights: [
      'Bypass the 18+ month PERM labor certification bottleneck',
      'Protects H-1B extensions beyond year 6 once I-140 is approved',
      'Note: Does not grant immediate work authorization on its own until Priority Date is current',
    ],
    eligibility: [
      'Advanced degree (Master’s/PhD) OR Bachelor’s + 5 years progressive experience',
      'Satisfy the 3-prong Dhanasar framework (Substantial merit & national importance, Well-positioned to advance, Beneficial to waive job offer)',
    ],
    steps: [
      'Define a specific "proposed endeavor" in AI, healthcare, clean energy, fintech, or critical infrastructure.',
      'Compile evidence of past impact (citations, product adoption, revenue, grants, patents).',
      'File Form I-140 self-petition (45-day Premium Processing available).',
    ],
  },
  {
    id: 'l1-boomerang',
    category: 'US',
    badge: 'Corporate Transfer',
    title: 'L-1A / L-1B Boomerang Strategy',
    subtitle: 'Work 1 year abroad for your company, return to the US lottery-free',
    timeline: '12 Months Abroad + 1–2 Months Filing',
    workAuth: 'Employer-specific (Spouse gets L-2S open work auth)',
    prTrack: 'Very High (L-1A skips PERM via EB-1C)',
    summary:
      'If your US employer has offices in Canada, the UK, India, or Europe, transfer abroad for 365 days and return on an L-1 intracompany transferee visa.',
    highlights: [
      'Many Big Tech firms relocate H-1B lottery non-selects to Vancouver, Toronto, or London',
      'Spouses on L-2S status receive work authorization incident to status (no separate EAD wait)',
      'L-1A managers qualify for EB-1C Multinational Executive Green Card',
    ],
    eligibility: [
      '1 continuous year of full-time employment abroad with a parent, subsidiary, or affiliate within the past 3 years',
      'Executive/Managerial role (L-1A) or Specialized Knowledge role (L-1B)',
    ],
    steps: [
      'Request an internal transfer to a foreign office (e.g., Toronto or London) before OPT expires.',
      'Track every day spent outside the US—time spent visiting the US does not count toward the 365-day clock.',
      'After 365 days abroad, have corporate counsel file L-1 Blanket or Individual I-129.',
    ],
  },
  {
    id: 'treaty-visas',
    category: 'US',
    badge: 'Country-Specific',
    title: 'TN, E-3, H-1B1 & Dependent EADs',
    subtitle: 'Fast-track work visas for citizens of Canada, Mexico, Australia, Singapore & Chile',
    timeline: 'Same Day – 4 Weeks',
    workAuth: 'Full-time (Open EAD for H-4/L-2S)',
    prTrack: 'Moderate (Requires dual-intent transition)',
    summary:
      'Citizens of treaty countries bypass the H-1B lottery completely with streamlined visas, while spouses of H-1B/L-1 holders can unlock open-market work permits.',
    highlights: [
      'TN (Canada/Mexico): Apply directly at a US port of entry in minutes',
      'E-3 (Australia): 10,500 annual visas—quota has never been exhausted',
      'H-1B1 (Singapore/Chile): Dedicated 6,800 visa carve-out with fast consular processing',
    ],
    eligibility: [
      'Citizenship of Canada, Mexico, Australia, Singapore, or Chile (or spouse of qualifying L-1/E-2/H-1B holder)',
      'Job offer in a qualifying USMCA/treaty specialty occupation',
    ],
    steps: [
      'Verify your occupation is on the USMCA profession list (TN) or qualifies as a specialty occupation (E-3/H-1B1).',
      'Prepare job support letter and degree evaluations.',
      'Apply at border/USCIS (TN) or US Consulate (E-3/H-1B1).',
    ],
  },
];