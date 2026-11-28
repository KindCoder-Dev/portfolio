"use client";

import { sendOrder } from "@/app/(site)/order/actions";
import { useActionState } from "react";

export default function OrderForm() {
  const [state, formAction, pending] = useActionState(sendOrder, {});
  return (
    <>
      <h2>Форма для заявок</h2>
      <form id="order-form" action={formAction}>
        <div>
          <label htmlFor="name">Имя</label>
          <input
            id="name"
            name="name"
            type="text"
            defaultValue={state.values?.name}
            required
          />
          {state.errors?.name && <p>{state.errors.name[0]}</p>}
        </div>
        <div>
          <label htmlFor="email">Почта</label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={state.values?.email}
            required
          />
          {state.errors?.email && <p>{state.errors.email[0]}</p>}
        </div>
        <div>
          <label htmlFor="message">Сообщение</label>
          <input
            id="message"
            name="message"
            type="text"
            defaultValue={state.values?.message}
            required
          />
          {state.errors?.message && <p>{state.errors.message[0]}</p>}
        </div>
        <button type="submit" disabled={pending}>
          {pending ? "Отправляем..." : "Отправить"}
        </button>
      </form>
    </>
  );
}
