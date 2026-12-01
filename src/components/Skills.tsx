import { pad2, skills, toolGroups } from "@/lib/data";
import SectionHead from "./SectionHead";

export default function Skills() {
  return (
    <section id="skills">
      <SectionHead index="02" label="Skills" title="What I work on, and with what">
        <p>The tools I&apos;ve actually used in projects so far, grouped by the kind of work.</p>
      </SectionHead>

      <ol className="skill-table">
        {skills.map((skill, i) => (
          <li key={skill.name} className="skill-row reveal">
            <span className="skill-num">{pad2(i + 1)}</span>
            <h3 className="skill-name">{skill.name}</h3>
            <p className="skill-uses">{skill.uses}</p>
            <p className="skill-desc">{skill.desc}</p>
          </li>
        ))}
      </ol>

      <div className="toolbox reveal">
        <h3 className="toolbox-title">Toolbox</h3>
        <div className="toolbox-cols">
          {toolGroups.map((group) => (
            <div key={group.title} className="toolbox-col">
              <div className="toolbox-head">{group.title}</div>
              <ul>
                {group.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
