"use client";

import { signIn } from "@/app/login/actions";
import { useActionState } from "react";

export default function LoginForm() {
  const [state, signInAction, pending] = useActionState(signIn, {});

  return (
    <form action={signInAction}>
      <div>
        <label htmlFor="email">Почта</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state.email}
          required
        />
        {state.fieldErrors?.email && <p>{state.fieldErrors.email[0]}</p>}
      </div>
      <div>
        <label htmlFor="password">Пароль</label>
        <input id="password" name="password" type="password" required />
        {state.fieldErrors?.password && <p>{state.fieldErrors.password[0]}</p>}
      </div>
      {state.error && <p>{state.error}</p>}
      <button type="submit" disabled={pending}>
        {pending ? "Проверяем..." : "Войти"}
      </button>
    </form>
  );
}
