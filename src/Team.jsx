import React from "react";
import { Link } from "react-router-dom";
import "./team.css";

const disciplines = [
  {
    role: "Survey interpretation",
    image: "/portraits/survey-interpretation.webp",
    summary: "We line up the survey shot and the utility record at the same crossing, then check which surface each depth was measured from.",
  },
  {
    role: "Evidence design",
    image: "/portraits/evidence-design.webp",
    summary: "We put the section drawing beside its source so the reviewer can see where a measured depth ends and an assumption begins.",
  },
];

export default function Team({ full = false }) {
  const Title = full ? "h1" : "h2";
  const Role = full ? "h2" : "h3";
  return (
    <section className={`people-study ${full ? "people-page" : "people-preview"}`} aria-label="CrossingDepth team">
      <div className="people-wrap">
        <div className="people-heading">
          <p className="people-label">CrossingDepth team</p>
          <Title>Below the crossing</Title>
        </div>
        <div className="people-row">
          {disciplines.map(({ role, image, summary }) => (
            <article key={role}>
              <div className="people-photo">
                <img src={image} width="502" height="502" alt="" loading="lazy" />
              </div>
              <div className="people-text">
                <Role>{role}</Role>
                {full && <p>{summary}</p>}
              </div>
            </article>
          ))}
        </div>
        <div className="people-tail">
          <small>Illustrative portraits</small>
          <Link to={full ? "/demo" : "/team"}>
            {full ? "Inspect a crossing" : "Explore the team"} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
