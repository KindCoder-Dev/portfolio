"use client";

import { sendOrder } from "@/app/(site)/order/actions";
import { useActionState } from "react";

const fieldInputClass =
  "rounded-md border border-muted bg-surface px-4 placeholder:text-muted";
const fieldLabelClass = "text-sm text-muted";

export default function OrderForm() {
  const [state, formAction, pending] = useActionState(sendOrder, {});
  return (
    <>
      <h2>Форма для заявок</h2>
      <form
        id="order-form"
        action={formAction}
        className="flex max-w-146 flex-col gap-6"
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
            className={`${fieldInputClass} field-sizing-content max-h-72 min-h-36 resize-none py-3`}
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
          className="min-h-12 cursor-pointer self-end rounded-md bg-accent px-6 font-bold text-background enabled:hover:bg-accent-hover enabled:active:bg-accent-active disabled:opacity-60"
        >
          {pending ? "Отправляем..." : "Отправить"}
        </button>
      </form>
    </>
  );
}
