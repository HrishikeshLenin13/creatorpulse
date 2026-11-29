import assert from 'node:assert/strict';
import test from 'node:test';
import { filterPosts } from '../lib/post-tools.ts';

test('Greek sigma matches regardless of letter case and word position', () => {
  const posts = [{ title: 'Οδηγός κάμερας' }, { title: 'Άλλα θέματα' }];
  assert.deepEqual(filterPosts(posts, 'ΟΔΗΓΌΣ ΚΑΜΕΡΑΣ'), posts.slice(0, 1));
  assert.deepEqual(filterPosts(posts, 'σ'), posts.slice(0, 1));
});

test('German sharp s matches uppercased and transliterated searches', () => {
  const posts = [{ title: 'Straße und Maße' }, { title: 'STRASSE IM WINTER' }];
  assert.deepEqual(filterPosts(posts, 'STRASSE'), posts);
  assert.deepEqual(filterPosts(posts, 'STRAẞE'), posts);
  assert.deepEqual(filterPosts(posts, 'MASSE STRASSE'), posts.slice(0, 1));
});
