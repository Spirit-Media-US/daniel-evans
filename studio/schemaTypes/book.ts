import { defineField, defineType } from 'sanity';

export const book = defineType({
	name: 'book',
	title: 'Books',
	type: 'document',
	fields: [
		defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'subtitle', type: 'string' }),
		defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'cover', type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
		defineField({ name: 'directAnswer', title: 'Direct answer (first two sentences on the page)', type: 'text', rows: 3 }),
		defineField({ name: 'readingNote', title: 'Length and reading time', type: 'string' }),
		defineField({
			name: 'helps',
			title: 'What it helps you do',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'body', type: 'text', rows: 2 }] }],
		}),
		defineField({ name: 'chapters', title: 'Chapters (from the contents page)', type: 'array', of: [{ type: 'string' }] }),
		defineField({ name: 'bodyIntro', title: 'About the book (paragraphs)', type: 'array', of: [{ type: 'text', rows: 4 }] }),
		defineField({ name: 'scriptures', title: 'Scripture it draws on', type: 'string' }),
		defineField({
			name: 'samplePages',
			title: 'Sample pages',
			type: 'array',
			of: [{ type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Alt text' }, { name: 'label', type: 'string' }] }],
		}),
		defineField({ name: 'availabilityNote', title: 'Base edition availability note', type: 'string' }),
	],
});

// Daniel's titles that are not in the SMP store (guides, Extraordinary Giving set,
// leadership book, Time Coin, 3 Steps program). Pages: /books/<slug>/.
// No prices and no outside buy links until Kevin decides (80a, 80c): the page
// shows "Where to buy: coming". Covers are type-only until image rights clear.
export const title = defineType({
	name: 'title',
	title: 'Titles (not in the SMP store)',
	type: 'document',
	fields: [
		defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (r) => r.required() }),
		defineField({ name: 'group', type: 'string', options: { list: ['fasting', 'giving', 'leadership', 'time', 'money'] } }),
		defineField({ name: 'format', type: 'string' }),
		defineField({ name: 'schemaType', title: 'Schema type', type: 'string', options: { list: ['Book', 'CreativeWork', 'Course'] } }),
		defineField({ name: 'order', type: 'number' }),
		defineField({ name: 'term', title: 'Target search term', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening (first two sentences)', type: 'text', rows: 3 }),
		defineField({ name: 'about', type: 'array', of: [{ type: 'text', rows: 3 }] }),
		defineField({ name: 'inside', title: 'What is inside', type: 'array', of: [{ type: 'string' }] }),
		defineField({ name: 'whoFor', title: 'Who it suits', type: 'text', rows: 2 }),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
		defineField({ name: 'related', title: 'Related slugs', type: 'array', of: [{ type: 'string' }] }),
		defineField({ name: 'whereToBuy', title: 'Where to buy (leave empty until Kevin decides)', type: 'string' }),
		defineField({ name: 'noindexAtLaunch', title: 'Keep noindex at launch (thin page: no own source yet)', type: 'boolean' }),
	],
});

// Fasting section: /fasting/ (key "hub"), /fasting/what-is-biblical-fasting/,
// /fasting/how-to-fast/ and /fasting/faq/. Copy is Daniel's own teaching from his
// old-site fasting pages; Scripture quoted in KJV. No prices, no outside links.
export const fastingPage = defineType({
	name: 'fastingPage',
	title: 'Fasting pages',
	type: 'document',
	fields: [
		defineField({ name: 'key', type: 'string', options: { list: ['hub', 'what-is-biblical-fasting', 'how-to-fast', 'faq'] }, validation: (r) => r.required() }),
		defineField({ name: 'path', type: 'string', readOnly: true }),
		defineField({ name: 'term', title: 'Target search term', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening (first two sentences)', type: 'text', rows: 3 }),
		defineField({ name: 'intro', type: 'text', rows: 3 }),
		defineField({
			name: 'sections',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'heading', type: 'string' },
				{ name: 'paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }] },
				{ name: 'items', type: 'array', of: [{ type: 'text', rows: 2 }] },
				{ name: 'quote', type: 'text', rows: 2 },
				{ name: 'quoteBy', type: 'string' },
			] }],
		}),
		defineField({
			name: 'steps',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'name', type: 'string' }, { name: 'text', type: 'array', of: [{ type: 'text', rows: 3 }] }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'short', title: 'Short answer', type: 'text', rows: 2 }, { name: 'detail', type: 'text', rows: 5 }] }],
		}),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({ name: 'next', type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'label', type: 'string' }] }),
	],
});

