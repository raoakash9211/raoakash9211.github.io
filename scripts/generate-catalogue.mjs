import fs from 'fs';
import path from 'path';
import { jsPDF } from 'jspdf';

function loadJpeg(relPath) {
  const fullPath = path.resolve(relPath);
  const buf = fs.readFileSync(fullPath);
  return `data:image/jpeg;base64,${buf.toString('base64')}`;
}

const productList = [
  {
    name: 'MS Shuttering Plates',
    category: 'Formwork & Shuttering',
    image: 'assets/images/product_shuttering_plates_1796264698249.jpg',
    summary:
      'Mild steel formwork panels fabricated for slab, beam, and column concrete casting across building and civil projects.',
    specs: 'Standard & custom dimensions available on enquiry.',
  },
  {
    name: 'Adjustable Prop Jacks',
    category: 'Jacks & Supports',
    image: 'assets/images/product_prop_jacks_1796264699681.jpg',
    summary:
      'Telescopic steel vertical props engineered for height-adjustable slab shuttering and beam support.',
    specs: 'Closed/extended heights and tube thicknesses available on enquiry.',
  },
  {
    name: 'Cuplock Scaffolding',
    category: 'Scaffolding Systems',
    image: 'assets/images/product_cuplock_scaffolding_1796264699898.jpg',
    summary:
      'Modular node-locking steel scaffolding system for fast erection of access towers and heavy slab shoring grids.',
    specs: 'Complete staging systems and individual members available on enquiry.',
  },
  {
    name: 'Scaffolding Standards',
    category: 'Scaffolding Systems',
    image: 'assets/images/product_standards_ledgers_1796295272364.jpg',
    summary:
      'Vertical load-bearing steel posts fitted with fixed bottom cups and captive top cups at regular intervals.',
    specs: 'Vertical lengths, cup pitch, and tube gauge available on enquiry.',
  },
  {
    name: 'Scaffolding Ledgers',
    category: 'Scaffolding Systems',
    image: 'assets/images/product_standards_ledgers_1796295272364.jpg',
    summary:
      'Horizontal steel tie members with forged blade ends that lock securely into Cuplock standard cups.',
    specs: 'Bay lengths and tube profiles available on enquiry.',
  },
  {
    name: 'U Jacks',
    category: 'Jacks & Supports',
    image: 'assets/images/product_u_base_jacks_1796295273444.jpg',
    summary:
      'Adjustable threaded U-head jacks placed atop scaffolding standards to cradle primary timber or MS channel beams.',
    specs: 'Stem lengths, thread options, and U-saddle widths available on enquiry.',
  },
  {
    name: 'Base Jacks',
    category: 'Jacks & Supports',
    image: 'assets/images/product_u_base_jacks_1796295273444.jpg',
    summary:
      'Threaded steel foundation jacks with flat load-bearing plates for leveling scaffolding towers on uneven ground.',
    specs: 'Base plate sizes and adjustment ranges available on enquiry.',
  },
  {
    name: 'MS Channels',
    category: 'Structural & Accessories',
    image: 'assets/images/product_steel_channels_walkway_1796264699844.jpg',
    summary:
      'Mild steel structural channels and formwork runner sections engineered for slab framing and beam support.',
    specs: 'Section dimensions and custom cut lengths available on enquiry.',
  },
  {
    name: 'MS Challi / Walkway',
    category: 'Scaffolding Systems',
    image: 'assets/images/product_steel_channels_walkway_1796264699844.jpg',
    summary:
      'Anti-skid perforated mild steel scaffolding planks providing stable working platforms across scaffolding bays.',
    specs: 'Plank widths, lengths, and mounting hooks available on enquiry.',
  },
  {
    name: 'Joint Pins',
    category: 'Structural & Accessories',
    image: 'assets/images/product_accessories_pins_1796295273445.jpg',
    summary:
      'Expanding or spigot-style steel coupling pins for vertical alignment of scaffolding standards and tubes.',
    specs: 'Compatible bore sizes and lock options available on enquiry.',
  },
  {
    name: 'Scaffolding Accessories',
    category: 'Structural & Accessories',
    image: 'assets/images/product_accessories_pins_1796295273445.jpg',
    summary:
      'Couplers, clamps, tie rods, wing nuts, anchor nuts, and fastening hardware for complete formwork and scaffolding erection.',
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
  const cardH = 36;

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(cardX, y, cardW, cardH, 'FD');

  // Product thumbnail (4:3 ratio: 40mm x 30mm)
  const imgX = cardX + 3;
  const imgY = y + 3;
  const imgW = 40;
  const imgH = 30;
  doc.setFillColor(255, 255, 255);
  doc.rect(imgX, imgY, imgW, imgH, 'F');
  doc.addImage(loadJpeg(item.image), 'JPEG', imgX, imgY, imgW, imgH, item.image, 'MEDIUM');
  doc.setDrawColor(203, 213, 225);
  doc.rect(imgX, imgY, imgW, imgH, 'S');

  const textX = imgX + imgW + 6;
  const textW = cardX + cardW - textX - 4;

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(`${String(index + 1).padStart(2, '0')}  |  ${item.category.toUpperCase()}`, textX, y + 7.5);

  doc.setTextColor(11, 31, 58);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text(item.name, textX, y + 14);

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const desc = doc.splitTextToSize(`${item.summary} (${item.specs})`, textW);
  doc.text(desc, textX, y + 20);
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

// 2x2 Visual Showcase Grid on Page 1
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

// Row 1
coverPhotos.slice(0, 2).forEach((photo, i) => {
  const x = i === 0 ? 18 : 109;
  const y = 82;
  doc.addImage(loadJpeg(photo.src), 'JPEG', x, y, photo.w, photo.h, photo.src, 'MEDIUM');
  doc.setDrawColor(203, 213, 225);
  doc.rect(x, y, photo.w, photo.h, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(photo.title, x, y + photo.h + 5);
});

// Row 2
coverPhotos.slice(2, 4).forEach((photo, i) => {
  const x = i === 0 ? 18 : 109;
  const y = 142;
  doc.addImage(loadJpeg(photo.src), 'JPEG', x, y, photo.w, photo.h, photo.src, 'MEDIUM');
  doc.setDrawColor(203, 213, 225);
  doc.rect(x, y, photo.w, photo.h, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(11, 31, 58);
  doc.text(photo.title, x, y + photo.h + 5);
});

// Key Highlights Strip on Page 1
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

// ======================= PAGE 2: PRODUCTS 01 - 06 =======================
doc.addPage();
addSubHeader('Product Catalogue (Part 1 of 2)');

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Shuttering, Props & Modular Cuplock Range', 18, 28);

let y = 34;
productList.slice(0, 6).forEach((item, idx) => {
  drawProductCard(item, idx, y);
  y += 40;
});

addPageFooter(2);

// ======================= PAGE 3: PRODUCTS 07 - 11 & CONTACT =======================
doc.addPage();
addSubHeader('Product Catalogue (Part 2 of 2)');

doc.setTextColor(11, 31, 58);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Jacks, Structural Channels, Walkways & Accessories', 18, 28);

y = 34;
productList.slice(6).forEach((item, idx) => {
  drawProductCard(item, idx + 6, y);
  y += 40;
});

// Direct Contact Banner
doc.setFillColor(11, 31, 58);
doc.rect(18, y + 4, pageWidth - 36, 32, 'F');
doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(11);
doc.text('Direct Sales & Custom Manufacturing Enquiries — Elegant Scaffoldings', 24, y + 13);

doc.setFont('helvetica', 'normal');
doc.setFontSize(9);
doc.setTextColor(226, 232, 240);
doc.text('Call / WhatsApp: +91 7056400331  |  Email: elegantscaffoldings@gmail.com', 24, y + 21);
doc.text('Gurgaon, Haryana, India  |  All-India Supply  |  Full Dimensions & Specifications on Enquiry', 24, y + 28);

addPageFooter(3);

const outDir = path.resolve('.');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Elegant-Scaffoldings-Product-Catalogue.pdf');
const pdfBytes = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(outFile, pdfBytes);
console.log('Generated image-rich PDF catalogue at:', outFile);
