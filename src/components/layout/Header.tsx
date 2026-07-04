import Link from "next/link";
import Image from "next/image";
import { getSiteConfig } from "@/lib/site-config";
import { NavLink } from "@/components/layout/NavLink";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export async function Header() {
  const config = await getSiteConfig();

  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur-sm">
      <Container className="relative flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          {config.logoUrl ? (
            <Image
              src={config.logoUrl}
              alt={config.siteName}
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover"
            />
          ) : null}
          <span className="text-lg font-semibold tracking-tight">
            {config.siteName}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm md:flex">
          {LINKS.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:block">
          <ButtonLink href="/propiedades" size="sm">
            Ver propiedades
          </ButtonLink>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
