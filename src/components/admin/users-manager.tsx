"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type UserItem = {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "EDITOR";
};

type UserForm = { name: string; email: string; password: string; role: "ADMIN" | "EDITOR" };

const initialForm: UserForm = { name: "", email: "", password: "", role: "EDITOR" };

export function UsersManager() {
  const [items, setItems] = useState<UserItem[]>([]);
  const [form, setForm] = useState(initialForm);

  async function load() {
    const response = await fetch("/api/users");
    const data = await response.json();
    setItems(data);
  }

  useEffect(() => {
    let mounted = true;

    fetch("/api/users")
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

    const response = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    if (!response.ok) return;

    setForm(initialForm);
    load();
  }

  async function toggleRole(user: UserItem) {
    await fetch(`/api/users/${user.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role: user.role === "ADMIN" ? "EDITOR" : "ADMIN", name: user.name, email: user.email }),
    });
    load();
  }

  async function remove(id: string) {
    await fetch(`/api/users/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
        <h3 className="text-xl text-neutral-900">Novo usuario</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Nome</Label>
            <Input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Senha</Label>
            <Input
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Perfil</Label>
            <select
              value={form.role}
              onChange={(event) => setForm({ ...form, role: event.target.value as "ADMIN" | "EDITOR" })}
              className="h-10 w-full rounded-md border border-neutral-300 bg-white px-3 text-sm"
            >
              <option value="EDITOR">Editor</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
        </div>
        <Button type="submit" className="rounded-full">
          Criar usuario
        </Button>
      </form>

      <div className="space-y-3">
        {items.map((item) => (
          <article key={item.id} className="flex items-center justify-between rounded-xl border border-neutral-200 p-4">
            <div>
              <p className="text-lg text-neutral-900">{item.name}</p>
              <p className="text-sm text-neutral-600">{item.email} · {item.role}</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="rounded-full" onClick={() => toggleRole(item)}>
                Alternar perfil
              </Button>
              <Button variant="destructive" className="rounded-full" onClick={() => remove(item.id)}>
                Excluir
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
