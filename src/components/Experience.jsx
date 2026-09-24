import { BriefcaseBusiness, Calendar } from 'lucide-react'

const experiences = [
  {
    role: 'Software Developer Trainee',
    company: 'SITA',
    period: 'June 2025 – Present',
    description:
      'Gained practical experience in application development and maintenance, working with software systems, troubleshooting, website development and technical support.',
    technologies: [
      'C#',
      'Java',
      'JavaScript',
      'SQL',
      'React',
      '.NET',
      'ASP.NET',
      'Web Development',
    ],
  },

  {
    role: 'Software Developer Intern',
    company: 'SITA',
    period: 'June 2024 – June 2025',
    description:
      'Worked on website development, maintenance and content management activities, including publishing documents, updating website content, maintaining pages and improving website presentation.',
    technologies: [
      'WordPress',
      'Joomla',
      'HTML',
      'CSS',
      'JavaScript',
    ],
  },
]

function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="section-container">

        <div className="section-heading">
          <span>EXPERIENCE</span>

          

          
        </div>

        <div className="experience-list">

          {experiences.map((experience) => (
            <article
              className="experience-item"
              key={`${experience.role}-${experience.company}`}
            >

              <div className="experience-icon">
                <BriefcaseBusiness size={22} />
              </div>

              <div className="experience-content">

                <div className="experience-header">

                  <div>
                    <h3>{experience.role}</h3>

                    <h4>{experience.company}</h4>
                  </div>

                  <div className="experience-period">
                    <Calendar size={15} />
                    <span>{experience.period}</span>
                  </div>

                </div>

                <p>
                  {experience.description}
                </p>

                <div className="experience-tags">

                  {experience.technologies.map((technology) => (
                    <span key={technology}>
                      {technology}
                    </span>
                  ))}

                </div>

              </div>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Experience