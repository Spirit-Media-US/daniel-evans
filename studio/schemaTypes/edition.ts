import { defineField, defineType } from 'sanity';

// One document per special edition. Price, ISBN and stock are NOT stored here:
// they are read from the SMP store page at build time (scripts/fetch-store-editions.mjs).
export const edition = defineType({
	name: 'edition',
	title: 'Book editions',
	type: 'document',
	fields: [
		defineField({ name: 'key', title: 'Store key (your-time-<key>)', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'label', title: 'Label (who it is for as a gift)', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'group', type: 'string', options: { list: ['People', 'Work and service', 'Occasions'] } }),
		defineField({ name: 'order', type: 'number' }),
		defineField({ name: 'cover', type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
		// Edition page (/books/your-time-<key>/). Every edition has the same book text:
		// never say the book was written for this reader.
		defineField({ name: 'term', title: 'Target search term', type: 'string' }),
		defineField({ name: 'seoTitle', title: 'SEO title', type: 'string' }),
		defineField({ name: 'metaDescription', title: 'Meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'h1', title: 'Page heading (H1)', type: 'string' }),
		defineField({ name: 'directAnswer', title: 'Opening (first two sentences)', type: 'text', rows: 3 }),
		defineField({ name: 'whoFor', title: 'Who it suits', type: 'text', rows: 2 }),
		defineField({ name: 'whenToGive', title: 'When to give it', type: 'array', of: [{ type: 'string' }] }),
		defineField({ name: 'giftHeading', type: 'string' }),
		defineField({ name: 'giftBody', type: 'array', of: [{ type: 'text', rows: 3 }] }),
		defineField({
			name: 'reasons',
			title: 'Passages that suit this reader',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'body', type: 'text', rows: 3 }, { name: 'chapter', type: 'string' }] }],
		}),
		defineField({
			name: 'faqs',
			title: 'FAQs (a price/where-to-buy answer is added automatically from the store)',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
	],
	orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
});
