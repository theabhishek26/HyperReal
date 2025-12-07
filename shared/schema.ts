import { sql } from "drizzle-orm";
import { pgTable, text, varchar, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const imageConversions = pgTable("image_conversions", {
  id: serial("id").primaryKey(),
  originalImageUrl: text("original_image_url").notNull(),
  processedImageUrl: text("processed_image_url"),
  status: text("status").notNull().default("pending"),
  prompt: text("prompt").notNull().default("ultra-realistic, high quality, photorealistic, real skin texture, real lighting"),
  negativePrompt: text("negative_prompt").default("cartoon, fake, CGI, unrealistic, smooth skin, distortions"),
  strength: text("strength").default("0.35"),
  guidanceScale: text("guidance_scale").default("7.5"),
  errorMessage: text("error_message"),
  replicateId: text("replicate_id"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  completedAt: timestamp("completed_at"),
});

export const insertImageConversionSchema = createInsertSchema(imageConversions).omit({
  id: true,
  createdAt: true,
  completedAt: true,
});

export type InsertImageConversion = z.infer<typeof insertImageConversionSchema>;
export type ImageConversion = typeof imageConversions.$inferSelect;
