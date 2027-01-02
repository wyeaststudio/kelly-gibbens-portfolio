import {
  experienceGroups,
  formatExperienceDates,
} from './experienceData';
import {
  siteSettings,
  skillGroups,
  type SkillGroup,
} from '../../content/data/portfolio';

export default function PrintResume() {
  const groups: readonly SkillGroup[] = skillGroups;

  return (
    <section className="resume-print" aria-label="Resume for printing">
      <header className="resume-print__header">
        <h2 className="resume-print__name">{siteSettings.title}</h2>
        <p className="resume-print__role">{siteSettings.heroTitle}</p>
        <p className="resume-print__summary">{siteSettings.heroSummary}</p>
        {siteSettings.contactEmail && (
          <a href={`mailto:${siteSettings.contactEmail}`}>
            {siteSettings.contactEmail}
          </a>
        )}
      </header>

      <section className="resume-print__section" aria-labelledby="print-experience-title">
        <h3 id="print-experience-title" className="resume-print__section-title">
          Experience
        </h3>
        {experienceGroups.map((group) => (
          <div key={group.key} className="resume-print__group">
            {group.title && <h4 className="resume-print__group-title">{group.title}</h4>}
            {group.entries.map((entry) => (
              <article key={entry.key} className="resume-print__entry">
                <div className="resume-print__entry-heading">
                  <h4>{entry.organization}</h4>
                  <p>{formatExperienceDates(entry)}</p>
                </div>
                <p className="resume-print__entry-role">{entry.role}</p>
                <p>{entry.summary}</p>
                <ul>
                  {entry.impact.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        ))}
      </section>

      <section className="resume-print__section" aria-labelledby="print-skills-title">
        <h3 id="print-skills-title" className="resume-print__section-title">
          Skills
        </h3>
        <div className="resume-print__skills">
          {groups.map((group) => (
            <div key={group.key}>
              <h4>{group.title}</h4>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    {skill.name}
                    {skill.description ? `: ${skill.description}` : ''}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </section>
  );
}
