import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteNav from "../../../components/site-nav";
import { getProject, projects } from "../../../data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Proyek tidak ditemukan" };
  }

  return {
    title: `${project.title} — Kevin Dwi Mahendra`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <a className="skip-link" href="#content">
        Langsung ke isi
      </a>
      <SiteNav />
      <main className="project-detail" id="content">
        <Link className="back-link" href="/#projects">
          Kembali ke proyek
        </Link>
        <div className="project-detail__heading">
          <h1>{project.title}</h1>
          <span className="sample-label">Contoh proyek — konten sementara</span>
        </div>
        <Image
          className="project-detail__image"
          src={project.image}
          alt={`Ilustrasi contoh proyek ${project.title}`}
          width={1200}
          height={760}
          priority
        />
        <p className="sample-disclaimer">
          Halaman ini berisi materi demonstrasi, bukan deskripsi proyek terverifikasi.
        </p>
        <div className="project-detail__body">
          <section aria-labelledby="project-summary">
            <h2 id="project-summary">Ringkasan</h2>
            <p>{project.description}</p>
          </section>
          <section aria-labelledby="project-focus">
            <h2 id="project-focus">Fokus contoh</h2>
            <p>{project.focus}</p>
          </section>
          <section aria-labelledby="project-stack">
            <h2 id="project-stack">Teknologi</h2>
            <ul className="technology-list">
              {project.stack.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </section>
        </div>
        <Link className="action-link project-detail__return" href="/#projects">
          Kembali ke semua proyek
        </Link>
      </main>
      <footer className="site-footer">
        <span>Kevin Dwi Mahendra</span>
        <span>Portfolio</span>
      </footer>
    </>
  );
}
