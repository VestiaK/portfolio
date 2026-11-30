import Link from "next/link";

type SiteNavProps = {
  home?: boolean;
};

const navigation = [
  { href: "about", label: "Profil" },
  { href: "skills", label: "Keahlian" },
  { href: "projects", label: "Proyek" },
  { href: "contact", label: "Kontak" },
];

export default function SiteNav({ home = false }: SiteNavProps) {
  return (
    <header className="site-header">
      <nav className="site-nav" aria-label="Navigasi utama">
        <Link className="site-mark" href="/" aria-label="Kevin Dwi Mahendra, beranda">
          KDM
        </Link>
        <ul className="site-nav__links">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link href={home ? `#${item.href}` : `/#${item.href}`}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
