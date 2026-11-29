import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as api from '../lib/post-tools.ts';
import * as out from '../lib/export.ts';
const post={title:'Creator gear',views:100,likes:5,comments:2,shares:3,watchTime:3600,estimatedEarnings:2,engagementRate:10};


test("platform-summary-partition-1", () => {
const a={...post,platform:"YouTube",views:37,likes:0,comments:0,shares:0,watchTime:111,estimatedEarnings:1};const b={...post,platform:"youtube",views:74,likes:0,comments:0,shares:0,watchTime:222,estimatedEarnings:2};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"youtube");assert.equal(groups[0].totalViews,111);assert.ok(Math.abs(groups[0].engagementRate-0.0)<1e-10);assert.equal(groups[0].estimatedRevenue,3);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,38).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-2", () => {
const a={...post,platform:" youtube ",views:74,likes:1,comments:1,shares:1,watchTime:222,estimatedEarnings:2};const b={...post,platform:" youtube ",views:148,likes:2,comments:2,shares:2,watchTime:444,estimatedEarnings:4};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"youtube");assert.equal(groups[0].totalViews,222);assert.ok(Math.abs(groups[0].engagementRate-4.054054054054054)<1e-10);assert.equal(groups[0].estimatedRevenue,6);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,75).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-3", () => {
const a={...post,platform:"TikTok",views:111,likes:2,comments:2,shares:2,watchTime:333,estimatedEarnings:3};const b={...post,platform:"tiktok",views:222,likes:4,comments:4,shares:4,watchTime:666,estimatedEarnings:6};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"tiktok");assert.equal(groups[0].totalViews,333);assert.ok(Math.abs(groups[0].engagementRate-5.405405405405405)<1e-10);assert.equal(groups[0].estimatedRevenue,9);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,112).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-4", () => {
const a={...post,platform:" tiktok ",views:148,likes:3,comments:3,shares:0,watchTime:444,estimatedEarnings:4};const b={...post,platform:" tiktok ",views:296,likes:6,comments:6,shares:0,watchTime:888,estimatedEarnings:8};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"tiktok");assert.equal(groups[0].totalViews,444);assert.ok(Math.abs(groups[0].engagementRate-4.054054054054054)<1e-10);assert.equal(groups[0].estimatedRevenue,12);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,149).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-5", () => {
const a={...post,platform:"Instagram",views:185,likes:4,comments:0,shares:1,watchTime:555,estimatedEarnings:5};const b={...post,platform:"instagram",views:370,likes:8,comments:0,shares:2,watchTime:1110,estimatedEarnings:10};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"instagram");assert.equal(groups[0].totalViews,555);assert.ok(Math.abs(groups[0].engagementRate-2.7027027027027026)<1e-10);assert.equal(groups[0].estimatedRevenue,15);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,186).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-6", () => {
const a={...post,platform:" instagram ",views:222,likes:5,comments:1,shares:2,watchTime:666,estimatedEarnings:6};const b={...post,platform:" instagram ",views:444,likes:10,comments:2,shares:4,watchTime:1332,estimatedEarnings:12};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"instagram");assert.equal(groups[0].totalViews,666);assert.ok(Math.abs(groups[0].engagementRate-3.6036036036036037)<1e-10);assert.equal(groups[0].estimatedRevenue,18);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,223).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-7", () => {
const a={...post,platform:"YouTube",views:259,likes:6,comments:2,shares:0,watchTime:777,estimatedEarnings:7};const b={...post,platform:"youtube",views:518,likes:12,comments:4,shares:0,watchTime:1554,estimatedEarnings:14};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"youtube");assert.equal(groups[0].totalViews,777);assert.ok(Math.abs(groups[0].engagementRate-3.088803088803089)<1e-10);assert.equal(groups[0].estimatedRevenue,21);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,260).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-8", () => {
const a={...post,platform:" youtube ",views:296,likes:7,comments:3,shares:1,watchTime:888,estimatedEarnings:8};const b={...post,platform:" youtube ",views:592,likes:14,comments:6,shares:2,watchTime:1776,estimatedEarnings:16};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"youtube");assert.equal(groups[0].totalViews,888);assert.ok(Math.abs(groups[0].engagementRate-3.7162162162162162)<1e-10);assert.equal(groups[0].estimatedRevenue,24);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,297).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-9", () => {
const a={...post,platform:"TikTok",views:333,likes:8,comments:0,shares:2,watchTime:999,estimatedEarnings:9};const b={...post,platform:"tiktok",views:666,likes:16,comments:0,shares:4,watchTime:1998,estimatedEarnings:18};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"tiktok");assert.equal(groups[0].totalViews,999);assert.ok(Math.abs(groups[0].engagementRate-3.003003003003003)<1e-10);assert.equal(groups[0].estimatedRevenue,27);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,334).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-10", () => {
const a={...post,platform:" tiktok ",views:370,likes:9,comments:1,shares:0,watchTime:1110,estimatedEarnings:10};const b={...post,platform:" tiktok ",views:740,likes:18,comments:2,shares:0,watchTime:2220,estimatedEarnings:20};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"tiktok");assert.equal(groups[0].totalViews,1110);assert.ok(Math.abs(groups[0].engagementRate-2.7027027027027026)<1e-10);assert.equal(groups[0].estimatedRevenue,30);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,371).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-11", () => {
const a={...post,platform:"Instagram",views:407,likes:10,comments:2,shares:1,watchTime:1221,estimatedEarnings:11};const b={...post,platform:"instagram",views:814,likes:20,comments:4,shares:2,watchTime:2442,estimatedEarnings:22};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"instagram");assert.equal(groups[0].totalViews,1221);assert.ok(Math.abs(groups[0].engagementRate-3.194103194103194)<1e-10);assert.equal(groups[0].estimatedRevenue,33);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,408).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-12", () => {
const a={...post,platform:" instagram ",views:444,likes:11,comments:3,shares:2,watchTime:1332,estimatedEarnings:12};const b={...post,platform:" instagram ",views:888,likes:22,comments:6,shares:4,watchTime:2664,estimatedEarnings:24};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"instagram");assert.equal(groups[0].totalViews,1332);assert.ok(Math.abs(groups[0].engagementRate-3.6036036036036037)<1e-10);assert.equal(groups[0].estimatedRevenue,36);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,445).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-13", () => {
const a={...post,platform:"YouTube",views:481,likes:12,comments:0,shares:0,watchTime:1443,estimatedEarnings:13};const b={...post,platform:"youtube",views:962,likes:24,comments:0,shares:0,watchTime:2886,estimatedEarnings:26};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"youtube");assert.equal(groups[0].totalViews,1443);assert.ok(Math.abs(groups[0].engagementRate-2.494802494802495)<1e-10);assert.equal(groups[0].estimatedRevenue,39);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,482).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-14", () => {
const a={...post,platform:" youtube ",views:518,likes:13,comments:1,shares:1,watchTime:1554,estimatedEarnings:14};const b={...post,platform:" youtube ",views:1036,likes:26,comments:2,shares:2,watchTime:3108,estimatedEarnings:28};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"youtube");assert.equal(groups[0].totalViews,1554);assert.ok(Math.abs(groups[0].engagementRate-2.8957528957528957)<1e-10);assert.equal(groups[0].estimatedRevenue,42);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,519).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});


test("platform-summary-partition-15", () => {
const a={...post,platform:"TikTok",views:555,likes:14,comments:2,shares:2,watchTime:1665,estimatedEarnings:15};const b={...post,platform:"tiktok",views:1110,likes:28,comments:4,shares:4,watchTime:3330,estimatedEarnings:30};const input=[a,b];const before=JSON.stringify(input);const groups=api.summarizePostsByPlatform(input);assert.equal(groups.length,1);assert.equal(groups[0].platform,"tiktok");assert.equal(groups[0].totalViews,1665);assert.ok(Math.abs(groups[0].engagementRate-3.2432432432432434)<1e-10);assert.equal(groups[0].estimatedRevenue,45);assert.equal(groups[0].totalPosts,2);assert.equal(api.filterPostsByViews(input,556).length,1);assert.equal(JSON.stringify(input),before);assert.equal(out.exportPlatformSummaryCsv(groups).trim().split('\r\n').length,2);assert.ok(out.exportPlatformSummaryCsv(groups).endsWith('Demo data"\r\n'));
});
