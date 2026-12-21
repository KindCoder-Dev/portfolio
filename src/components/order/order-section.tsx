import OrderForm from "@/components/order/order-form";

const contactLabelClass = "text-sm text-muted";
const contactLinkClass = "font-bold text-accent";
export default function OrderSection() {
  return (
    <div className="grid gap-x-16 gap-y-8 md:gap-y-16 lg:grid-cols-[1fr_584px]">
      <div>
        <p className="text-sm text-accent">$ ./order.sh</p>
        <h2 className="mt-6 text-[32px]/10 font-bold md:text-[40px]/12">
          Оставить <span>заявку</span>
        </h2>
        <p className="mt-6 text-muted md:text-lg">
          Расскажите о задаче: что за сайт, к какому сроку, есть ли макет.
          Отвечу в течение дня.
        </p>
        <ul className="mt-10 grid gap-y-4">
          <li>
            <p className={contactLabelClass}>Telegram</p>
            <a
              className={contactLinkClass}
              href="https://t.me/KindCoder"
              target="_blank"
            >
              @KindCoder
            </a>
          </li>
          <li>
            <p className={contactLabelClass}>Email</p>
            <a
              className={contactLinkClass}
              href="mailto:kindcoder.dev@gmail.com"
            >
              kindcoder.dev@gmail.com
            </a>
          </li>
          <li>
            <p className={contactLabelClass}>LinkedIn</p>
            <a
              className={contactLinkClass}
              href="https://www.linkedin.com/in/vadym-kliui/"
              target="_blank"
            >
              in/vadym-kliui
            </a>
          </li>
          <li>
            <p className={contactLabelClass}>GitHub</p>
            <a
              className={contactLinkClass}
              href="https://github.com/KindCoder-Dev"
              target="_blank"
            >
              KindCoder-Dev
            </a>
          </li>
        </ul>
      </div>
      <OrderForm />
    </div>
  );
}
