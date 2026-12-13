import fs from 'fs';
import path from 'path';
import { jsPDF } from 'jspdf';
import { company, products } from './site-data.mjs';

function loadImageInfo(relPath) {
  const fullPath = path.resolve(relPath);
  const buf = fs.readFileSync(fullPath);
  const isPng = relPath.toLowerCase().endsWith('.png');
  const format = isPng ? 'PNG' : 'JPEG';
  let width = 4;
  let height = 3;

  if (isPng) {
    width = buf.readUInt32BE(16);
    height = buf.readUInt32BE(20);
  } else {
    let i = 2;
    while (i < buf.length - 8) {
      if (buf[i] === 0xff) {
        const marker = buf[i + 1];
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          height = buf.readUInt16BE(i + 5);
          width = buf.readUInt16BE(i + 7);
          break;
        }
        if (marker === 0xd8 || marker === 0xd9 || (marker >= 0xd0 && marker <= 0xd7)) {
          i += 2;
        } else {
          const segLen = buf.readUInt16BE(i + 2);
          i += 2 + segLen;
        }
      } else {
        i++;
      }
    }
  }

  return {
    dataUri: `data:image/${isPng ? 'png' : 'jpeg'};base64,${buf.toString('base64')}`,
    format,
    width,
    height,
  };
}

function drawContainedImage(doc, relPath, boxX, boxY, boxW, boxH, alias) {
  const info = loadImageInfo(relPath);
  const scale = Math.min(boxW / info.width, boxH / info.height);
  const drawW = info.width * scale;
  const drawH = info.height * scale;
  const offsetX = boxX + (boxW - drawW) / 2;
  const offsetY = boxY + (boxH - drawH) / 2;
  doc.addImage(info.dataUri, info.format, offsetX, offsetY, drawW, drawH, alias, 'MEDIUM');
}

const doc = new jsPDF({ unit: 'mm', format: 'a4' });
const pageWidth = doc.internal.pageSize.getWidth();
const pageHeight = doc.internal.pageSize.getHeight();
const totalPages = 3;

function addPageFooter(pageNum) {
  doc.setDrawColor(226, 232, 240);
  doc.line(18, pageHeight - 16, pageWidth - 18, pageHeight - 16);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(100, 116, 139);
  doc.text(`${company.name}  |  ${company.locationShort}  |  Call / WhatsApp: ${company.phoneDisplay}`, 18, pageHeight - 10);
  doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - 18, pageHeight - 10, { align: 'right' });
}

