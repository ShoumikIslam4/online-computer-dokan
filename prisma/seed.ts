import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Egula sadharon default dam — admin panel theke nijer elakar dam onujayi bodle nio.
const services: {
  name: string;
  category: string;
  price: number;
  unit: string;
  description?: string;
}[] = [
  // Print
  { name: "Black & White Print", category: "Print", price: 10, unit: "per_page" },
  { name: "Color Print", category: "Print", price: 30, unit: "per_page" },
  { name: "Photocopy", category: "Print", price: 5, unit: "per_page" },
  { name: "Scan", category: "Print", price: 20, unit: "per_page" },
  { name: "Lamination", category: "Print", price: 50, unit: "per_piece" },
  { name: "Spiral Binding", category: "Print", price: 100, unit: "per_piece" },
  // Photo & Design
  { name: "Passport Size Chobi (4 copy)", category: "Photo & Design", price: 100, unit: "fixed" },
  { name: "Chobi Edit / Background Change", category: "Photo & Design", price: 100, unit: "starting" },
  { name: "Banner Design", category: "Photo & Design", price: 300, unit: "starting" },
  { name: "Visiting Card Design", category: "Photo & Design", price: 300, unit: "starting" },
  { name: "Poster / Leaflet Design", category: "Photo & Design", price: 300, unit: "starting" },
  // Typing & Office
  { name: "CV Banano", category: "Typing & Office", price: 200, unit: "fixed" },
  { name: "Application / Chithi Typing", category: "Typing & Office", price: 100, unit: "per_page" },
  { name: "Assignment Typing", category: "Typing & Office", price: 50, unit: "per_page" },
  { name: "Excel Sheet Banano", category: "Typing & Office", price: 300, unit: "starting" },
  { name: "PowerPoint Slide Banano", category: "Typing & Office", price: 500, unit: "starting" },
  // Online Form
  { name: "Chakrir Abedon (Job Apply)", category: "Online Form", price: 150, unit: "fixed" },
  { name: "College/University Admission Form", category: "Online Form", price: 200, unit: "fixed" },
  { name: "Passport Abedon Form", category: "Online Form", price: 300, unit: "fixed" },
  { name: "NID Correction Abedon", category: "Online Form", price: 300, unit: "fixed" },
  // Ticket & Bill
  { name: "Train/Bus Ticket Kata", category: "Ticket & Bill", price: 50, unit: "fixed", description: "Ticket er dam alada" },
  { name: "Bill Payment", category: "Ticket & Bill", price: 20, unit: "fixed", description: "Bill er taka alada" },
  // Computer Service
  { name: "Windows Setup", category: "Computer Service", price: 500, unit: "fixed" },
  { name: "Computer Servicing", category: "Computer Service", price: 500, unit: "starting" },
  { name: "Software Install", category: "Computer Service", price: 200, unit: "starting" },
];

async function main() {
  await prisma.setting.upsert({
    where: { id: 1 },
    update: {},
    create: { id: 1 },
  });

  const count = await prisma.service.count();
  if (count === 0) {
    await prisma.service.createMany({
      data: services.map((s, i) => ({ ...s, sortOrder: i })),
    });
    console.log(`Seed done: ${services.length} services added.`);
  } else {
    console.log("Services already exist, skipped.");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
