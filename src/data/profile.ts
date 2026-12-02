export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface FeaturedWorkItem {
  title: string;
  context: string;
  description: string;
  tools: { name: string; icon?: string }[];
}

export interface SkillGroup {
  title: string;
  description: string;
  items: string[];
  icons: { name: string; id: string }[];
}

export const PROFILE = {
  name: "Suman Prasad",
  shortRole: "Senior QA Lead and Quality Engineering Leader",
  headline:
    "Senior QA Lead / QA Manager | Scrum Master | AI-Enabled Quality Engineering | GenAI Testing | ETL • API • Data Platforms • AWS | Agile Delivery | Test Strategy | QA Transformation | CSM | ISTQB",
  heroHeading: "Quality engineering leader for data and AI",
  heroLead:
    "Senior QA Lead and Certified ScrumMaster with 14+ years delivering ETL, API, AWS cloud, and Generative AI testing across enterprise teams in India.",
  location: "Mumbai, India",
  email: "sumanprasad02@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/suman-p-061a8721/",
  githubUrl: "https://github.com/sumanprasad-QAWorld",
  githubHandle: "sumanprasad-QAWorld",
  heroFacts: [
    { label: "Experience", value: "14+ years" },
    { label: "Location", value: "Mumbai, India" },
    { label: "Team led", value: "7 QA engineers" },
    { label: "Credentials", value: "CSM & ISTQB" },
  ],
  aboutStatementBefore: "Quality Engineering leader with ",
  aboutStatementStrong: "14+ years",
  aboutStatementAfter:
    " delivering enterprise solutions across Data Engineering, ETL and Data Warehouse testing, API automation, AWS cloud platforms, and Generative AI workflows.",
  aboutDetails: [
    "Led test strategy, quality governance, sprint planning, release readiness, risk management, and cross-functional QA teams in global delivery environments.",
    "Partnered with Product Owners, Architects, Engineering teams, and business stakeholders to deliver data accuracy, pipeline reliability, and predictable releases.",
  ],
  domains: [
    "BFSI",
    "Retail & E-commerce",
    "Healthcare",
    "Learning & EdTech",
    "Recruitment & HR",
  ],
  languages: [
    { name: "English", level: "Full Professional" },
    { name: "Hindi", level: "Native or Bilingual" },
  ],
  education: {
    institution: "University of Mumbai",
    degree: "Bachelor of Engineering (B.E.), Information Technology",
  },
  certifications: [
    "Certified ScrumMaster (CSM)",
    "ISTQB Foundation Level",
    "AWS Certified Cloud Practitioner",
    "ISTQB Generative AI Tester Training (TM Square)",
    "Agile Development Practices",
  ],
  experience: [
    {
      company: "Quantiphi",
      role: "Lead Testing (QA Delivery & Strategy)",
      period: "July 2023 – April 2026",
      duration: "2 years 10 months",
      location: "Mumbai",
      summary:
        "Led Quality Engineering initiatives across AI-enabled, Data Engineering, ETL, API, and AWS cloud-based applications for enterprise programs.",
      highlights: [
        "Led a team of 7 QA engineers (including 3 direct reports), managing planning, estimation, mentoring, quality reviews, and Agile delivery across multiple engagements.",
        "Defined and executed end-to-end Quality Engineering strategy covering test planning, release readiness, quality governance, risk management, and metrics.",
        "Validated AI-powered workflows, ETL pipelines, data migration, API integrations, and cloud-based data platforms for data accuracy and business rule compliance.",
        "Used Generative AI tools (Cursor AI, Microsoft Copilot, Codeaira) for requirement analysis, test design, test case creation, defect analysis, and QA reporting.",
        "Validated AI-generated outputs for accuracy, consistency, hallucination detection, bias, precision, and recall against defined business requirements.",
        "Led adoption of Playwright UI automation alongside Postman/Newman API automation and Locust performance testing.",
      ],
      technologies: [
        "Agentic AI",
        "Azure OpenAI",
        "AWS",
        "Playwright",
        "Postman",
        "Newman",
        "Locust",
        "PostgreSQL",
        "SQL",
        "Amazon Redshift",
        "Snowflake",
        "DynamoDB",
        "Athena",
        "Airflow",
        "SageMaker",
        "Jupyter Notebook",
        "Tricentis",
        "JIRA",
        "Cursor AI",
        "Microsoft Copilot",
        "Codeaira",
      ],
    },
    {
      company: "Cognizant",
      role: "ETL Test Lead, Certified Scrum Master",
      period: "March 2022 – July 2023",
      duration: "1 year 5 months",
      location: "Mumbai, Maharashtra, India",
      summary:
        "Managed a team of ETL testers for enterprise banking DataHub initiatives within the Citigroup banking and financial services domain.",
      highlights: [
        "Validated financial data pipelines, transformations, and reconciliation workflows using Snowflake, SAP BODS, Informatica Cloud, and OFSAA.",
        "Executed backend database testing and reconciliation across Callidus, OFSAA, Netezza, Hive, Oracle, and SQL Server using advanced SQL queries.",
        "Tested SAP BO reports and validated banking and finance domain data for reporting accuracy and downstream consistency.",
        "Conducted API testing and file extract validation using Postman across backend tables, APIs, and file-based outputs.",
        "Applied Agile/Scrum practices using Azure DevOps, Kanban, GitHub, and Confluence while mentoring teammates on Scrum and QA processes.",
      ],
      technologies: [
        "Snowflake",
        "SAP BODS",
        "Informatica Cloud",
        "OFSAA",
        "Callidus",
        "Netezza",
        "Hive",
        "Oracle",
        "SQL Server",
        "SAP BO",
        "Postman",
        "Azure DevOps",
        "GitHub",
        "Confluence",
      ],
    },
    {
      company: "Wipro Limited",
      role: "Test Analyst",
      period: "August 2011 – March 2022",
      duration: "10 years 8 months",
      location: "Mumbai, Maharashtra, India",
      summary:
        "Ten-plus years testing enterprise data warehousing, big data pipelines, business intelligence reports, and recruiting systems.",
      highlights: [
        "Core stack from LinkedIn profile: Hadoop, Impala, Hive, Informatica, Oracle, Cognos and BI Testing, and Taleo.",
      ],
      technologies: [
        "Hadoop",
        "Impala",
        "Hive",
        "Informatica",
        "Oracle",
        "Cognos & BI Testing",
        "Taleo",
      ],
    },
  ] as ExperienceItem[],
  featuredWork: [
    {
      title: "AI workflow and output validation",
      context: "Quantiphi · Enterprise AI & GenAI QA",
      description:
        "Validated AI-powered workflows and model outputs for accuracy, consistency, hallucination detection, bias, precision, and recall, while accelerating test design with Cursor AI, Copilot, and Codeaira.",
      tools: [
        { name: "OpenAI / Azure OpenAI", icon: "openai" },
        { name: "Cursor AI", icon: "cursor" },
        { name: "Jupyter Notebook", icon: "jupyter" },
      ],
    },
    {
      title: "Citigroup banking DataHub ETL validation",
      context: "Cognizant · BFSI Data Engineering",
      description:
        "Managed ETL testers validating complex financial data pipelines and reconciliation workflows across Snowflake, Informatica Cloud, SAP BODS, OFSAA, Oracle, Hive, and SAP BO reports.",
      tools: [
        { name: "Snowflake", icon: "snowflake" },
        { name: "Oracle", icon: "oracle" },
        { name: "Postman", icon: "postman" },
      ],
    },
    {
      title: "Playwright, API, and cloud pipeline testing",
      context: "Quantiphi · AWS & Test Automation",
      description:
        "Led adoption of Playwright UI automation, Postman/Newman API regression suites, and Locust performance testing across AWS S3, Redshift, Athena, DynamoDB, and Airflow.",
      tools: [
        { name: "Playwright", icon: "playwright" },
        { name: "AWS", icon: "aws" },
        { name: "Airflow", icon: "airflow" },
      ],
    },
  ] as FeaturedWorkItem[],
  skillGroups: [
    {
      title: "Quality engineering leadership",
      description:
        "Strategy, governance, delivery assurance, and mentoring across global QA teams.",
      items: [
        "QA Strategy & Test Governance",
        "Agile / Scrum Delivery (CSM)",
        "Sprint & Release Management",
        "Risk & Defect Governance",
        "Quality Metrics & Estimation",
        "Stakeholder Management",
      ],
      icons: [
        { name: "Jira", id: "jira" },
        { name: "Confluence", id: "confluence" },
      ],
    },
    {
      title: "Generative AI & automation",
      description:
        "AI-assisted test creation, LLM output evaluation, UI, API, and load testing.",
      items: [
        "GenAI Output Validation (Bias, Hallucination, Recall)",
        "Playwright UI Automation",
        "Postman & Newman API Suites",
        "Locust Performance Testing",
        "Cursor AI, Copilot & Codeaira",
        "Agentic AI & Azure OpenAI",
      ],
      icons: [
        { name: "Playwright", id: "playwright" },
        { name: "Postman", id: "postman" },
        { name: "OpenAI", id: "openai" },
        { name: "Cursor", id: "cursor" },
      ],
    },
    {
      title: "Data engineering & ETL",
      description:
        "End-to-end pipeline, warehouse, migration, and SQL reconciliation validation.",
      items: [
        "ETL & Data Warehouse Testing",
        "Advanced SQL Data Validation",
        "Snowflake & Amazon Redshift",
        "Informatica PowerCenter & Cloud",
        "Hadoop, HDFS, Hive & Impala",
        "Oracle, PostgreSQL, Netezza & SQL Server",
      ],
      icons: [
        { name: "Snowflake", id: "snowflake" },
        { name: "PostgreSQL", id: "postgres" },
        { name: "Oracle", id: "oracle" },
        { name: "SQL", id: "sql" },
      ],
    },
    {
      title: "Cloud & delivery platforms",
      description:
        "Cloud data lake validation, CI workflows, and Agile engineering tooling.",
      items: [
        "AWS (S3, Lambda, Glue, Athena, DynamoDB)",
        "Airflow & SageMaker Pipelines",
        "Azure DevOps & Kanban",
        "GitHub & Tricentis",
        "SAP BODS, SAP BO & Cognos BI",
        "Microservices & Integration Testing",
      ],
      icons: [
        { name: "AWS", id: "aws" },
        { name: "Azure", id: "azure" },
        { name: "Airflow", id: "airflow" },
        { name: "GitHub", id: "github" },
      ],
    },
  ] as SkillGroup[],
};