// Articles: /articles/<slug>/. Daniel's own articles, moved as he wrote them (body
// seeded verbatim from the old-site text). Our words: title tags, meta, "In short".
export const article = defineType({
	name: 'article',
	title: 'Articles',
	type: 'document',
	fields: [
		defineField({ name: 'slug', type: 'slug', validation: (r) => r.required() }),
		defineField({ name: 'term', title: 'Target search term', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'h1', title: 'Title (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'In short (our summary)', type: 'text', rows: 3 }),
		defineField({ name: 'sourceNote', type: 'string' }),
		defineField({
			name: 'blocks',
			title: 'Body (Daniel’s words)',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'type', type: 'string', options: { list: ['p', 'questions', 'scriptures'] } },
				{ name: 'paras', type: 'array', of: [{ type: 'text', rows: 4 }] },
				{ name: 'verses', type: 'array', of: [{ type: 'object', fields: [{ name: 'ref', type: 'string' }, { name: 'version', type: 'string' }, { name: 'text', type: 'text', rows: 3 }] }] },
			] }],
		}),
		defineField({ name: 'words', type: 'number', readOnly: true }),
		defineField({ name: 'notices', title: 'Bible copyright notices', type: 'array', of: [{ type: 'text', rows: 2 }] }),
		defineField({
			name: 'related',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'small', type: 'string' }] }],
		}),
	],
});
// Bible study: /bible-study/ (key "hub"), /bible-study/one-year/, /bible-study/promises/.
// Intro text and the 24 monthly calendars are Daniel's (seeded from his old pages and PDFs).
export const bibleStudyPage = defineType({
	name: 'bibleStudyPage',
	title: 'Bible study pages',
	type: 'document',
	fields: [
		defineField({ name: 'key', type: 'string', options: { list: ['hub', 'one-year', 'promises'] }, validation: (r) => r.required() }),
		defineField({ name: 'path', type: 'string', readOnly: true }),
		defineField({ name: 'term', title: 'Target search term', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening (our summary)', type: 'text', rows: 3 }),
		defineField({
			name: 'blocks',
			title: 'Daniel’s text',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'type', type: 'string' },
				{ name: 'paras', type: 'array', of: [{ type: 'text', rows: 3 }] },
				{ name: 'verses', type: 'array', of: [{ type: 'object', fields: [{ name: 'ref', type: 'string' }, { name: 'version', type: 'string' }, { name: 'text', type: 'text', rows: 3 }] }] },
			] }],
		}),
		defineField({ name: 'calendarNote', type: 'text', rows: 2 }),
		defineField({
			name: 'months',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'name', type: 'string' },
				{ name: 'days', type: 'array', of: [{ type: 'object', fields: [
					{ name: 'day', type: 'number' },
					{ name: 'refs', type: 'array', of: [{ type: 'object', fields: [{ name: 'ref', type: 'string' }, { name: 'ok', type: 'boolean' }, { name: 'text', type: 'text', rows: 2 }] }] },
				] }] },
			] }],
		}),
		defineField({ name: 'notices', type: 'array', of: [{ type: 'string' }] }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
	],
});
export const articlesHub = defineType({
	name: 'articlesHub',
	title: 'Articles page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
	],
});

