"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ServiceItem = {
  id: string;
  title: string;
  description: string;
};

const initialForm = { title: "", description: "" };

export function ServicesManager() {
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    const response = await fetch("/api/services");
    const data = await response.json();
    setItems(data);
  }

  useEffect(() => {
    let mounted = true;

    fetch("/api/services")
      .then((response) => response.json())
      .then((data) => {
        if (!mounted) return;
        setItems(data);
      });

    return () => {
      mounted = false;
    };
  }, []);

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    const endpoint = editingId ? `/api/services/${editingId}` : "/api/services";
    const method = editingId ? "PUT" : "POST";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) return;

    setForm(initialForm);
    setEditingId(null);
    load();
  }

  async function onDelete(id: string) {
    await fetch(`/api/services/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
        <h3 className="text-xl text-neutral-900">{editingId ? "Editar servico" : "Novo servico"}</h3>
        <div className="space-y-2">
          <Label>Titulo</Label>
          <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
        </div>
        <div className="space-y-2">
          <Label>Descricao</Label>
          <Textarea rows={4} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
        </div>
        <Button type="submit" className="rounded-full">
          {editingId ? "Salvar" : "Criar"}
        </Button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="flex items-center justify-between rounded-xl border border-neutral-200 p-4">
            <div>
              <p className="text-lg text-neutral-900">{item.title}</p>
              <p className="text-sm text-neutral-600">{item.description}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full" onClick={() => {
                setEditingId(item.id);
                setForm({ title: item.title, description: item.description });
              }}>
                Editar
              </Button>
              <Button variant="destructive" className="rounded-full" onClick={() => onDelete(item.id)}>
                Excluir
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
