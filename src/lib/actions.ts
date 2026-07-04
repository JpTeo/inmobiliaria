"use server";

import { prisma } from "@/lib/prisma";
import { leadFormSchema } from "@/lib/validations";

export type LeadActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

export async function createLead(
  _prevState: LeadActionState,
  formData: FormData,
): Promise<LeadActionState> {
  const parsed = leadFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
    propertyId: formData.get("propertyId") || undefined,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: parsed.error.issues[0]?.message ?? "Revisá los datos ingresados.",
    };
  }

  const { name, email, phone, message, propertyId } = parsed.data;

  await prisma.lead.create({
    data: {
      name,
      email,
      phone: phone || null,
      message,
      propertyId: propertyId || null,
    },
  });

  return {
    status: "success",
    message: "¡Gracias! Recibimos tu consulta y te vamos a contactar a la brevedad.",
  };
}
