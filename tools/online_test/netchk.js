// v945 safety net check: pause/resume the Academy, "Move on" on a stuck step, "While you wait" during a build.
const { chromium, devices } = require('playwright');
(async () => { const b = await chromium.launch({ args: ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'] });
  const ctx = await b.newContext({ viewport: { width: 430, height: 932 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1, userAgent: devices['iPhone 15 Pro Max'].userAgent });
  const pg = await ctx.newPage(), errs = [], out = [], SH = process.env.SHOTS || '';
  pg.on('pageerror', e => errs.push(e.message)); pg.on('dialog', d => d.accept());
  await pg.route('**/three.min.js', r => r.fulfill({ path: '../gt/threelib/three.min.js', contentType: 'application/javascript' })); await pg.route(/fonts\.(googleapis|gstatic)/, r => r.abort());
  await pg.goto('http://localhost:8123/index.html', { waitUntil: 'commit' }).catch(() => {});
  await pg.waitForSelector('#udfAuth form', { timeout: 300000 }); await pg.evaluate(() => document.querySelector('#udfAuth [data-a=up]').click()); await pg.waitForTimeout(300);
  await pg.fill('#udfAuth input[name=n]', 'Net ' + Date.now() % 9999); await pg.fill('#udfAuth input[name=e]', 'net' + Date.now() + '@t.io'); await pg.fill('#udfAuth input[name=p]', 'secret123');
  await pg.evaluate(() => document.querySelector('#udfAuth form').requestSubmit());
  await pg.waitForFunction(() => window.__dbg && window.__dbg.S && window.__dbg.G.ready, null, { timeout: 240000, polling: 1000 }); await pg.waitForTimeout(3000);
  const clr = async () => { for (let k = 0; k < 12; k++) { const a = await pg.evaluate(() => { const e = document.querySelector('#adv .box') || document.querySelector('#adv'); if (!e) return 0; const r = e.getBoundingClientRect(); return [r.left + r.width * .7, r.top + r.height * .6]; }); if (!a) break; await pg.touchscreen.tap(a[0], a[1]); await pg.waitForTimeout(400); } }; // tap through any Advisor dialog, as a player would
  const E = c => pg.evaluate(c => window.__dbg.ev(c), c), ok = (n, v) => { out.push((v ? 'PASS ' : 'FAIL ') + n); };
  // skip the opening: a commander at step 24 (Gather) with the basics done
  await E(`(() => { document.querySelectorAll('#cine,#celeb,#adv').forEach(e => e.remove()); G.cineOn = 0; G.proAfter = 0; S.intro = true; S.faction = S.faction || "terran"; S.cinSeen = 1; S.fst = 0; S.say = [];
    Object.assign(S.b, { metalMine: 3, solar: 3, crystalMine: 2, gasSynth: 1, robotics: 1, shipyard: 1, lab: 1 }); S.r.energyT = 1; S.r.drive = 1; S.tutNm = 1; S.tutHw = 1; S.tutTabs = 3;
    S.tut.i = TUT.findIndex(s => s.id === "upgrade-the-crystal-refinery-to-lv-5"); S.tut.k = TUT[S.tut.i].id; S.tut.open = 1; delete S.tut.off; S.res.m = 1e6; S.res.c = 1e6; S.res.g = 1e6; dirty(); coachRender(true); return 1; })()`);
  await pg.waitForTimeout(2000);
  // 1. Skip for now -> paused card on Quests -> Resume
  ok('skip button reads "Skip for now"', await pg.evaluate(() => /Skip for now/.test((document.querySelector('#coach') || {}).textContent || '')));
  await pg.evaluate(() => document.querySelector('#coach [data-act="tutSkip"]').click()); await pg.waitForTimeout(1200);
  ok('skip pauses (S.tut.off)', await E('!!S.tut.off && tutPaused()'));
  await clr(); ok('directive card offers Resume Academy', await E('(S.pathOpen = 1, coachRender(true), !!document.querySelector(\'#coach [data-act="tutResume"]\'))'));
  await E('ACT.nav({ v: "quests" })'); await pg.waitForTimeout(1500);
  ok('Quests tab shows the paused card', await pg.evaluate(() => !!document.querySelector('#view [data-act="tutResume"]') && /paused/.test(document.querySelector('#view').textContent)));
  if (SH) await pg.screenshot({ path: SH + '/n1_paused.png' });
  await pg.evaluate(() => document.querySelector('#view [data-act="tutResume"]').click()); await pg.waitForTimeout(1500);
  ok('Resume brings the Academy back on the same step', await E('!S.tut.off && tutOn() && TUT[S.tut.i].id === "upgrade-the-crystal-refinery-to-lv-5" && view === "base"'));
  // 2. "While you wait" during a build (after the basics)
  await E('(S.bq = { k: "crystalMine", lvl: 3, s: now(), e: now() + 3600e3, c: {} }, S.tut.open = 0, dirty(), coachRender(true), 1)'); await pg.waitForTimeout(1500);
  ok('folded pill says WAITING', await pg.evaluate(() => /WAITING/.test((document.querySelector('#coach .cpill') || {}).textContent || '')));
  await E('(S.say = [], 1)'); await clr(); await pg.evaluate(() => { const b = document.querySelector('#coach .cpill'); if (b) b.click(); }); await pg.waitForTimeout(1500); await clr(); await E('(sheet && closeSheet(), view = "base", render(), S.tut.open = 1, coachRender(true), 1)'); await pg.waitForTimeout(1500);
  const alt = await E('JSON.stringify([tutWaiting(), tutAlt(), (document.querySelector("#coach .tutalt") || {}).textContent || null])'); out.push('  alt: ' + alt);
  ok('waiting on a build shows a "While you wait" suggestion', /While you wait/.test(alt));
  if (SH) await pg.screenshot({ path: SH + '/n2_wait.png' });
  ok('no "Move on" while waiting', await E('!tutPassable()'));
  await E('(S.bq = null, dirty(), 1)');
  // 3. stuck: Show me 4 times -> Move on
  ok('no "Move on" on a fresh step', await E('!tutPassable()'));
  await E('(S.tutH = S.tutH || {}, S.tutH[TUT[S.tut.i].id] = 4, S.tut.open = 0, coachRender(true), 1)'); await pg.waitForTimeout(1200);
  ok('folded pill says STUCK', await pg.evaluate(() => /STUCK/.test((document.querySelector('#coach .cpill') || {}).textContent || '')));
  await E('(S.say = [], 1)'); await clr(); await pg.evaluate(() => { const b = document.querySelector('#coach .cpill'); if (b) b.click(); }); await pg.waitForTimeout(1500); await clr(); await E('(sheet && closeSheet(), view = "base", render(), S.tut.open = 1, coachRender(true), 1)'); await pg.waitForTimeout(1500);
  ok('"Move on" after 4 Show me taps', await pg.evaluate(() => !!document.querySelector('#coach [data-act="tutPass"]')));
  if (SH) await pg.screenshot({ path: SH + '/n3_stuck.png' });
  out.push('  diag: ' + await E('JSON.stringify({ w: tutWaiting(), gd: GD.label, p: tutPassable(), on: tutOn(), ok: TUT[S.tut.i].ok(S), h: S.tutH, mode: advPick(), open: S.tut.open, coach: (document.querySelector("#coach")||{}).className })'));
  const i0 = await E('S.tut.i'); await pg.evaluate(() => { const b = document.querySelector('#coach [data-act="tutPass"]'); if (b) b.click(); }); await pg.waitForTimeout(1200);
  ok('Move on goes to the next step and records it', await E(`S.tut.i === ${i0} + 1 && !!(S.tutSk || {})["upgrade-the-crystal-refinery-to-lv-5"]`));
  // 4. never on the steps that matter
  await E('(S.tut.i = TUT.findIndex(s => s.id === "dock"), S.tutH.dock = 9, 1)'); ok('no "Move on" for the Flagship Dock', await E('!tutPassable()'));
  // 5. active time counts only while playing
  await E('(S.tut.i = TUT.findIndex(s => s.id === "scan-monster"), S.tutA = {}, G.lastIn = performance.now(), 1)'); await pg.waitForTimeout(5000); await E('(G.lastIn = performance.now(), 1)'); await pg.waitForTimeout(3000);
  const a = +(await E('(S.tutA || {})["scan-monster"] || 0')); ok('active seconds counted (' + a + ')', a >= 4);
  // 6. Missions: no hand until Show me, then the hand for that mission
  await E('(window.__botGuide = false, S.tut.i = TUT.findIndex(s => s.id === "settle-your-first-colony"), S.tut.open = 0, S.ships.ark = 1, S.ships.fighter = 10, S.say = [], closeSheet && sheet && closeSheet(), G.misGd = null, 1)'); await pg.waitForTimeout(800);
  ok('mission: no hand before Show me', await E('!guidePick() || advPick() !== "tut"'));
  await E('(ACT.tutShow(), 1)'); await pg.waitForTimeout(2500); await clr(); await pg.waitForTimeout(800); const gp = await E('JSON.stringify((p => p && p.label)(guidePick()))'); out.push('  mdiag: ' + await E('JSON.stringify({ demo: !!G.cubeDemo, cam: !!(G3 && (G3.cam.siege || G3.cam.cine)), ready: G.ready, battle: !!battle, adv: !!advLines, advEl: !!$("#adv"), celeb: !!$("#celeb"), auth: !!$("#authw"), sheet: sheet && sheet.type, snz: guideSnz(), mis: G.misGd, i: S.tut.i, path: (TUT[S.tut.i].path() || []).map(q => q && q[1]) })')); out.push('  mission hand: ' + gp + ' mode ' + await E('advPick()'));
  ok('mission: hand after Show me', gp !== 'null');
  if (SH) await pg.screenshot({ path: SH + '/n4_mission.png' });
  console.log(out.join('\n')); console.log('ERRORS: ' + (errs.slice(0, 5).join(' | ') || 'none')); await b.close(); })();
