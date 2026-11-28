import LoginForm from "@/components/login/login-form";
import { getAdmin } from "@/lib/dal";
import { redirect } from "next/navigation";
import { Suspense } from "react";

async function LoginGate() {
  const admin = await getAdmin();

  if (admin) {
    redirect("/admin");
  }
  return <LoginForm />;
}
export default function LoginPage() {
  return (
    <>
      <h1>Войти</h1>
      <Suspense fallback={<p>Загрузка...</p>}>
        <LoginGate />
      </Suspense>
    </>
  );
}
