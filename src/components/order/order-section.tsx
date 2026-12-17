import OrderForm from "@/components/order/order-form";

export default function OrderSection() {
  return (
    <>
      <div className="grid grid-cols-[1fr_584px] gap-x-16">
        <div>
          <h3 className="text-sm text-accent">$ ./order.sh</h3>
          <h2 className="mt-6 font-bold lg:text-[40px]">
            Оставить <span>заявку</span>
          </h2>
          <p>
            Расскажите о задаче: что за сайт, к какому сроку, есть ли макет.
            Отвечу в течение дня.
          </p>
          <div>
            <ul>
              <li>
                <p>Telegram</p>
                <a href="https://t.me/KindCoder" target="_blank">
                  @KindCoder
                </a>
              </li>
              <li>
                <p>Email</p>
                <a href="mailto:kindcoder.dev@gmail.com" target="_blank">
                  kindcoder.dev@gmail.com
                </a>
              </li>
              <li>
                <p>LinkedIn</p>
                <a
                  href="https://www.linkedin.com/in/vadym-kliui/"
                  target="_blank"
                >
                  in/vadym-kliui
                </a>
              </li>
              <li>
                <p>GitHub</p>
                <a href="https://github.com/KindCoder-Dev" target="_blank">
                  KindCoder-Dev
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div>
          <OrderForm />
        </div>
      </div>
    </>
  );
}
