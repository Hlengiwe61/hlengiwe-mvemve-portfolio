import {
  Award,
  ExternalLink,
  FileCheck2,
} from 'lucide-react'

import sharepointCertificate from '../assets/Alison_certificate_sharepoint_online.pdf'
import aiCertificate from '../assets/ArtificialIntelligenceFundamentals_Badge20241011-7-qjjslb (1).pdf'
import cybersecurityCertificate from '../assets/Cybersecurity_Fundamentals_Badge20241203-28-8q9g4a (1).pdf'

const certificates = [
  {
    title: 'SharePoint Assessment',
    provider: 'Alison',
    description:
      'Completed an assessment covering Microsoft SharePoint concepts and functionality.',
    type: 'Assessment',
    url: sharepointCertificate,
  },
  {
    title: 'Artificial Intelligence Fundamentals',
    provider: 'IBM SkillsBuild',
    description:
      'Completed training covering fundamental artificial intelligence concepts and applications.',
    type: 'Certificate',
    url: aiCertificate,
  },
  {
    title: 'Cybersecurity Fundamentals',
    provider: 'IBM SkillsBuild',
    description:
      'Completed training covering fundamental cybersecurity concepts, threats and security practices.',
    type: 'Certificate',
    url: cybersecurityCertificate,
  },
]

function Certificates() {
  return (
    <section id="certificates" className="certificates-section">
      <div className="section-container">

        <div className="section-heading">
          <span>CERTIFICATES</span>
        </div>

        <div className="certificates-grid">

          {certificates.map((certificate) => (
            <article
              className="certificate-card"
              key={certificate.title}
            >

              <div className="certificate-top">

                <div className="certificate-icon">
                  {certificate.type === 'Assessment' ? (
                    <FileCheck2 size={23} />
                  ) : (
                    <Award size={23} />
                  )}
                </div>

                <span className="certificate-type">
                  {certificate.type}
                </span>

              </div>

              <h3>
                {certificate.title}
              </h3>

              <strong>
                {certificate.provider}
              </strong>

              <p>
                {certificate.description}
              </p>

              <a
                href={certificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="certificate-link"
              >
                View credential
                <ExternalLink size={15} />
              </a>

            </article>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Certificates