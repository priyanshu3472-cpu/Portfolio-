import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CERTIFICATIONS,
  DOOR_ROOMS,
  extractInstagramHandle,
  filterJourneyItems,
  formatLocalClock,
  getClosestDoorIndex,
  getDoorRoomById,
  getNextRoleIndex,
  getNextTheme,
  getProjectsForDoor,
  HERO_ROLES,
  JOURNEY_ITEMS,
  PORTFOLIO_PROJECTS,
  PULL_CORD_TRIGGER_PX,
  sanitizeExternalUrl,
  SENPAI_PROFILE,
  shouldTriggerCordToggle,
} from './siteConfig';

test('SENPAI_PROFILE preserves exact contact info, portrait, and resume PDF path', () => {
  assert.equal(SENPAI_PROFILE.handle, 'senpai');
  assert.equal(SENPAI_PROFILE.fullName, 'Priyanshu Kumar');
  assert.equal(SENPAI_PROFILE.email, 'priyanshu3472@gmail.com');
  assert.equal(SENPAI_PROFILE.phone, '+91 97716 41147');
  assert.equal(
    SENPAI_PROFILE.instagramUrl,
    'https://www.instagram.com/keel_down_kidz?evlk=NXZsNzJ1dWp5Z3B4'
  );
  assert.equal(
    SENPAI_PROFILE.resumeUrl,
    '/assets/aistudio/Priyanshu_Resume_Reference_Matched_5488eab1.pdf'
  );
  assert.equal(
    SENPAI_PROFILE.portraitUrl,
    '/assets/aistudio/20260303234730597_ca52dbeb.jpg'
  );
  assert.equal(
    SENPAI_PROFILE.logoUrl,
    '/assets/aistudio/file_00000000f95c82119a75555876ce2942_1f3b8f0e.png'
  );
});

test('PORTFOLIO_PROJECTS includes Birthday Surprise Island 3D, Creator Portfolio & Bio Hub, and Flaywird, and excludes Health Track', () => {
  const titles = PORTFOLIO_PROJECTS.map((p) => p.title);
  assert.ok(titles.includes('Birthday Surprise Island'));
  assert.ok(titles.includes('Creator Portfolio & Bio Hub'));
  assert.ok(titles.includes('Flaywird'));
  assert.ok(!titles.includes('Health Track'));
  assert.ok(!titles.includes('Shopping Link Page'));

  const birthday = PORTFOLIO_PROJECTS.find((p) => p.id === 'birthday-surprise');
  assert.equal(birthday?.categoryLabel, 'Interactive 3D Web');
  assert.equal(birthday?.liveUrl, 'https://suhaima-birthday-surprise.ai.studio');
  assert.ok(birthday?.tools.includes('Customize & Share'));
  assert.ok(birthday?.details.some((line) => line.includes('Ocean Dance')));
  assert.ok(birthday?.details.some((line) => line.includes('8 discoverable stops')));

  const flaywird = PORTFOLIO_PROJECTS.find((p) => p.id === 'flaywird-game');
  assert.equal(flaywird?.categoryLabel, 'Web Game');
  assert.equal(flaywird?.status, 'Live · Playable');
  assert.equal(flaywird?.liveUrl, 'https://falpy-bird-arced.vercel.app');
});

test('DOOR_ROOMS has 4 aesthetic doors including Web / App Developer (with Birthday Island & Flaywird) and FLP Work', () => {
  assert.equal(DOOR_ROOMS.length, 4);
  assert.equal(DOOR_ROOMS[0].title, 'Web / App Developer');
  assert.deepEqual(DOOR_ROOMS[0].plaqueLines, ['WEB / APP', 'DEVELOPER']);
  assert.equal(getDoorRoomById('flp-work').title, 'FLP Work');

  const webDevProjects = getProjectsForDoor(PORTFOLIO_PROJECTS, 'web-developer').map((p) => p.id);
  assert.ok(webDevProjects.includes('birthday-surprise'));
  assert.ok(webDevProjects.includes('flaywird-game'));

  assert.equal(getProjectsForDoor(PORTFOLIO_PROJECTS, 'arcade-games')[0].id, 'flaywird-game');
  assert.equal(getProjectsForDoor(PORTFOLIO_PROJECTS, 'creator-hub')[0].id, 'creator-bio-hub');
});

test('getClosestDoorIndex maps horizontal scroll offset to clamped door index', () => {
  assert.equal(getClosestDoorIndex(0, 260, 4), 0);
  assert.equal(getClosestDoorIndex(255, 260, 4), 1);
  assert.equal(getClosestDoorIndex(520, 260, 4), 2);
  assert.equal(getClosestDoorIndex(9999, 260, 4), 3);
  assert.equal(getClosestDoorIndex(-40, 260, 4), 0);
});

