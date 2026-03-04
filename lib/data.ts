export const ATTORNEYS = [
  { id: "sally", name: "Sally Chen", initials: "SC", color: "bg-blue-600", docs: 68, specialties: ["SaaS Agreement", "NDA", "Privacy Policy"] },
  { id: "thomas", name: "Thomas Reed", initials: "TR", color: "bg-slate-700", docs: 52, specialties: ["Asset Purchase Agreement", "License Agreement"] },
  { id: "jennifer", name: "Jennifer Park", initials: "JP", color: "bg-amber-600", docs: 44, specialties: ["NDA", "Service Agreement", "SaaS Agreement"] },
  { id: "michael", name: "Michael Torres", initials: "MT", color: "bg-emerald-700", docs: 38, specialties: ["Service Agreement", "Employment Agreement"] },
  { id: "rachel", name: "Rachel Kim", initials: "RK", color: "bg-blue-500", docs: 27, specialties: ["Asset Purchase Agreement", "NDA"] },
];

export const AGREEMENT_TYPES = [
  { id: "saas", label: "SaaS Agreement", count: 71 },
  { id: "apa", label: "Asset Purchase Agreement", count: 38 },
  { id: "nda", label: "NDA", count: 42 },
  { id: "privacy", label: "Privacy Policy", count: 18 },
  { id: "service", label: "Service Agreement", count: 31 },
  { id: "license", label: "License Agreement", count: 22 },
];

export const DOCUMENTS = [
  { id: 1, name: "Cloudstream_SaaS_Master_2023.docx", attorney: "Sally Chen", type: "SaaS Agreement", sections: ["Indemnification", "Warranties"], format: "DOCX", date: "Jan 12, 2024" },
  { id: 2, name: "NovaTech_SaaS_Executed_2022.pdf", attorney: "Sally Chen", type: "SaaS Agreement", sections: ["Termination", "Indemnification"], format: "PDF", date: "Jan 8, 2024" },
  { id: 3, name: "Vexora_APA_Final_Executed.pdf", attorney: "Thomas Reed", type: "Asset Purchase Agreement", sections: ["Representations", "Indemnification"], format: "PDF", date: "Feb 20, 2024" },
  { id: 4, name: "Hartwell_NDA_Mutual_Template.docx", attorney: "Jennifer Park", type: "NDA", sections: ["Confidentiality", "Termination"], format: "DOCX", date: "Feb 18, 2024" },
  { id: 5, name: "Orion_Privacy_Policy_v3.docx", attorney: "Sally Chen", type: "Privacy Policy", sections: ["Data Use", "Retention"], format: "DOCX", date: "Feb 15, 2024" },
  { id: 6, name: "Mercer_Service_MSA_2021.pdf", attorney: "Michael Torres", type: "Service Agreement", sections: ["Warranties", "Force Majeure"], format: "PDF", date: "Feb 10, 2024" },
  { id: 7, name: "Luxora_License_Executed_2023.pdf", attorney: "Thomas Reed", type: "License Agreement", sections: ["IP Rights", "Termination"], format: "PDF", date: "Feb 5, 2024" },
  { id: 8, name: "Pinnacle_SaaS_2023_Executed.pdf", attorney: "Jennifer Park", type: "SaaS Agreement", sections: ["Indemnification", "Governing Law"], format: "PDF", date: "Jan 29, 2024" },
  { id: 9, name: "Brightfield_APA_2022.docx", attorney: "Thomas Reed", type: "Asset Purchase Agreement", sections: ["Representations", "Closing"], format: "DOCX", date: "Jan 22, 2024" },
  { id: 10, name: "StrataCo_NDA_Unilateral.docx", attorney: "Rachel Kim", type: "NDA", sections: ["Confidentiality", "Remedies"], format: "DOCX", date: "Jan 18, 2024" },
  { id: 11, name: "Blueshift_SaaS_2021.pdf", attorney: "Sally Chen", type: "SaaS Agreement", sections: ["Limitation of Liability", "Warranties"], format: "PDF", date: "Jan 14, 2024" },
  { id: 12, name: "Rafter_Employment_2023.docx", attorney: "Michael Torres", type: "Employment Agreement", sections: ["Non-Compete", "Termination"], format: "DOCX", date: "Jan 10, 2024" },
];

export const RECENT_ACTIVITY = [
  { id: 1, type: "draft", text: "Sally Chen drafted Indemnification section — SaaS Agreement (3 source docs)", time: "Today, 2:41 PM", dot: "gold" },
  { id: 2, type: "upload", text: "Thomas Reed uploaded 4 Asset Purchase Agreements to Knowledgebase", time: "Today, 11:08 AM", dot: "blue" },
  { id: 3, type: "draft", text: "Jennifer Park drafted Termination and Governing Law sections — NDA", time: "Yesterday, 4:15 PM", dot: "default" },
  { id: 4, type: "draft", text: "Sally Chen drafted full Privacy Policy from 7 source documents", time: "Yesterday, 1:22 PM", dot: "gold" },
  { id: 5, type: "upload", text: "Michael Torres uploaded 12 Service Agreements to Knowledgebase", time: "Feb 23, 9:35 AM", dot: "default" },
];

export const DRAFT_HISTORY = [
  { id: 1, section: "Indemnification", agreementType: "SaaS Agreement", user: "Sally Chen", filters: "Sally Chen · SaaS", docs: 3, date: "Today, 2:41 PM" },
  { id: 2, section: "Termination", agreementType: "NDA", user: "Jennifer Park", filters: "Jennifer Park · NDA", docs: 5, date: "Yesterday, 4:15 PM" },
  { id: 3, section: "Full Privacy Policy", agreementType: "Privacy Policy", user: "Sally Chen", filters: "Sally Chen · All Types", docs: 7, date: "Yesterday, 1:22 PM" },
  { id: 4, section: "Limitation of Liability", agreementType: "Service Agreement", user: "Michael Torres", filters: "All Attorneys · Service", docs: 9, date: "Feb 23, 3:10 PM" },
  { id: 5, section: "Governing Law", agreementType: "Asset Purchase Agreement", user: "Thomas Reed", filters: "Thomas Reed · Asset Purchase", docs: 4, date: "Feb 22, 10:45 AM" },
];

export const QUICK_PROMPTS = [
  { label: "Indemnification", prompt: "Draft an Indemnification section for a SaaS Agreement" },
  { label: "Termination", prompt: "Draft a Termination section with cure period provisions" },
  { label: "Limitation of Liability", prompt: "Draft Limitation of Liability provisions" },
  { label: "Warranties", prompt: "Draft Warranties and Representations section" },
  { label: "Confidentiality", prompt: "Draft a Confidentiality section" },
  { label: "Governing Law", prompt: "Draft Governing Law and Dispute Resolution provisions" },
];

// ─── NLP SMART SEARCH ────────────────────────────────────────────────────────

export const NLP_EXAMPLE_QUERIES = [
  "the SaaS deal with the startup about data retention",
  "NDA Thomas worked on with favorable confidentiality",
  "agreement where vendor took full indemnification liability",
  "termination clause with a short notice period",
  "privacy policy with GDPR or EU data language",
];

export type NlpResult = {
  docId: number;
  relevance: number;
  matchedSection: string;
  matchReasons: string[];
  excerpt: string;
};

