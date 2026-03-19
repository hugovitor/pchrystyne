"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type TestimonialItem = {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  featured: boolean;
};

const initialForm = { name: "", role: "", content: "", rating: 5, featured: true };

export function TestimonialsManager() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);

  async function load() {
    const response = await fetch("/api/testimonials");
    const data = await response.json();
    setItems(data);
  }

  useEffect(() => {
    let mounted = true;

    fetch("/api/testimonials")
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
    const endpoint = editingId ? `/api/testimonials/${editingId}` : "/api/testimonials";
    const method = editingId ? "PUT" : "POST";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, rating: Number(form.rating) }),
    });

    if (!response.ok) return;

    setEditingId(null);
    setForm(initialForm);
    load();
  }

  async function onDelete(id: string) {
    await fetch(`/api/testimonials/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
        <h3 className="text-xl text-neutral-900">{editingId ? "Editar depoimento" : "Novo depoimento"}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Nome</Label>
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Cargo</Label>
            <Input value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Conteudo</Label>
          <Textarea rows={4} value={form.content} onChange={(event) => setForm({ ...form, content: event.target.value })} required />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Nota (1 a 5)</Label>
            <Input
              type="number"
              min={1}
              max={5}
              value={form.rating}
              onChange={(event) => setForm({ ...form, rating: Number(event.target.value) })}
              required
            />
          </div>
          <label className="mt-8 flex items-center gap-2 text-sm text-neutral-700">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(event) => setForm({ ...form, featured: event.target.checked })}
            />
            Exibir na Home
          </label>
        </div>
        <Button type="submit" className="rounded-full">
          {editingId ? "Salvar" : "Criar"}
        </Button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="flex items-center justify-between rounded-xl border border-neutral-200 p-4">
            <div>
              <p className="text-lg text-neutral-900">{item.name}</p>
              <p className="text-sm text-neutral-600">{item.content}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full" onClick={() => {
                setEditingId(item.id);
                setForm({
                  name: item.name,
                  role: item.role,
                  content: item.content,
                  rating: item.rating,
                  featured: item.featured,
                });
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
