"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";
import { createServerSupabaseClient } from "@/lib/supabase/server-auth";

function getPublicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function submitContactMessage(data: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const supabase = getPublicClient();

  if (!supabase) {
    throw new Error(
      "Supabase non configuré. Impossible d'envoyer le message pour le moment."
    );
  }

  const { error } = await supabase.from("contact_messages").insert({
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
    subject: data.subject.trim(),
    message: data.message.trim(),
    read: false,
  });

  if (error) {
    console.error("[Supabase] submitContactMessage:", error.message);
    throw new Error(
      "Impossible d'envoyer le message. Vérifiez que la table contact_messages existe dans Supabase."
    );
  }

  revalidatePath("/admin");

  return { success: true };
}

async function getAuthenticatedClient() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) throw new Error("Supabase non configuré");

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Non autorisé");

  return supabase;
}

export async function markMessageAsRead(id: string) {
  const supabase = await getAuthenticatedClient();

  const { error } = await supabase
    .from("contact_messages")
    .update({ read: true })
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  return { success: true };
}

export async function markAllMessagesAsRead() {
  const supabase = await getAuthenticatedClient();

  const { error } = await supabase
    .from("contact_messages")
    .update({ read: true })
    .eq("read", false);

  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  return { success: true };
}

export async function deleteMessage(id: string) {
  const supabase = await getAuthenticatedClient();

  const { error } = await supabase
    .from("contact_messages")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);

  revalidatePath("/admin");
  return { success: true };
}
