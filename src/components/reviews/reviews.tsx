import { getReviews } from "@/lib/reviews";
import { Suspense } from "react";

async function ReviewsList() {
  const reviews = await getReviews(3);
  if (reviews.length === 0) {
    return <p>Отзывов нет</p>;
  }

  return (
    <ul>
      {reviews.map((review) => (
        <li key={review.id}>
          {review.message} - Автор: {review.name || "Аноним"}
        </li>
      ))}
    </ul>
  );
}

export default function Reviews() {
  return (
    <>
      <h2>Отзывы</h2>
      <Suspense fallback={<p>Загрузка...</p>}>
        <ReviewsList />
      </Suspense>
    </>
  );
}
