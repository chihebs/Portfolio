"use client";

import { useState, useTransition } from "react";
import { Mail, MailOpen, Trash2, CheckCheck, Loader2 } from "lucide-react";
import { toast } from "sonner";
import type { ContactMessage } from "@/types/message";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  markMessageAsRead,
  markAllMessagesAsRead,
  deleteMessage,
} from "@/app/actions/messages";
import { cn } from "@/lib/utils";

interface MessagesListProps {
  messages: ContactMessage[];
}

function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("fr-FR", {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function MessagesList({ messages }: MessagesListProps) {
  const [selectedId, setSelectedId] = useState<string | null>(
    messages[0]?.id ?? null
  );
  const [isPending, startTransition] = useTransition();

  const unreadCount = messages.filter((m) => !m.read).length;
  const selected = messages.find((m) => m.id === selectedId) ?? messages[0];

  const handleMarkRead = (id: string) => {
    startTransition(async () => {
      try {
        await markMessageAsRead(id);
        toast.success("Message marqué comme lu");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur");
      }
    });
  };

  const handleMarkAllRead = () => {
    startTransition(async () => {
      try {
        await markAllMessagesAsRead();
        toast.success("Tous les messages sont lus");
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur");
      }
    });
  };

  const handleDelete = (id: string) => {
    startTransition(async () => {
      try {
        await deleteMessage(id);
        toast.success("Message supprimé");
        if (selectedId === id) {
          setSelectedId(null);
        }
      } catch (err) {
        toast.error(err instanceof Error ? err.message : "Erreur");
      }
    });
  };

  if (messages.length === 0) {
    return (
      <div className="glass-card flex flex-col items-center justify-center py-16 text-center">
        <Mail className="text-muted-foreground mb-4 h-12 w-12 opacity-40" />
        <p className="text-muted-foreground text-sm">
          Aucun message pour le moment.
        </p>
        <p className="text-muted-foreground mt-1 text-xs">
          Les messages du formulaire contact apparaîtront ici.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold">Messages reçus</h2>
          {unreadCount > 0 && (
            <Badge className="bg-brand-purple/20 text-brand-purple">
              {unreadCount} nouveau{unreadCount > 1 ? "x" : ""}
            </Badge>
          )}
        </div>
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            disabled={isPending}
            onClick={handleMarkAllRead}
            className="gap-2 text-muted-foreground"
          >
            <CheckCheck size={16} />
            Tout marquer lu
          </Button>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-5">
        <div className="glass-card max-h-[520px] space-y-1 overflow-y-auto p-2 lg:col-span-2">
          {messages.map((msg) => (
            <button
              key={msg.id}
              type="button"
              onClick={() => {
                setSelectedId(msg.id);
                if (!msg.read) handleMarkRead(msg.id);
              }}
              className={cn(
                "w-full rounded-xl p-4 text-left transition-colors",
                selectedId === msg.id
                  ? "bg-brand-purple/20"
                  : "hover:bg-white/5",
                !msg.read && "border-l-2 border-brand-purple"
              )}
            >
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="truncate font-medium">{msg.name}</span>
                {!msg.read && (
                  <span className="h-2 w-2 shrink-0 rounded-full bg-brand-purple" />
                )}
              </div>
              <p className="text-muted-foreground truncate text-xs">
                {msg.subject}
              </p>
              <p className="text-muted-foreground mt-1 text-xs">
                {formatDate(msg.created_at)}
              </p>
            </button>
          ))}
        </div>

        {selected && (
          <div className="glass-card flex flex-col p-6 lg:col-span-3">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <h3 className="text-lg font-semibold">{selected.subject}</h3>
                <p className="text-muted-foreground mt-1 text-sm">
                  {formatDate(selected.created_at)}
                </p>
              </div>
              <div className="flex gap-2">
                {!selected.read && (
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={isPending}
                    onClick={() => handleMarkRead(selected.id)}
                  >
                    <MailOpen size={16} />
                  </Button>
                )}
                <AlertDialog>
                  <AlertDialogTrigger
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-red-400 hover:bg-white/5"
                  >
                    <Trash2 size={16} />
                  </AlertDialogTrigger>
                  <AlertDialogContent className="border-white/10 bg-bg-secondary">
                    <AlertDialogHeader>
                      <AlertDialogTitle>Supprimer ce message ?</AlertDialogTitle>
                      <AlertDialogDescription>
                        Cette action est irréversible.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Annuler</AlertDialogCancel>
                      <AlertDialogAction
                        onClick={() => handleDelete(selected.id)}
                        className="bg-red-600 hover:bg-red-700"
                      >
                        Supprimer
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>

            <div className="mb-4 space-y-2 text-sm">
              <p>
                <span className="text-muted-foreground">De : </span>
                <span className="font-medium">{selected.name}</span>
              </p>
              <p>
                <span className="text-muted-foreground">Email : </span>
                <a
                  href={`mailto:${selected.email}`}
                  className="text-brand-purple hover:underline"
                >
                  {selected.email}
                </a>
              </p>
            </div>

            <div className="flex-1 rounded-xl bg-white/5 p-4">
              <p className="text-muted-foreground mb-2 text-xs uppercase tracking-wider">
                Message
              </p>
              <p className="whitespace-pre-wrap leading-relaxed">
                {selected.message}
              </p>
            </div>

            <div className="mt-4">
              <a
                href={`mailto:${selected.email}?subject=Re: ${encodeURIComponent(selected.subject)}`}
                className={buttonVariants({ className: "w-full sm:w-auto" })}
              >
                Répondre par email
              </a>
            </div>
          </div>
        )}
      </div>

      {isPending && (
        <div className="text-muted-foreground flex items-center gap-2 text-sm">
          <Loader2 className="h-4 w-4 animate-spin" />
          Mise à jour…
        </div>
      )}
    </div>
  );
}
