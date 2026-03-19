"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type ProjectItem = {
  id: string;
  title: string;
  description: string;
  location: string;
  type: string;
  category: string;
  featured: boolean;
  coverImage: string;
  images: { id: string; url: string }[];
};

const initialForm = {
  title: "",
  description: "",
  location: "",
  type: "Residencial",
  category: "Arquitetura",
  featured: false,
  coverImage: "",
  imageUrls: "",
};

export function ProjectsManager() {
  const [items, setItems] = useState<ProjectItem[]>([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    const response = await fetch("/api/projects");
    const data = await response.json();
    setItems(data);
    setLoading(false);
  }

  useEffect(() => {
    let mounted = true;

    fetch("/api/projects")
      .then((response) => response.json())
      .then((data) => {
        if (!mounted) return;
        setItems(data);
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const payload = useMemo(
    () => ({
      ...form,
      imageUrls: form.imageUrls
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    }),
    [form],
  );

  async function handleUpload(files: FileList | null) {
    if (!files?.length) return;
    const body = new FormData();
    Array.from(files).forEach((file) => body.append("files", file));
    const response = await fetch("/api/upload", { method: "POST", body });
    if (!response.ok) return;
    const data = (await response.json()) as { urls: string[] };
    setForm((prev) => ({
      ...prev,
      coverImage: prev.coverImage || data.urls[0] || "",
      imageUrls: [prev.imageUrls, ...data.urls].filter(Boolean).join(", "),
    }));
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();

    const endpoint = editingId ? `/api/projects/${editingId}` : "/api/projects";
    const method = editingId ? "PUT" : "POST";

    const response = await fetch(endpoint, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) return;

    setForm(initialForm);
    setEditingId(null);
    load();
  }

  async function onDelete(id: string) {
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    load();
  }

  function onEdit(item: ProjectItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description,
      location: item.location,
      type: item.type,
      category: item.category,
      featured: item.featured,
      coverImage: item.coverImage,
      imageUrls: item.images.map((image) => image.url).join(", "),
    });
  }

  return (
    <div className="space-y-8">
      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-neutral-200 bg-neutral-50 p-5">
        <h3 className="text-xl text-neutral-900">{editingId ? "Editar projeto" : "Novo projeto"}</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Titulo</Label>
            <Input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Localizacao</Label>
            <Input value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Tipo</Label>
            <Input value={form.type} onChange={(event) => setForm({ ...form, type: event.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Categoria</Label>
            <Input value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} required />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Descricao</Label>
          <Textarea rows={4} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label>Capa</Label>
            <Input value={form.coverImage} onChange={(event) => setForm({ ...form, coverImage: event.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label>Imagens (URLs separadas por virgula)</Label>
            <Input value={form.imageUrls} onChange={(event) => setForm({ ...form, imageUrls: event.target.value })} />
          </div>
        </div>
        <div className="space-y-2">
          <Label>Upload de imagens</Label>
          <Input type="file" accept="image/*" multiple onChange={(event) => handleUpload(event.target.files)} />
        </div>
        <label className="flex items-center gap-2 text-sm text-neutral-700">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(event) => setForm({ ...form, featured: event.target.checked })}
          />
          Destacar na Home
        </label>
        <div className="flex gap-3">
          <Button type="submit" className="rounded-full">
            {editingId ? "Salvar alteracoes" : "Criar projeto"}
          </Button>
          {editingId ? (
            <Button type="button" variant="outline" className="rounded-full" onClick={() => setEditingId(null)}>
              Cancelar
            </Button>
          ) : null}
        </div>
      </form>

      <div className="space-y-3">
        <h3 className="text-xl text-neutral-900">Lista de projetos</h3>
        {loading ? <p className="text-sm text-neutral-500">Carregando...</p> : null}
        <div className="space-y-3">
          {items.map((item) => (
            <article key={item.id} className="flex flex-col gap-3 rounded-xl border border-neutral-200 p-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg text-neutral-900">{item.title}</p>
                <p className="text-sm text-neutral-600">{item.location}</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="rounded-full" onClick={() => onEdit(item)}>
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
    </div>
  );
}
