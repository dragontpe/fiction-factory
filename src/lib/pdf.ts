import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { save } from "@tauri-apps/plugin-dialog";
import { writeFile } from "@tauri-apps/plugin-fs";
import { WHEELS } from "../data/wheels";

export async function exportPlotPdf(
  title: string,
  notes: string,
  results: Record<string, number>
) {
  const pdf = await PDFDocument.create();
  const courier = await pdf.embedFont(StandardFonts.Courier);
  const courierBold = await pdf.embedFont(StandardFonts.CourierBold);
  const courierOblique = await pdf.embedFont(StandardFonts.CourierOblique);

  // A5: 420 x 595 pt
  const page = pdf.addPage([420, 595]);
  const { width, height } = page.getSize();

  const ink = rgb(0.15, 0.1, 0.05);
  const fade = rgb(0.45, 0.35, 0.2);

  // Header
  page.drawText("FICTION FACTORY", {
    x: 36,
    y: height - 50,
    size: 14,
    font: courierBold,
    color: ink,
  });
  page.drawText("Plot Brief — Gardner's Wheels", {
    x: 36,
    y: height - 66,
    size: 8,
    font: courierOblique,
    color: fade,
  });
  page.drawLine({
    start: { x: 36, y: height - 76 },
    end: { x: width - 36, y: height - 76 },
    thickness: 0.5,
    color: fade,
  });

  // Title
  const date = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  page.drawText(title || "Untitled Plot", {
    x: 36,
    y: height - 100,
    size: 12,
    font: courierBold,
    color: ink,
  });
  page.drawText(date, {
    x: 36,
    y: height - 115,
    size: 8,
    font: courierOblique,
    color: fade,
  });

  // Wheel results
  let y = height - 145;
  for (const wheel of WHEELS) {
    const idx = results[wheel.id];
    if (idx === undefined) continue;
    const entry = wheel.entries[idx];

    page.drawText(wheel.name.toUpperCase(), {
      x: 36,
      y,
      size: 7,
      font: courierBold,
      color: fade,
    });
    y -= 11;

    // wrap long entries
    const lines = wrapText(entry, 50);
    for (const line of lines) {
      page.drawText(line, {
        x: 36,
        y,
        size: 9,
        font: courier,
        color: ink,
      });
      y -= 12;
    }
    y -= 4;

    if (y < 100) break; // page bounds
  }

  // Notes
  if (notes.trim()) {
    if (y > 80) {
      page.drawLine({
        start: { x: 36, y: y - 4 },
        end: { x: width - 36, y: y - 4 },
        thickness: 0.5,
        color: fade,
      });
      y -= 18;
      page.drawText("NOTES", {
        x: 36,
        y,
        size: 7,
        font: courierBold,
        color: fade,
      });
      y -= 12;
      const noteLines = notes.split("\n").flatMap((l) => wrapText(l, 50));
      for (const line of noteLines) {
        if (y < 40) break;
        page.drawText(line, { x: 36, y, size: 9, font: courier, color: ink });
        y -= 12;
      }
    }
  }

  // Footer
  page.drawText("Erle Stanley Gardner's Plot Wheels — Fugate (1980)", {
    x: 36,
    y: 24,
    size: 6,
    font: courierOblique,
    color: fade,
  });

  const bytes = await pdf.save();

  const filename = (title || "plot").replace(/[^a-z0-9-_]/gi, "_").toLowerCase() + ".pdf";
  const path = await save({
    defaultPath: filename,
    filters: [{ name: "PDF", extensions: ["pdf"] }],
  });
  if (!path) return;
  await writeFile(path, bytes);
}

function wrapText(text: string, maxChars: number): string[] {
  if (text.length <= maxChars) return [text];
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const w of words) {
    if ((current + " " + w).trim().length > maxChars) {
      if (current) lines.push(current);
      current = w;
    } else {
      current = (current + " " + w).trim();
    }
  }
  if (current) lines.push(current);
  return lines;
}
