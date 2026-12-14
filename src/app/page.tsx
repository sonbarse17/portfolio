import Image from 'next/image'
import Link from 'next/link'
import { ContactForm } from '@/components/contact-form'
import { ProjectArtwork } from '@/components/project-artwork'
import { TerminalPrompt } from '@/components/terminal-prompt'
import { roles, site } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'
import './editorial.css'

export const metadata = pageMetadata('/')

const profileJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${site.url}/`,
  mainEntity: {
    '@type': 'Person',
    '@id': `${site.url}/#sushant-sonbarse`,
    name: site.name,
    jobTitle: site.role,
    url: `${site.url}/`,
    image: `${site.url}/assets/images/profile.jpg`,
    sameAs: [site.github, site.linkedin],
  },
}

const selectedWork = [
  {
    slug: 'azure-internal-access',
    label: 'Azure · Private networking',
    title: 'Internal access on Azure',
    summary: 'A private route to internal applications with Microsoft Entra ID at the boundary.',
  },
  {
    slug: 'crm-on-eks',
    label: 'HisanLabs · Kubernetes',
    title: '35+ microservices on AWS EKS',
    summary: 'A Terraform-managed AWS deployment for an Angular and Spring Boot CRM.',
  },
  {
    slug: 'aws-hosting-and-sso',
    label: 'AWS · Hosting and identity',
    title: 'AWS hosting with enterprise SSO',
    summary:
      'Static hosting and enterprise sign-in, with delivery and identity handled separately.',
  },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '→'}</span>
}

