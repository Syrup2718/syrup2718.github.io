import assert from 'node:assert/strict';
import { test } from 'node:test';
import { collectPostTags, matchesPost } from '../src/utils/postSearch.ts';

const post = { searchText: 'ROS2 環境設定 從 0 開始的 ROS2 世界 Robotic ROS2 筆記', tags: ['Robotic', 'ROS2', '筆記'] };

test('finds title, description and tags regardless of case or full-width input', () => {
  for (const query of ['ros2', 'ＲＯＳ２', '環境設定', '從 0 開始', 'ROBOTIC', ' ros2　筆記 ']) {
    assert.equal(matchesPost(post, query), true, query);
  }
});

test('combines exact tags with all search terms', () => {
  assert.equal(matchesPost(post, '環境 ROS2', ['ＲＯＳ２']), true);
  assert.equal(matchesPost(post, '環境', ['心得']), false);
  assert.equal(matchesPost(post, '環境 空調', ['ROS2']), false);
  assert.equal(matchesPost({ searchText: 'C++', tags: ['C++'] }, '', ['C']), false);
});

test('requires every selected tag while search terms still apply', () => {
  assert.equal(matchesPost(post, '', ['心得', 'ROS2']), false);
  assert.equal(matchesPost(post, '環境', ['心得', 'ＲＯＳ２']), false);
  assert.equal(matchesPost(post, '', ['Robotic', 'ROS2', '筆記']), true);
  assert.equal(matchesPost(post, '環境', ['筆記', 'ＲＯＳ２']), true);
  assert.equal(matchesPost(post, '', ['心得', 'C']), false);
  assert.equal(matchesPost(post, '空調', ['ROS2', 'Robotic']), false);
  assert.equal(matchesPost(post, '', ['ROS2', 'ros2', '']), true);
  assert.equal(matchesPost(post, '', ['', '　']), true);
  assert.equal(matchesPost({ searchText: '沒有標籤', tags: [] }, '', ['ROS2', 'C']), false);
});

test('disjoint tag selections return no posts instead of their union', () => {
  const posts = [post, { searchText: 'C 指標 Programming 筆記', tags: ['C', 'Programming', '筆記'] }];
  assert.equal(posts.filter((item) => matchesPost(item, '', ['C', 'ROS2'])).length, 0);
  assert.deepEqual(posts.filter((item) => matchesPost(item, '', ['ROS2', '筆記'])), [post]);
});

test('empty filters show all posts, and special characters are treated literally', () => {
  assert.equal(matchesPost(post, ' 　\t '), true);
  assert.equal(matchesPost({ searchText: '沒有標籤的文章', tags: [] }, '文章'), true);
  assert.equal(matchesPost({ searchText: '沒有標籤的文章', tags: [] }, '', ['筆記']), false);
  assert.equal(matchesPost(post, '.*'), false);
  assert.equal(matchesPost(post, '<script>'), false);
  assert.equal(matchesPost({ searchText: 'C++ [pointer]', tags: [] }, 'C++ [pointer]'), true);
});

test('tag counts ignore blanks and duplicates in one post, and merge equivalent forms', () => {
  const tags = collectPostTags([{ tags: ['ROS2', 'ros2', ' ', '筆記'] }, { tags: ['ＲＯＳ２', '心得'] }]);
  assert.deepEqual(tags.find((tag) => tag.key === 'ros2'), { key: 'ros2', label: 'ROS2', count: 2 });
  assert.equal(tags[0].key, 'ros2');
  assert.equal(tags.length, 3);
  assert.deepEqual(collectPostTags([]), []);
});
