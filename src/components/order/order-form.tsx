"use client";

import { sendOrder } from "@/app/(site)/order/actions";
import { useActionState } from "react";

const fieldClass = "bg-surface border border-muted rounded-md py-1 px-2";

export default function OrderForm() {
  const [state, formAction, pending] = useActionState(sendOrder, {});
  return (
    <>
      <h2>Форма для заявок</h2>
      <form
        id="order-form"
        action={formAction}
        className="flex flex-col gap-6 max-w-146"
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="name" className="text-muted">
            Имя
          </label>
          <input
            className={fieldClass}
            id="name"
            name="name"
            type="text"
            defaultValue={state.values?.name}
            required
          />
          {state.errors?.name && (
            <p className="text-sm text-error">{state.errors.name[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className="text-muted">
            Почта
          </label>
          <input
            className={fieldClass}
            id="email"
            name="email"
            type="email"
            defaultValue={state.values?.email}
            required
          />
          {state.errors?.email && (
            <p className="text-sm text-error">{state.errors.email[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className="text-muted">
            Сообщение
          </label>
          <input
            className={fieldClass}
            id="message"
            name="message"
            type="text"
            defaultValue={state.values?.message}
            required
          />
          {state.errors?.message && (
            <p className="text-sm text-error">{state.errors.message[0]}</p>
          )}
        </div>
        <button
          type="submit"
          disabled={pending}
          className="cursor-pointer self-end bg-accent text-background font-bold min-h-12 px-6 rounded-md enabled:hover:bg-accent-hover disabled:opacity-60 enabled:active:bg-accent-active"
        >
          {pending ? "Отправляем..." : "Отправить"}
        </button>
      </form>
    </>
  );
}
