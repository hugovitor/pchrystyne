export type ProjectImage = {
  id: string;
  url: string;
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  description: string;
  location: string;
  type: string;
  category: string;
  featured: boolean;
  coverImage: string;
  images: ProjectImage[];
};

export type Service = {
  id: string;
  title: string;
  slug: string;
  description: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  featured: boolean;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  read: boolean;
  createdAt: Date;
};
