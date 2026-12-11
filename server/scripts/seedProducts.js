import "dotenv/config";
import mongoose from "mongoose";
import Product from "../models/Product.js";

const samples = [
  { name: "Gel Pen Set", category: "Writing", description: "Smooth-flow gel pens in assorted colours.", price: 80, unit: "pack of 10", featured: true },
  { name: "HB Pencils", category: "Writing", description: "Dark, smooth HB pencils for school and sketching.", price: 50, unit: "pack of 10" },
  { name: "Highlighters", category: "Writing", description: "Bright chisel-tip highlighters for notes and revision.", price: 100, unit: "pack of 4", inStock: false },
  { name: "A4 Ruled Notebook", category: "Notebooks", description: "Hard-bound ruled notebook for school and office.", price: 60, unit: "172 pages", featured: true },
  { name: "Spiral Notebook", category: "Notebooks", description: "Spiral-bound notebook that lies flat for easy writing.", price: 95, unit: "200 pages" },
  { name: "Water Colour Set", category: "Art & Craft", description: "Vibrant, easy-blend colours with a free brush.", price: 120, unit: "12 shades", featured: true },
  { name: "Sketch Pens", category: "Art & Craft", description: "Fine-tip washable sketch pens for drawing and colouring.", price: 90, unit: "set of 24" },
  { name: "Stapler with Pins", category: "Office", description: "Sturdy desk stapler supplied with a box of pins.", price: 110, unit: "each" },
  { name: "File Folder", category: "Office", description: "Durable document folder to keep papers neat.", price: 35, unit: "each" }
];

try {
  await mongoose.connect(process.env.MONGO_URI);
  if (await Product.countDocuments()) { console.log("Products already exist — skipping sample seed."); }
  else { await Product.insertMany(samples); console.log(`Inserted ${samples.length} sample products`); }
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
