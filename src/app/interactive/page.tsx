'use client';

import Image from 'next/image';
import Link from 'next/link';
import * as Tabs from '@radix-ui/react-tabs';
import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  CodeXml,
  ExternalLink,
  FileText,
  GraduationCap,
  Link2,
  Mail,
  MapPin,
  MessageSquare,
  NotebookPen,
  UserRound,
} from 'lucide-react';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import data from '@/data/personalData';
import type { Experience, Skill } from '@/types/types';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import './profile.css';

const Comments = dynamic(() => import('@/components/CommentSection'));
const sections = [
  { name: 'Experience', Icon: BriefcaseBusiness },
  { name: 'Education', Icon: GraduationCap },
  { name: 'Projects', Icon: CodeXml },
  { name: 'Publications', Icon: BookOpen },
];
function SkillGroup({ title, skills }: { title: string; skills: Skill[] }) {
  return (
    <div className="skill-group">
      <h3>{title}</h3>
      <div className="chips">
        {skills.map((skill) => (
          <Dialog key={skill.name}>
            <DialogTrigger className="chip">{skill.name}</DialogTrigger>
            <DialogContent className="profile-dialog">
              <DialogTitle>{skill.name}</DialogTitle>
              <DialogDescription>
                {skill.proficiency} · {skill.yearsOfExperience} years of
                experience
              </DialogDescription>
              <h3>Projects</h3>
              <ul>
                {skill.projects.map((project) => (
                  <li key={project}>{project}</li>
                ))}
              </ul>
              {skill.certifications.length > 0 && (
                <>
                  <h3>Certifications</h3>
                  <ul>
                    {skill.certifications.map((cert) => (
                      <li key={cert}>{cert}</li>
                    ))}
                  </ul>
                </>
              )}
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </div>
  );
}
const organizationMarks: Readonly<Record<string, readonly string[]>> = {
  'Siemens AG and Universität der Bundeswehr München': ['siemens', 'unibw'],
  'Siemens AG': ['siemens'],
  Parloa: ['parloa'],
  'Allianz GI': ['allianz-gi'],
  'TUM - Lehrstuhl für Baurealisierung und Baurobotik': ['tum'],
  'Universität der Bundeswehr München': ['unibw'],
  'Technische Universität München': ['tum'],
  'SRM Institute of Science and Technology': ['srm'],
};

function OrganizationLabel({
  name,
  Fallback,
}: {
  name: string;
  Fallback: typeof BriefcaseBusiness;
}) {
  const marks = Object.hasOwn(organizationMarks, name)
    ? organizationMarks[name]
    : undefined;

  return (
    <div className="entry-org">
      {marks ? (
        <span className="entry-marks" aria-hidden="true">
          {marks.map((mark) => (
            <span className={`entry-mark entry-mark--${mark}`} key={mark}>
              <Image
                src={`/company/marks/${mark}.png`}
                alt=""
                width={64}
                height={40}
                unoptimized
              />
            </span>
          ))}
        </span>
      ) : (
        <Fallback aria-hidden="true" />
      )}
      <span>{name}</span>
    </div>
  );
}

function RoleCard({ item }: { item: Experience }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="entry">
      <OrganizationLabel name={item.company} Fallback={BriefcaseBusiness} />
      <h3>{item.jobTitle}</h3>
      <p className="when">{item.date}</p>
      <p>{item.description}</p>
      <div className="notes">
        <button aria-expanded={open} onClick={() => setOpen(!open)}>
          <MessageSquare /> Local comments
        </button>
        {open && (
          <>
            <p>Saved only in this browser.</p>
            <Comments experienceId={item.id} />
          </>
        )}
      </div>
    </article>
  );
}
export default function Profile() {
  return (
    <div className="social">
      <a className="social-skip" href="#profile-feed">
        Skip to timeline
      </a>
      <div className="profile-bar">
        <div>
          <span>
            <UserRound /> Professional profile
          </span>
          <Link href="/">
            <FileText /> Printable résumé
          </Link>
        </div>
      </div>
      <main className="profile-wrap">
        <section className="identity" aria-labelledby="profile-name">
          <div className="cover" aria-hidden="true">
            <i />
            <b />
            <em />
          </div>
          <div className="identity-body">
            <Image
              className="portrait"
              src="/portrait.webp"
              width={112}
              height={112}
              priority
              alt=""
            />
            <div className="identity-copy">
              <h1 id="profile-name">{data.name}</h1>
              <p className="position">Doctoral researcher</p>
              <p>Siemens AG · Universität der Bundeswehr München</p>
              <p className="place">
                <MapPin /> Munich, Germany
              </p>
            </div>
            <a className="email" href={'mailto:' + data.email}>
              <Mail /> Contact
            </a>
          </div>
        </section>
        <div className="profile-grid">
          <aside>
            <section className="side-card">
              <h2>Intro</h2>
              <p>
                I study how developers and organizations can use generative AI
                to build software securely.
              </p>
              <div className="profile-links">
                {[
                  ['Website', 'https://sathwikamburi.com/'],
                  ['GitHub', 'https://github.com/Sathwik-Amburi'],
                  ['LinkedIn', 'https://www.linkedin.com/in/sathwik-amburi/'],
                ].map(([label, url]) => (
                  <a key={label} href={url}>
                    <Link2 />
                    {label}
                    <ArrowUpRight />
                  </a>
                ))}
              </div>
            </section>
            <section className="side-card skill-card">
              <h2>Skills</h2>
              <SkillGroup
                title="Languages"
                skills={data.programmingLanguages}
              />
              <SkillGroup title="Technologies" skills={data.technologies} />
            </section>
          </aside>
          <Tabs.Root
            defaultValue="Experience"
            id="profile-feed"
            className="feed"
          >
            <Tabs.List aria-label="Profile sections" className="feed-tabs">
              {sections.map(({ name, Icon }) => (
                <Tabs.Trigger key={name} value={name}>
                  <Icon />
                  {name}
                </Tabs.Trigger>
              ))}
            </Tabs.List>
            {sections.map(({ name }) => (
              <Tabs.Content key={name} value={name} className="feed-section">
                <h2>{name === 'Experience' ? 'Career timeline' : name}</h2>
                <div className="entries">
                  {name === 'Experience' &&
                    data.experiences.map((item) => (
                      <RoleCard key={item.id} item={item} />
                    ))}
                  {name === 'Education' &&
                    data.education.map((item) => (
                      <article className="entry" key={item.degree}>
                        <OrganizationLabel
                          name={item.institution}
                          Fallback={GraduationCap}
                        />
                        <h3>{item.degree}</h3>
                        <p className="when">
                          {item.date} · {item.location}
                        </p>
                        <p>{item.description}</p>
                      </article>
                    ))}
                  {name === 'Projects' &&
                    data.projects.map((item) => (
                      <article className="entry" key={item.name}>
                        <div className="entry-org">
                          <CodeXml />
                          {item.role}
                        </div>
                        <h3>{item.name}</h3>
                        <p className="when">{item.date}</p>
                        <p>{item.description}</p>
                        <div className="chips">
                          {item.technologies.map((t) => (
                            <span className="chip" key={t}>
                              {t}
                            </span>
                          ))}
                        </div>
                      </article>
                    ))}
                  {name === 'Publications' &&
                    data.publications.map((item) => (
                      <article className="entry" key={item.link}>
                        <div className="entry-org">
                          <NotebookPen />
                          {item.publisher}
                        </div>
                        <h3>
                          <a href={item.link}>
                            {item.title} <ExternalLink />
                          </a>
                        </h3>
                        <p className="when">{item.date}</p>
                        <p>{item.description}</p>
                      </article>
                    ))}
                </div>
              </Tabs.Content>
            ))}
          </Tabs.Root>
        </div>
      </main>
    </div>
  );
}
