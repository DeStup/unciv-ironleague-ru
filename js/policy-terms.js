/**
 * Single source of truth for RekMOD policy-branch / ideology names.
 *
 * Both i18n.js (RU→EN term translation) and stats-charts.js (stable chart
 * colors per branch) used to hardcode the same 11 branches twice — drift risk
 * when a branch is renamed in the mod. This module owns the mapping.
 *
 * Keys are the in-game Russian names (as stored in Games.json survivors);
 * values are the English labels used by the archive UI.
 */
(function (global) {
  'use strict';

  const POLICY_BRANCH_MAP = {
    'Традиция': 'Tradition',
    'Вольность': 'Liberty',
    'Воля': 'Liberty',
    'Честь': 'Honor',
    'Благочестие': 'Piety',
    'Набожность': 'Piety',
    'Заступничество': 'Patronage',
    'Меценатство': 'Patronage',
    'Эстетика': 'Aesthetics',
    'Коммерция': 'Commerce',
    'Исследование': 'Exploration',
    'Рационализм': 'Rationalism',
    'Свобода': 'Freedom',
    'Порядок': 'Order',
    'Самодержавие': 'Autocracy',
    'Автократия': 'Autocracy',
  };

  /** English branch names (for EN UI / color lookup). */
  const POLICY_BRANCH_EN = Object.values(POLICY_BRANCH_MAP);

  function normalizeKey(raw) {
    return String(raw || '')
      .trim()
      .toLowerCase()
      .replace(/\s+/g, ' ');
  }

  /** EN label for a Russian policy/ideology name (fallback: the input). */
  function toEnglish(name) {
    if (name == null) return '';
    const raw = String(name).trim();
    if (!raw) return '';
    if (POLICY_BRANCH_MAP[raw]) return POLICY_BRANCH_MAP[raw];
    return raw;
  }

  /**
   * Opening policy for a survivor row.
   * Some older Games.json rows omit first_policy but still list policy_branches
   * in adoption order — when first_policy is present it always matches branches[0].
   */
  function resolveFirstPolicy(row) {
    if (!row || typeof row !== 'object') return '';
    const direct = String(row.first_policy || '').trim();
    if (direct) return direct;
    const branches = Array.isArray(row.policy_branches) ? row.policy_branches : [];
    for (const b of branches) {
      const t = String(b || '').trim();
      if (t) return t;
    }
    return '';
  }

  global.IronLeaguePolicyTerms = {
    MAP: POLICY_BRANCH_MAP,
    EN: POLICY_BRANCH_EN,
    normalizeKey,
    toEnglish,
    resolveFirstPolicy,
  };
})(typeof window !== 'undefined' ? window : globalThis);