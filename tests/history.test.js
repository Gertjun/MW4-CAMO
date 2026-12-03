import test from 'node:test';
import assert from 'node:assert/strict';
import { completionHistory } from '../js/app.js';

test('WP7.10: alleen geldige, bekende en nu aangevinkte camo’s met registratie', () => {
  const records = [
    {id:'han-86:mil1', done:true, doneAt:'2024-02-29'},
    {id:'han-86:mil2', done:true, doneAt:'2024-02-29'},
    {id:'han-86:mil3', done:true, doneAt:'2026-12-01'},
    {id:'han-86:mil4', done:true, updatedAt:123, createdAt:100},
    {id:'han-86:mil5', done:true, doneAt:'2025-02-29'},
    {id:'han-86:mil6', done:false, doneAt:'2026-12-01'},
    {id:'han-86:mil7', done:true, deleted:true, doneAt:'2026-12-01'},
    {id:'han-86:pres1', done:true, doneAt:'2026-12-01'},
    {id:'mastery:parallax', done:true, doneAt:'2026-12-01'},
    {id:'unknown:mil1', done:true, doneAt:'2026-12-01'},
    {id:'han-86:mil8', done:true, doneAt:'2027-01-01'},
  ];
  const before = structuredClone(records);
  assert.deepEqual(completionHistory(records,'2026-12-03'), {
    dated:5, missing:1, invalid:2, days:[['2026-12-01',3],['2024-02-29',2]],
  });
  assert.deepEqual(records,before);
});

test('WP7.10: lege, ongedateerde en conflicterende registraties zijn geen fictieve historie', () => {
  assert.deepEqual(completionHistory([], '2026-12-03'), {dated:0,missing:0,invalid:0,days:[]});
  assert.deepEqual(completionHistory([
    {id:'han-86:mil1', done:true, doneAt:'2026-12-01'},
    {id:'han-86:mil1', done:true, doneAt:'2026-12-02'},
    {id:'han-86:mil2', done:true, doneAt:''},
  ],'2026-12-03'), {dated:0,missing:1,invalid:1,days:[]});
});