// Partner: /partner/ (singleton), DRAFT that SIGNS NO ONE UP and TAKES NO MONEY. Seed build-notes/partner-page.json.
// Daniel's teaching on the U.R. 120 name, verbatim; no amount, benefit, form or payment link (Daniel questions 4 + 21).
export const partnerPage = defineType({
	name: 'partnerPage',
	title: 'Partner page (draft, signs no one up)',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({ name: 'status', type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'text', type: 'text', rows: 3 }] }),
		defineField({ name: 'sourceNote', type: 'string' }),
		defineField({
			name: 'sections',
			title: "Daniel's words (verbatim)",
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'heading', type: 'string' },
				{ name: 'blocks', type: 'array', of: [{ type: 'object', fields: [
					{ name: 'kind', type: 'string', options: { list: ['p', 'scripture'] } },
					{ name: 'ref', title: 'Reference (KJV)', type: 'string' },
					{ name: 'emphasis', type: 'string' },
					{ name: 'text', type: 'text', rows: 3 },
				] }] },
			] }],
		}),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Missions: /missions/ (singleton). Daniel's own lines only; third-party ministries out (kevin seat 22:33Z).
// Seed build-notes/missions-page.json.
export const missionsPage = defineType({
	name: 'missionsPage',
	title: 'Missions page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({
			name: 'sections',
			title: "Daniel's words (verbatim)",
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'blocks', type: 'array', of: [{ type: 'object', fields: [{ name: 'text', type: 'text', rows: 4 }] }] }] }],
		}),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Privacy + Terms: /privacy/, /terms/ (docs privacyPage, termsPage). DRAFTS for Kevin; every claim must stay
// true of the build (no analytics, cookies, live forms or payments today). Seed build-notes/legal-pages.json.
export const legalPage = defineType({
	name: 'legalPage',
	title: 'Privacy / Terms page (DRAFT for Kevin)',
	type: 'document',
	fields: [
		defineField({ name: 'path', type: 'string', readOnly: true }),
		defineField({ name: 'draftLabel', title: 'Draft label (shown on the page)', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({
			name: 'sections',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'paras', type: 'array', of: [{ type: 'text' }] }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Nuggets: /nuggets/ (singleton). Daniel's Life & Leadership Nugget PDFs as text (images stay out: rights
// list). Seed build-notes/nuggets-page.json (gate lists every excluded nugget with its reason).
export const nuggetsPage = defineType({
	name: 'nuggetsPage',
	title: 'Nuggets page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({ name: 'intro', title: "Daniel's intro (verbatim)", type: 'array', of: [{ type: 'text', rows: 3 }] }),
		defineField({
			name: 'nuggets',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'title', type: 'string' },
				{ name: 'words', type: 'number' },
				{ name: 'blocks', type: 'array', of: [{ type: 'object', fields: [{ name: 'kind', type: 'string' }, { name: 'text', type: 'text', rows: 3 }] }] },
			] }],
		}),
		defineField({ name: 'excluded', title: 'Left out (with reason)', type: 'array', readOnly: true, of: [{ type: 'string' }] }),
	],
});

// Salvation: /salvation/ (singleton). Body verbatim from Daniel's Salvation page; NIV/NASB quotes shown in
// the KJV (no credit line on file), AMP kept with the Lockman line. Seed build-notes/salvation-page.json.
export const salvationPage = defineType({
	name: 'salvationPage',
	title: 'Salvation page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({
			name: 'sections',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'heading', type: 'string' },
				{ name: 'paras', type: 'array', of: [{ type: 'text', rows: 3 }] },
				{ name: 'steps', type: 'boolean' },
				{ name: 'faq', type: 'boolean' },
				{ name: 'prayer', type: 'text', rows: 5 },
			] }],
		}),
		defineField({ name: 'faqs', type: 'array', readOnly: true, of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }] }),
		defineField({ name: 'words', type: 'number', readOnly: true }),
		defineField({ name: 'notices', type: 'array', of: [{ type: 'string' }], readOnly: true }),
		defineField({ name: 'formIntro', type: 'text', rows: 2 }),
		defineField({ name: 'formNote', type: 'text', rows: 2 }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
	],
});

