import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(20),
  location: z.string().min(2),
  type: z.string().min(2),
  category: z.string().min(2),
  featured: z.boolean().default(false),
  coverImage: z.string().min(1),
  imageUrls: z.array(z.string()).default([]),
});

export const serviceSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(20),
});

export const testimonialSchema = z.object({
  name: z.string().min(2),
  role: z.string().min(2),
  content: z.string().min(15),
  rating: z.number().min(1).max(5),
  featured: z.boolean().default(true),
});

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  message: z.string().min(10),
});

export const userCreateSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["ADMIN", "EDITOR"]).default("EDITOR"),
});

export const userUpdateSchema = z.object({
  name: z.string().min(2).optional(),
  role: z.enum(["ADMIN", "EDITOR"]).optional(),
  password: z.string().min(6).optional(),
  email: z.string().email().optional(),
});
