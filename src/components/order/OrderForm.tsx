import { sendOrder } from "@/app/order/actions";

export default function OrderForm() {
  return (
    <form id="order-form" action={sendOrder}>
      <div>
        <label htmlFor="name">Имя</label>
        <input id="name" name="name" type="text" required />
      </div>
      <div>
        <label htmlFor="email">Почта</label>
        <input id="email" name="email" type="email" required />
      </div>
      <div>
        <label htmlFor="message">Сообщение</label>
        <input id="message" name="message" type="text" required />
      </div>
      <button type="submit">Отправить</button>
    </form>
  );
}
