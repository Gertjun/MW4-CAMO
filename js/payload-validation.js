// EA-06: structurele grenscontrole. Catalogus en vrijspeelregels blijven apart.
const object = v => v !== null && typeof v === 'object' && !Array.isArray(v);
const time = v => Number.isFinite(v) && v >= 0;
const text = v => v == null || typeof v === 'string';
const list = (v, valid) => v == null || (Array.isArray(v) && v.every(valid));
const slot = v => v == null || (object(v) && text(v.weaponId) && list(v.attachments,text));

function records(values, valid) {
  if (!Array.isArray(values)) return false;
  const ids = new Set();
  for (const r of values) {
    if (!object(r) || typeof r.id !== 'string' || !r.id.trim() || ids.has(r.id)
        || !time(r.updatedAt)) return false;
    ids.add(r.id);
    if (r.deleted === true) continue;
    if (r.deleted != null && typeof r.deleted !== 'boolean') return false;
    if (r.createdAt != null && !time(r.createdAt)) return false;
    if (!valid(r)) return false;
  }
  return true;
}
export function validatePayload(data) {
  if (!object(data) || (data.schema != null && (!Number.isSafeInteger(data.schema) || data.schema < 1))) return false;
  // Legacy voortgang bevat soms alleen id/done/updatedAt. Een onbekende
  // catalogus-id of datumtekst wordt niet automatisch verwijderd of verbeterd.
  return records(data.progress, r => typeof r.done === 'boolean' && text(r.weaponId) && text(r.camoId) && text(r.doneAt))
    && (data.pins == null || records(data.pins,r => typeof r.pinned === 'boolean'))
    && (data.loadouts == null || records(data.loadouts,r => typeof r.name === 'string' && text(r.notes) && slot(r.primary) && slot(r.secondary)))
    && (data.overviewOrder == null || (object(data.overviewOrder) && time(data.overviewOrder.updatedAt)
      && Array.isArray(data.overviewOrder.order) && data.overviewOrder.order.every(x=>typeof x==='string')));
}
export function getMutationTimestamp(data) {
  let latest = 0;
  const include = t => { if(Number.isFinite(t) && t>1) latest=Math.max(latest,t); };
  for (const key of ['progress','pins','loadouts']) for (const r of Array.isArray(data?.[key])?data[key]:[]) include(r?.updatedAt);
  include(data?.overviewOrder?.updatedAt);
  return latest || null;
}
