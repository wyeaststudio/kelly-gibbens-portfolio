import {
  skillGroups,
  type SkillGroup,
} from '../../content/data/portfolio';

export default function SkillMatrix() {
  const groups: readonly SkillGroup[] = skillGroups;

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="mx-auto max-w-7xl px-page pb-section"
    >
      <h2 id="skills-title" className="mb-8 font-display text-h1 font-semibold">
        Core competencies
      </h2>
      <div className="grid gap-10 md:grid-cols-2">
        {groups.map((group) => (
          <section key={group.key} aria-labelledby={`${group.key}-title`} className="border-t border-border pt-5">
            <h3 id={`${group.key}-title`} className="text-h3 font-semibold">
              {group.title}
            </h3>
            <ul className="mt-5 divide-y divide-border">
              {group.skills.map((skill) => (
                <li key={skill.name} className="py-3">
                  <p className="font-medium">{skill.name}</p>
                  {skill.description && (
                    <p className="mt-1 text-ink-muted">{skill.description}</p>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
