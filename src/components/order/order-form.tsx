"use client";

import { sendOrder } from "@/app/(site)/order/actions";
import { useActionState } from "react";

const fieldInputClass =
  "bg-surface border border-muted rounded-md px-4 placeholder:text-muted";
const fieldLabelClass = "text-muted text-sm";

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
          <label htmlFor="name" className={fieldLabelClass}>
            Имя
          </label>
          <input
            className={`${fieldInputClass} h-12`}
            id="name"
            name="name"
            type="text"
            defaultValue={state.values?.name}
            placeholder="Как к вам обращаться"
            required
          />
          {state.errors?.name && (
            <p className="text-sm text-error">{state.errors.name[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="email" className={fieldLabelClass}>
            Почта
          </label>
          <input
            className={`${fieldInputClass} h-12`}
            id="email"
            name="email"
            type="email"
            defaultValue={state.values?.email}
            placeholder="name@example.com"
            required
          />
          {state.errors?.email && (
            <p className="text-sm text-error">{state.errors.email[0]}</p>
          )}
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="message" className={fieldLabelClass}>
            Сообщение
          </label>
          <textarea
            className={`${fieldInputClass} min-h-36 max-h-72 py-3 resize-none field-sizing-content`}
            id="message"
            name="message"
            defaultValue={state.values?.message}
            placeholder="Коротко о задаче"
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
