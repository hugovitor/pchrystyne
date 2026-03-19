import { HomeShowcase } from "@/components/home-showcase";
import { getFeaturedProjects, getTestimonials } from "@/lib/services";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Home");

export default async function Home() {
  const [projects, testimonials] = await Promise.all([getFeaturedProjects(), getTestimonials()]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <HomeShowcase projects={projects} testimonials={testimonials} />
    </div>
  );
}
