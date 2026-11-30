import OrderForm from "@/components/order/order-form";
import Reviews from "@/components/reviews/reviews";
import SiteWorks from "@/components/works/site-works";
import { SECTIONS } from "@/lib/sections";
import type { ReactElement } from "react";

type Section = {
  id: string;
  section: ReactElement;
};

const sections: Section[] = [
  {
    id: SECTIONS.works,
    section: <SiteWorks />,
  },
  {
    id: SECTIONS.reviews,
    section: <Reviews />,
  },
  {
    id: SECTIONS.order,
    section: <OrderForm />,
  },
];

export default function Home() {
  return (
    <>
      <h1>Portfolio KindCoder.dev</h1>
      {sections.map(({ id, section }) => (
        <section id={id} key={id}>
          {section}
        </section>
      ))}
    </>
  );
}