export const NLP_RESULT_SETS: Record<string, NlpResult[]> = {
  "data-retention": [
    { docId: 5, relevance: 97, matchedSection: "Data Use & Retention", matchReasons: ["Privacy Policy", "Data retention obligations", "Deletion timeline"], excerpt: "Vendor shall retain Customer Data for the term of the Agreement and delete all Customer Data within 30 days following termination upon written request." },
    { docId: 1, relevance: 84, matchedSection: "Security & Data", matchReasons: ["SaaS Agreement", "Data handling obligations", "Security safeguards"], excerpt: "Vendor will implement and maintain reasonable administrative, technical, and physical safeguards designed to protect the security, confidentiality, and integrity of Customer Data." },
    { docId: 2, relevance: 71, matchedSection: "Data Processing", matchReasons: ["SaaS Agreement", "Customer data rights", "Post-termination access"], excerpt: "Vendor shall make Customer Data available for export for thirty (30) days following termination, after which Vendor may delete Customer Data per its data retention policy." },
  ],
  "favorable-indemnification": [
    { docId: 1, relevance: 96, matchedSection: "Indemnification", matchReasons: ["SaaS Agreement", "Mutual indemnification", "IP infringement coverage", "Vendor-favorable exclusions"], excerpt: "Vendor shall defend, indemnify, and hold harmless Customer from any claim that the Service, as provided by Vendor and used in accordance with this Agreement, infringes any patent, copyright, trademark, or trade secret." },
    { docId: 8, relevance: 88, matchedSection: "Indemnification", matchReasons: ["SaaS Agreement", "Customer data carve-out", "Modification exclusions"], excerpt: "The indemnification obligations shall not apply where a claim arises from: (a) Customer's modification of the Service without Vendor's authorization; (b) combination of the Service with third-party products." },
    { docId: 3, relevance: 79, matchedSection: "Representations & Indemnification", matchReasons: ["Asset Purchase Agreement", "Broad indemnification", "Survival provisions"], excerpt: "Each party shall indemnify and hold harmless the other from all third-party claims, losses, damages, and reasonable attorneys' fees arising from breach of any representation or warranty." },
    { docId: 6, relevance: 68, matchedSection: "Warranties", matchReasons: ["Service Agreement", "Performance warranties", "Indemnification interplay"], excerpt: "Vendor warrants that the Services will be performed in a professional and workmanlike manner consistent with applicable industry standards." },
  ],
  "nda-confidentiality": [
    { docId: 4, relevance: 98, matchedSection: "Confidentiality", matchReasons: ["NDA", "Mutual obligations", "Trade secret protection", "Survival 3 years"], excerpt: "Each Receiving Party agrees to hold the Disclosing Party's Confidential Information in strict confidence using no less than the same degree of care it uses to protect its own confidential information, but in no event less than reasonable care." },
    { docId: 10, relevance: 91, matchedSection: "Confidentiality & Remedies", matchReasons: ["NDA", "Unilateral", "Injunctive relief preserved"], excerpt: "The parties acknowledge that breach of this Confidentiality section would cause irreparable harm for which monetary damages would be inadequate, entitling the non-breaching party to seek injunctive relief." },
    { docId: 7, relevance: 72, matchedSection: "Confidential Information", matchReasons: ["License Agreement", "IP protection overlay", "Licensee obligations"], excerpt: "Licensee shall treat all non-public technical documentation, source materials, and specifications as Confidential Information subject to the terms herein." },
  ],
  "termination-notice": [
    { docId: 1, relevance: 95, matchedSection: "Term & Termination", matchReasons: ["SaaS Agreement", "30-day cure period", "60-day non-renewal notice"], excerpt: "Either party may terminate this Agreement upon written notice if the other party materially breaches this Agreement and fails to cure such breach within thirty (30) days after receiving written notice." },
    { docId: 4, relevance: 83, matchedSection: "Termination", matchReasons: ["NDA", "Short notice period", "Survival of confidentiality"], excerpt: "Either party may terminate this Agreement upon thirty (30) days written notice. Confidentiality obligations survive termination for three (3) years." },
    { docId: 6, relevance: 74, matchedSection: "Term & Termination", matchReasons: ["Service Agreement", "90-day convenience termination", "Fee obligations post-termination"], excerpt: "Customer may terminate this Agreement for convenience upon ninety (90) days prior written notice. All fees due through the end of the then-current term remain payable." },
    { docId: 12, relevance: 61, matchedSection: "Termination", matchReasons: ["Employment Agreement", "At-will termination", "Non-compete survival"], excerpt: "This Agreement may be terminated by either party at any time, with or without cause, upon fourteen (14) days written notice." },
  ],
  "privacy-gdpr": [
    { docId: 5, relevance: 99, matchedSection: "Privacy Policy — Full Document", matchReasons: ["Privacy Policy", "Data subject rights", "Retention policy", "GDPR-adjacent language"], excerpt: "Company processes personal data in accordance with applicable data protection laws. Data subjects may request access, correction, or deletion of their personal data at any time by contacting the privacy team." },
    { docId: 1, relevance: 76, matchedSection: "Data Security", matchReasons: ["SaaS Agreement", "EU data transfer mention", "Vendor security obligations"], excerpt: "Vendor will implement and maintain appropriate technical and organizational measures to protect Customer Data, including data originating from the European Economic Area." },
  ],
  "default": [
    { docId: 1, relevance: 94, matchedSection: "Indemnification", matchReasons: ["SaaS Agreement", "Mutual indemnification", "Vendor-favorable terms"], excerpt: "Vendor shall defend, indemnify, and hold harmless Customer from any claim that the Service infringes any patent, copyright, trademark, or trade secret of any third party." },
    { docId: 4, relevance: 87, matchedSection: "Confidentiality", matchReasons: ["NDA", "Mutual obligations", "Trade secret protection"], excerpt: "Each Receiving Party agrees to hold Confidential Information in strict confidence and not disclose it to any third party without prior written consent." },
    { docId: 3, relevance: 79, matchedSection: "Representations", matchReasons: ["Asset Purchase Agreement", "Indemnification", "Closing conditions"], excerpt: "Each party represents that it has full authority to enter into this Agreement and that execution will not conflict with any other obligation binding upon it." },
    { docId: 6, relevance: 71, matchedSection: "Warranties", matchReasons: ["Service Agreement", "Performance standards", "Force majeure"], excerpt: "Vendor warrants that Services will be performed in a professional manner consistent with applicable industry standards." },
    { docId: 8, relevance: 65, matchedSection: "Governing Law", matchReasons: ["SaaS Agreement", "Delaware law", "AAA arbitration"], excerpt: "This Agreement shall be governed by the laws of the State of Delaware. Disputes shall be resolved through binding arbitration under AAA Commercial Rules." },
  ],
};

export function getNlpResultCategory(query: string): string {
  const q = query.toLowerCase();
  if (q.includes("gdpr") || q.includes("eu ") || (q.includes("privacy") && q.includes("data"))) return "privacy-gdpr";
  if (q.includes("data") || q.includes("retention")) return "data-retention";
  if (q.includes("indemni") || q.includes("favorable") || q.includes("liability") || q.includes("vendor")) return "favorable-indemnification";
  if (q.includes("nda") || q.includes("confidential") || q.includes("secret")) return "nda-confidentiality";
  if (q.includes("terminat") || q.includes("notice") || q.includes("cancel") || q.includes("renew")) return "termination-notice";
  if (q.includes("privacy") || q.includes("policy")) return "privacy-gdpr";
  return "default";
}

// ─── CLAUSE RISK ANALYZER ────────────────────────────────────────────────────

export type RiskLevel = "high" | "medium" | "ok";

export type RiskFinding = {
  section: string;
  risk: RiskLevel;
  finding: string;
  recommendation: string;
};