// Give: /give/ (singleton), DRAFT. Seed build-notes/give-page.json. No payment service, link, form or
// button may be added here without Kevin's approval (no-billable rule) and Daniel's answer (question 4).
export const givePage = defineType({
	name: 'givePage',
	title: 'Give page (draft, takes no gifts)',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({ name: 'status', type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'text', type: 'text', rows: 3 }] }),
		defineField({ name: 'quotes', title: "Daniel's words (verbatim)", type: 'array', of: [{ type: 'object', fields: [{ name: 'text', type: 'text', rows: 3 }] }] }),
		defineField({ name: 'supports', title: 'What gifts support (verbatim)', type: 'array', of: [{ type: 'object', fields: [{ name: 'text', type: 'text', rows: 3 }] }] }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Contact: /contact/ (singleton). Seed build-notes/contact-page.json. Never put an email or postal
// address here. The form is a disabled preview in the page template: it stores and sends nothing.
export const contactPage = defineType({
	name: 'contactPage',
	title: 'Contact page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({
			name: 'topics',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({ name: 'formTopics', type: 'array', of: [{ type: 'string' }] }),
		defineField({ name: 'formNote', type: 'text', rows: 2 }),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Prayer: /prayer/ (singleton). Seed build-notes/prayer-page.json. The request form is a disabled
// preview in the page template (no action, no script): it stores and sends nothing until launch.
export const prayerPage = defineType({
	name: 'prayerPage',
	title: 'Prayer page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening', type: 'text', rows: 3 }),
		defineField({ name: 'verse', type: 'object', fields: [{ name: 'ref', type: 'string' }, { name: 'version', type: 'string' }, { name: 'text', type: 'text', rows: 3 }] }),
		defineField({ name: 'formNote', type: 'text', rows: 2 }),
		defineField({ name: 'howHeading', type: 'string' }),
		defineField({ name: 'howIntro', type: 'text', rows: 2 }),
		defineField({ name: 'excerpts', title: "Daniel's words (verbatim)", type: 'array', of: [{ type: 'object', fields: [{ name: 'text', type: 'text', rows: 3 }] }] }),
		defineField({ name: 'steps', type: 'array', of: [{ type: 'text', rows: 2 }] }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Ministry: /ministry/ (singleton). Body verbatim from Daniel's Who We Are, What We Do and
// Mission Statement pages; seed build-notes/ministry-page.json. Edit text here only with Daniel's OK.
export const ministryPage = defineType({
	name: 'ministryPage',
	title: 'Ministry page',
	type: 'document',
	fields: [
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening (first two sentences)', type: 'text', rows: 3 }),
		defineField({
			name: 'sections',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'heading', type: 'string' },
				{ name: 'blocks', type: 'array', of: [{ type: 'object', fields: [
					{ name: 'type', type: 'string', options: { list: ['paras', 'verse'] } },
					{ name: 'paras', type: 'array', of: [{ type: 'text', rows: 3 }] },
					{ name: 'ref', type: 'string' },
					{ name: 'version', type: 'string' },
					{ name: 'text', type: 'text', rows: 3 },
				] }] },
			] }],
		}),
		defineField({ name: 'words', type: 'number', readOnly: true }),
		defineField({ name: 'notices', type: 'array', of: [{ type: 'string' }], readOnly: true }),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});

// Business: /business/ (singleton). From Daniel's Kingdom Business, General Information,
// Coaching (his lines only) and businessman pages; seed build-notes/business-page.json.
export const businessPage = defineType({
	name: 'businessPage',
	title: 'Business page',
	type: 'document',
	fields: [
		defineField({ name: 'term', title: 'Target search term', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'eyebrow', type: 'string' }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening (first two sentences)', type: 'text', rows: 3 }),
		defineField({
			name: 'sections',
			type: 'array',
			of: [{ type: 'object', fields: [
				{ name: 'heading', type: 'string' },
				{ name: 'paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }] },
				{ name: 'resources', type: 'array', of: [{ type: 'object', fields: [{ name: 'name', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }] },
				{ name: 'quote', type: 'text', rows: 2 },
				{ name: 'quoteBy', type: 'string' },
			] }],
		}),
		defineField({
			name: 'cards',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'href', type: 'string' }, { name: 'title', type: 'string' }, { name: 'text', type: 'text', rows: 2 }] }],
		}),
		defineField({
			name: 'faqs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
});
