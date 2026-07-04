import { MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/utils";

export function WhatsAppFloatingButton({
  phone,
  message = "Hola, quería hacer una consulta.",
}: {
  phone: string;
  message?: string;
}) {
  return (
    <a
      href={whatsappHref(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-200 hover:scale-110"
    >
      <MessageCircle className="h-7 w-7" fill="white" strokeWidth={0} />
    </a>
  );
}

export function WhatsAppLink({
  phone,
  message,
  className,
  children,
}: {
  phone: string;
  message: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={whatsappHref(phone, message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  );
}
