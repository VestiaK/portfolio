import Image from "next/image";
import Link from "next/link";
import HomeEntrance from "../components/home-entrance";
import SiteNav from "../components/site-nav";
import { projects } from "../data/projects";

const skills = [
  { group: "Web", items: ["Next.js", "Tailwind CSS", "Bootstrap"] },
  { group: "Backend dan data", items: ["Laravel", "PostgreSQL", "MySQL"] },
  { group: "Mobile", items: ["Flutter"] },
  { group: "Pemrosesan bahasa", items: ["Conditional Random Fields (CRF)", "spaCy"] },
];

export default function Home() {
  const featuredProject = projects[0];

  return (
    <>
      <a className="skip-link" href="#content">
        Langsung ke isi
      </a>
      <SiteNav home />
      <main id="content">
        <section className="home-intro" aria-labelledby="home-title">
          <div className="home-intro__texture" aria-hidden="true" />
          <HomeEntrance>
            <div className="home-intro__identity">
              <h1 id="home-title">
                Kevin Dwi
                <span>Mahendra</span>
              </h1>
              <p className="home-intro__role">Full-stack developer &amp; mobile developer</p>
              <p className="home-intro__summary">
                Menjelajahi ide lewat aplikasi web dan mobile.
              </p>
              <Link className="action-link" href="#projects">
                Telusuri proyek
              </Link>
            </div>

            <Link
              className="home-intro__feature"
              href={`/projects/${featuredProject.slug}`}
              aria-label={`Buka contoh proyek ${featuredProject.title}`}
            >
              <span className="home-intro__feature-image">
                <Image
                  src={featuredProject.image}
                  alt={`Ilustrasi contoh proyek ${featuredProject.title}`}
                  width={1200}
                  height={760}
                  priority
                />
              </span>
              <span className="home-intro__feature-copy">
                <span className="sample-label">Contoh proyek</span>
                <span className="home-intro__feature-title">{featuredProject.title}</span>
                <span className="home-intro__feature-description">
                  {featuredProject.summary}
                </span>
                <span className="text-link">Buka detail proyek</span>
              </span>
            </Link>
          </HomeEntrance>
        </section>

        <section className="content-section about-section" id="about" aria-labelledby="about-title">
          <div className="section-heading">
            <h2 id="about-title">Profil</h2>
            <p>Full-stack developer dan mobile developer.</p>
          </div>
          <p className="about-copy">
            Saya Kevin Dwi Mahendra. Saya mengerjakan aplikasi web dan mobile dengan perhatian
            pada pengalaman yang jelas dan mudah digunakan.
          </p>
        </section>

        <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Keahlian</h2>
            <p>Teknologi dan pendekatan yang saya gunakan.</p>
          </div>
          <div className="skill-groups">
            {skills.map((skillGroup) => (
              <div className="skill-group" key={skillGroup.group}>
                <h3>{skillGroup.group}</h3>
                <ul>
                  {skillGroup.items.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="content-section projects-section" id="projects" aria-labelledby="projects-title">
          <div className="section-heading section-heading--projects">
            <div>
              <h2 id="projects-title">Proyek</h2>
              <p>Contoh tampilan sementara. Detail proyek nyata belum ditambahkan.</p>
            </div>
            <span className="sample-label">Semua pratinjau adalah contoh</span>
          </div>
          <div className="project-index">
            {projects.map((project, index) => (
              <Link
                className={`project-entry project-entry--${index + 1}`}
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                <span className="project-entry__image">
                  <Image
                    src={project.image}
                    alt={`Ilustrasi contoh proyek ${project.title}`}
                    width={1200}
                    height={760}
                    loading="eager"
                  />
                </span>
                <span className="project-entry__copy">
                  <span className="sample-label">Contoh proyek</span>
                  <span className="project-entry__title">{project.title}</span>
                  <span className="project-entry__summary">{project.summary}</span>
                  <span className="text-link">Lihat detail</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="content-section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="section-heading">
            <h2 id="contact-title">Kontak</h2>
            <p>Informasi kontak publik belum ditambahkan.</p>
          </div>
          <p className="contact-note">
            Tautan kontak akan ditampilkan di sini setelah tersedia.
          </p>
        </section>
      </main>
      <footer className="site-footer">
        <span>Kevin Dwi Mahendra</span>
        <span>Portfolio</span>
      </footer>
    </>
  );
}
