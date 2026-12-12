import assert from 'node:assert/strict';
import test from 'node:test';
import { Posts } from '../src/collections/Posts.ts';

const validate = Posts.hooks.beforeValidate[0];
const previous = {
  slug: 'old-title',
  seo: { canonicalUrl: 'https://vonporat.com/blog/old-title', seoTitle: 'Original SEO title' },
};

test('a new post uses its normalized slug for the canonical URL', () => {
  const post = validate({ data: { title: 'New Title!' } });
  assert.equal(post.seo.canonicalUrl, 'https://vonporat.com/blog/new-title');
});

test('renaming a post updates the previous default on partial and full form saves', () => {
  for (const data of [{ slug: 'New Title' }, { slug: 'new-title', seo: { ...previous.seo } }]) {
    const post = validate({ data, originalDoc: previous });
    assert.equal(post.seo.canonicalUrl, 'https://vonporat.com/blog/new-title');
    assert.equal(post.seo.seoTitle, previous.seo.seoTitle);
  }
});

test('a relative self-link follows a rename but stays untouched on an unrelated edit', () => {
  const originalDoc = { slug: 'old-title', seo: { canonicalUrl: '/blog/old-title' } };
  const saved = validate({ data: { excerpt: 'Updated excerpt' }, originalDoc });
  assert.equal(saved.seo.canonicalUrl, '/blog/old-title');
  const renamed = validate({ data: { slug: 'new-title' }, originalDoc });
  assert.equal(renamed.seo.canonicalUrl, 'https://vonporat.com/blog/new-title');
});

test('an existing custom destination survives a slug change until explicitly cleared', () => {
  for (const canonicalUrl of ['https://example.org/source', '/blog/different-article']) {
    const originalDoc = { slug: previous.slug, seo: { canonicalUrl } };
    const saved = validate({ data: { slug: 'new-title' }, originalDoc });
    assert.equal(saved.seo.canonicalUrl, canonicalUrl);
    const reset = validate({ data: { slug: 'new-title', seo: { canonicalUrl: ' ' } }, originalDoc });
    assert.equal(reset.seo.canonicalUrl, 'https://vonporat.com/blog/new-title');
  }
});

test('an explicit destination submitted alongside a new slug takes precedence', () => {
  const canonicalUrl = 'https://example.org/original';
  const data = { slug: 'new-title', seo: { canonicalUrl } };
  assert.equal(validate({ data, originalDoc: previous }).seo.canonicalUrl, canonicalUrl);
});
