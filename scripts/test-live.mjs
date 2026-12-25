// Counters of the home page against a local worker (see DEPLOY.md): node scripts/test-live.mjs [origin]
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
const origin = process.argv[2] ?? 'http://127.0.0.1:8794';
if (!/^http:\/\/(127\.0\.0\.1|localhost):/.test(origin)) throw new Error('local worker only: this writes test rounds');
const id = () => randomUUID().replaceAll('-', '');
const post = async (path, body) => assert.equal((await fetch(origin + '/api/live/' + path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) })).status, 200);
const stats = async () => (await fetch(origin + '/api/live/stats')).json();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const start = await stats();
const [a, b, run, guestRun] = [id(), id(), id(), id()];
await post('ping', { id: a, mode: 'menu' });
await post('ping', { id: a, mode: 'rift' });
await post('round', { id: a, run, mode: 'rift', role: 'host', kills: 5, wave: 1, state: 'open' });
await post('round', { id: a, run, mode: 'rift', role: 'host', kills: 12, wave: 2, state: 'open' });
await post('round', { id: a, run, mode: 'rift', role: 'host', kills: 9, wave: 2, state: 'open' }); // late: never lower
await post('round', { id: a, run, mode: 'rift', role: 'solo', kills: 20, wave: 3, state: 'over' });
await post('round', { id: b, run, mode: 'rift', role: 'host', kills: 900, wave: 3, state: 'over' }); // not b's round
await post('round', { id: b, run: guestRun, mode: 'rift', role: 'guest', kills: 7, wave: 3, state: 'over' });
await post('forget', { id: b });
await sleep(31_000); // the answer is cached for 30 s
const end = await stats();
assert.equal(end.players - start.players, 1, 'a new, b new and deleted again');
assert.equal(end.rounds - start.rounds, 1, 'a co-op round counts once');
assert.equal(end.zombies - start.zombies, 27, 'kills of host and guest');
assert.ok(end.online >= 1);
console.log('OK', start, end);
