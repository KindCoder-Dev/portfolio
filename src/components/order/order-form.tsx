"use client";

import { sendOrder } from "@/app/(site)/order/actions";
import Link from "next/link";
import { useActionState } from "react";

const fieldInputClass =
  "rounded-md border border-muted bg-surface px-4 outline-hidden transition placeholder:text-muted hover:border-foreground focus:border-accent focus:ring-3 focus:ring-accent/25 disabled:opacity-50 aria-invalid:border-error aria-invalid:focus:ring-error/25";
const fieldLabelClass = "text-sm text-muted";

export default function OrderForm() {
  const [state, formAction, pending] = useActionState(sendOrder, {});
  return (
    <div className="rounded-xl border border-line bg-surface p-6 md:p-10">
      <form id="order-form" action={formAction} className="flex flex-col gap-6">
        {state.failed && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-md border border-error/40 bg-error/10 p-4 text-sm/5"
          >
            <span aria-hidden="true" className="font-bold text-error">
              !
            </span>
            <div>
              <h3 className="font-bold">Не удалось отправить</h3>
              <p className="mt-1">
                Заявка не сохранилась. Попробуйте ещё раз или напишите в
                Telegram:{" "}
                <a
                  className="text-accent hover:underline"
                  target="_blank"
                  href="https://t.me/KindCoder"
                >
                  @KindCoder
                </a>
              </p>
            </div>
          </div>
        )}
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
            aria-invalid={Boolean(state.errors?.name)}
            disabled={pending}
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
            aria-invalid={Boolean(state.errors?.email)}
            disabled={pending}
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
            aria-invalid={Boolean(state.errors?.message)}
            disabled={pending}
            required
          />
          {state.errors?.message && (
            <p className="text-sm text-error">{state.errors.message[0]}</p>
          )}
        </div>
        <p className="-mt-2 text-xs text-muted">
          Данные из формы нужны только для ответа на заявку. Подробнее —{" "}
          <Link className="text-accent hover:underline" href="/datenschutz">
            Защита данных
          </Link>
          .
        </p>
        <div className="flex flex-col-reverse gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-sm text-muted">Все поля обязательны</p>
          <button
            type="submit"
            disabled={pending}
            className="min-h-12 cursor-pointer rounded-md bg-accent px-6 font-bold text-background transition focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent enabled:hover:bg-accent-hover enabled:active:translate-y-px enabled:active:bg-accent-active disabled:opacity-60"
          >
            {pending ? "Отправляем…" : "Отправить"}
          </button>
        </div>
      </form>
    </div>
  );
}
