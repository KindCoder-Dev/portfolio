import { getWorks } from "@/lib/works";
import Link from "next/link";
import { Suspense } from "react";

async function WorksList() {
  const works = await getWorks("PUBLISHED", 3);
  if (works.length === 0) {
    return <p>Выполненных работ еще нет</p>;
  }
  return (
    <>
      <ul>
        {works.map(({ id, title, description }) => (
          <li key={id}>
            <Link href={`/works/${id}`}>
              <h3>{title}</h3>
              {description && <p>{description}</p>}
            </Link>
          </li>
        ))}
      </ul>
      <Link href="/works">Все работы</Link>
    </>
  );
}
export default function SiteWorks() {
  return (
    <>
      <h2>Мои работы</h2>
      <Suspense fallback={<p>Загрузка работ...</p>}>
        <WorksList />
      </Suspense>
    </>
  );
}
