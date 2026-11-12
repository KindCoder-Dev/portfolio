import { Reviews } from "@/components/reviews/Reviews";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <h1>Portfolio KindCoder.dev</h1>
      <Link href="/order">Оставить заявку</Link>
      <Reviews />
    </>
  );
}
