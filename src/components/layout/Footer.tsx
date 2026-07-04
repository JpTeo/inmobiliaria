import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { getSiteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "@/components/shared/SocialIcons";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/propiedades", label: "Propiedades" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

export async function Footer() {
  const config = await getSiteConfig();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface">
      <Container className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-3">
          <span className="text-lg font-semibold tracking-tight">
            {config.siteName}
          </span>
          {config.tagline ? (
            <p className="text-sm text-muted-foreground">{config.tagline}</p>
          ) : null}
          <div className="mt-2 flex gap-3">
            {config.facebookUrl ? (
              <SocialIcon href={config.facebookUrl} label="Facebook">
                <FacebookIcon className="h-4 w-4" />
              </SocialIcon>
            ) : null}
            {config.instagramUrl ? (
              <SocialIcon href={config.instagramUrl} label="Instagram">
                <InstagramIcon className="h-4 w-4" />
              </SocialIcon>
            ) : null}
            {config.linkedinUrl ? (
              <SocialIcon href={config.linkedinUrl} label="LinkedIn">
                <LinkedinIcon className="h-4 w-4" />
              </SocialIcon>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <span className="text-sm font-semibold">Navegación</span>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-accent">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-3 sm:col-span-2 lg:col-span-2">
          <span className="text-sm font-semibold">Contacto</span>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            {config.address ? (
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>
                  {config.address}
                  {config.city ? `, ${config.city}` : ""}
                </span>
              </li>
            ) : null}
            {config.phone ? (
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={`tel:${config.phone}`} className="hover:text-accent">
                  {config.phone}
                </a>
              </li>
            ) : null}
            {config.email ? (
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a
                  href={`mailto:${config.email}`}
                  className="hover:text-accent"
                >
                  {config.email}
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </Container>

      <div className="border-t border-border py-6">
        <Container>
          <p className="text-center text-xs text-muted-foreground">
            © {year} {config.siteName}. Todos los derechos reservados.
          </p>
        </Container>
      </div>
    </footer>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground/70 transition-colors hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}
