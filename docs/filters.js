export const statuses = {
  fato: { label: "Fato confirmado", plural: "Fatos confirmados", icon: "✓" },
  hipotese: { label: "Hipótese", plural: "Hipóteses", icon: "≈" },
  boato: { label: "Boato", plural: "Boatos", icon: "!" },
  lacuna: { label: "Lacuna", plural: "Lacunas", icon: "?" }
};

function normalize(value) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

export function filterRecords(records, { query, theme, region, from, to, status }) {
  const words = normalize(query).trim().split(/\s+/).filter(Boolean);
  const invalidDates = Boolean(from && to && from > to);
  const counts = Object.fromEntries(Object.keys(statuses).map((key) => [key, 0]));
  const visible = [];
  if (invalidDates) return { visible, counts, invalidDates };

  for (const record of records) {
    if (theme && record.theme !== theme || region && record.region !== region) continue;
    if (from && record.date < from || to && record.date > to) continue;
    const haystack = normalize([
      record.title, record.summary, record.place, record.region, record.theme,
      ...record.sources.map((source) => source.publisher + " " + source.title)
    ].join(" "));
    if (!words.every((word) => haystack.includes(word))) continue;
    counts[record.status] += 1;
    if (!status || record.status === status) visible.push(record);
  }
  visible.sort((a, b) => b.date.localeCompare(a.date));
  return { visible, counts, invalidDates };
}
