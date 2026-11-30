import { defineField, defineType } from 'sanity';

export const speakingTopic = defineType({
	name: 'speakingTopic',
	title: 'Speaking topics',
	type: 'document',
	fields: [
		defineField({ name: 'title', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'summary', type: 'text', rows: 3 }),
		defineField({ name: 'featured', title: 'Show on the home page', type: 'boolean' }),
		defineField({ name: 'order', type: 'number' }),
	],
});
