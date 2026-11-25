import SiteFooter from "@/components/footer/site-footer";
import SiteHeader from "@/components/header/site-header";

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
    </>
  );
}
