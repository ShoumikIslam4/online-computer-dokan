// Category-r Bangla label — sudhu text, kono rongin tile/photo na.
export const CATEGORY_BN: Record<string, string> = {
  Print: "Print ও Photocopy",
  "Photo & Design": "ছবি ও Design",
  "Typing & Office": "Typing ও Office",
  "Online Form": "Online Form",
  "Ticket & Bill": "Ticket ও Bill",
  "Computer Service": "Computer Service",
};

export function categoryLabel(category: string): string {
  return CATEGORY_BN[category] ?? category;
}
