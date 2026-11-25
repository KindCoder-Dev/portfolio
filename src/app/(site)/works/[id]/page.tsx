import { getWork } from "@/lib/works";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

interface WorkProps {
  params: Promise<{ id: string }>;
}

async function Work({ params }: WorkProps) {
  const { id } = await params;
  const workId = Number(id);

  if (!Number.isInteger(workId)) {
    notFound();
  }

  const work = await getWork(workId, "PUBLISHED");

  if (!work) {
    notFound();
  }

  return (
    <>
      <p>{work.title}</p>
      {work.description && <p>{work.description}</p>}
    </>
  );
}

export default function WorkPage({ params }: WorkProps) {
  return (
    <>
      <Link href="/works">К списку работ</Link>
      <h1>Работа</h1>
      <Suspense fallback={<p>Загрузка...</p>}>
        <Work params={params} />
      </Suspense>
    </>
  );
}
