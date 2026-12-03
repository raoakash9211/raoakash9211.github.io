import fs from 'fs';
import path from 'path';
import { jsPDF } from 'jspdf';

const productList = [
  {
    name: 'MS Shuttering Plates',
    category: 'Formwork & Shuttering',
    summary:
      'Mild steel formwork panels fabricated for slab, beam, and column concrete casting across building and civil projects.',
    specs: 'Standard & custom dimensions available on enquiry.',
  },
  {
    name: 'Adjustable Prop Jacks',
    category: 'Jacks & Supports',
    summary:
      'Telescopic steel vertical props engineered for height-adjustable slab shuttering and beam support.',
    specs: 'Closed/extended heights and tube thicknesses available on enquiry.',
  },
  {
    name: 'Cuplock Scaffolding',
    category: 'Scaffolding Systems',
    summary:
      'Modular node-locking steel scaffolding system for fast erection of access towers and heavy slab shoring grids.',
    specs: 'Complete staging systems and individual members available on enquiry.',
  },
  {
    name: 'Scaffolding Standards',
    category: 'Scaffolding Systems',
    summary:
      'Vertical load-bearing steel posts fitted with fixed bottom cups and captive top cups at regular intervals.',
    specs: 'Vertical lengths, cup pitch, and tube gauge available on enquiry.',
  },
  {
    name: 'Scaffolding Ledgers',
    category: 'Scaffolding Systems',
    summary:
      'Horizontal steel tie members with forged blade ends that lock securely into Cuplock standard cups.',
    specs: 'Bay lengths and tube profiles available on enquiry.',
  },
  {
    name: 'U Jacks',
    category: 'Jacks & Supports',
    summary:
      'Adjustable threaded U-head jacks placed atop scaffolding standards to cradle primary timber or MS channel beams.',
    specs: 'Stem lengths, thread options, and U-saddle widths available on enquiry.',
  },
  {
    name: 'Base Jacks',
    category: 'Jacks & Supports',
    summary:
      'Threaded steel foundation jacks with flat load-bearing plates for leveling scaffolding towers on uneven ground.',
    specs: 'Base plate sizes and adjustment ranges available on enquiry.',
  },
  {
    name: 'MS Channels',
    category: 'Structural & Accessories',
    summary:
      'Mild steel structural channels and formwork runner sections engineered for slab framing and beam support.',
    specs: 'Section dimensions and custom cut lengths available on enquiry.',
  },
  {
    name: 'MS Challi / Walkway',
    category: 'Scaffolding Systems',
    summary:
      'Anti-skid perforated mild steel scaffolding planks providing stable working platforms across scaffolding bays.',
    specs: 'Plank widths, lengths, and mounting hooks available on enquiry.',
  },
  {
    name: 'Joint Pins',
    category: 'Structural & Accessories',
    summary:
      'Expanding or spigot-style steel coupling pins for vertical alignment of scaffolding standards and tubes.',
    specs: 'Compatible bore sizes and lock options available on enquiry.',
  },
  {
    name: 'Scaffolding Accessories',
    category: 'Structural & Accessories',
    summary:
      'Couplers, clamps, tie rods, wing nuts, anchor nuts, and fastening hardware for complete formwork and scaffolding erection.',
    specs: 'Standard fittings and sample-based custom hardware available on enquiry.',
  },
];

const doc = new jsPDF({ unit: 'mm', format: 'a4' });
const pageWidth = doc.internal.pageSize.getWidth();
const pageHeight = doc.internal.pageSize.getHeight();

// Cover / Header Banner
doc.setFillColor(11, 31, 58); // #0B1F3A Navy
doc.rect(0, 0, pageWidth, 52, 'F');

doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(22);
doc.text('VISTA SCAFFOLDINGS', 18, 22);

doc.setFont('helvetica', 'normal');
doc.setFontSize(10);
doc.text("India's Largest Shuttering & Scaffolding Manufacturer", 18, 30);
doc.text('Gurgaon, Haryana, India  |  All-India Supply  |  Est. 2026', 18, 37);
doc.text('Phone / WhatsApp: +91 7056400331', 18, 44);

// Corporate Summary Block
doc.setTextColor(15, 23, 42);
doc.setFont('helvetica', 'bold');
doc.setFontSize(13);
doc.text('Corporate Product Catalogue Overview', 18, 66);

doc.setFont('helvetica', 'normal');
doc.setFontSize(9.5);
doc.setTextColor(71, 85, 105);
const introLines = doc.splitTextToSize(
  'Vista Scaffoldings manufactures and supplies shuttering and scaffolding systems from our Gurgaon manufacturing facility. Custom manufacturing is available for project-specific sizes, and there is no minimum order requirement subject to product and order confirmation.',
  pageWidth - 36
);
doc.text(introLines, 18, 73);

let y = 92;

productList.forEach((item, index) => {
  if (y > pageHeight - 36) {
    doc.addPage();
    y = 20;
  }

  doc.setDrawColor(226, 232, 240);
  doc.setFillColor(248, 250, 252);
  doc.rect(18, y, pageWidth - 36, 28, 'FD');

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text(`${String(index + 1).padStart(2, '0')}  |  ${item.category.toUpperCase()}`, 22, y + 6.5);

  doc.setTextColor(11, 31, 58);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.text(item.name, 22, y + 13);

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  const desc = doc.splitTextToSize(`${item.summary} (${item.specs})`, pageWidth - 44);
  doc.text(desc, 22, y + 19);

  y += 32;
});

// Footer Contact & Editable Placeholders
if (y > pageHeight - 40) {
  doc.addPage();
  y = 24;
}

doc.setFillColor(11, 31, 58);
doc.rect(18, y + 4, pageWidth - 36, 30, 'F');
doc.setTextColor(255, 255, 255);
doc.setFont('helvetica', 'bold');
doc.setFontSize(10.5);
doc.text('Enquiries & Quotations — Vista Scaffoldings', 23, y + 13);

doc.setFont('helvetica', 'normal');
doc.setFontSize(8.5);
doc.text('Phone / WhatsApp: +91 7056400331  |  Location: Gurgaon, Haryana, India', 23, y + 20);
doc.text('Email: vistascaffoldings@gmail.com  |  GSTIN: [To be updated]  |  Full Specs on Enquiry', 23, y + 27);

const outDir = path.resolve('public');
fs.mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, 'Vista-Scaffoldings-Product-Catalogue.pdf');
const pdfBytes = Buffer.from(doc.output('arraybuffer'));
fs.writeFileSync(outFile, pdfBytes);
console.log('Generated real PDF catalogue at:', outFile);
