import { getWorks } from "@/lib/works";
import Link from "next/link";
import { Suspense } from "react";

async function WorksList() {
  const works = await getWorks("PUBLISHED");

  if (works.length === 0) {
    return <p>Работ на данный момент нет.</p>;
  }

  return (
    <ul>
      {works.map((work) => (
        <li key={work.id}>
          <Link href={`/works/${work.id}`}>{work.title}</Link>
        </li>
      ))}
    </ul>
  );
}

export default function WorksPage() {
  return (
    <>
      <h1>Работы</h1>
      <Suspense fallback={<p>Загрузка...</p>}>
        <WorksList />
      </Suspense>
    </>
  );
}
