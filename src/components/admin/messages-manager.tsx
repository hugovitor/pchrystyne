"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";

type MessageItem = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export function MessagesManager() {
  const [items, setItems] = useState<MessageItem[]>([]);

  async function load() {
    const response = await fetch("/api/messages");
    const data = await response.json();
    setItems(data);
  }

  useEffect(() => {
    let mounted = true;

    fetch("/api/messages")
      .then((response) => response.json())
      .then((data) => {
        if (!mounted) return;
        setItems(data);
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function markRead(id: string) {
    await fetch(`/api/messages/${id}`, { method: "PATCH" });
    load();
  }

  async function remove(id: string) {
    await fetch(`/api/messages/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <article key={item.id} className="space-y-2 rounded-2xl border border-neutral-200 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-lg text-neutral-900">{item.name}</p>
            <p className="text-xs text-neutral-500">{format(new Date(item.createdAt), "dd/MM/yyyy HH:mm")}</p>
          </div>
          <p className="text-sm text-neutral-600">{item.email} · {item.phone}</p>
          <p className="text-neutral-700">{item.message}</p>
          <div className="flex gap-2">
            {!item.read ? (
              <Button variant="outline" className="rounded-full" onClick={() => markRead(item.id)}>
                Marcar como lida
              </Button>
            ) : null}
            <Button variant="destructive" className="rounded-full" onClick={() => remove(item.id)}>
              Excluir
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
}
