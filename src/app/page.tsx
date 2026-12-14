import Image from 'next/image';
import Link from 'next/link';
import data from '@/data/personalData';
import PrintResume from '@/components/PrintResume';
import './resume.css';

const sections = [
  'Experience',
  'Recent work',
  'Publications',
  'Education',
  'Projects',
  'Skills',
];
const sectionId = (name: string) => name.toLowerCase().replaceAll(' ', '-');

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section aria-labelledby={sectionId(title)}>
      <h2 id={sectionId(title)}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

export default function Resume() {
  return (
    <div className="resume">
      <div className="sheet">
        <a className="skip" href="#experience">
          Skip to experience
        </a>
        <header>
          <div className="toolbar">
            <span>Curriculum vitae</span>
            <PrintResume />
          </div>
          <div className="intro">
            <div>
              <p className="role">Doctoral researcher · Munich, Germany</p>
              <h1>Sathwik Amburi</h1>
              <p className="lead">
                I study how developers and organizations can use generative AI
                to build software securely.
              </p>
            </div>
            <Image
              src="/portrait.webp"
              width={116}
              height={116}
              alt=""
              priority
            />
          </div>
          <div className="contacts">
            <a href={'mailto:' + data.email}>{data.email}</a>
            <a href="https://sathwikamburi.com/">Website</a>
            <a href="https://github.com/Sathwik-Amburi">GitHub</a>
            <a href="https://www.linkedin.com/in/sathwik-amburi/">LinkedIn</a>
          </div>
        </header>
        <nav aria-label="Résumé sections">
          {sections.map((name) => (
            <a key={name} href={'#' + sectionId(name)}>
              {name}
            </a>
          ))}
        </nav>
        <main>
          <Section title="Experience">
            {data.experiences.map((item) => (
              <article key={item.id}>
                <p className="meta">{item.date}</p>
                <h3>{item.jobTitle}</h3>
                <strong>{item.company}</strong>
                <p>{item.description}</p>
              </article>
            ))}
          </Section>
          <Section title="Recent work">
            <article>
              <p className="meta">7 August 2026 · Dataset · Zenodo</p>
              <h3>
                <a href="https://zenodo.org/records/21834281">
                  LLM Security and Temporal Analysis Data
                </a>
              </h3>
              <p>
                Creator and contact person. Published data from 31,648 trials
                across eight language models to study the security and age of
                recommended software packages.
              </p>
            </article>
          </Section>
          <Section title="Publications">
            {data.publications.map((item) => (
              <article key={item.link}>
                <p className="meta">
                  {item.date} · {item.publisher}
                </p>
                <h3>
                  <a href={item.link}>{item.title}</a>
                </h3>
                {item.featured && <p>{item.description}</p>}
              </article>
            ))}
          </Section>
          <Section title="Education">
            {data.education.map((item) => (
              <article key={item.degree}>
                <p className="meta">{item.date}</p>
                <h3>{item.degree}</h3>
                <strong>{item.institution}</strong>
                <p>{item.description}</p>
              </article>
            ))}
          </Section>
          <Section title="Projects">
            {data.projects.map((item) => (
              <article key={item.name}>
                <p className="meta">
                  {item.date} · {item.role}
                </p>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </Section>
          <Section title="Skills">
            {[
              {
                label: 'Programming languages',
                items: data.programmingLanguages,
              },
              { label: 'Technologies', items: data.technologies },
            ].map(({ label, items }) => (
              <article key={label}>
                <h3>{label}</h3>
                <p>{items.map((item) => item.name).join(' · ')}</p>
              </article>
            ))}
          </Section>
        </main>
        <footer>
          <span>Sathwik Amburi</span>
          <Link href="/interactive">Interactive résumé</Link>
        </footer>
      </div>
    </div>
  );
}
