import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// TODO: Replace with the new site's Sanity project ID
export const sanityClient = createClient({
  projectId: '5l3ogc0s',
  dataset: 'production',
  // Static build: read the live API, not the CDN cache, so a build right after a
  // publish carries the new content (the CDN served stale copy for minutes, 2026-11-30).
  useCdn: false,
  apiVersion: '2024-01-01',
});

const builder = createImageUrlBuilder(sanityClient);
export function urlFor(source: Parameters<typeof builder.image>[0]) {
  return builder.image(source);
}
