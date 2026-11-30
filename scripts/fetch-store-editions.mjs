#!/usr/bin/env node
/**
 * Build step: read the Your Time editions' price, ISBN, availability and cover
 * from the SMP store pages (spiritmediapublishing.com/books/your-time-<edition>/).
 * Prices are NEVER typed into this repo (Kevin, brief 2026-11-30); they are read
 * here at build time from each edition page's own Book/Offer JSON-LD.
 * Fails the build (exit 1) when an edition page or its price/ISBN is missing,
 * so a buy button can never point at a dead or priceless page.
 * Output: src/data/store-editions.json (generated, gitignored).
 */
import fs from 'node:fs';

const EDITIONS = [
	'dads', 'moms', 'graduates', 'teachers', 'church-leaders', 'volunteers', 'work-staff',
	'healthcare', 'first-responders', 'law-enforcement', 'veterans', 'anniversary',
	'mens-birthday', 'womens-birthday', 'christmas',
];
const BASE = 'https://spiritmediapublishing.com/books/';
const out = { fetchedAt: new Date().toISOString(), base: null, editions: [] };
const errors = [];

function ld(html) {
	const blocks = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)];
	return blocks.map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean);
}
const isBook = (o) => [].concat(o['@type'] || []).includes('Book');

async function read(slug) {
	const url = `${BASE}${slug}/`;
	const res = await fetch(url, { headers: { 'user-agent': 'smp-site-build' } });
	if (!res.ok) throw new Error(`${url} -> HTTP ${res.status}`);
	const html = await res.text();
	const book = ld(html).find(isBook) || {};
	const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1]?.split('|')[0].trim();
	const cover = (html.match(/https:\/\/assets\.spiritmediapublishing\.com\/spirit-media-publishing\/covers\/[a-z0-9-]+-1200\.jpg/) || [])[0] || null;
	const offer = book.offers || null;
	return {
		slug, url, title, isbn: book.isbn || null, format: book.bookFormat || null,
		price: offer?.price || null, currency: offer?.priceCurrency || null,
		availability: offer?.availability || null, cover,
	};
}

for (const e of EDITIONS) {
	try {
		const r = await read(`your-time-${e}`);
		if (!r.price || !r.isbn) errors.push(`your-time-${e}: missing ${!r.price ? 'price' : 'isbn'}`);
		out.editions.push({ key: e, ...r });
	} catch (err) { errors.push(String(err.message || err)); }
}
try { out.base = await read('your-time'); } catch (err) { errors.push(String(err.message || err)); }

if (errors.length) {
	console.error('fetch-store-editions: FAILED\n  ' + errors.join('\n  '));
	process.exit(1);
}
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/store-editions.json', JSON.stringify(out, null, 2));
console.log(`fetch-store-editions: ${out.editions.length} editions with price + ISBN (base edition: price ${out.base.price ?? 'none'}, isbn ${out.base.isbn ?? 'none'})`);
