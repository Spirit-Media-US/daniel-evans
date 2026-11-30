import { defineField, defineType } from 'sanity';

export const siteSettings = defineType({
	name: 'siteSettings',
	title: 'Site settings',
	type: 'document',
	fields: [
		defineField({ name: 'name', title: 'Name', type: 'string', validation: (r) => r.required() }),
		defineField({ name: 'roleLine', title: 'Role line (under the name)', type: 'string' }),
		defineField({ name: 'motto', title: 'Motto', type: 'string' }),
		defineField({ name: 'homeIntro', title: 'Home: first sentence (who he is, what the books do)', type: 'text', rows: 3 }),
		defineField({ name: 'homeMetaDescription', title: 'Home: meta description (140-165 characters)', type: 'text', rows: 2 }),
		defineField({ name: 'aboutShort', title: 'Home: short about', type: 'text', rows: 4 }),
		defineField({ name: 'speakingShort', title: 'Home: short speaking text', type: 'text', rows: 3 }),
		defineField({ name: 'signupHeading', title: 'Sign-up heading', type: 'string' }),
		defineField({ name: 'signupText', title: 'Sign-up text', type: 'text', rows: 2 }),
		defineField({ name: 'booksIntro', title: 'Books hub: opening paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }] }),
		defineField({ name: 'fastingIntro', title: 'Fasting guides hub: opening paragraphs', type: 'array', of: [{ type: 'text', rows: 3 }] }),
		defineField({
			name: 'fastingFaqs',
			title: 'Fasting guides hub: FAQs',
			type: 'array',
			of: [{ type: 'object', fields: [{ name: 'question', type: 'string' }, { name: 'answer', type: 'text', rows: 3 }] }],
		}),
		defineField({ name: 'portrait', title: 'Portrait', type: 'image', fields: [{ name: 'alt', type: 'string', title: 'Alt text' }] }),
	],
});
