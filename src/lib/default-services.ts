// Default service catalogue — seed ar database-connect-er-age home page,
// duijaygayei ekhan theke ashe (single source of truth).
// Egula sadharon default dam — admin panel theke nijer elakar dam onujayi bodle nio.
export type DefaultService = {
  name: string;
  category: string;
  price: number;
  unit: string;
  description?: string;
};

export const DEFAULT_SERVICES: DefaultService[] = [
  { name: "Black & White Print", category: "Print", price: 10, unit: "per_page", description: "Document, assignment, form print" },
  { name: "Color Print", category: "Print", price: 30, unit: "per_page", description: "Chobi o rongin document print" },
  { name: "Photocopy", category: "Print", price: 5, unit: "per_page", description: "ID card, certificate, kagoj copy" },
  { name: "Scan", category: "Print", price: 20, unit: "per_page", description: "Kagoj scan kore PDF/chobi" },
  { name: "Lamination", category: "Print", price: 50, unit: "per_piece", description: "ID card o certificate jotne rakha" },
  { name: "Spiral Binding", category: "Print", price: 100, unit: "per_piece", description: "Project, assignment, note binding" },
  { name: "Passport Size Chobi (4 copy)", category: "Photo & Design", price: 100, unit: "fixed", description: "Form o chakrir abedoner jonno" },
  { name: "Chobi Edit / Background Change", category: "Photo & Design", price: 100, unit: "starting", description: "Background bodlano, chobi sundor kora" },
  { name: "Banner Design", category: "Photo & Design", price: 300, unit: "starting", description: "Dokan, onushthan o procharer banner" },
  { name: "Visiting Card Design", category: "Photo & Design", price: 300, unit: "starting", description: "Nijer namer sundor card design" },
  { name: "Poster / Leaflet Design", category: "Photo & Design", price: 300, unit: "starting", description: "Poster, leaflet o handbill design" },
  { name: "CV Banano", category: "Typing & Office", price: 200, unit: "fixed", description: "Chakrir jonno sajano CV" },
  { name: "Application / Chithi Typing", category: "Typing & Office", price: 100, unit: "per_page", description: "Bangla/English application typing" },
  { name: "Assignment Typing", category: "Typing & Office", price: 50, unit: "per_page", description: "Student assignment sajiye typing" },
  { name: "Excel Sheet Banano", category: "Typing & Office", price: 300, unit: "starting", description: "Hisab, list o report sheet" },
  { name: "PowerPoint Slide Banano", category: "Typing & Office", price: 500, unit: "starting", description: "Class o office presentation" },
  { name: "Chakrir Abedon (Job Apply)", category: "Online Form", price: 150, unit: "fixed", description: "Online chakrir form puron" },
  { name: "College/University Admission Form", category: "Online Form", price: 200, unit: "fixed", description: "Vortir online abedon" },
  { name: "Passport Abedon Form", category: "Online Form", price: 300, unit: "fixed", description: "Passport er online form puron" },
  { name: "NID Correction Abedon", category: "Online Form", price: 300, unit: "fixed", description: "NID tothyo songsodhoner abedon" },
  { name: "Train/Bus Ticket Kata", category: "Ticket & Bill", price: 50, unit: "fixed", description: "Ticket er dam alada" },
  { name: "Bill Payment", category: "Ticket & Bill", price: 20, unit: "fixed", description: "Bill er taka alada" },
  { name: "Windows Setup", category: "Computer Service", price: 500, unit: "fixed", description: "Notun Windows o proyojonio software" },
  { name: "Computer Servicing", category: "Computer Service", price: 500, unit: "starting", description: "Slow computer o sadharon somossa" },
  { name: "Software Install", category: "Computer Service", price: 200, unit: "starting", description: "Proyojonio software bosiye deya" },
];

export function defaultServiceId(index: number): string {
  return `default-${index}`;
}

export function parseDefaultServiceId(id: string): number | null {
  const m = /^default-(\d+)$/.exec(id);
  if (!m) return null;
  const i = parseInt(m[1], 10);
  return i >= 0 && i < DEFAULT_SERVICES.length ? i : null;
}