test('CERTIFICATIONS exposes both cropped Simplilearn certificates with safe download filenames', () => {
  assert.equal(CERTIFICATIONS.length, 2);
  const [frontend, ai] = CERTIFICATIONS;

  assert.equal(frontend.id, 'cert-frontend');
  assert.equal(frontend.certificateCode, '9589051');
  assert.equal(frontend.imageUrl, '/assets/certificates/frontend-development-certificate.jpg');
  assert.ok(frontend.downloadFilename.endsWith('.jpg'));
  assert.equal(sanitizeExternalUrl(frontend.imageUrl), frontend.imageUrl);

  assert.equal(ai.id, 'cert-ai');
  assert.equal(ai.certificateCode, '9564811');
  assert.equal(ai.imageUrl, '/assets/certificates/artificial-intelligence-certificate.jpg');
  assert.ok(ai.downloadFilename.endsWith('.jpg'));
  assert.equal(sanitizeExternalUrl(ai.imageUrl), ai.imageUrl);
});

test('pull-cord toggle threshold triggers only when pulled far enough', () => {
  assert.equal(shouldTriggerCordToggle(0), false);
  assert.equal(shouldTriggerCordToggle(PULL_CORD_TRIGGER_PX - 1), false);
  assert.equal(shouldTriggerCordToggle(PULL_CORD_TRIGGER_PX), true);
  assert.equal(shouldTriggerCordToggle(PULL_CORD_TRIGGER_PX + 20), true);
});

test('hero role flip pad cycles cleanly across all roles including UI/UX Designer & Creator Strategist without BCA Student', () => {
  assert.equal(HERO_ROLES.length, 4);
  const labels = HERO_ROLES.map((r) => r.label);
  assert.equal(labels[0], 'Web Developer');
  assert.ok(labels.includes('UI/UX Designer'));
  assert.ok(labels.includes('Creator Strategist'));
  assert.ok(!labels.includes('BCA Student'));
  assert.equal(getNextRoleIndex(0), 1);
  assert.equal(getNextRoleIndex(HERO_ROLES.length - 1), 0);
});

test('extractInstagramHandle extracts clean handle from Instagram URL', () => {
  assert.equal(extractInstagramHandle(SENPAI_PROFILE.instagramUrl), '@keel_down_kidz');
  assert.equal(extractInstagramHandle('invalid'), '@instagram');
});

test('sanitizeExternalUrl allows only safe schemes and root-relative paths', () => {
  assert.equal(
    sanitizeExternalUrl('https://falpy-bird-arced.vercel.app'),
    'https://falpy-bird-arced.vercel.app/'
  );
  assert.equal(
    sanitizeExternalUrl('mailto:priyanshu3472@gmail.com'),
    'mailto:priyanshu3472@gmail.com'
  );
  assert.equal(sanitizeExternalUrl('tel:+919771641147'), 'tel:+919771641147');
  assert.equal(
    sanitizeExternalUrl('/assets/aistudio/Priyanshu_Resume_Reference_Matched_5488eab1.pdf'),
    '/assets/aistudio/Priyanshu_Resume_Reference_Matched_5488eab1.pdf'
  );
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeExternalUrl('http://insecure.example.com'), null);
  assert.equal(sanitizeExternalUrl('//evil.example.com/phish'), null);
  assert.equal(sanitizeExternalUrl(''), null);
  assert.equal(sanitizeExternalUrl(undefined), null);
});

test('filterJourneyItems excludes Class X and separates experience, education, and certifications accurately', () => {
  assert.equal(filterJourneyItems(JOURNEY_ITEMS, 'all').length, 6);
  assert.equal(filterJourneyItems(JOURNEY_ITEMS, 'experience').length, 2);
  assert.equal(filterJourneyItems(JOURNEY_ITEMS, 'education').length, 2);
  assert.equal(filterJourneyItems(JOURNEY_ITEMS, 'certification').length, 2);
  assert.ok(!JOURNEY_ITEMS.some((item) => item.id === 'edu-10' || item.title === 'Class X'));
  assert.ok(JOURNEY_ITEMS.every((item) => /^\d{4}$/.test(item.year)));
});

test('getNextTheme toggles cleanly between cream and sage', () => {
  assert.equal(getNextTheme('sage'), 'cream');
  assert.equal(getNextTheme('cream'), 'sage');
});

test('formatLocalClock formats IST time concisely', () => {
  const sample = new Date('2026-12-12T15:43:00Z'); // 9:13 PM IST
  assert.equal(formatLocalClock(sample), '9:13pm');
});
