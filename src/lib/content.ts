import { sanityClient, urlFor } from './sanity';
import store from '../data/store-editions.json';

export const SITE_NAME = 'Daniel W. Evans';
export const STORE_BOOK_URL = 'https://spiritmediapublishing.com/books/your-time/';

export async function getSettings() {
	return sanityClient.fetch(`*[_id == "siteSettings"][0]`);
}
export async function getBook(slug: string) {
	return sanityClient.fetch(`*[_type == "book" && slug.current == $slug][0]`, { slug });
}
export async function getFaqs(page: string) {
	return sanityClient.fetch(`*[_type == "faq" && page == $page] | order(order asc)`, { page });
}
export async function getTopics() {
	return sanityClient.fetch(`*[_type == "speakingTopic"] | order(order asc)`);
}
export async function getDoc(id: string) {
	return sanityClient.fetch(`*[_id == $id][0]`, { id });
}

/** Editions from Sanity (label, group, cover) joined with the store data read at build. */
export async function getEditions() {
	const docs = await sanityClient.fetch(`*[_type == "edition"] | order(order asc)`);
	return docs
		.map((d: any) => {
			const s = (store as any).editions.find((e: any) => e.key === d.key);
			if (!s) return null; // only editions the store build step confirmed (price + ISBN)
			return {
				...d,
				url: s.url,
				isbn: s.isbn,
				price: s.price,
				currency: s.currency,
				inStock: String(s.availability || '').endsWith('InStock'),
				storeTitle: String(s.title || '').replace(/&#39;/g, "'").replace(/&amp;/g, '&'),
			};
		})
		.filter(Boolean);
}

/** Titles not in the SMP store (no prices, no outside buy links until Kevin decides). */
export async function getTitles() {
	return sanityClient.fetch(`*[_type == "title"] | order(order asc)`);
}
/** Fasting section pages (Sanity `fastingPage`), keyed hub | what-is-biblical-fasting | how-to-fast | faq. */
export async function getFastingPage(key: string) {
	return sanityClient.fetch(`*[_type == "fastingPage" && key == $key][0]`, { key });
}
/** Daniel's own articles (Sanity `article`), body verbatim from his earlier site. */
export async function getArticles() {
	return sanityClient.fetch(`*[_type == "article"] | order(slug.current asc)`);
}
/** Bible study pages (Sanity `bibleStudyPage`), keyed hub | one-year | promises. */
export async function getBibleStudyPage(key: string) {
	return sanityClient.fetch(`*[_type == "bibleStudyPage" && key == $key][0]`, { key });
}
/** Lockman credit line, word for word as printed on the Your Time copyright page. */
export const AMP_NOTICE =
	'Scripture references marked “AMP” are taken from The Amplified Bible, Old Testament, Copyright © 1965, 1987 by the Zondervan Corporation and The Amplified New Testament, Copyright © 1958, 1987 by The Lockman Foundation. Used by permission. All rights reserved.';
export const GROUPS: Record<string, string> = {
	fasting: 'Prayer and fasting guides',
	giving: 'Extraordinary Giving',
	leadership: 'Leadership',
	time: 'Time',
	money: 'Money and business',
};

/** Keep "501(c)(3)" on one line: browsers may break it between ")(" (measured at 390 px on /give/). */
export function keep(t: string) {
	return String(t || '').replace(/501\(c\)\(3\)/g, '501⁠(c)⁠(3)');
}
export function img(source: any, w: number, q = 78) {
	return urlFor(source).width(w).format('webp').quality(q).url();
}
export function money(p: string) {
	return `$${Number(p).toFixed(2)}`;
}
export function minPrice(eds: any[]) {
	return eds.reduce((m, e) => Math.min(m, Number(e.price)), Infinity);
}
