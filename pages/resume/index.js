import Head from "next/head";
import Layout from "../../components/layout/layout";
import resumeSectionStyles from "./resumeSection.module.css";
import Link from "next/link";

var Section = (props) => {
  return (
    <section className={resumeSectionStyles.section}>
      <h2>{props.title}</h2>
      {props.children}
    </section>
  );
}

export default function Resume() {
  return (
    <Layout>
      <Head>
        <title>Rafi's resume</title>
      </Head>
      <section className={resumeSectionStyles.title_block}>
        <h1>Rafael Gil Diaz</h1>
        <div>New York, NY</div>
        <div>
          <Link href="mailto:rfgildiaz@gmail.com">rfgildiaz@gmail.com</Link> |{" "}
          <Link href="https://linkedin.com/in/rgildiaz">linkedin.com/in/rgildiaz</Link> |{" "}
          <Link href="https://github.com/rgildiaz">github.com/rgildiaz</Link>
        </div>
      </section>
      <Section title="Education">
        <div className={resumeSectionStyles.subsection}>
          <div className={resumeSectionStyles.subsection_title}>
            <h3>University of Illinois, Urbana-Champaign</h3>
            <div>
              <p>Urbana, IL</p>
              <p className={resumeSectionStyles.date}>August 2019 - May 2023</p>
            </div>
          </div>
          <div className={resumeSectionStyles.subsection}>
            <p>B.S. in Information Science, B.A. in Music Technology</p>
            <p>GPA: 3.68/4.0</p>
          </div>
        </div>
      </Section>

      <Section title="Experience">
        <div className={resumeSectionStyles.subsection}>
          <div className={resumeSectionStyles.subsection_title}>
            <h3>Founding Engineer</h3>
            <p><Link href="https://achilleshr.com">AchillesHR</Link></p>
            <div>
              <p>New York, NY</p>
              <p className={resumeSectionStyles.date}>November 2025 - December 2026</p>
            </div>
          </div>
          <ul>
            <li>
              Designed, shipped, and scaled our internal employment advertising platform integrated with <strong>Meta Ads</strong>,
              supporting one-click ad creative generation using the <strong>Google Gemini</strong> and <strong>Anthropic</strong> APIs.
              Drove 1,400+ applications and 1,000+ leads across 14 clients, saving the operations team 20+ hours/week.
            </li>
            <li>
              Shared ownership of our text AI screening system (1,000+ candidates/week), implementing fixes to cut response
              time by 50% and prevent screening quality issues (e.g. hallucinated job details). Built returning-employee
              detection, handling 41,000+ candidates at 73 companies.
            </li>
            <li>
              Built a unified <strong>BullMQ</strong> priority queue with global concurrency control, replacing hundreds of
              individually tuned queues, and migrated 100+ webhooks and side effects onto it, processing 4.8M+ jobs to date.
            </li>
            <li>
              Eliminated out-of-memory crashes that restarted API servers up to hourly at peak, dropping in-flight work during
              large ATS syncs. Fixed per-page memory growth and split syncs into self-queuing paginated jobs. Migrated
              observability to <strong>OpenTelemetry</strong> and added tooling to reduce noise, cutting alerts from dozens a day
              to a handful.
            </li>
            <li>
              Built enterprise SAML SSO with <strong>Auth0</strong> and <strong>Microsoft Entra</strong> to unblock an enterprise
              deal, with just-in-time account provisioning and self-service setup for the ops team.
            </li>
            <li>
              Owned discovery and development of several net-new products including a job board hosting service (now serving
              96 company job boards) and an integrated analytics dashboard, each with <strong>React</strong> frontends I designed
              and built, contributing to $1M+ in ARR growth.
            </li>
          </ul>
        </div>
        <div className={resumeSectionStyles.subsection}>
          <div className={resumeSectionStyles.subsection_title}>
            <h3>Software Engineer</h3>
            <p><Link href="https://pmg.com">PMG Worldwide</Link></p>
            <div>
              <p>Dallas, TX</p>
              <p className={resumeSectionStyles.date}>June 2023 - October 2025</p>
            </div>
          </div>
          <ul>
            <li>
              Architected the <strong>AWS</strong> infrastructure for a Slack-integrated and <strong>RAG</strong>-powered chatbot,
              delivering context-aware answers to 10+ channel advertising teams and supporting dozens of concurrent users.
            </li>
            <li>
              Led an engineering team in the redesign of our legacy sitelink ad management tool, reducing asset upload times by
              over 70% and unlocking cross-platform updates through the <strong>Google Ads</strong> and <strong>Microsoft Ads</strong> APIs.
            </li>
            <li>
              Built a full stack search query ads reporting tool in <strong>Python</strong> and <strong>AWS</strong> that started as
              a side project for one team before growing into management-required tooling across 80+ client teams, saving 160+
              hours each month agency-wide.
            </li>
            <li>
              Implemented ad templating features across the <strong>Django</strong> backend and <strong>React</strong> frontend of a
              dynamic social ad tool that generated over $1M in revenue and 30%+ ROAS improvement for clients.
            </li>
          </ul>
        </div>
        <div className={resumeSectionStyles.subsection}>
          <div className={resumeSectionStyles.subsection_title}>
            <h3>Systems and Operations Intern</h3>
            <p>Information Trust Institute, University of Illinois</p>
            <div>
              <p>Urbana, IL</p>
              <p className={resumeSectionStyles.date}>June 2022 - May 2023</p>
            </div>
          </div>
          <ul>
            <li>
              Developed an internal <strong>Python</strong> utility to sync Active Directory data to a self-hosted GitLab instance,
              ensuring proper repository access for 50+ users, deployed on-premises with <strong>Docker</strong>.
            </li>
            <li>
              Configured and maintained a network of 15+ <strong>Ubuntu</strong> systems for
              the <Link href="https://www.energy.gov/ceser/liberty-eclipse">Liberty Eclipse</Link> project (Dept. of Energy), and
              managed it remotely with <strong>Ansible</strong>, <strong>Grafana</strong>, and <strong>Loki</strong>.
            </li>
          </ul>
        </div>
      </Section>

      <Section title="Research">
        <div className={resumeSectionStyles.subsection}>
          <div className={resumeSectionStyles.subsection_title}>
            <h3>
              <Link href="https://ischool.illinois.edu/research/projects/data-storytelling-toolkit-libraries-dstl">
                Data Storytelling Toolkit for Libraries
              </Link>
            </h3>
            <p>University of Illinois Urbana-Champaign</p>
            <div>
              <p>Urbana, IL</p>
              <p className={resumeSectionStyles.date}>August 2022 - December 2022</p>
            </div>
          </div>
          <ul>
            <li>
              Performed initial discovery and cleaning of thousands of rows of data from messy public datasets
              using <strong>Python</strong> and <strong>Pandas</strong>.
            </li>
            <li>
              Built and managed 2 custom dashboards built using <strong>Grafana</strong>, <strong>React</strong>, and <strong>Vega-lite</strong>.
            </li>
          </ul>
        </div>
      </Section>

      <Section title="Skills">
        <p><strong>Languages:</strong> Python, SQL, JavaScript, TypeScript, HTML/CSS, Java, Rust, C++</p>
        <p><strong>Frameworks:</strong> Django, Flask, FastAPI, React, Node.js, Next.js</p>
        <p><strong>Developer Tools:</strong> Git, CI/CD (Github Actions), Linux, Docker, Ansible</p>
        <p><strong>Cloud Technology:</strong> Terraform, AWS, Redshift, Google Cloud, Vertex AI, BigQuery</p>
        <p><strong>Observability:</strong> Grafana, OpenTelemetry, DataDog</p>
        <p><strong>Other:</strong> System Design, Software Architecture, Technical Communication, Agile Scrum</p>
      </Section>

    </Layout>
  );
}
