import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Работа не найдена</h1>
      <Link href="/works">Вернуться к списку работ</Link>
    </>
  );
}
