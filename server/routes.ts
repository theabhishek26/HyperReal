import type { Express, Request } from "express";
import express from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import multer from "multer";
import type { FileFilterCallback } from "multer";
import path from "path";
import { insertImageConversionSchema } from "@shared/schema";
import Replicate from "replicate";

const upload = multer({
  storage: multer.diskStorage({
    destination: "uploads/",
    filename: (_req: any, file: Express.Multer.File, cb: (error: Error | null, filename: string) => void) => {
      const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
      cb(null, uniqueSuffix + path.extname(file.originalname));
    },
  }),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req: any, file: Express.Multer.File, cb: FileFilterCallback) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Invalid file type. Only JPEG, PNG, and WebP are allowed."));
    }
  },
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post("/api/upload", upload.single("image"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const imageUrl = `/uploads/${req.file.filename}`;
      
      const conversion = await storage.createConversion({
        originalImageUrl: imageUrl,
        status: "pending",
      });

      return res.json(conversion);
    } catch (error: any) {
      console.error("Upload error:", error);
      return res.status(500).json({ message: error.message || "Upload failed" });
    }
  });

  app.post("/api/convert/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid conversion ID" });
      }

      const conversion = await storage.getConversion(id);
      if (!conversion) {
        return res.status(404).json({ message: "Conversion not found" });
      }

      if (!process.env.REPLICATE_API_TOKEN) {
        return res.status(500).json({ message: "Replicate API token not configured" });
      }

      const replicate = new Replicate({
        auth: process.env.REPLICATE_API_TOKEN,
      });

      const baseUrl = `${req.protocol}://${req.get("host")}`;
      const imageUrl = `${baseUrl}${conversion.originalImageUrl}`;

      await storage.updateConversion(id, { status: "processing" });

      const output = await replicate.run(
        "stability-ai/stable-diffusion-img2img:15a3689ee13b0d2616e98820eca31d4c3abcd36672df6afce5cb6feb1d66087d",
        {
          input: {
            image: imageUrl,
            prompt: conversion.prompt,
            negative_prompt: conversion.negativePrompt,
            num_inference_steps: 50,
            guidance_scale: parseFloat(conversion.guidanceScale || "7.5"),
            strength: parseFloat(conversion.strength || "0.35"),
          },
        }
      ) as string[];

      if (output && output.length > 0) {
        await storage.updateConversion(id, {
          processedImageUrl: output[0],
          status: "completed",
          completedAt: new Date(),
        });
      } else {
        await storage.updateConversion(id, {
          status: "failed",
          errorMessage: "No output from Replicate",
        });
      }

      const updatedConversion = await storage.getConversion(id);
      return res.json(updatedConversion);
    } catch (error: any) {
      console.error("Conversion error:", error);
      
      const id = parseInt(req.params.id);
      await storage.updateConversion(id, {
        status: "failed",
        errorMessage: error.message || "Conversion failed",
      });

      return res.status(500).json({ message: error.message || "Conversion failed" });
    }
  });

  app.get("/api/conversion/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ message: "Invalid conversion ID" });
      }

      const conversion = await storage.getConversion(id);
      if (!conversion) {
        return res.status(404).json({ message: "Conversion not found" });
      }

      return res.json(conversion);
    } catch (error: any) {
      console.error("Get conversion error:", error);
      return res.status(500).json({ message: error.message || "Failed to get conversion" });
    }
  });

  app.get("/api/conversions", async (_req, res) => {
    try {
      const conversions = await storage.listConversions();
      return res.json(conversions);
    } catch (error: any) {
      console.error("List conversions error:", error);
      return res.status(500).json({ message: error.message || "Failed to list conversions" });
    }
  });

  app.use("/uploads", express.static("uploads"));

  return httpServer;
}
