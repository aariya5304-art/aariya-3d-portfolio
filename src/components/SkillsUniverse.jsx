import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { skillGroups } from '../data/skills';

function makeCategories(groups, projects) {
  const [frontend, backend, databases, fullStack, programming] = groups;
  const basicSkills = Object.fromEntries(skillGroups.flatMap((group) => group.items.map((item) => [item.name, item.detail])));
  const htmlDetail = basicSkills['HTML and CSS'];
  const gitDetail = basicSkills['Git and GitHub'];
  const projectSkills = projects.flatMap((project) => project.stack);

  return [
    { id: 'frontend', number: '01', title: frontend.title, description: frontend.text, tags: frontend.tags, icon: frontend.icon },
    { id: 'backend', number: '02', title: backend.title, description: backend.text, tags: backend.tags, icon: backend.icon },
    { id: 'languages', number: '03', title: 'Programming Languages', description: programming.text, tags: programming.tags.slice(0, 3), icon: programming.icon },
    { id: 'databases', number: '04', title: 'Databases', description: databases.text, tags: databases.tags, icon: databases.icon },
    { id: 'tools', number: '05', title: 'Development Tools', description: gitDetail ?? programming.text, tags: [...programming.tags.slice(3), 'GitHub'], icon: programming.icon },
    { id: 'other', number: '06', title: 'Other Technical Skills', description: fullStack.text, tags: [...new Set([...fullStack.tags, ...projectSkills.filter((technology) => ['Machine Learning', 'Data Analysis', 'Dataset Processing'].includes(technology))])], icon: fullStack.icon },
  ].map((category) => ({
    ...category,
    detailMap: Object.fromEntries(category.tags.map((tag) => {
      if (tag === 'HTML' || tag === 'CSS') return [tag, htmlDetail];
      if (tag === 'Git' || tag === 'GitHub') return [tag, gitDetail];
      const item = skillGroups.flatMap((group) => group.items).find((entry) => entry.name.toLowerCase() === tag.toLowerCase());
      return [tag, item?.detail ?? category.description];
    })),
  }));
}

function normalizeTechnology(name) {
  return name.toLowerCase().replace(/\.js$/, '').replace(/[^a-z0-9]/g, '');
}

function getAbbreviation(name) {
  const words = name.split(/\s+/);
  if (words.length > 1) return words.map((word) => word[0]).join('').slice(0, 3).toUpperCase();
  return name.length > 5 ? name.slice(0, 2).toUpperCase() : name.slice(0, 3).toUpperCase();
}

function SkillsUniverse({ projects, skills }) {
  const categories = useMemo(() => makeCategories(skills, projects), [skills, projects]);
  const [selected, setSelected] = useState({ categoryId: 'frontend', technology: 'React' });
  const selectedCategory = categories.find((category) => category.id === selected.categoryId) ?? categories[0];
  const selectedTechnology = selectedCategory.tags.includes(selected.technology) ? selected.technology : selectedCategory.tags[0];
  const selectedDetail = selectedCategory.detailMap[selectedTechnology];
  const matchingProjects = projects.filter((project) => project.stack.some((entry) => normalizeTechnology(entry).includes(normalizeTechnology(selectedTechnology)) || normalizeTechnology(selectedTechnology).includes(normalizeTechnology(entry))));

  const selectTechnology = (categoryId, technology) => setSelected({ categoryId, technology });

  return (
    <section className="skills-section section-pad" id="skills">
      <div className="section-kicker reveal"><span>02 — WHAT I WORK WITH</span><span>MY TOOLKIT</span></div>
      <div className="skills-universe-heading reveal">
        <div><p className="eyebrow dark-eyebrow">TOOLS IN MY ORBIT</p><h2 className="skills-display-title">MY <em>SKILLS</em><span>.</span></h2></div>
        <p>A growing toolkit, built one project<br />and one experiment at a time.</p>
      </div>

      <div className="skills-category-grid">
        {categories.map((category, categoryIndex) => {
          const Icon = category.icon;
          return <article className="skill-category-card reveal" data-skill-card key={category.id} style={{ '--category-index': categoryIndex }}>
            <div className="skill-category-top"><span>{category.number} / FIELD</span><span className="skill-category-icon"><Icon size={15} /></span></div>
            <h3>{category.title}</h3>
            <p className="skill-category-description">{category.description}</p>
            <div className="technology-orbit-list" aria-label={`${category.title} technologies`}>
              {category.tags.map((technology, index) => (
                <button
                  className={`technology-orb${selectedCategory.id === category.id && selectedTechnology === technology ? ' is-selected' : ''}`}
                  type="button"
                  key={technology}
                  style={{ '--orb-index': index }}
                  aria-pressed={selectedCategory.id === category.id && selectedTechnology === technology}
                  aria-label={`${technology}: view details`}
                  onClick={() => selectTechnology(category.id, technology)}
                >
                  <span className="technology-orb-core">{getAbbreviation(technology)}</span>
                  <span className="technology-orb-label">{technology}</span>
                </button>
              ))}
            </div>
          </article>;
        })}
      </div>

      <aside className="skill-detail-console reveal" aria-live="polite">
        <div className="skill-detail-main">
          <span className="skill-detail-overline">SELECTED TECHNOLOGY / {selectedCategory.number}</span>
          <h3>{selectedTechnology}</h3>
          <p>{selectedDetail}</p>
        </div>
        <div className="skill-detail-projects">
          <span>RELATED PORTFOLIO PROJECTS</span>
          {matchingProjects.length > 0 ? matchingProjects.map((project) => (
            project.url
              ? <a key={project.id} href={project.url} target="_blank" rel="noreferrer">{project.name}<ArrowUpRight size={13} /></a>
              : <span key={project.id}>{project.name}</span>
          )) : <p>No matching project is listed yet.</p>}
        </div>
      </aside>
      <div className="skills-foot"><span>ALWAYS LEARNING. ALWAYS BUILDING.</span><span>✳</span></div>
    </section>
  );
}

export default SkillsUniverse;