export const RISK_ANALYSES: Record<number, RiskFinding[]> = {
  1: [
    { section: "Indemnification", risk: "ok", finding: "Mutual and balanced. IP infringement fully covered on vendor side. Customer data carve-outs present.", recommendation: "Strong precedent — use as template for future SaaS negotiations." },
    { section: "Limitation of Liability", risk: "ok", finding: "12-month fee cap in place. Consequential damages mutually excluded. Exceptions for fraud, gross negligence, and confidentiality breach.", recommendation: "Verify cap amount aligns with deal value before signing." },
    { section: "Term & Termination", risk: "medium", finding: "Auto-renewal with 60-day non-renewal notice — shorter than the firm's preferred 90-day standard.", recommendation: "Negotiate extension to 90-day non-renewal notice to align with firm standard." },
    { section: "Data Security", risk: "medium", finding: "Security obligations use general language ('reasonable safeguards') without referencing specific certifications (SOC 2, ISO 27001).", recommendation: "For enterprise SaaS clients, require vendor to maintain SOC 2 Type II certification." },
    { section: "Governing Law", risk: "ok", finding: "Delaware law with AAA arbitration. Injunctive relief explicitly preserved. Standard and enforceable.", recommendation: "No action needed." },
  ],
  2: [
    { section: "Indemnification", risk: "high", finding: "One-sided — Customer bears full indemnification burden with no reciprocal vendor obligation. No IP infringement coverage for Customer.", recommendation: "Negotiate mutual indemnification. At minimum, require vendor to cover IP infringement claims." },
    { section: "Term & Termination", risk: "medium", finding: "No cure period for breach — immediate termination right creates risk of abrupt contract end without opportunity to remedy.", recommendation: "Negotiate a 30-day cure period before termination right triggers." },
    { section: "Limitation of Liability", risk: "ok", finding: "Standard 12-month fee cap. Mutual exclusion of consequential damages. Acceptable exceptions.", recommendation: "Acceptable as-is." },
    { section: "Confidentiality", risk: "high", finding: "Confidentiality obligations expire after 1 year — critically insufficient for trade secret or proprietary technology protection.", recommendation: "Extend to minimum 3 years post-termination. For trade secrets, negotiate perpetual confidentiality." },
    { section: "Data Security", risk: "high", finding: "No data security obligations section found. Agreement is silent on vendor's responsibility to protect Customer Data.", recommendation: "Add explicit data security obligations including breach notification requirements (72-hour notice)." },
  ],
  4: [
    { section: "Confidentiality", risk: "ok", finding: "Mutual NDA with standard exclusions. Compelled disclosure procedure included. Strong protections.", recommendation: "Excellent template — use as firm-standard NDA form." },
    { section: "Term", risk: "medium", finding: "Fixed 2-year term with no auto-renewal provision. Agreement will lapse if not manually renewed.", recommendation: "Consider adding auto-renewal with 60-day opt-out to prevent inadvertent lapses." },
    { section: "Remedies", risk: "ok", finding: "Injunctive relief explicitly preserved alongside arbitration clause. Critical for NDA enforcement.", recommendation: "Strong drafting — preserve this structure in all NDA templates." },
    { section: "Governing Law", risk: "medium", finding: "Specifies New York law but one party is incorporated in Texas — may create practical enforcement complications.", recommendation: "Confirm choice-of-law is mutually acceptable and practical for enforcement." },
  ],
  6: [
    { section: "Warranties", risk: "medium", finding: "Warranty of merchantability disclaimed, but no specific performance SLA or uptime guarantee included.", recommendation: "Add specific SLA with uptime guarantee (e.g., 99.9%) and remedies for breach." },
    { section: "Force Majeure", risk: "ok", finding: "Standard force majeure clause covering natural disasters, government actions, and pandemic events.", recommendation: "Acceptable. Verify list of force majeure events is comprehensive." },
    { section: "Limitation of Liability", risk: "ok", finding: "Fee-based cap with mutual exclusion of consequential damages. Standard protections in place.", recommendation: "No action needed." },
    { section: "Indemnification", risk: "medium", finding: "Indemnification is limited to third-party IP claims only. Does not cover broader breach-of-contract scenarios.", recommendation: "Expand indemnification scope to include breach of material obligations." },
  ],
  10: [
    { section: "Confidentiality", risk: "ok", finding: "Unilateral NDA — Disclosing Party protections are comprehensive. Definition of Confidential Information is broad.", recommendation: "Good baseline for external vendor disclosures." },
    { section: "Remedies", risk: "ok", finding: "Injunctive relief preserved. No bond requirement for emergency relief.", recommendation: "Strong enforcement mechanism — retain in all NDA variations." },
    { section: "Term & Survival", risk: "high", finding: "1-year confidentiality survival post-termination — critically short for tech/IP-heavy relationships.", recommendation: "Extend to minimum 3 years. If trade secrets involved, use perpetual confidentiality." },
    { section: "Governing Law", risk: "ok", finding: "New York law — appropriate given parties' locations.", recommendation: "Acceptable." },
  ],
};

// ─── DOCUMENT COMPARISON ─────────────────────────────────────────────────────

export type CompareStatus = "match" | "different" | "missing_a" | "missing_b";
export type CompareRisk = "ok" | "warning" | "critical";

export type CompareSection = {
  section: string;
  status: CompareStatus;
  risk: CompareRisk;
  textA: string | null;
  textB: string | null;
  differences: string[];
};

export const DOCUMENT_COMPARISONS: Record<string, CompareSection[]> = {
  "1-2": [
    { section: "Indemnification", status: "different", risk: "warning", textA: "Mutual indemnification. Vendor covers IP infringement claims against Customer. Customer covers data-related claims against Vendor. Standard exclusions for Customer modifications.", textB: "Customer-only indemnification. No corresponding vendor IP infringement obligation. No carve-outs protect Customer from vendor-caused issues.", differences: ["Vendor IP indemnification absent in Doc B", "No mutual structure — Customer exposure significantly higher in Doc B", "No carve-outs in Doc B"] },
    { section: "Limitation of Liability", status: "match", risk: "ok", textA: "12-month fee cap. Consequential damages mutually excluded. Exceptions: fraud, gross negligence, confidentiality breach.", textB: "12-month fee cap. Consequential damages mutually excluded. Exceptions: fraud, willful misconduct.", differences: [] },
    { section: "Term & Termination", status: "different", risk: "warning", textA: "30-day cure period. 60-day non-renewal notice. 90-day convenience termination. Data export window: 30 days post-termination.", textB: "No cure period for breach. 30-day non-renewal notice. No convenience termination right. Data export window: 15 days.", differences: ["No cure period in Doc B (risk of immediate termination)", "Shorter non-renewal notice in Doc B (30d vs 60d)", "No convenience termination in Doc B", "Shorter data export window (15d vs 30d)"] },
    { section: "Confidentiality", status: "different", risk: "critical", textA: "Mutual obligations. Standard exclusions. Compelled disclosure procedure included. Survival: 3 years post-termination.", textB: "Mutual obligations. Standard exclusions. No compelled disclosure procedure. Survival: 1 year post-termination.", differences: ["Missing compelled disclosure procedure in Doc B", "Confidentiality survival 67% shorter in Doc B (1yr vs 3yr)", "No guidance on government-compelled disclosure in Doc B"] },
    { section: "Governing Law", status: "match", risk: "ok", textA: "Delaware law. AAA Commercial Arbitration. Single arbitrator. Injunctive relief preserved.", textB: "Delaware law. AAA Commercial Arbitration. Single arbitrator. Injunctive relief preserved.", differences: [] },
    { section: "Data Security", status: "missing_b", risk: "critical", textA: "Vendor implements administrative, technical, and physical safeguards. Annual security reviews. Breach notification within 72 hours. Customer audit rights.", textB: null, differences: ["Section entirely absent in Doc B — no data security obligations on Vendor"] },
  ],
  "4-10": [
    { section: "Confidentiality Definition", status: "different", risk: "warning", textA: "Broad definition including technical data, trade secrets, business plans, financial info, and customer lists. Both parties are Disclosing/Receiving parties.", textB: "Narrower definition — explicitly limited to information marked 'Confidential' at time of disclosure. Unilateral — only one Disclosing Party.", differences: ["Marking requirement in Doc B limits scope", "Unilateral structure in Doc B vs mutual in Doc A", "Business plans and financials may not be covered in Doc B without explicit marking"] },
    { section: "Obligations", status: "match", risk: "ok", textA: "Strict confidence. No third-party disclosure without consent. Use solely for Agreement purposes. Need-to-know employee access only.", textB: "Strict confidence. No third-party disclosure without consent. Use solely for Agreement purposes. Need-to-know employee access only.", differences: [] },
    { section: "Exclusions", status: "match", risk: "ok", textA: "Public knowledge, prior knowledge, independent development, rightful third-party receipt.", textB: "Public knowledge, prior knowledge, independent development, rightful third-party receipt.", differences: [] },
    { section: "Compelled Disclosure", status: "missing_b", risk: "warning", textA: "Receiving Party must notify Disclosing Party of compelled disclosure. Must seek protective order. Disclosure limited to minimum required.", textB: null, differences: ["Compelled disclosure procedure absent in Doc B — no obligation to notify or seek protection"] },
    { section: "Term & Survival", status: "different", risk: "critical", textA: "Agreement term: 2 years. Confidentiality survives 3 years post-termination.", textB: "Agreement term: 1 year. Confidentiality survives 1 year post-termination.", differences: ["Confidentiality survival 3x shorter in Doc B", "Agreement term shorter in Doc B", "Trade secrets inadequately protected under Doc B timeline"] },
    { section: "Remedies", status: "match", risk: "ok", textA: "Monetary damages + injunctive relief preserved. No bond requirement for injunction.", textB: "Monetary damages + injunctive relief preserved. No bond requirement for injunction.", differences: [] },
  ],
  "1-8": [
    { section: "Indemnification", status: "different", risk: "ok", textA: "Mutual indemnification. Vendor covers IP infringement. Customer covers data claims. 30-day notice for indemnification procedure.", textB: "Mutual indemnification. Vendor covers IP infringement. Customer covers data claims. 15-day notice with sole control provision.", differences: ["Minor procedural difference: 30-day vs 15-day notice in indemnification procedure"] },
    { section: "Limitation of Liability", status: "match", risk: "ok", textA: "12-month fee cap. Consequential damages excluded. Exceptions: fraud, gross negligence, confidentiality.", textB: "12-month fee cap. Consequential damages excluded. Exceptions: fraud, gross negligence, confidentiality.", differences: [] },
    { section: "Governing Law", status: "different", risk: "ok", textA: "Delaware law. AAA arbitration. Single arbitrator. Injunctive relief preserved.", textB: "Delaware law. AAA arbitration. Panel of three arbitrators for disputes over $1M.", differences: ["Doc B specifies panel arbitration for high-value disputes (>$1M)"] },
    { section: "Term & Termination", status: "different", risk: "warning", textA: "30-day cure period. 60-day non-renewal notice. 90-day convenience termination.", textB: "30-day cure period. 90-day non-renewal notice. No Customer convenience termination right.", differences: ["Longer non-renewal notice in Doc B (90d vs 60d)", "No Customer convenience termination in Doc B"] },
    { section: "Data Security", status: "different", risk: "warning", textA: "General 'reasonable safeguards' language. 72-hour breach notification. Annual security reviews.", textB: "Requires SOC 2 Type II certification. 48-hour breach notification. Quarterly security reviews.", differences: ["Doc B has stricter security standard (SOC 2 required)", "Doc B has faster breach notification (48h vs 72h)", "Doc B has more frequent security reviews (quarterly vs annual)"] },
  ],
};

