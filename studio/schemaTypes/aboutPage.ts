import { defineField, defineType } from 'sanity';

export const aboutPage = defineType({
	name: 'aboutPage',
	title: 'About page',
	type: 'document',
	fields: [
		defineField({ name: 'title', type: 'string' }),
		defineField({ name: 'metaDescription', type: 'text', rows: 2 }),
		defineField({ name: 'lead', title: 'Opening paragraph', type: 'text', rows: 3 }),
		defineField({
			name: 'facts',
			title: 'Dated facts',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'year', type: 'string' }, { name: 'text', type: 'string' }] }],
		}),
		defineField({
			name: 'sections',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'paragraphs', type: 'array', of: [{ type: 'text', rows: 4 }] }] }],
		}),
		defineField({ name: 'quote', title: 'Pull quote (his own words)', type: 'text', rows: 2 }),
	],
});
