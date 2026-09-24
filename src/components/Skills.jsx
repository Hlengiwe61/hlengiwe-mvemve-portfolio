import {
  Code2,
  Layout,
  Database,
  Globe,
  Cloud,
  Wrench,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Programming',
    icon: Code2,
    skills: ['C#', 'Java', 'JavaScript', 'PHP'],
  },
  {
    title: 'Frontend Development',
    icon: Layout,
    skills: ['HTML', 'CSS', 'React', 'Angular'],
  },
  {
    title: 'Database',
    icon: Database,
    skills: ['SQL', 'MySQL', 'SQL Server'],
  },
  {
    title: 'Web & CMS',
    icon: Globe,
    skills: ['WordPress', 'Joomla', 'Elementor'],
  },
  {
    title: 'Microsoft Technologies',
    icon: Cloud,
    skills: ['SharePoint', 'Microsoft 365', 'Azure'],
  },
  {
    title: 'Development Tools',
    icon: Wrench,
    skills: ['Git', 'VS Code', 'Figma', 'Postman'],
  },
]

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="section-container">

        <div className="section-heading">
          <span>TECHNICAL SKILLS</span>

          

          
        </div>

        <div className="skills-grid">

          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <div className="skill-card" key={group.title}>

                <div className="skill-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <h3>{group.title}</h3>

                  <div className="skill-tags">
                    {group.skills.map((skill) => (
                      <span key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default Skills