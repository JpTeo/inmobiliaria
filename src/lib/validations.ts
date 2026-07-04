import { z } from "zod";

export const leadFormSchema = z.object({
  name: z.string().trim().min(2, "Ingresá tu nombre completo"),
  email: z.string().trim().email("Ingresá un email válido"),
  phone: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().min(10, "Contanos un poco más en tu mensaje"),
  propertyId: z.string().optional(),
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
