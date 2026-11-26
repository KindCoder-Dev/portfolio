import OrderForm from "@/components/order/OrderForm";
import Reviews from "@/components/reviews/Reviews";
import SiteWorks from "@/components/works/site-works";

export default function Home() {
  return (
    <>
      <h1>Portfolio KindCoder.dev</h1>
      <SiteWorks />
      <Reviews />
      <OrderForm />
    </>
  );
}
