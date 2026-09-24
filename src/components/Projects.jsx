import { ArrowUpRight, Code2 } from 'lucide-react'
import doeWebsite from '../assets/KZN doe Website project.png'
import cogtaWebsite from '../assets/Dept of COGTA.png'
import erecruitment from '../assets/erecruitment.png'
import javaApplication from '../assets/Javascript.png'

const projects = [
  {
    title: 'KZN Department of Education Website',
    description:
      'Website development and maintenance work involving content management, page updates, document publishing and frontend improvements.',
    technologies: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
    image: doeWebsite,
    alt: 'KZN Department of Education Website',
    url: 'https://www.kzneducation.gov.za/'
  },
  {
    title: 'KZN COGTA Website',
    description:
      'Contributed to website design and development work, focusing on user interface improvements and maintaining web content.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'WordPress'],
    image: cogtaWebsite,
    alt: 'KZN COGTA Website',
    url: 'https://www.kzncogta.gov.za/'
  },
  {
    title: 'E-Recruitment ',
    description:
      'Worked on the E-Recruitment project, Screening enhancements under supervision of senior developer',
    technologies: ['C#', 'ASP.NET', 'SQL', 'MVC'],
    image: erecruitment,
    alt: 'E-Recruitment Project',
    url: 'https://www.eservices.gov.za/tonkana/category/employmentLabour.xhtml'
  },
  {
    title: 'Java Application',
    description:
      'A Java-based application project currently in development, providing an opportunity to strengthen object-oriented programming and application development skills.',
    technologies: ['Java', 'OOP', 'SQL'],
    image: javaApplication,
    alt: 'Java Application Project',
  },
]

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">

        <div className="section-heading">
          <span>FEATURED PROJECTS</span>

          

          
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <article className="project-card" key={project.title}>

              {/* Project Image Area */}
              <div className="project-image">

                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.alt}
                  />
                ) : (
                  <div className="project-placeholder">
                    <Code2 size={38} />
                    <span>
                      Project {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}

              </div>

              {/* Project Content */}
              <div className="project-content">

                <div className="project-title-row">
                  <h3>{project.title}</h3>

                  {project.url && (
  <a
    href={project.url}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={`View ${project.title}`}
  >
    <ArrowUpRight size={19} />
  </a>
)}
                </div>

                <p>
                  {project.description}
                </p>

                <div className="project-tags">
                  {project.technologies.map((technology) => (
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

export default Projects