export default function Home() {
  return (
    <main className="editorial-home">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd).replace(/</g, '\\u003c') }}
      />

      <section className="wrap editorial-masthead" aria-labelledby="home-title">
        <div className="terminal-window">
          <div className="terminal-bar">
            <div className="terminal-bar-left" aria-hidden="true">
              <span className="terminal-dots">
                <span />
                <span />
                <span />
              </span>
              <span className="terminal-title">sushant@cloud: ~</span>
            </div>
            <p className="terminal-status">
              <span className="status-dot" aria-hidden="true" />
              Available for remote freelance work
            </p>
          </div>

          <div className="terminal-body">
            <div className="masthead-composition">
              <div className="masthead-main">
                <p className="editorial-label">
                  <span className="prompt-cmd" aria-hidden="true">
                    whoami --role →{' '}
                  </span>
                  {site.role}
                </p>
                <h1 id="home-title" className="editorial-name">
                  <span>Sushant</span> <span>Sonbarse</span>
                </h1>
                <p className="terminal-cmd" aria-hidden="true">
                  $ cat ./mission.txt
                </p>
                <p className="masthead-statement">I build systems for the day things break</p>
                <div className="masthead-details">
                  <p>Cloud infrastructure, CI/CD, and Kubernetes</p>
                  <div className="masthead-actions">
                    <Link href="#work" className="btn">
                      <span aria-hidden="true">&gt; </span>See the work <Arrow />
                    </Link>
                    <Link href="/resume" className="btn-quiet">
                      <span aria-hidden="true">cat ./</span>View résumé <Arrow diagonal />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="terminal-media-pane">
                <div className="terminal-pane-header" aria-hidden="true">
                  <span>avatar.webp</span>
                  <span>710×1024</span>
                </div>
                <picture className="masthead-portrait">
                  <source
                    media="(max-width: 620px)"
                    srcSet="/assets/phase-five/sushant-mobile.webp"
                  />
                  <Image
                    src="/assets/phase-five/sushant.webp"
                    alt="Portrait of Sushant Sonbarse"
                    width={710}
                    height={1024}
                    sizes="(max-width: 620px) 280px, (max-width: 1200px) 280px, 320px"
                    priority
                  />
                </picture>
              </div>
            </div>

            <TerminalPrompt />
          </div>
        </div>
      </section>

      <section className="wrap editorial-section editorial-work" aria-labelledby="work">
        <div className="editorial-heading">
          <div>
            <p className="editorial-label">
              <span className="prompt-cmd" aria-hidden="true">
                $ ls -la ./work ·{' '}
              </span>
              Case studies
            </p>
            <h2 id="work" className="editorial-title">
              Selected work
            </h2>
          </div>
          <Link href="/work" className="editorial-link">
            All projects <Arrow />
          </Link>
        </div>
        <div className="editorial-projects">
          {selectedWork.map((project, i) => (
            <article className="editorial-project" key={project.slug}>
              <div className="terminal-pane-header" aria-hidden="true">
                <span>
                  [0{i + 1}] {project.slug}
                </span>
                <span>case-study</span>
              </div>
              <Link
                href={`/work/${project.slug}`}
                className="editorial-project-link"
                prefetch={false}
              >
                <ProjectArtwork slug={project.slug} />
                <div className="editorial-project-copy">
                  <p className="editorial-label">{project.label}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <span className="editorial-project-arrow">
                    <Arrow diagonal />
                  </span>
                </div>
              </Link>
              {i === 0 && (
                <p className="editorial-image-note">Project covers are conceptual illustrations</p>
              )}
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="wrap editorial-section" aria-labelledby="about-title">
        <div className="editorial-about">
          <div className="terminal-pane-header" aria-hidden="true">
            <span>~/about.md</span>
            <span>utf-8</span>
          </div>
          <div className="editorial-about-inner">
            <div>
              <p className="editorial-label">
                <span className="prompt-cmd" aria-hidden="true">
                  $ cat ./about.md ·{' '}
                </span>
                About me
              </p>
              <h2 id="about-title" className="editorial-title">
                From computer science to production
              </h2>
            </div>
            <div className="editorial-about-copy">
              <p>
                I came to DevOps through computer science and hands-on cloud training. At HisanLabs,
                I put that into practice by deploying a CRM on EKS and automating its AWS
                infrastructure with Terraform.
              </p>
              <p>
                I now work with teams on CI/CD, cloud infrastructure, and Kubernetes. I start by
                asking what can fail, what the team will be able to see, and how they’ll recover.
              </p>
              <div id="capabilities" className="editorial-about-links">
                <Link href="/atlas" className="editorial-link">
                  Read the field guide <Arrow />
                </Link>
                <Link href="/lab/studio#capabilities" className="editorial-link">
                  Explore the tools in context <Arrow />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="wrap editorial-section editorial-experience" aria-labelledby="record">
        <div className="editorial-heading">
          <div>
            <p className="editorial-label">
              <span className="prompt-cmd" aria-hidden="true">
                $ git log --stat ./career ·{' '}
              </span>
              Timeline
            </p>
            <h2 id="record" className="editorial-title">
              Experience
            </h2>
          </div>
          <Link href="/resume" className="editorial-link">
            Full résumé <Arrow diagonal />
          </Link>
        </div>
        <ol className="editorial-roles">
          {roles.map((role) => (
            <li key={role.title} className="editorial-role">
              <div className="editorial-role-meta">
                <span className="terminal-tag" aria-hidden="true">
                  {role.current ? 'HEAD' : 'v0.1'}
                </span>
                <p className="editorial-role-date">{role.when}</p>
              </div>
              <div>
                <h3>{role.title}</h3>
                <p className="editorial-org">
                  {role.org} · {role.where}
                </p>
              </div>
              <div className="editorial-role-detail">
                {role.current ? (
                  <p>
                    I set up and improve CI/CD pipelines, design cloud infrastructure, and help
                    teams run workloads on Kubernetes.
                  </p>
                ) : (
                  <>
                    <p>
                      I deployed a CRM with 35+ microservices and automated its AWS infrastructure
                      with Terraform. Deployment time went from two hours to 30 minutes and CI/CD
                      pipeline efficiency improved by 40% during the internship.
                    </p>
                    <Link href="/work/crm-on-eks" className="editorial-link">
                      Read the HisanLabs case study <Arrow />
                    </Link>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="editorial-lab" aria-labelledby="lab-title">
        <div className="wrap editorial-lab-inner">
          <div className="editorial-lab-copy">
            <p className="editorial-label">
              <span className="prompt-cmd" aria-hidden="true">
                $ ./lab --interactive ·{' '}
              </span>
              Interactive experiments
            </p>
            <h2 id="lab-title" className="editorial-title">
              The lab
            </h2>
            <p>
              Follow a release to production, take an availability zone offline, or see how an
              identity policy makes a decision.
            </p>
            <Link href="/lab" className="editorial-link">
              Explore the lab <Arrow />
            </Link>
            <ul className="editorial-lab-links">
              <li id="pipeline">
                <Link href="/lab/studio#pipeline">
                  <span className="prompt-cmd" aria-hidden="true">
                    --pipeline ·{' '}
                  </span>
                  Release pipeline
                </Link>
              </li>
              <li id="break-it">
                <Link href="/lab/studio#break-it">
                  <span className="prompt-cmd" aria-hidden="true">
                    --recovery ·{' '}
                  </span>
                  Recovery exercise
                </Link>
              </li>
            </ul>
          </div>
          <div className="terminal-media-pane">
            <div className="terminal-pane-header" aria-hidden="true">
              <span>lab-channel.webp</span>
              <span>1280×720</span>
            </div>
            <picture className="editorial-lab-image">
              <source media="(max-width: 620px)" srcSet="/assets/phase-five/joint-mobile.webp" />
              <Image
                src="/assets/phase-five/joint.webp"
                alt=""
                width={1280}
                height={720}
                sizes="(max-width: 620px) 90vw, (max-width: 1200px) 46vw, 690px"
              />
            </picture>
          </div>
        </div>
      </section>

      <section
        className="wrap editorial-section contact-section editorial-contact"
        aria-labelledby="contact"
      >
        <div>
          <p className="editorial-label">
            <span className="prompt-cmd" aria-hidden="true">
              $ ssh contact@sushant ·{' '}
            </span>
            Contact
          </p>
          <h2 id="contact" className="editorial-title">
            Let’s talk infrastructure
          </h2>
          <p className="editorial-contact-note">
            Tell me what you’re building or what’s slowing your team down.
          </p>
          <div className="editorial-contact-links">
            <Link href="/freelance" className="editorial-link">
              Freelance services <Arrow />
            </Link>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link"
            >
              LinkedIn <Arrow diagonal />
            </a>
          </div>
        </div>
        <div className="terminal-form-pane">
          <div className="terminal-pane-header" aria-hidden="true">
            <span>POST /contact</span>
            <span>emailjs</span>
          </div>
          <div className="terminal-form-body">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  )
}