export function getComparison(a: number, b: number): CompareSection[] | null {
  const key = `${Math.min(a, b)}-${Math.max(a, b)}`;
  return DOCUMENT_COMPARISONS[key] ?? null;
}

// ─── ATTORNEY CLAUSE INSIGHTS (Dashboard) ────────────────────────────────────

export const ATTORNEY_CLAUSE_INSIGHTS = [
  { id: "sally",    name: "Sally Chen",     color: "#6366f1", sections: { "Indemnification": 22, "Data Security": 17, "Warranties": 14, "Termination": 10, "Confidentiality": 5 } },
  { id: "thomas",   name: "Thomas Reed",    color: "#64748b", sections: { "Representations": 18, "Closing Conditions": 14, "Indemnification": 12, "IP Rights": 8, "Governing Law": 5 } },
  { id: "jennifer", name: "Jennifer Park",  color: "#d97706", sections: { "Confidentiality": 19, "Termination": 15, "Governing Law": 11, "Indemnification": 9, "Warranties": 4 } },
  { id: "michael",  name: "Michael Torres", color: "#10b981", sections: { "Warranties": 16, "Force Majeure": 13, "Termination": 12, "Indemnification": 7, "Non-Compete": 6 } },
  { id: "rachel",   name: "Rachel Kim",     color: "#3b82f6", sections: { "Confidentiality": 14, "Remedies": 11, "Indemnification": 8, "Governing Law": 5, "Termination": 4 } },
];

// ─── MOCK DRAFTS ─────────────────────────────────────────────────────────────

export const MOCK_DRAFTS: Record<string, { section: string; body: string }> = {
  "Draft an Indemnification section for a SaaS Agreement": {
    section: "SECTION 8 — INDEMNIFICATION",
    body: `8.1  Mutual Indemnification. Each party (the "Indemnifying Party") shall defend, indemnify, and hold harmless the other party and its officers, directors, employees, agents, successors, and permitted assigns (collectively, the "Indemnified Parties") from and against any and all third-party claims, damages, losses, liabilities, costs, and expenses (including reasonable attorneys' fees) arising out of or relating to: (i) the Indemnifying Party's material breach of any representation, warranty, covenant, or obligation set forth in this Agreement; or (ii) the gross negligence or willful misconduct of the Indemnifying Party or its personnel.

8.2  Indemnification by Vendor. Vendor shall defend, indemnify, and hold harmless Customer from any claim that the Service, as provided by Vendor and used in accordance with this Agreement, infringes any patent, copyright, trademark, or trade secret of any third party. If the Service becomes the subject of an infringement claim, Vendor may, at its sole discretion and expense: (a) procure for Customer the right to continue using the Service; (b) modify the Service so it becomes non-infringing while retaining substantially equivalent functionality; or (c) terminate the affected subscription and refund any prepaid, unused fees.

8.3  Indemnification by Customer. Customer shall defend, indemnify, and hold harmless Vendor from any claim arising out of or relating to: (a) Customer Data, including any allegation that Customer Data infringes or misappropriates a third party's intellectual property rights or violates applicable law; or (b) Customer's use of the Service in material violation of this Agreement.

8.4  Indemnification Procedure. The Indemnified Party shall: (i) promptly notify the Indemnifying Party in writing of any claim for which indemnification is sought, provided that failure to provide timely notice shall only relieve the Indemnifying Party of its obligations to the extent it is materially prejudiced by such failure; (ii) grant the Indemnifying Party sole control over the defense and settlement of such claim, provided that no settlement may impose any obligation on the Indemnified Party without its prior written consent; and (iii) provide reasonable cooperation and assistance at the Indemnifying Party's cost.

8.5  Exclusions. The indemnification obligations in Section 8.2 shall not apply where a claim arises from: (a) Customer's modification of the Service without Vendor's authorization; (b) combination of the Service with third-party products where the claim would not have arisen but for such combination; or (c) Customer's continued use of the Service after Vendor has provided a non-infringing alternative.`,
  },
  "Draft a Termination section with cure period provisions": {
    section: "SECTION 9 — TERM AND TERMINATION",
    body: `9.1  Term. This Agreement shall commence on the Effective Date and continue for the Initial Term set forth in the applicable Order Form. Thereafter, this Agreement shall automatically renew for successive Renewal Terms of equal duration unless either party provides written notice of non-renewal no less than sixty (60) days prior to expiration of the then-current term.

9.2  Termination for Cause. Either party may terminate this Agreement upon written notice if the other party: (a) materially breaches this Agreement and fails to cure such breach within thirty (30) days after receiving written notice specifying the breach in reasonable detail; or (b) becomes the subject of a petition in bankruptcy or any proceeding relating to insolvency, receivership, or assignment for the benefit of creditors that is not dismissed within sixty (60) days of filing.

9.3  Termination for Convenience. Customer may terminate this Agreement for convenience upon ninety (90) days' prior written notice to Vendor. In the event of termination for convenience, Customer shall remain obligated to pay all fees due through the end of the then-current subscription term, and no refunds shall be issued for prepaid amounts except as set forth in an applicable Order Form.

9.4  Effect of Termination. Upon expiration or termination: (i) all licenses granted hereunder shall immediately terminate; (ii) Customer shall cease all use of the Service and delete all Confidential Information of Vendor in its possession; (iii) Vendor shall make Customer Data available for export for thirty (30) days following termination, after which Vendor may delete Customer Data per its data retention policy; and (iv) all payment obligations accrued prior to termination shall survive.

9.5  Survival. The following provisions survive expiration or termination: Sections 1 (Definitions), 5 (Fees and Payment), 7 (Confidentiality), 8 (Indemnification), 9.4 (Effect of Termination), 10 (Limitation of Liability), and 12 (General Provisions).`,
  },
  "Draft Limitation of Liability provisions": {
    section: "SECTION 10 — LIMITATION OF LIABILITY",
    body: `10.1  Exclusion of Consequential Damages. IN NO EVENT SHALL EITHER PARTY OR ITS AFFILIATES, LICENSORS, SERVICE PROVIDERS, EMPLOYEES, AGENTS, OFFICERS, OR DIRECTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, LOSS OF REVENUE, LOSS OF DATA, LOSS OF GOODWILL, BUSINESS INTERRUPTION, OR COST OF SUBSTITUTE GOODS OR SERVICES, REGARDLESS OF THE CAUSE OF ACTION OR THEORY OF LIABILITY, AND EVEN IF A PARTY HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES.

10.2  Cap on Liability. EACH PARTY'S TOTAL CUMULATIVE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT, WHETHER BASED ON CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, OR ANY OTHER THEORY, SHALL NOT EXCEED THE TOTAL FEES PAID OR PAYABLE BY CUSTOMER TO VENDOR IN THE TWELVE (12) MONTH PERIOD IMMEDIATELY PRECEDING THE CLAIM GIVING RISE TO SUCH LIABILITY.

10.3  Exceptions. The limitations of liability in Sections 10.1 and 10.2 shall not apply to: (a) either party's indemnification obligations under Section 8; (b) either party's breach of its confidentiality obligations under Section 7; (c) damages resulting from a party's fraud, gross negligence, or willful misconduct; or (d) liability that cannot be limited under applicable law.

10.4  Essential Basis. THE PARTIES ACKNOWLEDGE THAT THE LIMITATIONS OF LIABILITY IN THIS SECTION 10 REFLECT A REASONABLE ALLOCATION OF RISK AND ARE AN ESSENTIAL ELEMENT OF THE BASIS OF THE BARGAIN BETWEEN THE PARTIES, WITHOUT WHICH VENDOR WOULD NOT HAVE ENTERED INTO THIS AGREEMENT.`,
  },
  "Draft Warranties and Representations section": {
    section: "SECTION 6 — WARRANTIES AND REPRESENTATIONS",
    body: `6.1  Vendor Warranties. Vendor represents and warrants that: (a) it has the full right, power, and authority to enter into this Agreement and to grant the rights and licenses set forth herein; (b) the Service will perform materially in accordance with the Documentation under normal use and circumstances; (c) Vendor will implement and maintain reasonable administrative, technical, and physical safeguards designed to protect the security, confidentiality, and integrity of Customer Data; and (d) the Service does not, to Vendor's knowledge, infringe any third-party intellectual property rights.

6.2  Customer Warranties. Customer represents and warrants that: (a) it has the full right, power, and authority to enter into this Agreement; (b) it has obtained all necessary consents and authorizations to provide Customer Data to Vendor and to permit Vendor to process Customer Data as contemplated herein; and (c) its use of the Service will comply with all applicable laws, regulations, and third-party rights.

6.3  Mutual Warranties. Each party represents and warrants that: (i) it is duly organized, validly existing, and in good standing under the laws of its jurisdiction of organization; (ii) this Agreement has been duly authorized, executed, and delivered and constitutes a legal, valid, and binding obligation, enforceable in accordance with its terms; and (iii) neither its execution nor performance of this Agreement will conflict with any obligation, agreement, or applicable law binding upon it.

6.4  Disclaimer. EXCEPT AS EXPRESSLY SET FORTH IN SECTION 6.1, THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE." VENDOR EXPRESSLY DISCLAIMS ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE, INCLUDING ANY IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT.`,
  },
  "Draft a Confidentiality section": {
    section: "SECTION 7 — CONFIDENTIALITY",
    body: `7.1  Definition. "Confidential Information" means any non-public information or data disclosed by one party (the "Disclosing Party") to the other party (the "Receiving Party") in connection with this Agreement that is designated as confidential at the time of disclosure, or that reasonably should be understood to be confidential given the nature of the information and the circumstances of disclosure, including without limitation technical data, trade secrets, know-how, research, product plans, business plans, financial information, customer lists, and marketing information.

7.2  Obligations. Each Receiving Party agrees to: (i) hold the Disclosing Party's Confidential Information in strict confidence using no less than the same degree of care it uses to protect its own confidential information of similar nature, but in no event less than reasonable care; (ii) not disclose Confidential Information to any third party without the prior written consent of the Disclosing Party; (iii) use Confidential Information solely for the purposes of evaluating or performing the transaction contemplated by this Agreement; and (iv) limit access to Confidential Information to employees and contractors with a need to know who are bound by obligations no less restrictive than those set forth herein.

7.3  Exclusions. The obligations in Section 7.2 shall not apply to information that: (a) is or becomes publicly known through no breach of this Agreement; (b) was rightfully known to the Receiving Party without restriction prior to disclosure; (c) is rightfully received from a third party without restriction; or (d) is independently developed by the Receiving Party without use of or reference to the Confidential Information.

7.4  Compelled Disclosure. If the Receiving Party is compelled by law or court order to disclose Confidential Information, it shall, to the extent permitted by law, provide the Disclosing Party with prompt written notice and reasonable assistance so that the Disclosing Party may seek a protective order or other appropriate remedy. Any compelled disclosure shall be limited to the minimum information legally required.`,
  },
  "Draft Governing Law and Dispute Resolution provisions": {
    section: "SECTION 12 — GOVERNING LAW AND DISPUTE RESOLUTION",
    body: `12.1  Governing Law. This Agreement and all disputes or claims arising out of or in connection with it (including non-contractual disputes or claims) shall be governed by and construed in accordance with the laws of the State of Delaware, without giving effect to its conflict of laws provisions or any choice of law provision that would require the application of the laws of any other jurisdiction.

12.2  Escalation. In the event of any dispute, claim, or disagreement arising from or relating to this Agreement (each, a "Dispute"), the parties shall first attempt in good faith to resolve the Dispute through negotiation. A party shall deliver written notice specifying the nature of the Dispute in reasonable detail. Senior representatives of each party with authority to resolve the Dispute shall meet or confer within fifteen (15) days of such notice to attempt resolution.

12.3  Arbitration. If a Dispute is not resolved within thirty (30) days following initial written notice, either party may submit the Dispute to binding arbitration administered by the American Arbitration Association under its Commercial Arbitration Rules then in effect. The arbitration shall be conducted by a single arbitrator mutually agreed upon by the parties or, failing agreement, appointed by the AAA. Proceedings shall be conducted in Wilmington, Delaware, in English. The arbitrator's award shall be final and binding and may be entered as a judgment in any court of competent jurisdiction.

12.4  Injunctive Relief. Notwithstanding the foregoing, either party may seek injunctive or other equitable relief from any court of competent jurisdiction to prevent the actual or threatened infringement, misappropriation, or violation of a party's intellectual property rights or breach of confidentiality obligations, without the requirement to post bond or other security.`,
  },
};

