import LogoutButton from "@/components/logout/logout-button";
import { requireAdmin } from "@/lib/dal";
import { Suspense } from "react";

async function AdminGreeting() {
  const admin = await requireAdmin();
  return <h2>Приветствуем, {admin.name}</h2>;
}

export default function AdminPage() {
  return (
    <>
      <header>
        <h1>Админка</h1>
        <LogoutButton />
      </header>
      <Suspense fallback={<p>Проверка прав...</p>}>
        <AdminGreeting />
      </Suspense>
    </>
  );
}
