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
