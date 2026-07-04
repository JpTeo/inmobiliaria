"use client";

import { useActionState, useEffect, useRef } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { createLead, type LeadActionState } from "@/lib/actions";
import { Button } from "@/components/ui/Button";

const initialState: LeadActionState = { status: "idle" };

export function LeadForm({
  propertyId,
  title = "Dejanos tu consulta",
}: {
  propertyId?: string;
  title?: string;
}) {
  const [state, formAction, isPending] = useActionState(
    createLead,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      formRef.current?.reset();
    }
  }, [state.status]);

  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-border p-6">
      <h3 className="font-medium">{title}</h3>

      <form ref={formRef} action={formAction} className="flex flex-col gap-3">
        {propertyId ? (
          <input type="hidden" name="propertyId" value={propertyId} />
        ) : null}

        <input
          name="name"
          placeholder="Nombre y apellido"
          required
          className="field"
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          className="field"
        />
        <input name="phone" placeholder="Teléfono (opcional)" className="field" />
        <textarea
          name="message"
          placeholder="Contanos qué estás buscando..."
          required
          rows={4}
          className="field resize-none py-2.5"
        />

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Enviando..." : "Enviar consulta"}
        </Button>

        {state.status === "success" ? (
          <p className="flex items-start gap-2 text-sm text-emerald-700">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            {state.message}
          </p>
        ) : null}
        {state.status === "error" ? (
          <p className="flex items-start gap-2 text-sm text-red-600">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            {state.message}
          </p>
        ) : null}
      </form>
    </div>
  );
}
