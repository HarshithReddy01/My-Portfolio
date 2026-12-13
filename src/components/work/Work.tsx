import type { Project } from "../../models/Project";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { CommunityVoices } from "./CommunityVoices";
import { Panorama } from "./Panorama";
import { ProcessSteps } from "./ProcessSteps";
import { SchemeExplorer } from "./SchemeExplorer";
import { TeamCredits } from "./TeamCredits";
import styles from "./Work.module.css";

interface WorkProps {
  project: Project;
}

export function Work({ project }: WorkProps) {
  return (
    <section id="work" className={styles.work}>
      <div className="container">
        <SectionHeading title={project.title} accent={project.accent} lead={project.summary} align="split" />
        <Reveal delay={120}>
          <p className={styles.subtitle}>{project.subtitle}</p>
        </Reveal>
        <Reveal delay={160}>
          <dl className={styles.facts}>
            {project.facts.map((fact) => (
              <div key={fact.label} className={styles.fact}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <Panorama image={project.panorama} />

      <div className="container">
        <div className={styles.overview}>
          {project.overview.map((point, index) => (
            <Reveal key={point.title} delay={index * 110} className={styles.overviewWrap}>
              <article className={cx(styles.overviewCard, point.highlight && styles.overviewHighlight)}>
                <span className={styles.overviewIcon}>
                  <Icon name={point.icon} size={22} />
                </span>
                <h3 className={styles.overviewTitle}>{point.title}</h3>
                <p className={styles.overviewText}>{point.text}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <blockquote className={styles.principle}>
            <span className={styles.principleIcon} aria-hidden="true">
              <Icon name="pencil" size={24} />
            </span>
            <div>
              <p className={styles.principleText}>{project.principle}</p>
              <footer className={styles.principleSource}>{project.principleSource}</footer>
            </div>
          </blockquote>
        </Reveal>

        <div className={styles.block}>
          <header className={styles.blockHead}>
            <Reveal>
              <span className={styles.kicker}>Process</span>
              <h3 className={styles.blockTitle}>
                Listening first, <em>then drawing</em>
              </h3>
            </Reveal>
            <Reveal delay={100}>
              <p className={styles.blockText}>
                Community visioning turned a former speedway into a conversation: five steps from learning a community's
                history to handing leaders a set of possibilities.
              </p>
            </Reveal>
          </header>
          <ProcessSteps steps={project.process} photos={project.community} />
        </div>

        <div className={styles.block}>
          <header className={styles.blockHead}>
            <Reveal>
              <span className={styles.kicker}>What we heard</span>
              <h3 className={styles.blockTitle}>
                Community <em>voices</em>
              </h3>
            </Reveal>
            <Reveal delay={100}>
              <p className={styles.blockText}>
                Results recorded on the visioning boards: dot votes from the community meetings and the themes raised in the
                meeting with the Elders.
              </p>
            </Reveal>
          </header>
          <CommunityVoices insights={project.insights} />
        </div>

        <div className={styles.block}>
          <SchemeExplorer schemes={project.schemes} />
        </div>

        <div className={styles.block}>
          <TeamCredits groups={project.team} owner={project.owner} total={project.collaboratorCount} />
        </div>

        <div className={styles.links}>
          {project.links.map((link, index) => (
            <Reveal key={link.href} delay={index * 100}>
              <a className={styles.link} href={link.href} target="_blank" rel="noreferrer">
                <span className={styles.linkLabel}>
                  <small>{link.kicker}</small>
                  <strong>{link.label}</strong>
                </span>
                <span className={styles.linkArrow} aria-hidden="true">
                  <Icon name="arrow-up-right" size={20} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <p className={styles.credit}>{project.credit}</p>
      </div>
    </section>
  );
}