// ─── COUNTERPARTY MAP ─────────────────────────────────────────────────────────

export const DOCUMENT_COUNTERPARTY: Record<number, string> = {
  1:  "Cloudstream Inc.",
  2:  "NovaTech Labs",
  3:  "Vexora Corp.",
  4:  "Hartwell Industries",
  5:  "Orion Software",
  6:  "Mercer Digital",
  7:  "Luxora Media",
  8:  "Pinnacle Systems",
  9:  "Brightfield Partners",
  10: "StrataCo",
  11: "Blueshift AI",
  12: "Rafter (Individual)",
};

// ─── DEAL BRIEFS ──────────────────────────────────────────────────────────────

export type BriefObligation = {
  party: "Vendor" | "Customer" | "Both parties" | "Disclosing Party" | "Receiving Party" | "Seller" | "Buyer" | "Employer" | "Employee";
  obligation: string;
  deadline?: string;
};

export type BriefDeadline = {
  label: string;
  detail: string;
  type: "renewal" | "notice" | "payment" | "delivery" | "other";
};

export type BriefRiskFlag = {
  level: "high" | "medium" | "low";
  text: string;
};

export type DealBrief = {
  docId: number;
  whatItDoes: string;
  keyObligations: BriefObligation[];
  deadlines: BriefDeadline[];
  ifSomethingGoesWrong: string;
  riskFlags: BriefRiskFlag[];
};

