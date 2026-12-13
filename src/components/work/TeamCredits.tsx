import type { TeamGroup } from "../../models/Project";
import { cx } from "../../utils/cx";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";
import styles from "./TeamCredits.module.css";

interface TeamCreditsProps {
  groups: TeamGroup[];
  owner: string;
  total: number;
}

export function TeamCredits({ groups, owner, total }: TeamCreditsProps) {
  return (
    <div className={styles.credits}>
      <header className={styles.head}>
        <Reveal>
          <span className={styles.kicker}>Credits</span>
          <h3 className={styles.title}>
            The project <em>team</em>
          </h3>
        </Reveal>
        <Reveal delay={100}>
          <p className={styles.text}>
            {total} collaborators across the SDSU School of Design, the Prairie Band Potawatomi Nation and the Tribal Technical
            Assistance to Brownfields program.
          </p>
        </Reveal>
      </header>
      <div className={styles.grid}>
        {groups.map((group, index) => (
          <Reveal key={group.title} delay={index * 90} className={cx(group.title === "Students" && styles.students)}>
            <h4 className={styles.groupTitle}>
              {group.title}
              <span className={styles.count}>{group.members.length}</span>
            </h4>
            <ul className={styles.list}>
              {group.members.map((member) => {
                const isOwner = member.name === owner;
                return (
                  <li key={member.name} className={cx(styles.member, isOwner && styles.owner)}>
                    <strong>
                      {member.name}
                      {isOwner && <Icon name="star" size={13} className={styles.ownerIcon} />}
                    </strong>
                    <span>{member.role}</span>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
