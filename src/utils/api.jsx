import { PAGE_SIZE } from "./helpers";

// basic in-memory cache for the session
const sessionCache = new Map();

export function buildSearchUrl({ title, author, subject, isbn, language, sort }, page = 1) {
  if (!title?.trim() && !author?.trim() && !subject?.trim() && !isbn?.trim()) {
    return { url: '', cacheKey: '' };
  }

  const params = new URLSearchParams();
  const searchTerms = [];
  
  if (title?.trim()) searchTerms.push(title.trim());
  if (author?.trim()) searchTerms.push(`author:${author.trim()}`);
  if (subject?.trim()) searchTerms.push(`subject:${subject.trim()}`);
  if (isbn?.trim()) searchTerms.push(`isbn:${isbn.trim()}`);
  
  params.set("q", searchTerms.join(' '));
  
  if (language) params.set("language", language);
  params.set("limit", String(PAGE_SIZE));
  params.set("page", String(page));
  if (sort === "editions") params.set("sort", "edition_count desc");
  if (sort === "first_publish_year") params.set("sort", "first_publish_year desc");
  params.set("fields", "key,title,author_name,first_publish_year,edition_count,cover_i");

  // Use a dev proxy during local development to avoid CORS issues
  const base = typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV
    ? '/openlibrary'
    : 'https://openlibrary.org';

  const url = `${base}/search.json?${params.toString()}`;
  return { url, cacheKey: url };
}

export async function searchBooks(url) {
  if (!url) return { docs: [], numFound: 0 };
  
  const cached = sessionCache.get(url);
  if (cached) return cached;
  
  try {
    const res = await fetch(url, {
      headers: {
        'Accept': 'application/json'
      }
    });

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    const contentType = res.headers.get('content-type');
    if (!contentType || !contentType.includes('application/json')) {
      throw new Error('Invalid response format - Expected JSON');
    }

    const data = await res.json();
    console.log('API Response:', data);
    sessionCache.set(url, data);
    return data;
  } catch (error) {
    console.error('Search API Error:', error);
    throw new Error('Failed to fetch search results. Please try again.');
  }
}