export const DEAL_BRIEFS: Record<number, DealBrief> = {
  1: {
    docId: 1,
    whatItDoes: "This is a master SaaS agreement governing Cloudstream Inc.'s access to and use of the firm's client's software platform. It sets out the full commercial relationship — what the software does, how much it costs, who owns the data, and what happens if either side breaks the rules. Think of it as the rulebook for the entire business relationship.",
    keyObligations: [
      { party: "Vendor", obligation: "Provide continuous platform access with 99.9% monthly uptime", deadline: "Ongoing" },
      { party: "Vendor", obligation: "Protect customer data with appropriate technical and administrative safeguards" },
      { party: "Vendor", obligation: "Notify customer of any security breach within 72 hours of discovery", deadline: "Within 72 hours of breach" },
      { party: "Vendor", obligation: "Make customer data available for export after termination", deadline: "30 days post-termination" },
      { party: "Customer", obligation: "Pay subscription fees as set out in the Order Form", deadline: "Per billing cycle" },
      { party: "Customer", obligation: "Use the platform only as permitted — no resale, sublicensing, or reverse engineering" },
      { party: "Customer", obligation: "Notify vendor immediately of any unauthorized access to the platform" },
      { party: "Both parties", obligation: "Keep each other's confidential information strictly private for the duration of the agreement and 3 years after" },
    ],
    deadlines: [
      { label: "Auto-renewal date", detail: "Renews Jan 12, 2025 — must give 60 days notice to cancel", type: "renewal" },
      { label: "Non-renewal notice window", detail: "Notice must be sent by Nov 13, 2024 to prevent auto-renewal", type: "notice" },
      { label: "Data export window", detail: "Customer can retrieve all data within 30 days of termination", type: "delivery" },
      { label: "Breach cure period", detail: "30 days to fix any material breach before termination is permitted", type: "other" },
      { label: "Security breach notification", detail: "Vendor must notify customer within 72 hours of discovering a data breach", type: "other" },
    ],
    ifSomethingGoesWrong: "If either side breaches the agreement, the other party must send a written notice specifying the problem. The breaching party then has 30 days to fix it. If they don't, the non-breaching party can terminate the agreement immediately. Any financial disputes are capped at 12 months of fees paid — neither side can sue for lost profits or indirect damages. All disputes go to binding arbitration in Delaware under AAA rules.",
    riskFlags: [
      { level: "medium", text: "Security language is vague — vendor only promises 'reasonable safeguards', no specific standard (SOC 2, ISO 27001) is required. For a cloud platform handling sensitive data, this is below enterprise standard." },
      { level: "medium", text: "60-day auto-renewal notice window is shorter than the firm's preferred 90-day standard. Easy to miss — calendar this immediately." },
      { level: "low", text: "Customer convenience termination right is present but requires 90 days notice with no fee refund. Budget for this runway if an early exit is ever needed." },
    ],
  },
  2: {
    docId: 2,
    whatItDoes: "A SaaS subscription agreement with NovaTech Labs covering access to their AI-powered analytics platform. This was an early-stage deal with a startup — the agreement is lighter than the firm's standard form and has several gaps that were accepted given NovaTech's limited negotiating leverage at the time.",
    keyObligations: [
      { party: "Vendor", obligation: "Provide access to the NovaTech analytics platform per the subscribed tier" },
      { party: "Vendor", obligation: "Provide basic technical support during business hours" },
      { party: "Customer", obligation: "Pay subscription fees monthly in advance", deadline: "1st of each month" },
      { party: "Customer", obligation: "Not share login credentials or allow concurrent access beyond licensed seats" },
      { party: "Both parties", obligation: "Keep pricing and commercial terms confidential — not to be shared with competitors" },
    ],
    deadlines: [
      { label: "Non-renewal notice", detail: "30 days notice required to cancel at end of term", type: "notice" },
      { label: "Data export window", detail: "Only 15 days to retrieve data after termination — shorter than firm standard", type: "delivery" },
      { label: "Payment due", detail: "Monthly fees auto-charge on the 1st — no grace period specified", type: "payment" },
    ],
    ifSomethingGoesWrong: "There is no cure period — either party can terminate immediately for any material breach without notice. This is below the firm's standard and creates risk of sudden service interruption. Financial liability is capped at 12 months of fees. No arbitration clause — disputes go to state court in California.",
    riskFlags: [
      { level: "high", text: "No cure period for breach — vendor can terminate immediately with no opportunity to fix the issue. This is non-standard and should be renegotiated at renewal." },
      { level: "high", text: "Customer indemnification is one-sided — customer bears full indemnification burden with no vendor IP infringement obligation. This was a significant concession." },
      { level: "high", text: "No data security obligations section — agreement is entirely silent on how NovaTech protects customer data. Add this at renewal." },
      { level: "medium", text: "15-day data export window post-termination is half the firm's standard (30 days) — tight timeline if migration is needed." },
    ],
  },
  4: {
    docId: 4,
    whatItDoes: "A mutual non-disclosure agreement (NDA) between the firm's client and Hartwell Industries, entered into to allow both sides to share confidential information during the evaluation of a potential strategic partnership. Both parties share and receive confidential information — so both sides have equal obligations. This is the firm's preferred NDA structure.",
    keyObligations: [
      { party: "Both parties", obligation: "Keep all confidential information shared during the evaluation strictly private" },
      { party: "Both parties", obligation: "Only share confidential information with employees who genuinely need it for the evaluation" },
      { party: "Both parties", obligation: "Use confidential information only for evaluating the potential partnership — nothing else" },
      { party: "Receiving Party", obligation: "Notify the other side immediately if compelled by law to disclose confidential information" },
      { party: "Receiving Party", obligation: "Return or destroy all confidential materials upon request or at end of agreement" },
    ],
    deadlines: [
      { label: "Agreement expiry", detail: "Agreement term ends Feb 18, 2026 — no auto-renewal", type: "renewal" },
      { label: "Confidentiality survival", detail: "Confidentiality obligations continue for 3 years after the agreement ends (until Feb 2029)", type: "other" },
      { label: "Material return", detail: "All confidential materials must be returned or destroyed within 10 days of a written request", type: "delivery" },
    ],
    ifSomethingGoesWrong: "Either party can seek immediate injunctive relief from any court without posting bond — no need to go through arbitration first for urgent protection. For other disputes, the parties must first attempt good-faith negotiation for 15 days. After that, disputes are resolved in New York courts. The breaching party is liable for all damages plus the other side's reasonable legal fees.",
    riskFlags: [
      { level: "medium", text: "No auto-renewal — the agreement lapses Feb 18, 2026. If the partnership evaluation is still ongoing, a new NDA will need to be signed. Calendar this date." },
      { level: "low", text: "The definition of 'Confidential Information' is broad and includes verbal disclosures — make sure Hartwell's team knows to label oral disclosures as confidential within 5 days." },
      { level: "low", text: "New York governing law — both parties should confirm this is practical for enforcement given their locations." },
    ],
  },
  6: {
    docId: 6,
    whatItDoes: "A master services agreement (MSA) with Mercer Digital covering the ongoing provision of digital transformation consulting services. This agreement governs all work done under separately issued Statements of Work (SOWs). Think of it as the umbrella agreement — each new project needs its own SOW, but this MSA sets the universal rules that apply to all of them.",
    keyObligations: [
      { party: "Vendor", obligation: "Deliver all services described in each Statement of Work to a professional standard" },
      { party: "Vendor", obligation: "Assign qualified personnel to each engagement and replace them promptly if requested" },
      { party: "Vendor", obligation: "Provide project status reports as agreed in each SOW" },
      { party: "Customer", obligation: "Pay invoices within 30 days of receipt", deadline: "Net 30 per invoice" },
      { party: "Customer", obligation: "Provide timely access to systems, data, and personnel required for service delivery" },
      { party: "Both parties", obligation: "Maintain confidentiality of all information shared during the engagement" },
    ],
    deadlines: [
      { label: "Invoice payment", detail: "All invoices due Net 30 — late payments accrue interest at 1.5% per month", type: "payment" },
      { label: "Convenience termination", detail: "Either party can end the MSA with 90 days written notice", type: "notice" },
      { label: "SOW-specific deadlines", detail: "Each Statement of Work sets its own project milestones and delivery dates", type: "delivery" },
    ],
    ifSomethingGoesWrong: "Force majeure events (disasters, pandemics, government actions) excuse performance without liability. For other breaches, the breaching party has 30 days to cure. Liability is capped at fees paid in the prior 12 months. Disputes go to AAA arbitration. If services are stopped mid-project, the vendor must deliver all work product completed to date.",
    riskFlags: [
      { level: "medium", text: "No SLA or uptime guarantee — services are provided on a 'best efforts' basis. For critical digital infrastructure work, consider adding specific performance metrics in each SOW." },
      { level: "medium", text: "Indemnification is limited to IP infringement claims only — broader breach scenarios are not covered. This should be expanded at renewal." },
      { level: "low", text: "Force majeure clause is broad and includes 'labor disputes' — vendor could potentially use this to excuse delays caused by internal staffing issues." },
    ],
  },
  10: {
    docId: 10,
    whatItDoes: "A one-way (unilateral) non-disclosure agreement where only our client has obligations — StrataCo shares their confidential information, and our client must protect it. StrataCo has no confidentiality obligations to our client under this agreement. This structure heavily favors StrataCo and reflects their standard commercial NDA template.",
    keyObligations: [
      { party: "Receiving Party", obligation: "Protect all information StrataCo marks as 'Confidential' with strict security measures" },
      { party: "Receiving Party", obligation: "Use StrataCo's confidential information only for evaluating the specified business opportunity — nothing else" },
      { party: "Receiving Party", obligation: "Immediately notify StrataCo if legally compelled to disclose their information" },
      { party: "Receiving Party", obligation: "Return or destroy all confidential materials within 10 days of termination or request" },
    ],
    deadlines: [
      { label: "Agreement expiry", detail: "Agreement expires Jan 18, 2025 — no auto-renewal", type: "renewal" },
      { label: "Confidentiality survival", detail: "Confidentiality obligations survive for only 1 year after expiry — ends Jan 2026", type: "other" },
      { label: "Material return deadline", detail: "All StrataCo materials must be returned or certified destroyed within 10 days of termination", type: "delivery" },
    ],
    ifSomethingGoesWrong: "StrataCo can seek immediate injunctive relief anywhere in the world — no bond required, no arbitration needed first. Our client is liable for all damages including consequential losses (unusual — most NDAs exclude this). The agreement is governed by New York law.",
    riskFlags: [
      { level: "high", text: "Unilateral structure — our client has all the obligations, StrataCo has none. Any information our client shares with StrataCo has zero contractual protection." },
      { level: "high", text: "1-year confidentiality survival is critically short for technology or trade secret information. StrataCo's information is unprotected after Jan 2026 under this agreement." },
      { level: "high", text: "Consequential damages are NOT excluded for our client — StrataCo could sue for lost profits if there's a breach. This is an unusually aggressive provision." },
      { level: "medium", text: "No compelled disclosure procedure — if our client is subpoenaed, there's no clear contractual obligation to notify StrataCo first, which could trigger a breach claim." },
    ],
  },
};

