import { requireAdmin } from "@/lib/dal";
import { Suspense } from "react";

async function AdminGreeting() {
  const admin = await requireAdmin();
  return <h2>Приветствуем, {admin.name}</h2>;
}

export default function AdminPage() {
  return (
    <>
      <h1>Админка</h1>
      <Suspense fallback={<p>Проверка прав...</p>}>
        <AdminGreeting />
      </Suspense>
    </>
  );
}
