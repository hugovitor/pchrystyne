import { TestimonialsManager } from "@/components/admin/testimonials-manager";

export default function AdminDepoimentosPage() {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl text-neutral-900">Depoimentos</h2>
      <TestimonialsManager />
    </div>
  );
}
