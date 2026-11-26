import { SECTIONS } from "@/lib/sections";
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
    href: `/#${SECTIONS.works}`,
    label: "Работы",
  },
  {
    href: `/#${SECTIONS.reviews}`,
    label: "Отзывы",
  },
  {
    href: `/#${SECTIONS.order}`,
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
