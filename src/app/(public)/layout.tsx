import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/shared/WhatsAppButton";
import { getSiteConfig } from "@/lib/site-config";

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const config = await getSiteConfig();

  return (
    <>
      <Header />
      <div className="flex-1">{children}</div>
      <Footer />
      {config.whatsapp ? (
        <WhatsAppFloatingButton phone={config.whatsapp} />
      ) : null}
    </>
  );
}
