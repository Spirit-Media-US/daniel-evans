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
	],
	orderings: [{ title: 'Order', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
});
