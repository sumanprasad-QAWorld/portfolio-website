import { PROFILE } from "@/data/profile";

function ArrowSvg() {
  return (
    <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path className="m-arrow__stem" d="M1 6h8" />
      <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
    </svg>
  );
}

const VALIDATION_DIAGRAM = JSON.stringify({
  layout: "hub",
  ground: "none",
  motion: { pulse: "none" },
  alt: "Quality Engineering strategy connecting Snowflake, AWS, Playwright, Postman, OpenAI, and Jira.",
  center: { label: "QA Strategy", icon: "text:SP" },
  spokes: [
    { label: "Snowflake", icon: "snowflake" },
    { label: "AWS", icon: "aws" },
    { label: "Playwright", icon: "playwright" },
    { label: "Postman", icon: "postman" },
    { label: "OpenAI", icon: "openai" },
    { label: "Jira", icon: "jira" },
  ],
});

const QUANTIPHI_ICONS = [
  { id: "openai", name: "OpenAI" },
  { id: "cursor", name: "Cursor AI" },
  { id: "playwright", name: "Playwright" },
  { id: "postman", name: "Postman" },
  { id: "aws", name: "AWS" },
  { id: "snowflake", name: "Snowflake" },
  { id: "airflow", name: "Airflow" },
  { id: "jira", name: "Jira" },
];

const ALL_SKILL_ICONS = [
  { id: "playwright", name: "Playwright" },
  { id: "postman", name: "Postman" },
  { id: "aws", name: "AWS" },
  { id: "azure", name: "Azure" },
  { id: "snowflake", name: "Snowflake" },
  { id: "postgres", name: "PostgreSQL" },
  { id: "oracle", name: "Oracle" },
  { id: "airflow", name: "Airflow" },
  { id: "openai", name: "OpenAI" },
  { id: "cursor", name: "Cursor AI" },
  { id: "jupyter", name: "Jupyter" },
  { id: "jira", name: "Jira" },
  { id: "confluence", name: "Confluence" },
  { id: "github", name: "GitHub" },
  { id: "sql", name: "SQL" },
  { id: "db", name: "Databases" },
];

