import { defineField, defineType } from 'sanity';

export const speakingPage = defineType({
	name: 'speakingPage',
	title: 'Speaking page',
	type: 'document',
	fields: [
		defineField({ name: 'title', type: 'string' }),
		defineField({ name: 'metaDescription', type: 'text', rows: 2 }),
		defineField({ name: 'directAnswer', type: 'text', rows: 3 }),
		defineField({ name: 'audiences', title: 'Who books him', type: 'array', of: [{ type: 'string' }] }),
		defineField({
			name: 'formats',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'heading', type: 'string' }, { name: 'body', type: 'text', rows: 2 }] }],
		}),
		defineField({ name: 'places', title: 'Where he has served (from his own pages)', type: 'string' }),
		defineField({ name: 'sermonTitles', title: 'Sermon titles', type: 'array', of: [{ type: 'string' }] }),
	],
});
