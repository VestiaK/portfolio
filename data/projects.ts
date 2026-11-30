export type PortfolioProject = {
  slug: string;
  title: string;
  image: string;
  summary: string;
  description: string;
  stack: string[];
  focus: string;
};

export const projects: PortfolioProject[] = [
  {
    slug: "ruang-tani",
    title: "Ruang Tani",
    image: "/projects/ruang-tani.svg",
    summary: "Contoh dashboard inventaris berbasis Laravel.",
    description:
      "Contoh konsep dashboard untuk menyusun informasi stok dan transaksi dalam satu tampilan.",
    stack: ["Laravel", "PostgreSQL", "Tailwind CSS"],
    focus: "Contoh penyajian informasi inventaris yang ringkas.",
  },
  {
    slug: "saku",
    title: "Saku",
    image: "/projects/saku.svg",
    summary: "Contoh aplikasi mobile untuk pencatatan pengeluaran.",
    description:
      "Contoh konsep aplikasi mobile untuk mencatat pengeluaran dan melihat ringkasan aktivitas.",
    stack: ["Flutter", "MySQL"],
    focus: "Contoh alur pencatatan yang mudah dipindai.",
  },
  {
    slug: "teks-cerdas",
    title: "Teks Cerdas",
    image: "/projects/teks-cerdas.svg",
    summary: "Contoh eksperimen klasifikasi teks dengan CRF dan spaCy.",
    description:
      "Contoh eksplorasi pemrosesan bahasa untuk mengelompokkan potongan teks.",
    stack: ["Conditional Random Fields (CRF)", "spaCy"],
    focus: "Contoh visualisasi alur klasifikasi teks.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
