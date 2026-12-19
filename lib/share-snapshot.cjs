'use strict';

const MAX_SNAPSHOT_BYTES = 250_000;
const STATUS_VALUES = new Set(['known', 'learning', 'goal']);
const OUTFITS = new Set(['astronaut', 'botanist', 'alchemist', 'cyber']);
const ACCESSORIES = new Set(['none', 'glasses', 'phones', 'antenna', 'laurel']);
const AURAS = new Set(['none', 'cyan', 'mint', 'magenta', 'amber']);

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function slug(value) {
  return String(value || '').toLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function boundedInteger(value, min, max, fallback) {
  return Number.isInteger(value) && value >= min && value <= max ? value : fallback;
}

function normalizeSnapshot(input) {
  if (!isObject(input) || input.version !== 1 || !isObject(input.profile)) {
    throw new TypeError('Formato de snapshot inválido.');
  }
  if (!isObject(input.profile.av)) throw new TypeError('Avatar inválido.');
  if (!isObject(input.records) || Object.keys(input.records).length > 2000) {
    throw new TypeError('Lista de status inválida.');
  }
  if (!Array.isArray(input.custom) || input.custom.length > 1000) {
    throw new TypeError('Lista de tópicos personalizados inválida.');
  }

  const sourceAvatar = input.profile.av;
  const avatar = {
    skin: boundedInteger(sourceAvatar.skin, 0, 4, 1),
    hair: boundedInteger(sourceAvatar.hair, 0, 4, 0),
    hc: boundedInteger(sourceAvatar.hc, 0, 5, 0),
    eyes: boundedInteger(sourceAvatar.eyes, 0, 2, 0),
    outfit: OUTFITS.has(sourceAvatar.outfit) ? sourceAvatar.outfit : 'astronaut',
    acc: ACCESSORIES.has(sourceAvatar.acc) ? sourceAvatar.acc : 'none',
    aura: AURAS.has(sourceAvatar.aura) ? sourceAvatar.aura : 'none',
  };

  const records = {};
  for (const [id, record] of Object.entries(input.records)) {
    if (!/^[a-z0-9/-]{1,180}$/.test(id) || !isObject(record) || !STATUS_VALUES.has(record.s)) {
      throw new TypeError('Um dos status do snapshot é inválido.');
    }
    records[id] = { s: record.s, l: boundedInteger(record.l, 1, 5, 1) };
  }

  const custom = [];
  const customIds = new Set();
  for (const item of input.custom) {
    if (!isObject(item) || typeof item.par !== 'string' || typeof item.n !== 'string') {
      throw new TypeError('Um dos tópicos personalizados é inválido.');
    }
    const name = item.n.trim();
    const parent = item.par;
    const id = `${parent}/${slug(name)}`;
    if (!name || name.length > 50 || !/^[a-z0-9/-]{1,140}$/.test(parent) ||
        item.id !== id || !/^[a-z0-9/-]{1,180}$/.test(id) || customIds.has(id)) {
      throw new TypeError('Um dos tópicos personalizados é inválido.');
    }
    customIds.add(id);
    custom.push({ id, par: parent, n: name });
  }

  const snapshot = {
    version: 1,
    profile: {
      name: typeof input.profile.name === 'string' ? input.profile.name.slice(0, 30) : 'Explorador',
      av: avatar,
    },
    records,
    custom,
  };
  if (Buffer.byteLength(JSON.stringify(snapshot), 'utf8') > MAX_SNAPSHOT_BYTES) {
    throw new RangeError('O snapshot ultrapassa o tamanho permitido.');
  }
  return snapshot;
}

module.exports = { MAX_SNAPSHOT_BYTES, normalizeSnapshot, slug };