export function getDealBriefFallback(docId: number): DealBrief {
  const doc = DOCUMENTS.find(d => d.id === docId);
  const type = doc?.type ?? "Agreement";
  const counterparty = DOCUMENT_COUNTERPARTY[docId] ?? "the counterparty";
  return {
    docId,
    whatItDoes: `This ${type} governs the commercial relationship between the firm's client and ${counterparty}. It establishes the core terms of the engagement including each party's rights, obligations, and the consequences of non-performance. The agreement has been executed and is currently in force.`,
    keyObligations: [
      { party: "Both parties", obligation: "Perform all obligations set out in this agreement in good faith and in a timely manner" },
      { party: "Both parties", obligation: "Maintain confidentiality of all non-public information shared during the engagement" },
      { party: "Both parties", obligation: "Promptly notify the other party of any material issue that may affect performance" },
    ],
    deadlines: [
      { label: "Agreement review date", detail: "Review this agreement annually to confirm terms remain commercially appropriate", type: "other" },
      { label: "Notice period", detail: "Check specific agreement for applicable notice periods before taking any termination action", type: "notice" },
    ],
    ifSomethingGoesWrong: "In the event of a breach, the non-breaching party should provide written notice and allow a reasonable cure period. If the breach is not remedied, the non-breaching party may seek remedies as specified in the agreement, which may include termination and/or damages. Dispute resolution terms apply as set out in the governing law section.",
    riskFlags: [
      { level: "medium", text: "Review indemnification provisions to confirm they are mutual and balanced." },
      { level: "low", text: "Confirm all notice periods and deadlines are calendared to avoid inadvertent lapses." },
    ],
  };
}

// ─── COUNTERPARTY INTELLIGENCE ────────────────────────────────────────────────

export type PushbackClause = {
  clause: string;
  frequency: "Always" | "Usually" | "Sometimes";
  note: string;
};

export type AcceptedClause = {
  clause: string;
  language: string;
  docId: number;
  date: string;
};

export type CounterpartyDeal = {
  docId: number;
  type: string;
  attorney: string;
  date: string;
  outcome: "Favorable" | "Neutral" | "Unfavorable";
};

export type CounterpartyProfile = {
  id: string;
  name: string;
  industry: string;
  description: string;
  totalDeals: number;
  primaryAttorney: string;
  pushbackClauses: PushbackClause[];
  acceptedClauses: AcceptedClause[];
  neverAccepted: string[];
  deals: CounterpartyDeal[];
  negotiationTips: string[];
};

