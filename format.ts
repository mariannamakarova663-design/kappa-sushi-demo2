export function formatPrice(value: number): string {
  return new Intl.NumberFormat("ru-RU").format(value) + " ₽";
}

/** Extract weight (гр) and pieces (шт) from product title like "Филадельфия (8шт) 280гр" */
export function parseMeta(title: string): { weight?: string; pieces?: string } {
  const weightMatch = title.match(/(\d[\d\s]*)\s*гр/i);
  const piecesMatch = title.match(/(\d+)\s*шт/i);
  return {
    weight: weightMatch ? `${weightMatch[1].replace(/\s/g, "")} г` : undefined,
    pieces: piecesMatch ? `${piecesMatch[1]} шт` : undefined,
  };
}

export function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 11 && (digits[0] === "7" || digits[0] === "8")) {
    const d = digits.slice(1);
    return `+7 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6, 8)} ${d.slice(8, 10)}`;
  }
  return phone;
}
