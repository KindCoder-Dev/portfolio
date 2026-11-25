import Link from "next/link";
type NavLink = {
  href: string;
  label: string;
};

const links: NavLink[] = [
  {
    href: "/",
    label: "Главная",
  },
  {
    href: "/works",
    label: "Работы",
  },
  {
    href: "/order",
    label: "Оставить заявку",
  },
];

export default function SiteHeader() {
  return (
    <header>
      <nav>
        <ul>
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
