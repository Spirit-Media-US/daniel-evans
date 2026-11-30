import { defineField, defineType } from 'sanity';

export const faq = defineType({
	name: 'faq',
	title: 'FAQs',
	type: 'document',
	fields: [
		defineField({ name: 'page', type: 'string', options: { list: ['your-time', 'speaking', 'about', 'home'] }, validation: (r) => r.required() }),
		defineField({ name: 'question', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'answer', type: 'text', rows: 4, validation: (r) => r.required() }),
		defineField({ name: 'order', type: 'number' }),
	],
});
