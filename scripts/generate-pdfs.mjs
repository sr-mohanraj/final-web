import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { mkdir, writeFile, readFile } from "node:fs/promises";

const NAVY = rgb(0x06 / 255, 0x2a / 255, 0x45 / 255);
const TEAL = rgb(0x0f / 255, 0x7f / 255, 0xb3 / 255);
const MAROON = rgb(0x8c / 255, 0x1d / 255, 0x2b / 255);
const GREY = rgb(0.35, 0.4, 0.45);

async function loadJson(path) {
  return JSON.parse(await readFile(path, "utf-8"));
}

function drawHeader(page, font, boldFont, title, logo) {
  const { width, height } = page.getSize();
  page.drawRectangle({ x: 0, y: height - 90, width, height: 90, color: NAVY });

  const logoHeight = 34;
  const logoWidth = logo ? (logo.width / logo.height) * logoHeight : 0;
  const textX = logo ? 50 + logoWidth + 12 : 50;
  if (logo) {
    page.drawImage(logo, { x: 50, y: height - 62, width: logoWidth, height: logoHeight });
  }

  page.drawText("UNITED ENTERPRISES", {
    x: textX,
    y: height - 45,
    size: 20,
    font: boldFont,
    color: rgb(1, 1, 1),
  });
  page.drawText("Seafood Processing & Export - Chennai, India", {
    x: textX,
    y: height - 65,
    size: 10,
    font,
    color: rgb(0.75, 0.9, 0.9),
  });
  page.drawText(title, {
    x: 50,
    y: height - 125,
    size: 16,
    font: boldFont,
    color: NAVY,
  });
}

async function embedLogo(doc) {
  const bytes = await readFile("public/images/brand/logomark-header.png");
  return doc.embedPng(bytes);
}

function drawFooter(page, font, pageNum, totalPages) {
  const { width } = page.getSize();
  page.drawText(
    "PLACEHOLDER DOCUMENT - for demonstration purposes only. Replace with verified company content.",
    { x: 50, y: 30, size: 8, font, color: GREY }
  );
  page.drawText(`Page ${pageNum} of ${totalPages}`, {
    x: width - 100,
    y: 30,
    size: 8,
    font,
    color: GREY,
  });
}

async function generateCatalog() {
  const products = await loadJson("data/products.json");
  const doc = await PDFDocument.create();
  doc.setTitle("United Enterprises - Product Catalog (Placeholder)");
  doc.setAuthor("United Enterprises");

  const font = await doc.embedFont(StandardFonts.Helvetica);
  const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
  const italicFont = await doc.embedFont(StandardFonts.HelveticaOblique);
  const logo = await embedLogo(doc);

  const perPage = 5;
  const totalPages = Math.ceil(products.length / perPage) + 1;

  // Cover page
  const cover = doc.addPage([595.28, 841.89]);
  const { width, height } = cover.getSize();
  cover.drawRectangle({ x: 0, y: 0, width, height, color: NAVY });
  cover.drawRectangle({ x: 0, y: height / 2 - 2, width, height: 4, color: MAROON });
  const coverLogoHeight = 64;
  const coverLogoWidth = (logo.width / logo.height) * coverLogoHeight;
  cover.drawImage(logo, { x: 50, y: height / 2 + 90, width: coverLogoWidth, height: coverLogoHeight });
  cover.drawText("PRODUCT CATALOG", {
    x: 50,
    y: height / 2 + 60,
    size: 34,
    font: boldFont,
    color: rgb(1, 1, 1),
  });
  cover.drawText("United Enterprises - Frozen Seafood Export", {
    x: 50,
    y: height / 2 + 25,
    size: 14,
    font,
    color: rgb(0.75, 0.9, 0.9),
  });
  cover.drawText("Shrimp & Prawns  -  Fish  -  Cephalopods  -  Crab & Lobster", {
    x: 50,
    y: height / 2 - 5,
    size: 11,
    font: italicFont,
    color: rgb(0.6, 0.75, 0.78),
  });
  cover.drawText("PLACEHOLDER DOCUMENT - replace with final designed catalog before distribution.", {
    x: 50,
    y: 60,
    size: 9,
    font,
    color: rgb(0.6, 0.65, 0.7),
  });

  let pageNum = 2;
  for (let i = 0; i < products.length; i += perPage) {
    const page = doc.addPage([595.28, 841.89]);
    drawHeader(page, font, boldFont, "Product Listing", logo);
    let y = page.getSize().height - 160;
    const chunk = products.slice(i, i + perPage);
    for (const p of chunk) {
      page.drawText(p.name, { x: 50, y, size: 13, font: boldFont, color: NAVY });
      page.drawText(p.scientificName, { x: 50, y: y - 15, size: 9, font: italicFont, color: GREY });
      page.drawText(`Category: ${p.category.replace("-", " & ")}`, {
        x: 50,
        y: y - 30,
        size: 9,
        font,
        color: TEAL,
      });
      page.drawText(`Sizes: ${p.sizes.join(", ")}`, { x: 50, y: y - 44, size: 9, font, color: GREY });
      const packingText = `Packing: ${p.packing}`;
      page.drawText(packingText.slice(0, 95), { x: 50, y: y - 58, size: 9, font, color: GREY });
      page.drawText(`Shelf Life: ${p.shelfLife}`, { x: 50, y: y - 72, size: 9, font, color: GREY });
      page.drawLine({
        start: { x: 50, y: y - 85 },
        end: { x: 545, y: y - 85 },
        thickness: 0.5,
        color: rgb(0.85, 0.88, 0.9),
      });
      y -= 105;
    }
    drawFooter(page, font, pageNum, totalPages);
    pageNum += 1;
  }

  const bytes = await doc.save();
  await mkdir("public/documents", { recursive: true });
  await writeFile("public/documents/catalog.pdf", bytes);
  console.log("Generated public/documents/catalog.pdf");
}

