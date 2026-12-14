export const SIM = "DEMO · SIMULATED DATA";
export const products = [
  {
    slug: "crossing-inventory",
    name: "Crossing Inventory",
    line: "Give every crossing a traceable starting point.",
    copy: "Compile crossing IDs and source revisions from design and survey exports. Keep the drawing that sent each crossing into review.",
    cta: "Inspect crossing revisions",
    asset: "inventory",
    alt: "Three translucent survey drawings showing revision changes",
    input: "Design crossing schedule, drawing revision and survey export",
    user: "Subsurface data manager",
    output: "An indexed crossing and its source revisions",
    question: "What changed on this sheet?",
    answer:
      "Compare D-04 Rev B with Rev C. The candidate exposure remains tied to a named line and drawing, ready for the survey reviewer.",
    caseId: "CD-017",
  },
  {
    slug: "depth-evidence",
    name: "Depth Evidence",
    line: "Which field record supports this crossing?",
    copy: "Open the field record behind a modeled depth. Check the photograph, field note and drawing against the exact utility line.",
    cta: "Inspect the field record",
    asset: "exposure",
    alt: "Illustrative field photograph of a test hole exposing a pipe below asphalt",
    input: "Test-hole photograph, field note and design drawing",
    user: "Survey reviewer",
    output: "A reviewed finding or a documented gap",
    question: "Which line did the crew expose?",
    answer:
      "Follow the citation to TH-09. Its field note names Line B. The intended crossing is on Line A. Leave the target unresolved and record the reason.",
    caseId: "CD-017",
  },
  {
    slug: "datum-review",
    name: "Datum Review",
    line: "Put every height on a named reference.",
    copy: "Check the original units, vertical datum and uncertainty. Keep the conversion basis alongside the source observation.",
    cta: "Inspect the reference",
    asset: "datum",
    alt: "Two illustrative survey staffs on a pale green surface",
    input: "Original observation, survey control, units and uncertainty",
    user: "Clash and survey reviewers",
    output: "A checked reference basis or a held conversion",
    question: "Can these heights be compared?",
    answer:
      "CD-024 identifies the location, but the field note omits its vertical reference. Hold the calculation and request clarification from the record owner.",
    caseId: "CD-024",
  },
  {
    slug: "clearance-register",
    name: "Clearance Register",
    line: "Hand off the crossing and its review history.",
    copy: "Export surveyed, inferred and unresolved cases with the source revision, reviewer and reason attached.",
    cta: "Inspect a reviewed export",
    asset: null,
    alt: "",
    input:
      "Crossing ID, evidence class, review decision and permission to export",
    user: "Utility coordination lead",
    output: "A traceable register for the designated engineer",
    question: "What remains open at handoff?",
    answer:
      "Carry exceptions beside directly supported findings. The engineer receives the review status, original reference and outstanding actions together.",
    caseId: "CD-031",
  },
];
export const cases = [
  {
    id: "CD-017",
    short: "Wrong line cited",
    target: "Line A",
    drawing: "D-04 · Rev C",
    source: "TH-09 · Rev 2",
    note: "FN-09 and photograph P09-1 identify Line B. CD-017 is on the parallel Line A.",
    date: "01 Dec 2026",
    reference: "Identity mismatch",
    suggest: "TH-09 may support the 0.48 m drawing claim.",
    gap: "Wrong utility line",
    owner: "A. Vale",
    action: "Keep unresolved",
    decision: "Unresolved",
    classification: "Unresolved",
    exportStatus: "Reviewed exception",
    sources: ["D-04 Rev C", "TH-09 Rev 2", "FN-09", "P09-1"],
  },
  {
    id: "CD-024",
    short: "Reference missing",
    target: "Line C",
    drawing: "D-07 · Rev A",
    source: "FN-24 · Rev 1",
    note: "The field note identifies the target line. Its vertical reference and photo index are missing.",
    date: "30 Nov 2026",
    reference: "Vertical datum absent",
    suggest: "FN-24 may provide a usable height for this location.",
    gap: "Missing vertical reference",
    owner: "M. Reed",
    action: "Request source clarification",
    decision: "Open · clarification requested",
    classification: "Unresolved",
    exportStatus: "Open exception",
    sources: ["D-07 Rev A", "FN-24 Rev 1"],
  },
  {
    id: "CD-031",
    short: "Direct support",
    target: "Line D",
    drawing: "D-12 · Rev B",
    source: "TH-31 · Rev 1",
    note: "FN-31 and P31-A/B identify this crossing. The source elevations are 101.22 m and 100.80 m on NR-local control. Observed separation is 0.42 m.",
    date: "02 Dec 2026",
    reference: "NR-local · metres · TB-1",
    suggest: "The observation supports the recorded separation at CD-031.",
    gap: "Direct source match",
    owner: "A. Vale",
    action: "Mark evidence reviewed",
    decision: "Evidence reviewed",
    classification: "Surveyed",
    exportStatus: "Reviewed record",
    sources: ["D-12 Rev B", "TH-31 Rev 1", "FN-31", "P31-A/B"],
  },
];
export const roles = [
  ["Survey reviewer", "Does this photo support the target line?", 1],
  ["Clash reviewer", "Are both heights on the same reference?", 2],
  ["Subsurface data manager", "Which drawing revision changed?", 0],
  ["Coordination lead", "Which exceptions reach the engineer?", 3],
];
export const faqs = [
  [
    "Which records can we start with?",
    "Design and survey exports, field notes, drawings and test-hole photos from one authorized corridor. Agree the record formats and permissions during pilot scoping.",
  ],
  [
    "What if the vertical reference is missing?",
    "The case stays open. The reviewer records the gap and requests the missing reference before a conversion or minimum-clearance calculation.",
  ],
  [
    "Who approves clearance?",
    "The designated engineer approves clearance under the applicable project standards. Reviewers assemble the evidence and record the decision basis.",
  ],
  [
    "Who can export a review?",
    "Agree on authorized exporters and recipients with the data owner. The public workbench exports only fictional records.",
  ],
];
export function download(name, content, type = "text/plain") {
  const u = URL.createObjectURL(new Blob([content], { type }));
  const a = document.createElement("a");
  a.href = u;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 1500);
}
export function track(type, detail = "") {
  try {
    const key = "cd-events-v1";
    const old = JSON.parse(sessionStorage.getItem(key) || "[]");
    sessionStorage.setItem(
      key,
      JSON.stringify([...old, { type, detail, time: Date.now() }].slice(-100)),
    );
  } catch {
    /* Private browsing can disable storage. */
  }
}