export const COUNTERPARTIES: CounterpartyProfile[] = [
  {
    id: "cloudstream",
    name: "Cloudstream Inc.",
    industry: "Cloud Infrastructure",
    description: "Enterprise cloud platform company. Sophisticated in-house legal team. Generally cooperative but thorough.",
    totalDeals: 3,
    primaryAttorney: "Sally Chen",
    pushbackClauses: [
      { clause: "Data Security Standards", frequency: "Always", note: "Resists specific certification requirements (SOC 2, ISO 27001). Prefers 'reasonable safeguards' language and has succeeded in keeping it vague." },
      { clause: "Customer Audit Rights", frequency: "Usually", note: "Will agree to annual audit rights but insists on 30-day advance notice and no disruption to operations." },
      { clause: "SLA Metrics", frequency: "Usually", note: "Pushes back on specific uptime guarantees above 99.5%. Accepted 99.9% once but required a 3-month negotiation." },
    ],
    acceptedClauses: [
      { clause: "Mutual Indemnification", language: "Vendor covers IP infringement claims; Customer covers data-related claims. Standard mutual structure with balanced obligations.", docId: 1, date: "Jan 12, 2024" },
      { clause: "12-Month Liability Cap", language: "Total cumulative liability capped at fees paid in the preceding 12 months. Mutual exclusion of consequential damages.", docId: 1, date: "Jan 12, 2024" },
      { clause: "Delaware Governing Law", language: "Delaware law with AAA Commercial Arbitration. Single arbitrator. Injunctive relief preserved for IP and confidentiality breaches.", docId: 1, date: "Jan 12, 2024" },
    ],
    neverAccepted: [
      "Unlimited liability or uncapped indemnification on either side",
      "Mandatory SOC 2 Type II certification as a contract condition",
      "Real-time audit access or unannounced audits",
      "Source code escrow or access obligations",
    ],
    deals: [
      { docId: 1, type: "SaaS Agreement", attorney: "Sally Chen", date: "Jan 12, 2024", outcome: "Favorable" },
      { docId: 0, type: "SaaS Amendment #1", attorney: "Sally Chen", date: "Jun 2023", outcome: "Neutral" },
      { docId: 0, type: "NDA (Pre-deal)", attorney: "Sally Chen", date: "Aug 2022", outcome: "Favorable" },
    ],
    negotiationTips: [
      "Their General Counsel, Mark Lindsey, has final sign-off on all deviations from their standard form.",
      "Cloudstream responds well to redlines that reference industry benchmarks (ABA model forms). Frame asks as 'market standard'.",
      "They move quickly — typically 2 rounds of comments. Don't over-negotiate minor points or they disengage.",
      "Security language is their biggest sticking point. Consider a side letter for security commitments rather than fighting it in the main agreement.",
    ],
  },
  {
    id: "strataco",
    name: "StrataCo",
    industry: "Enterprise Software",
    description: "Mid-market software company with aggressive standard-form NDAs. Always starts from their paper. Difficult to move on confidentiality structure.",
    totalDeals: 2,
    primaryAttorney: "Rachel Kim",
    pushbackClauses: [
      { clause: "Mutual NDA Structure", frequency: "Always", note: "Insists on unilateral NDA protecting only their information. Has never agreed to mutual structure across 2 engagements. Come prepared to concede this or spend significant time negotiating." },
      { clause: "Confidentiality Survival Period", frequency: "Always", note: "Pushes hard for 1-year survival. They view longer periods as commercially unreasonable. 2 years is the most they have ever accepted." },
      { clause: "Compelled Disclosure Procedure", frequency: "Usually", note: "Prefers no compelled disclosure obligation. Will accept a 'reasonable efforts' standard but resists a specific notice requirement." },
    ],
    acceptedClauses: [
      { clause: "1-Year Agreement Term", language: "Agreement term of one (1) year from Effective Date. No automatic renewal.", docId: 10, date: "Jan 18, 2024" },
      { clause: "New York Governing Law", language: "Governed by New York law. Disputes resolved in New York state courts. Injunctive relief preserved without bond requirement.", docId: 10, date: "Jan 18, 2024" },
    ],
    neverAccepted: [
      "Mutual NDA — any attempt results in significant delay",
      "3-year or longer confidentiality survival period",
      "Mandatory arbitration (prefers litigation in New York courts)",
      "Automatic renewal provisions of any kind",
    ],
    deals: [
      { docId: 10, type: "NDA (Unilateral)", attorney: "Rachel Kim", date: "Jan 18, 2024", outcome: "Unfavorable" },
      { docId: 0, type: "NDA (Unilateral)", attorney: "Rachel Kim", date: "Mar 2022", outcome: "Unfavorable" },
    ],
    negotiationTips: [
      "StrataCo always sends their own NDA template first. Do not send ours — they will reject it outright.",
      "Focus negotiation energy on the confidentiality survival period. 1 year is unacceptable for technology disclosures — push for 2 years minimum.",
      "If our client will be sharing any confidential information, negotiate a separate side letter for reciprocal protection rather than fighting their template.",
      "Outside counsel is Harris & Bloom in NYC. They are responsive but slow — budget 3–4 weeks for NDA turnaround.",
      "Rachel Kim has the most context on StrataCo's positions — loop her in early even if she isn't leading the matter.",
    ],
  },
  {
    id: "novatech",
    name: "NovaTech Labs",
    industry: "AI / Machine Learning",
    description: "Early-stage AI startup with limited in-house legal resources. One part-time in-house counsel. Responsive but inexperienced in commercial contract negotiation.",
    totalDeals: 2,
    primaryAttorney: "Sally Chen",
    pushbackClauses: [
      { clause: "Mutual Indemnification", frequency: "Usually", note: "Initially demanded vendor-only indemnification in first deal. Accepted mutual structure after 2 rounds. Now more familiar with the concept — less resistance expected." },
      { clause: "SOC 2 / Security Certification", frequency: "Always", note: "Cannot meet SOC 2 requirements as an early-stage startup. Will accept 'reasonable safeguards' language and annual penetration testing instead." },
      { clause: "Data Breach Notification Timeline", frequency: "Sometimes", note: "Pushed back on 72-hour requirement in first deal. Accepted it eventually. Should be non-negotiable on our side." },
    ],
    acceptedClauses: [
      { clause: "Mutual Indemnification", language: "Each party indemnifies the other for IP infringement and data-related claims within their respective control. Standard exclusions for modifications and third-party combinations.", docId: 2, date: "Jan 8, 2024" },
      { clause: "Delaware Arbitration", language: "AAA Commercial Arbitration in Wilmington, Delaware. Single arbitrator. Award enforceable in any court.", docId: 2, date: "Jan 8, 2024" },
      { clause: "12-Month Liability Cap", language: "Total liability capped at fees paid in prior 12 months. Consequential damages mutually excluded with standard carve-outs.", docId: 2, date: "Jan 8, 2024" },
    ],
    neverAccepted: [
      "SOC 2 Type II certification as a contractual requirement",
      "Unlimited liability exposure for data breaches",
      "Source code access or escrow obligations",
      "Per-seat usage audit rights (too operationally complex for their team)",
    ],
    deals: [
      { docId: 2, type: "SaaS Agreement", attorney: "Sally Chen", date: "Jan 8, 2024", outcome: "Neutral" },
      { docId: 0, type: "NDA (Mutual)", attorney: "Sally Chen", date: "Sep 2022", outcome: "Favorable" },
    ],
    negotiationTips: [
      "Single point of contact is Priya Nair, part-time General Counsel. She covers all legal matters — be concise and prioritize issues clearly.",
      "NovaTech is growth-stage and values speed. Don't over-negotiate — they've walked away from deals when legal slowed things down.",
      "Use the 2021 NDA as a precedent to anchor mutual structure. They've accepted it before.",
      "Data security is their weakness — their infrastructure is AWS-hosted but they have no formal security program. Consider adding specific technical requirements in a security exhibit.",
      "At renewal, renegotiate the missing data security section and the one-sided indemnification — these were concessions based on their startup status.",
    ],
  },
  {
    id: "vexora",
    name: "Vexora Corp.",
    industry: "Industrial Technology",
    description: "PE-backed industrial tech company acquired in 2023. Sophisticated deal team — outside counsel is Latham & Watkins. Expect aggressive negotiation on every point.",
    totalDeals: 2,
    primaryAttorney: "Thomas Reed",
    pushbackClauses: [
      { clause: "Representation Survival Period", frequency: "Always", note: "Always pushes for 12-month survival. Firm standard is 18 months. After long negotiation, accepted 18 months in the APA — use as precedent." },
      { clause: "Indemnification Cap", frequency: "Always", note: "Pushes for indemnification cap at 10% of purchase price. Accepted 15% in 2023 APA after significant negotiation. Do not open below 15%." },
      { clause: "Material Adverse Effect Definition", frequency: "Always", note: "Their counsel (Latham) uses an extremely narrow MAE definition that excludes industry-wide effects, market conditions, and regulatory changes. Negotiate each exclusion individually." },
    ],
    acceptedClauses: [
      { clause: "18-Month Rep Survival", language: "All representations and warranties survive closing for a period of eighteen (18) months. Fundamental representations survive indefinitely.", docId: 3, date: "Feb 20, 2024" },
      { clause: "15% Purchase Price Indemnification Cap", language: "Aggregate indemnification liability capped at 15% of the total Purchase Price paid at closing, subject to basket and deductible thresholds.", docId: 3, date: "Feb 20, 2024" },
      { clause: "Delaware Governing Law", language: "Governed by Delaware law. Disputes resolved by Delaware Court of Chancery, which has exclusive jurisdiction.", docId: 3, date: "Feb 20, 2024" },
    ],
    neverAccepted: [
      "Uncapped indemnification for any rep/warranty breach",
      "Survival periods longer than 18 months for operational representations",
      "Seller's retained liability for pre-closing tax matters beyond the standard escrow",
      "Specific performance as a remedy for minor covenant breaches",
    ],
    deals: [
      { docId: 3, type: "Asset Purchase Agreement", attorney: "Thomas Reed", date: "Feb 20, 2024", outcome: "Favorable" },
      { docId: 9, type: "Asset Purchase Agreement", attorney: "Thomas Reed", date: "Jan 22, 2024", outcome: "Neutral" },
    ],
    negotiationTips: [
      "Outside counsel is David Park at Latham & Watkins (LA office). Highly experienced M&A attorney — do not underestimate him.",
      "Vexora is backed by Warwick Capital PE. The fund is under pressure to close — use timeline as leverage if negotiations stall.",
      "Always anchor with 18-month rep survival and 15% indemnification cap. These are now documented precedents from the 2023 APA.",
      "Thomas Reed led both prior deals — he has deep context on their positions and the PE sponsor's priorities. Essential to include him from day one.",
      "Request a representations and warranties insurance (RWI) policy discussion early — Vexora is open to this and it can bridge indemnification gaps.",
    ],
  },
  {
    id: "blueshift",
    name: "Blueshift AI",
    industry: "AI Software",
    description: "Returning SaaS client — good relationship with the firm. Generally cooperative. Legal handled by their CFO with outside counsel on complex issues.",
    totalDeals: 2,
    primaryAttorney: "Sally Chen",
    pushbackClauses: [
      { clause: "Liability Cap Amount", frequency: "Usually", note: "Consistently tries to reduce from 12-month to 6-month fee cap. Has accepted 12-month cap when we explained the firm-standard rationale clearly." },
      { clause: "Convenience Termination", frequency: "Sometimes", note: "Prefers 60-day convenience termination. Accepted 90-day in 2021 agreement — cite this precedent if they push back again." },
      { clause: "Audit Rights", frequency: "Sometimes", note: "Wants to limit audit rights to annual only with 45-day advance notice. We've typically accepted this with a carve-out for security incident audits." },
    ],
    acceptedClauses: [
      { clause: "Mutual Indemnification", language: "Standard mutual indemnification — vendor covers IP infringement, customer covers data claims. Balanced obligations with standard exclusions.", docId: 11, date: "Jan 14, 2024" },
      { clause: "12-Month Liability Cap", language: "12-month fee cap accepted. Consequential damages mutually excluded. Standard exceptions for fraud and confidentiality breach.", docId: 11, date: "Jan 14, 2024" },
      { clause: "Delaware Governing Law", language: "Delaware law with AAA arbitration. Same structure as 2019 engagement — Blueshift accepted without pushback.", docId: 11, date: "Jan 14, 2024" },
    ],
    neverAccepted: [
      "Uncapped liability for data breaches (even with a carve-out from the general cap)",
      "Source code disclosure or access rights",
      "Less than 30 days notice for price changes",
      "Unilateral amendment rights for the vendor",
    ],
    deals: [
      { docId: 11, type: "SaaS Agreement", attorney: "Sally Chen", date: "Jan 14, 2024", outcome: "Favorable" },
      { docId: 0, type: "SaaS Agreement (prior)", attorney: "Sally Chen", date: "Mar 2021", outcome: "Favorable" },
    ],
    negotiationTips: [
      "Strong relationship — Sally Chen has handled both deals. Use this continuity as an asset when negotiating.",
      "Primary contact is Wei Zhang (CFO who handles legal). He's commercially oriented — frame all legal asks in business terms.",
      "Reference the 2021 agreement throughout. Blueshift values consistency and will often accept prior positions to avoid re-litigation.",
      "They move fast once trust is established. First draft to execution typically takes 3 weeks with Blueshift.",
      "Watch for scope creep in their requirements — they sometimes try to expand platform usage beyond licensed seats at renewal.",
    ],
  },
];