async function generateCertificates() {
  const certifications = await loadJson("data/certifications.json");
  await mkdir("public/documents/certifications", { recursive: true });

  for (const cert of certifications) {
    const doc = await PDFDocument.create();
    doc.setTitle(`${cert.name} Certificate (Placeholder)`);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    const boldFont = await doc.embedFont(StandardFonts.HelveticaBold);
    const logo = await embedLogo(doc);

    const page = doc.addPage([595.28, 841.89]);
    const { width, height } = page.getSize();

    page.drawRectangle({
      x: 20,
      y: 20,
      width: width - 40,
      height: height - 40,
      borderColor: TEAL,
      borderWidth: 2,
    });

    drawHeader(page, font, boldFont, "Certificate of Compliance (Placeholder)", logo);

    let y = height - 200;
    page.drawText(cert.fullName, { x: 50, y, size: 18, font: boldFont, color: NAVY });
    y -= 30;
    page.drawText(`Certification: ${cert.name}`, { x: 50, y, size: 11, font, color: GREY });
    y -= 18;
    page.drawText(`Issuer: ${cert.issuer}`, { x: 50, y, size: 11, font, color: GREY });
    y -= 18;
    page.drawText(`Issued: ${cert.issued}`, { x: 50, y, size: 11, font, color: GREY });
    y -= 18;
    page.drawText(`Valid Until: ${cert.validUntil}`, { x: 50, y, size: 11, font, color: GREY });
    y -= 40;

    const words = cert.description.split(" ");
    let line = "";
    const lines = [];
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (test.length > 85) {
        lines.push(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    for (const l of lines) {
      page.drawText(l, { x: 50, y, size: 10, font, color: NAVY });
      y -= 16;
    }

    y -= 30;
    page.drawText(
      "This document is a placeholder generated for demonstration purposes.",
      { x: 50, y, size: 9, font, color: MAROON }
    );
    y -= 14;
    page.drawText(
      "Replace with the scanned original certificate before publishing this site.",
      { x: 50, y, size: 9, font, color: MAROON }
    );

    drawFooter(page, font, 1, 1);

    const bytes = await doc.save();
    const filename = cert.pdfUrl.split("/").pop();
    await writeFile(`public/documents/certifications/${filename}`, bytes);
    console.log(`Generated public/documents/certifications/${filename}`);
  }
}

async function main() {
  await generateCatalog();
  await generateCertificates();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
