export const cn = (...classes) => classes.filter(Boolean).join(" ");

export const LANGS = [
  { code: "eng", label: "English" },
  { code: "hin", label: "Hindi" },
  { code: "fra", label: "French" },
  { code: "deu", label: "German" },
  { code: "spa", label: "Spanish" },
  { code: "rus", label: "Russian" },
  { code: "jpn", label: "Japanese" },
];

export const SORTS = [
  { key: "relevance", label: "Relevance" },
  { key: "editions", label: "Editions (desc)" },
  { key: "first_publish_year", label: "First Publish Year (desc)" },
];

export const PAGE_SIZE = 20;

export const coverUrl = (doc) => {
  if (doc?.cover_i) return `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg`;
  const olid = doc?.cover_edition_key || doc?.edition_key?.[0];
  if (olid) return `https://covers.openlibrary.org/b/olid/${olid}-M.jpg`;
  return null;
};

export const minimalItem = (doc) => ({
  key: doc.key,
  title: doc.title,
  authors: doc.author_name || [],
  cover: coverUrl(doc),
  first_publish_year: doc.first_publish_year,
});

export function loadReadingList() {
  try {
    const raw = localStorage.getItem("bookfinder:reading");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveReadingList(list) {
  try {
    localStorage.setItem("bookfinder:reading", JSON.stringify(list));
  } catch {}
}
