import type { ContactMessage } from "@/types/message";
import { createServerSupabaseClient } from "@/lib/supabase/server-auth";

export async function getContactMessages(): Promise<ContactMessage[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return [];

  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[Supabase] getContactMessages:", error.message);
    return [];
  }

  return (data ?? []) as ContactMessage[];
}
