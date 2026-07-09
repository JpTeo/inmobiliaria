"use server";

import { leadFormSchema } from "@/lib/validations";

export type LeadActionState = {
  status: "idle" | "success" | "error";
  message?: string;
};

/**
 * Front-end-only mode: there is no backend yet, so this just validates the
 * form and reports success without persisting anything. When a backend
 * comes back, replace the body below with a real write (DB insert, email
 * service, CRM webhook, etc.) — the form/UI don't need to change.
 */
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

  return {
    status: "success",
    message: "¡Gracias! Recibimos tu consulta y te vamos a contactar a la brevedad.",
  };
}