export default function HomePage() {
  const emailHref = `mailto:${PROFILE.email}`;
  const quantiphi = PROFILE.experience[0];
  const cognizant = PROFILE.experience[1];
  const wipro = PROFILE.experience[2];

  return (
    <>
      <header className="nav">
        <div className="wrap nav__bar">
          <a className="skip-link" href="#top">
            Skip to content
          </a>
          <a className="nav__logo" href="#top">
            {PROFILE.name}
          </a>
          <nav className="nav__links" aria-label="Main">
            <div className="nav__item">
              <a className="nav__link" href="#about">
                About
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#experience">
                Experience
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#work">
                Work
              </a>
            </div>
            <div className="nav__item">
              <a className="nav__link" href="#skills">
                Skills
              </a>
            </div>
          </nav>
          <div className="nav__actions">
            <a className="btn btn--primary" href={emailHref}>
              Email Suman
              <ArrowSvg />
            </a>
          </div>
          <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path
                d="M2 5h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main id="top">
        {/* 1. Home / Hero */}
        <section className="hero hero-theme" data-enter="true" aria-labelledby="hero-h">
          <div className="wrap">
            <div className="hero-split-wrap">
              <div className="hero-copy-col">
                <p className="hero-notice">
                  14+ years in Data Engineering, API, AWS, and GenAI Testing
                </p>
                <h1 id="hero-h">{PROFILE.heroHeading}</h1>
                <p className="hero__lead">{PROFILE.heroLead}</p>
                <div className="hero-actions-bar">
                  <a className="btn btn--primary" href={emailHref}>
                    Email Suman
                    <ArrowSvg />
                  </a>
                  <a className="btn btn--secondary" href="#experience">
                    View experience
                  </a>
                  <div className="hero-socials" aria-label="Social links">
                    <a
                      className="social-icon-link"
                      href={PROFILE.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn profile"
                    >
                      <img
                        className="ic ic-20"
                        data-icon="linkedin"
                        src="/assets/icons/linkedin.svg"
                        alt=""
                        width={20}
                        height={20}
                      />
                    </a>
                    <a
                      className="social-icon-link"
                      href={PROFILE.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub profile"
                    >
                      <img
                        className="ic ic-20"
                        data-icon="github"
                        src="/assets/icons/github.svg"
                        alt=""
                        width={20}
                        height={20}
                      />
                    </a>
                  </div>
                </div>
              </div>
              <div className="hero-portrait-frame">
                <img
                  className="hero-portrait-img"
                  src="/IMG_20261203_010526.jpg"
                  alt="Suman Prasad"
                  width={1192}
                  height={1744}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. About Me */}
        <section
          className="section about-theme statement"
          id="about"
          data-moment="word-highlight"
          aria-labelledby="about-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="about-h">About Suman Prasad</h2>
            </div>

            <p className="mo-wh__text">
              {PROFILE.aboutStatementBefore}
              <strong>{PROFILE.aboutStatementStrong}</strong>
              {PROFILE.aboutStatementAfter}
            </p>

            <div className="grid grid--top tw:mt-6">
              <div className="span-6 stack-4">
                {PROFILE.aboutDetails.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>

              <div className="span-6 start-7 stack-4">
                <div>
                  <h3 className="tw:mb-2">Education and languages</h3>
                  <p>
                    {PROFILE.education.degree}, {PROFILE.education.institution}
                  </p>
                  <p className="tw:mt-1">
                    {PROFILE.languages.map((lang) => `${lang.name} (${lang.level})`).join(" · ")}
                  </p>
                </div>
                <div>
                  <h3 className="tw:mb-2">Industry domains</h3>
                  <ul className="pill-list">
                    {PROFILE.domains.map((domain) => (
                      <li className="pill-item" key={domain}>
                        {domain}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Work Experience */}
        <section className="section experience-theme" id="experience" aria-labelledby="experience-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="experience-h">Work experience</h2>
              <p>Enterprise Quality Engineering leadership across three organizations in Mumbai.</p>
            </div>

            <div className="exp-stack">
              <div className="grid">
                <article className="card span-8 m-nolift">
                  <p className="t-label muted tw:mb-1">
                    {quantiphi.period} ({quantiphi.duration}) · {quantiphi.location}
                  </p>
                  <h3 className="tw:mb-2">
                    {quantiphi.company} · {quantiphi.role}
                  </h3>
                  <p className="tw:mb-3">{quantiphi.summary}</p>
                  <ul className="rows">
                    <li>
                      <p>
                        Led 7 QA engineers (3 direct reports), planning, mentoring, and Agile
                        delivery.
                      </p>
                    </li>
                    <li>
                      <p>
                        Defined Quality Engineering strategy, release readiness, and risk
                        governance.
                      </p>
                    </li>
                    <li>
                      <p>
                        Validated AI workflows, ETL pipelines, APIs, and AWS cloud data platforms.
                      </p>
                    </li>
                    <li>
                      <p>
                        Used Cursor AI, Copilot, and Codeaira; validated AI accuracy, bias, and
                        hallucinations.
                      </p>
                    </li>
                    <li>
                      <p>
                        Led Playwright UI automation, Postman/Newman API tests, and Locust load
                        tests.
                      </p>
                    </li>
                  </ul>
                </article>
                <div
                  className="span-4 start-9 mosaic-panel"
                  role="img"
                  aria-label="Tools used at Quantiphi including OpenAI, Cursor AI, Playwright, Postman, AWS, Snowflake, Airflow, and Jira"
                >
                  <div className="ic-grid ic-grid--mosaic ic-grid--cols-2">
                    {QUANTIPHI_ICONS.map((ic) => (
                      <div className="ic-cell" key={ic.id}>
                        <img
                          className="ic ic-28"
                          data-icon={ic.id}
                          src={`/assets/icons/${ic.id}.svg`}
                          alt=""
                          width={28}
                          height={28}
                        />
                        <span className="ic-cell__name">{ic.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid--top">
                <article className="card span-6 m-nolift">
                  <p className="t-label muted tw:mb-1">
                    {cognizant.period} ({cognizant.duration}) · {cognizant.location}
                  </p>
                  <h3 className="tw:mb-2">
                    {cognizant.company} · {cognizant.role}
                  </h3>
                  <p className="tw:mb-3">{cognizant.summary}</p>
                  <ul className="rows">
                    <li>
                      <p>
                        Validated banking pipelines in Snowflake, SAP BODS, Informatica Cloud, and
                        OFSAA.
                      </p>
                    </li>
                    <li>
                      <p>
                        Reconciled Callidus, Netezza, Hive, Oracle, and SQL Server using advanced
                        SQL.
                      </p>
                    </li>
                    <li>
                      <p>
                        Tested SAP BO reports, Postman APIs, and file extracts in Azure DevOps and
                        GitHub.
                      </p>
                    </li>
                  </ul>
                </article>

                <article className="card span-6 start-7 m-nolift">
                  <p className="t-label muted tw:mb-1">
                    {wipro.period} ({wipro.duration}) · {wipro.location}
                  </p>
                  <h3 className="tw:mb-2">
                    {wipro.company} · {wipro.role} (Data and BI Testing)
                  </h3>
                  <p className="tw:mb-3">{wipro.summary}</p>
                  <ul className="rows">
                    <li>
                      <p>Hadoop, Impala, Hive, and Informatica data warehouse validation.</p>
                    </li>
                    <li>
                      <p>Oracle database testing, Cognos and BI Testing, and Taleo systems.</p>
                    </li>
                  </ul>
                  <div className="tw:mt-4">
                    <ul className="pill-list">
                      {wipro.technologies.map((tech) => (
                        <li className="pill-item" key={tech}>
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Projects / Featured Work */}
        <section className="section projects-theme" id="work" aria-labelledby="work-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="work-h">Featured work</h2>
              <p>Key initiatives documented across recent QA leadership and data engineering roles.</p>
            </div>

            <div className="grid grid--top">
              <div className="span-6 stack-4">
                <ul className="rows">
                  {PROFILE.featuredWork.map((work) => (
                    <li key={work.title}>
                      <span className="rows__name">{work.title}</span>
                      <p>{work.description}</p>
                      <span className="rows__value">{work.context.split(" · ")[0]}</span>
                    </li>
                  ))}
                </ul>
                <div className="tw:flex tw:flex-wrap tw:gap-4 tw:pt-2">
                  <a
                    className="link"
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Read full profile on LinkedIn
                  </a>
                  <a
                    className="link"
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit GitHub profile
                  </a>
                </div>
              </div>

              <div className="span-6 start-7 dg-panel">
                <div
                  className="dg"
                  data-diagram={VALIDATION_DIAGRAM}
                  data-icon-base="/assets/icons"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. Skills & Technologies */}
        <section className="section skills-theme" id="skills" aria-labelledby="skills-h">
          <div className="wrap">
            <div className="section-head">
              <h2 id="skills-h">Quality Engineering skills and tools</h2>
              <p>Core capabilities across QA governance, AI testing, ETL pipelines, and AWS.</p>
            </div>

            <div className="grid grid--top">
              <div className="span-6">
                <ul className="rows">
                  {PROFILE.skillGroups.map((group) => (
                    <li key={group.title}>
                      <span className="rows__name">{group.title}</span>
                      <p>{group.items.join(" · ")}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className="span-6 start-7 mosaic-panel"
                role="img"
                aria-label="Platforms, databases, and QA tools including Playwright, Postman, AWS, Azure, Snowflake, PostgreSQL, Oracle, Airflow, OpenAI, Cursor AI, Jupyter, Jira, Confluence, GitHub, SQL, and Databases"
              >
                <div className="ic-grid ic-grid--mosaic ic-grid--cols-4">
                  {ALL_SKILL_ICONS.map((ic) => (
                    <div className="ic-cell" key={ic.id}>
                      <img
                        className={`ic ic-24${ic.id === "oracle" ? " ic-wide" : ""}`}
                        data-icon={ic.id}
                        src={`/assets/icons/${ic.id}.svg`}
                        alt=""
                        width={ic.id === "oracle" ? 48 : 24}
                        height={24}
                      />
                      <span className="ic-cell__name">{ic.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Certifications */}
        <section
          className="section certifications-theme"
          id="certifications"
          aria-labelledby="certifications-h"
        >
          <div className="wrap">
            <div className="section-head">
              <h2 id="certifications-h">Certifications</h2>
              <p>Verified Agile, Scrum, AWS Cloud, and Generative AI Testing credentials.</p>
            </div>

            <div className="cert-card">
              <ul className="rows">
                {PROFILE.certifications.map((cert) => (
                  <li key={cert}>
                    <span className="rows__name">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Contact */}
      <footer className="footer closing contact-theme" id="contact" aria-labelledby="close-h">
        <div className="wrap">
          <div className="closing__cta">
            <div className="section-head--split">
              <div>
                <h2 id="close-h">Contact Suman Prasad</h2>
                <p className="t-lead">
                  {PROFILE.location} · Open to leadership opportunities in Quality Engineering and
                  AI-enabled Testing.
                </p>
              </div>
              <div className="contact-actions-bar">
                <a className="btn btn--primary" href={emailHref}>
                  Email Suman
                  <ArrowSvg />
                </a>
                <a className="btn btn--secondary" href="#experience">
                  View experience
                </a>
                <div className="contact-socials" aria-label="Social links">
                  <a
                    className="social-icon-link"
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                  >
                    <img
                      className="ic ic-20"
                      data-icon="linkedin"
                      src="/assets/icons/linkedin.svg"
                      alt=""
                      width={20}
                      height={20}
                    />
                  </a>
                  <a
                    className="social-icon-link"
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                  >
                    <img
                      className="ic ic-20"
                      data-icon="github"
                      src="/assets/icons/github.svg"
                      alt=""
                      width={20}
                      height={20}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="closing__links">
            <div className="grid">
              <div className="span-4 stack-4">
                <a className="nav__logo" href="#top">
                  {PROFILE.name}
                </a>
                <p className="footer__lede">{PROFILE.shortRole}</p>
              </div>
              <div className="span-2 footer__col">
                <h3>Sections</h3>
                <ul>
                  <li>
                    <a href="#about">About</a>
                  </li>
                  <li>
                    <a href="#experience">Experience</a>
                  </li>
                  <li>
                    <a href="#work">Featured work</a>
                  </li>
                  <li>
                    <a href="#skills">Skills</a>
                  </li>
                </ul>
              </div>
              <div className="span-3 footer__col">
                <h3>Contact and links</h3>
                <ul>
                  <li>
                    <a href={emailHref}>{PROFILE.email}</a>
                  </li>
                  <li>
                    <a href={PROFILE.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      LinkedIn profile
                    </a>
                  </li>
                  <li>
                    <a href={PROFILE.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub ({PROFILE.githubHandle})
                    </a>
                  </li>
                </ul>
              </div>
              <div className="span-3 footer__col">
                <h3>Credentials</h3>
                <ul>
                  <li>Certified ScrumMaster (CSM)</li>
                  <li>ISTQB Foundation Level</li>
                  <li>AWS Cloud Practitioner</li>
                  <li>ISTQB GenAI Tester Training</li>
                </ul>
              </div>
            </div>

            <div className="footer__legal">
              <span>
                &copy; 2026 {PROFILE.name} &nbsp;·&nbsp; Product names and logos are trademarks of
                their owners
              </span>
              <div className="socials">
                <a
                  className="social-icon-link"
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <img
                    className="ic ic-20"
                    data-icon="linkedin"
                    src="/assets/icons/linkedin.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </a>
                <a
                  className="social-icon-link"
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <img
                    className="ic ic-20"
                    data-icon="github"
                    src="/assets/icons/github.svg"
                    alt=""
                    width={20}
                    height={20}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
