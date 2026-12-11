import React, { useEffect } from "react";
import "./team.css";

const people = [
  {
    "name": "Mai Thu Giang",
    "role": "Incident research",
    "bio": "Studies what an investigator needs to reconstruct an unexpected agent write.",
    "image": "/team-portraits/mai-thu-giang.jpg"
  },
  {
    "name": "Phạm Khắc Duy",
    "role": "Trace engineering",
    "bio": "Links event records to system changes so reviewers can reconstruct what happened.",
    "image": "/team-portraits/pham-khac-duy.jpg"
  },
  {
    "name": "Lương Quỳnh Giao",
    "role": "Review design",
    "bio": "Designs handoffs that keep open questions, evidence, and next actions clear.",
    "image": "/team-portraits/luong-quynh-giao.jpg"
  }
];

export function Team({ standalone = false, showPageLink = false }) {
  const Heading = standalone ? "h1" : "h2";
  useEffect(() => {
    if (!window.location.hash.endsWith("#team")) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("team")?.scrollIntoView();
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="portfolio-team team-tracetriage" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Ho Chi Minh City, Vietnam</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the TraceTriage team</Heading>
          <p>Three roles behind a human-led response to an agent incident.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {showPageLink && <p className="portfolio-team-page-link"><a href="/team">View the Team page</a></p>}
        <p className="portfolio-team-note">Illustrative team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
