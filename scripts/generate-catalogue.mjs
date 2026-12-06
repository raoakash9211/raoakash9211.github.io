import fs from 'fs';
import path from 'path';
import { jsPDF } from 'jspdf';

function loadImageInfo(relPath) {
  const fullPath = path.resolve(relPath);
  const buf = fs.readFileSync(fullPath);
  const isPng = relPath.toLowerCase().endsWith('.png');
  const format = isPng ? 'PNG' : 'JPEG';
  let width = 4;
  let height = 3;

  if (isPng) {
    // PNG IHDR width/height at bytes 16..23
    width = buf.readUInt32BE(16);
    height = buf.readUInt32BE(20);
  } else {
    // Parse JPEG SOF0/SOF2 markers for natural dimensions
    let i = 2;
    while (i < buf.length - 8) {
      if (buf[i] === 0xff) {
        const marker = buf[i + 1];
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          height = buf.readUInt16BE(i + 5);
          width = buf.readUInt16BE(i + 7);
          break;
        }
        const segLen = buf.readUInt16BE(i + 2);
        i += 2 + segLen;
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

const productList = [
  {
    name: 'Shuttering Plates',
    category: 'Shuttering',
    image: 'assets/images/shuttering-plates.jpg',
    summary: 'Heavy-duty mild steel formwork plates used for slab, wall, and column concrete casting.',
    specs: 'Standard & custom dimensions available on enquiry.',
  },
  {
    name: 'Shuttering Channel',
    category: 'Shuttering',
    image: 'assets/images/shuttering-channel.jpg',
    summary: 'Steel channels that run beneath shuttering plates to support slab formwork and beam assemblies.',
    specs: 'Section dimensions and custom cut lengths available on enquiry.',
  },
  {
    name: 'Column Shuttering (Column Farma)',
    category: 'Shuttering',
    image: 'assets/images/column-shuttering-farma.jpg',
    summary: 'Modular steel formwork boxes engineered for clean, rigid casting of vertical concrete columns.',
    specs: 'Column cross-sections and heights available on enquiry.',
  },
  {
    name: 'MS Cuplock Standard Vertical',
    category: 'Cuplock',
    image: 'assets/images/cuplock-vertical.jpg',
    summary: 'Mild steel vertical standards fitted with fixed bottom cups and captive top cups for scaffold towers.',
    specs: 'Vertical lengths, cup pitch, and tube gauge available on enquiry.',
  },
  {
    name: 'Cuplock Horizontal Ledger',
    category: 'Cuplock',
    image: 'assets/images/cuplock-horizontal-ledger.jpg',
    summary: 'Horizontal tubular steel ledgers with forged blade ends that lock securely into standard cups.',
    specs: 'Bay lengths and tube profiles available on enquiry.',
  },
  {
    name: 'Adjustable Steel Prop',
    category: 'Props & Jacks',
    image: 'assets/images/adjustable-steel-prop.jpg',
    summary: 'Telescopic steel vertical props with threaded collars for height-adjustable slab and beam support.',
    specs: 'Closed/extended heights and plate heads available on enquiry.',
  },
  {
    name: 'Scaffolding Base Jack',
    category: 'Props & Jacks',
    image: 'assets/images/scaffolding-base-jack.jpg',
    summary: 'Threaded steel leveling jacks with flat load-bearing plates positioned at the foot of scaffold standards.',
    specs: 'Base plate sizes and adjustment ranges available on enquiry.',
  },
  {
    name: 'Scaffolding U Jack',
    category: 'Props & Jacks',
    image: 'assets/images/scaffolding-u-jack.jpg',
    summary: 'Top-mounted threaded U-head jacks designed to cradle timber or steel shuttering beams and runners.',
    specs: 'Stem lengths and U-saddle widths available on enquiry.',
  },
  {
    name: 'Walkway Plank (Chali)',
    category: 'Access',
    image: 'assets/images/walkway-plank-chali.png',
    summary: 'Reusable welded steel scaffolding walkway planks providing safe, rigid working platforms across bays.',
    specs: 'Plank widths, lengths, and mounting hooks available on enquiry.',
  },
  {
    name: 'Scaffolding Accessories',
    category: 'Accessories',
    image: 'assets/images/scaffolding-accessories.jpg',
    summary: 'Swivel and fixed couplers, clamps, tie rods, pins, and structural fittings for formwork and scaffolding.',
    specs: 'Standard fittings and sample-based custom hardware available on enquiry.',
  },
];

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
  doc.text('Elegant Scaffoldings  |  Gurgaon, Haryana, India  |  Call / WhatsApp: +91 7056400331', 18, pageHeight - 10);
  doc.text(`Page ${pageNum} of ${totalPages}`, pageWidth - 18, pageHeight - 10, { align: 'right' });
}

function addSubHeader(subtitle) {
  doc.setFillColor(11, 31, 58);
  doc.rect(0, 0, pageWidth, 18, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.text('ELEGANT SCAFFOLDINGS', 18, 11.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(203, 213, 225);
  doc.text(subtitle, pageWidth - 18, 11.5, { align: 'right' });
}

function drawProductCard(item, index, y) {
  const cardX = 18;
  const cardW = pageWidth - 36;
  const cardH = 38;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(cardX, y, cardW, cardH, 'FD');

  const imgX = cardX + 3;
  const imgY = y + 3;
  const imgW = 42;
  const imgH = 32;
  doc.setFillColor(255, 255, 255);
  doc.rect(imgX, imgY, imgW, imgH, 'F');
  drawContainedImage(doc, item.image, imgX + 1.5, imgY + 1.5, imgW - 3, imgH - 3, item.image);
  doc.setDrawColor(203, 213, 225);
  doc.rect(imgX, imgY, imgW, imgH, 'S');

  const textX = imgX + imgW + 6;
  const textW = cardX + cardW - textX - 4;

  doc.setTextColor(100, 116, 139);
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
  const desc = doc.splitTextToSize(`${item.summary} (${item.specs})`, textW);
  doc.text(desc, textX, y + 20.5);
}

// ======================= PAGE 1: COVER & OVERVIEW =======================
doc.setFillColor(11, 31, 58);
doc.rect(0, 0, pageWidth, 46, 'F');

doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(22);
doc.text('ELEGANT SCAFFOLDINGS', 18, 19);

doc.setFont('helvetica', 'normal');
doc.setFontSize(10);
doc.setTextColor(226, 232, 240);
doc.text("India's Largest Shuttering & Scaffolding Manufacturer", 18, 26.5);
doc.text('Gurgaon, Haryana, India  |  All-India Supply  |  Est. 2026', 18, 33);
doc.text('Call / WhatsApp: +91 7056400331  |  Email: elegantscaffoldings@gmail.com', 18, 39.5);

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Corporate Product Catalogue & Manufacturing Overview', 18, 57);

doc.setFont('helvetica', 'normal');
doc.setFontSize(9.5);
doc.setTextColor(71, 85, 105);
const introLines = doc.splitTextToSize(
  'Elegant Scaffoldings manufactures and supplies mild steel shuttering and modular scaffolding products from our Gurgaon manufacturing facility. Custom manufacturing is available for project-specific dimensions, and there is no minimum order requirement subject to product and order confirmation.',
  pageWidth - 36
);
doc.text(introLines, 18, 64);

const coverPhotos = [
  {
    src: 'assets/images/hero_scaffolding_structure_1796264699377.jpg',
    title: 'Modular Formwork & Scaffolding Applications',
    w: 83,
    h: 47,
  },
  {
    src: 'assets/images/facility_manufacturing_bay_1796295271909.jpg',
    title: 'Own Manufacturing Facility — Gurgaon, Haryana',
    w: 83,
    h: 47,
  },
  {
    src: 'assets/images/facility_welding_line_1796295271615.jpg',
    title: 'In-House Fabrication & Welding Line',
    w: 83,
    h: 54,
  },
  {
    src: 'assets/images/facility_dispatch_yard_1796295272317.jpg',
    title: 'Quality Check & All-India Dispatch Yard',
    w: 83,
    h: 54,
  },
];

coverPhotos.slice(0, 2).forEach((photo, i) => {
  const x = i === 0 ? 18 : 109;
  const y = 82;
  const info = loadImageInfo(photo.src);
  doc.addImage(info.dataUri, info.format, x, y, photo.w, photo.h, photo.src, 'MEDIUM');
  doc.setDrawColor(203, 213, 225);
  doc.rect(x, y, photo.w, photo.h, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(photo.title, x, y + photo.h + 5);
});

coverPhotos.slice(2, 4).forEach((photo, i) => {
  const x = i === 0 ? 18 : 109;
  const y = 142;
  const info = loadImageInfo(photo.src);
  doc.addImage(info.dataUri, info.format, x, y, photo.w, photo.h, photo.src, 'MEDIUM');
  doc.setDrawColor(203, 213, 225);
  doc.rect(x, y, photo.w, photo.h, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(photo.title, x, y + photo.h + 5);
});

const highlights = [
  ['Own Manufacturing', 'Direct factory fabrication in Gurgaon with consistent fitment across batches.'],
  ['Custom Fabrication', 'Non-standard plate sizes, bay lengths, and jacks built to project specifications.'],
  ['No Fixed MOQ*', 'No minimum order requirement, subject to product availability and order confirmation.'],
  ['All-India Dispatch', 'Direct supply for contractors, EPC firms, builders, rental fleets, and dealers.'],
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

// ======================= PAGE 2: PRODUCTS 01 - 05 =======================
doc.addPage();
addSubHeader('Product Catalogue (Part 1 of 2)');

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Shuttering Systems & Cuplock Scaffolding', 18, 28);

let y = 35;
productList.slice(0, 5).forEach((item, idx) => {
  drawProductCard(item, idx, y);
  y += 43;
});

addPageFooter(2);

// ======================= PAGE 3: PRODUCTS 06 - 10 & CONTACT =======================
doc.addPage();
addSubHeader('Product Catalogue (Part 2 of 2)');

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Props, Jacks, Walkway Planks & Accessories', 18, 28);

y = 35;
productList.slice(5).forEach((item, idx) => {
  drawProductCard(item, idx + 5, y);
  y += 41;
});

doc.setFillColor(11, 31, 58);
doc.rect(18, y + 3, pageWidth - 36, 31, 'F');
doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(11);
doc.text('Direct Sales & Custom Manufacturing Enquiries — Elegant Scaffoldings', 24, y + 12);

doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.setTextColor(226, 232, 240);
doc.text('Call / WhatsApp: +91 7056400331  |  Email: elegantscaffoldings@gmail.com', 24, y + 19.5);
doc.text('Gurgaon, Haryana, India  |  All-India Supply  |  Full Dimensions & Specifications on Enquiry', 24, y + 26.5);

addPageFooter(3);

const outDir = path.resolve('.');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Elegant-Scaffoldings-Product-Catalogue.pdf');
const pdfBytes = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(outFile, pdfBytes);
console.log('Generated 10-product PDF catalogue at:', outFile);
