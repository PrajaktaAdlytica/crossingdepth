import React from "react";
import { Link, useParams } from "react-router-dom";
import { products, SIM } from "./data";
import {
  ProductPlate,
  Pilot,
  Pricing,
  Workflow,
  Roles,
  Feedback,
  Problem,
} from "./Home";
import { CTA, TextLink, Label, Sim, FAQ, Finale, Plan } from "./ui";
import Intake from "./Intake";
import { Inspection } from "./Inspection";
export function Product() {
  const { slug } = useParams();
  const p = products.find((k) => k.slug === slug);
  if (!p) return <Missing />;
  let next = products[(products.indexOf(p) + 1) % 4];
  return (
    <>
      <ProductPlate p={p} detail />
      <section className="article-grid pad">
        <div>
          <Label>{p.user}</Label>
          <h2 data-scroll-copy="">{p.line}</h2>
        </div>
        <div data-scroll-copy="right">
          <h3>{p.question}</h3>
          <p>{p.answer}</p>
          <dl className="facts">
            <div>
              <dt>Inputs</dt>
              <dd>{p.input}</dd>
            </div>
            <div>
              <dt>Output</dt>
              <dd>{p.output}</dd>
            </div>
          </dl>
          <TextLink to={"/demo?case=" + p.caseId}>
            Open {p.caseId} in the workbench
          </TextLink>
        </div>
      </section>
      <Inspection p={p} />
      <section className="related pad">
        <TextLink to="/products">All four products</TextLink>
        <TextLink to={"/products/" + next.slug}>Next · {next.name}</TextLink>
      </section>
      <Finale />
    </>
  );
}
function Intro({ eyebrow, title, copy, children }) {
  return (
    <section className="intro pad">
      <Label>{eyebrow}</Label>
      <h1 data-scroll-copy="">{title}</h1>
      <p>{copy}</p>
      {children}
    </section>
  );
}
export function Portfolio() {
  return (
    <>
      <Intro
        eyebrow="Product suite"
        title="From crossing ID to reviewed register."
        copy="Choose the part of the review you need to inspect. Depth Evidence leads the paid evaluation."
      />
      <section className="portfolio">
        {products.map((p) => (
          <ProductPlate p={p} key={p.slug} />
        ))}
      </section>
    </>
  );
}
export function Platform() {
  return (
    <>
      <Intro
        eyebrow="Platform"
        title="One crossing ID through four reviews."
        copy="Follow the drawing revision, check the candidate exposure, establish the height reference and carry the review into the register."
      >
        <CTA to="/demo">Open the workbench</CTA>
      </Intro>
      <Workflow />
      <section className="reading pad">
        <h2 data-scroll-copy="right">How a claim becomes a record</h2>
        <p>
          Design and survey exports establish candidate crossings. Document and
          geospatial models suggest links to test-hole photos, notes and
          drawings. A reviewer checks the exact line and measurement basis.
        </p>
        <p>
          Height conversions and minimum-clearance calculations require verified
          units and references, defined geometry and explicit positioning and
          height tolerances. The original observation, source revision and
          reviewer disposition travel with the export.
        </p>
        <TextLink to="/trust">See data responsibilities</TextLink>
      </section>
    </>
  );
}
export function PilotPage() {
  return (
    <>
      <h1 className="sr-only">Paid Depth Evidence pilot</h1>
      <Pilot />
      <section className="reading pad">
        <h2 data-scroll-copy="">
          Agree the comparison before opening the cases.
        </h2>
        <ol>
          <li>
            <b>Choose the sample.</b> A budget owner funds the evaluation, the
            data owner authorizes the sample and a named survey lead accepts the
            scoring plan.
          </li>
          <li>
            <b>Freeze the baseline.</b> Run the strongest current contractor
            workflow and Depth Evidence on the same 60 previously exposed
            crossings. Hold back the survey lead’s closed record for scoring.
          </li>
          <li>
            <b>Score the disagreements.</b> Count wrong-hole citations among
            scorable cited holes, and false verified status among scorable
            supported findings. Report numerator, denominator, abstentions and
            counts per 60 for both methods.
          </li>
          <li>
            <b>Decide what follows.</b> Agree acceptable error trade-offs,
            implementation effort and renewal criteria. Test expansion from a
            single corridor to utility-owner standards across projects.
          </li>
        </ol>
        <details className="sample-account">
          <summary>Inspect a sample pilot account</summary>
          <Label>Demo · Simulated data</Label>
          <h3>North Reach Civil</h3>
          <p>
            J. Sen, utility coordination lead, sponsors one proposed 60-crossing
            corridor. K. Orr owns the source records. A. Vale owns survey
            review.
          </p>
          <p>
            <b>Baseline:</b> Design and clash exports with specialist review of
            hole logs. <b>Next action:</b> Confirm budget ownership, data
            authorization and paired scoring. Funding is pending.
          </p>
        </details>
      </section>
      <Intake />
    </>
  );
}
export function PricingPage() {
  return (
    <>
      <h1 className="sr-only">CrossingDepth pricing</h1>
      <Pricing />
      <section className="reading pad">
        <h2 data-scroll-copy="">What happens after the evaluation?</h2>
        <p>
          Review wrong-hole references and false verified status against the
          survey lead’s record. Confirm annual scope, entitlements, the billing
          unit and renewal criteria together. The proposed annual price remains
          a discovery hypothesis.
        </p>
        <TextLink to="/pilot">See the pilot methodology</TextLink>
      </section>
      <Finale />
    </>
  );
}
const articles = {
  "/about": [
    "Company",
    "The depth belongs to a crossing.",
    "CrossingDepth is a research-stage concept for civil infrastructure teams. Survey and clash reviewers need to follow a modeled depth back to the field exposure that supports it.",
    [
      [
        "Our mission",
        "Give survey and clash reviewers a shared record for verified depth at the crossing their crew will build.",
      ],
      [
        "Who it serves",
        "Utility coordination leads sponsor the review. Subsurface data managers maintain source revisions. The designated engineer approves clearance.",
      ],
      [
        "Where we start",
        "Depth Evidence leads a funded retrospective on one authorized corridor. Wider owner standards are an expansion hypothesis.",
      ],
    ],
  ],
  "/trust": [
    "Record permissions",
    "Agree the boundaries of the review.",
    "Start with a scoped set of records and name the people responsible for providing, reviewing and exporting them.",
    [
      [
        "Data owner",
        "Authorize the sample, agree transfer and retention arrangements and identify permitted recipients.",
      ],
      [
        "Survey lead",
        "Establish positional and height tolerances, the transformation basis, acceptable error trade-offs and the reference scoring record.",
      ],
      [
        "Designated engineer",
        "Review the evidence and make the clearance decision under the project’s own standards.",
      ],
    ],
  ],
  "/privacy": [
    "Privacy",
    "Privacy and demo data.",
    "The workbench uses invented records. Do not enter project records or identifying field notes into public forms.",
    [
      [
        "Demo storage",
        "Reviewer actions and a small list of event types are kept in session storage in this browser. Reset Demo clears local review decisions. Case notes, source contents and contact fields are excluded from analytics.",
      ],
      [
        "Inquiry forms",
        "In preview mode, form entries remain in page memory and may be downloaded by the visitor. When an operator enables delivery, the form sends the entered details to the configured inquiry service for follow-up with permission.",
      ],
      [
        "Pilot records",
        "Project record transfers, data access, retention, deletion and export recipients are agreed with the data owner before receiving a pilot sample. This preview notice needs operator-specific contact and retention details before public intake.",
      ],
    ],
  ],
  "/results": [
    "Evaluation and feedback",
    "What would count as a better review?",
    "Compare Depth Evidence with the strongest existing process on the same closed crossings.",
    [
      [
        "Wrong-hole references",
        "Count scorable citations to holes at another crossing or utility line. Report the cited-hole denominator for each method.",
      ],
      [
        "False verified status",
        "Count cases labeled supported when the survey lead judges the evidence insufficient. Report the supported-case denominator and count per 60 assigned.",
      ],
      [
        "Publication status",
        "Results await a funded evaluation. Publish measured figures with sample, timeframe and methodology, and obtain permission for attributable feedback.",
      ],
    ],
  ],
  "/resources/wrong-hole-reference": [
    "Annotated crossing / Fictional case",
    "The depth was measured. The citation was wrong.",
    "D-04 Rev C labels 0.48 m of clearance as verified. The cited hole, TH-09, exposed Line B. CD-017 is on Line A.",
    [
      [
        "Drawing · D-04 Rev C",
        "The design schedule supplies the claim and candidate crossing ID.",
      ],
      [
        "Exposure · TH-09 Rev 2",
        "The field note and photograph identify the parallel line. The location does not establish direct support for CD-017.",
      ],
      [
        "Disposition · Unresolved",
        "The reviewer keeps CD-017 open and requests a field record tied to Line A. The original drawing claim stays visible.",
      ],
    ],
  ],
};
export function Article({ path }) {
  const [k, h, p, sections] = articles[path];
  return (
    <>
      <Intro eyebrow={k} title={h} copy={p} />
      {path.includes("wrong-hole") && (
        <div className="case-figure">
          <Plan dark />
          <Sim />
        </div>
      )}
      <section className="reading pad">
        {sections.map(([n, v]) => (
          <div key={n}>
            <h2 data-scroll-copy="">{n}</h2>
            <p>{v}</p>
          </div>
        ))}
        <TextLink
          to={path.includes("wrong-hole") ? "/demo?case=CD-017" : "/contact"}
        >
          {path.includes("wrong-hole")
            ? "Try the decision"
            : "Contact CrossingDepth"}
        </TextLink>
      </section>
      {path === "/results" ? <Feedback /> : <Finale />}
    </>
  );
}
export function Resources() {
  return (
    <>
      <Intro
        eyebrow="Resources"
        title="Field notes for crossing review."
        copy="Inspect one annotated crossing, the paired scoring method and the responsibilities around a review."
      />
      <div className="resource-list pad">
        {[
          [
            "When the test hole belongs to the parallel line",
            "/resources/wrong-hole-reference",
          ],
          ["How to score a 60-crossing evaluation", "/pilot#scorecard"],
          ["Who can provide, review and export records?", "/trust"],
        ].map(([n, u]) => (
          <TextLink to={u} key={u}>
            {n}
          </TextLink>
        ))}
      </div>
      <section className="reading pad">
        <h2 data-scroll-copy="">Existing review tools</h2>
        <p>
          Consider modeling, mapping and field capture when choosing the
          strongest baseline for a paid comparison.
        </p>
        <ul className="market-links">
          <li>
            3D utility modeling and clash workflows.{" "}
            <a href="https://www.bentley.com/en/products/openroads-designer/">
              Bentley OpenRoads Designer ↗
            </a>
          </li>
          <li>
            Multisensor mapping for a cross-bore investigation.{" "}
            <a href="https://www.exodigo.com/projects/legacy-cross-bore-program">
              Exodigo project account ↗
            </a>
          </li>
          <li>
            Utility evidence capture, photographs and linked features.{" "}
            <a href="https://pointman.com/features/">ProStar PointMan ↗</a>
          </li>
        </ul>
      </section>
    </>
  );
}
export function Extra({ path }) {
  if (path === "/solutions")
    return (
      <>
        <Intro
          eyebrow="Solutions"
          title="Bring the right evidence to each review."
          copy="Choose the question that matches your role. Each route leads to the source, reference or decision you need."
        />
        <Roles />
        <Finale />
      </>
    );
  if (path === "/why-change")
    return (
      <>
        <h1 className="sr-only">Why crossing review matters</h1>
        <Problem />
        <Finale />
      </>
    );
  if (path === "/sign-in")
    return (
      <Intro
        eyebrow="Concept workspace access"
        title="Open your review workspace."
        copy="Enter North Reach as a sample survey reviewer. The workspace uses fictional cases and stores your decisions locally."
      >
        <div className="actions">
          <CTA to="/demo">Enter sample workspace</CTA>
          <TextLink to="/contact">Request workspace access</TextLink>
        </div>
      </Intro>
    );
  const k = path === "/contact" ? "contact" : "demo";
  return (
    <>
      <h1 className="sr-only">
        {k === "contact" ? "Contact CrossingDepth" : "Request a guided demo"}
      </h1>
      <Intake kind={k} />
    </>
  );
}
export function Missing() {
  return (
    <Intro
      eyebrow="404 / Missing page"
      title="That sheet is outside this set."
      copy="Return to the product index or open a fictional crossing."
    >
      <div className="actions">
        <CTA to="/products">View products</CTA>
        <TextLink to="/demo">Explore the demo</TextLink>
      </div>
    </Intro>
  );
}
export const articlePaths = Object.keys(articles);