function addSubHeader(subtitle) {
  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, pageWidth, 18, 'F');
  doc.setFillColor(200, 68, 9);
  doc.rect(0, 18, pageWidth, 1.5, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text(company.name.toUpperCase(), 18, 11.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(subtitle, pageWidth - 18, 11.5, { align: 'right' });
}

function drawProductCard(item, index, y, cardH = 38) {
  const cardX = 18;
  const cardW = pageWidth - 36;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(cardX, y, cardW, cardH, 'FD');

  const imgX = cardX + 3;
  const imgY = y + 3;
  const imgH = cardH - 6;
  const imgW = Math.round(imgH * 1.31);
  doc.setFillColor(255, 255, 255);
  doc.rect(imgX, imgY, imgW, imgH, 'F');
  drawContainedImage(doc, item.image, imgX + 1.5, imgY + 1.5, imgW - 3, imgH - 3, item.slug);
  doc.setDrawColor(203, 213, 225);
  doc.rect(imgX, imgY, imgW, imgH, 'S');

  const textX = imgX + imgW + 6;
  const textW = cardX + cardW - textX - 4;

  doc.setTextColor(200, 68, 9);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(`${String(index + 1).padStart(2, '0')}  |  ${item.category.toUpperCase()}`, textX, y + 8);

  doc.setTextColor(11, 31, 58);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text(item.name, textX, y + 14.5);

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const desc = doc.splitTextToSize(`${item.short} (Dimensions & specifications confirmed on enquiry.)`, textW);
  doc.text(desc, textX, y + 20.5);
}

// ======================= PAGE 1: COVER & OVERVIEW =======================
doc.setFillColor(11, 31, 58);
doc.rect(0, 0, pageWidth, 46, 'F');
doc.setFillColor(200, 68, 9);
doc.rect(0, 46, pageWidth, 2, 'F');

doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(22);
doc.text(company.name.toUpperCase(), 18, 19);

doc.setFont('helvetica', 'normal');
doc.setFontSize(10);
doc.setTextColor(226, 232, 240);
doc.text(company.positioning, 18, 26.5);
doc.text(`${company.locationShort}  |  All-India Supply  |  ${company.siteUrl.replace('https://', '')}`, 18, 33);
doc.text(`Call / WhatsApp: ${company.phoneDisplay}  |  Email: ${company.email}`, 18, 39.5);

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Product Catalogue & Supply Overview', 18, 59);

doc.setFont('helvetica', 'normal');
doc.setFontSize(9.5);
doc.setTextColor(71, 85, 105);
const introLines = doc.splitTextToSize(
  `${company.name} manufactures and supplies mild steel shuttering plates, modular Cuplock standards & ledgers, adjustable steel props, U jacks, base jacks, C channels, walkway planks (challi), column farma boxes, and scaffolding accessories from Gurgaon, Haryana across India.`,
  pageWidth - 36
);
doc.text(introLines, 18, 66);

// Cover visual blocks using genuine product photography + representative construction image (no fake factory claims)
const coverVisuals = [
  { src: 'assets/images/hero_scaffolding_structure_1796264699377.jpg', title: 'Representative Formwork & Scaffolding Application', contain: false },
  { src: 'assets/images/cuplock-vertical.jpg', title: 'MS Cuplock Standard Vertical', contain: true },
  { src: 'assets/images/shuttering-plates.jpg', title: 'MS Shuttering Plates', contain: true },
  { src: 'assets/images/adjustable-steel-prop.jpg', title: 'Adjustable Steel Props', contain: true },
];

coverVisuals.slice(0, 2).forEach((photo, i) => {
  const x = i === 0 ? 18 : 109;
  const y = 84;
  doc.setFillColor(255, 255, 255);
  doc.rect(x, y, 83, 48, 'F');
  if (photo.contain) {
    drawContainedImage(doc, photo.src, x + 2, y + 2, 79, 44, `cov-${i}`);
  } else {
    const info = loadImageInfo(photo.src);
    doc.addImage(info.dataUri, info.format, x, y, 83, 48, `cov-${i}`, 'MEDIUM');
  }
  doc.setDrawColor(203, 213, 225);
  doc.rect(x, y, 83, 48, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(photo.title, x, y + 53);
});

coverVisuals.slice(2, 4).forEach((photo, i) => {
  const x = i === 0 ? 18 : 109;
  const y = 144;
  doc.setFillColor(255, 255, 255);
  doc.rect(x, y, 83, 48, 'F');
  drawContainedImage(doc, photo.src, x + 2, y + 2, 79, 44, `cov2-${i}`);
  doc.setDrawColor(203, 213, 225);
  doc.rect(x, y, 83, 48, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(photo.title, x, y + 53);
});

const highlights = [
  ['Direct Manufacturer', 'Direct factory supply from Gurgaon, Haryana with manufacturer-direct B2B pricing.'],
  ['Custom Manufacturing', 'Tailored plate sizes, C channel lengths, bay dimensions & jacks fabricated to spec.'],
  ['Bulk Order Support', 'Dedicated scheduling for contractors, EPC infrastructure firms, builders & rental fleets.'],
  ['Pan-India Supply', 'Coordinated dispatch from Gurgaon to construction sites and dealers across India.'],
];

highlights.forEach(([title, body], idx) => {
  const col = idx % 2;
  const row = Math.floor(idx / 2);
  const bx = col === 0 ? 18 : 109;
  const by = 212 + row * 28;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.rect(bx, by, 83, 24, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(11, 31, 58);
  doc.text(title, bx + 4, by + 7);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(71, 85, 105);
  doc.text(doc.splitTextToSize(body, 75), bx + 4, by + 13);
});

addPageFooter(1);

// ======================= PAGE 2: PRODUCTS 01 - 06 =======================
doc.addPage();
addSubHeader('Product Catalogue (Part 1 of 2)');

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Shuttering Systems & Scaffolding Range (Shuttering & Scaffolding)', 18, 30);

let y = 36;
products.slice(0, 6).forEach((item, idx) => {
  drawProductCard(item, idx, y, 35);
  y += 39;
});

addPageFooter(2);

// ======================= PAGE 3: PRODUCTS 07 - 11 & CONTACT =======================
doc.addPage();
addSubHeader('Product Catalogue (Part 2 of 2)');

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Scaffolding Accessories (U Jacks, Base Jacks, Challi, Joint Pins & Clamps)', 18, 30);

y = 37;
products.slice(6).forEach((item, idx) => {
  drawProductCard(item, idx + 6, y, 37);
  y += 41;
});

doc.setFillColor(11, 31, 58);
doc.rect(18, y + 2, pageWidth - 36, 31, 'F');
doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(11);
doc.text(`Bulk Enquiries & Custom Quotations — ${company.name}`, 24, y + 11);

doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.setTextColor(226, 232, 240);
doc.text(`Call / WhatsApp: ${company.phoneDisplay}  |  Email: ${company.email}`, 24, y + 18.5);
doc.text(`Factory: ${company.factoryAddress}  |  Pan-India Delivery`, 24, y + 25.5);

addPageFooter(3);

const outDir = path.resolve('.');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, company.catalogueFile);
const pdfBytes = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(outFile, pdfBytes);
console.log('Generated updated PDF catalogue at:', outFile);
