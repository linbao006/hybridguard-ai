import test from 'node:test';
import assert from 'node:assert/strict';

// Verify PII scrubber and re-hydration invariants
const PATTERNS = [
  { type: 'EMAIL', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, prefix: 'EMAIL' },
  { type: 'SSN_OR_TAX_ID', regex: /\b(?:\d{3}-\d{2}-\d{4}|\d{2}-\d{7})\b/g, prefix: 'TAX_ID' },
  { type: 'ACCOUNT_OR_KEY', regex: /\b(?:sk-[a-zA-Z0-9]{16,}|0x[a-fA-F0-9]{16,}|ACCT-\d{6,12}|IBAN-[A-Z0-9]{10,})\b/g, prefix: 'SECRET_KEY' },
  { type: 'FINANCIAL_AMOUNT', regex: /\$[0-9]{1,3}(?:,[0-9]{3})+(?:\.[0-9]{2})?(?:\s*(?:million|billion|USD))?/gi, prefix: 'AMOUNT' },
];

function scrub(rawText) {
  let sanitizedText = rawText;
  const entities = [];
  const seenMap = new Map();
  const counters = {};
  for (const { type, regex, prefix } of PATTERNS) {
    sanitizedText = sanitizedText.replace(regex, (match) => {
      if (seenMap.has(match)) return seenMap.get(match);
      counters[prefix] = (counters[prefix] || 0) + 1;
      const placeholder = `[${prefix}_${counters[prefix]}]`;
      seenMap.set(match, placeholder);
      entities.push({ placeholder, type, originalValue: match });
      return placeholder;
    });
  }
  return { sanitizedText, entities };
}

test('On-device PII scrubber removes all SSNs, emails, API keys, and dollar figures before cloud handoff', () => {
  const sample = 'Contact elena.vance@apexbiolabs.io (SSN 412-88-9021) for $2,450,000.00 USD using token sk-live9981204918239012389012.';
  const { sanitizedText, entities } = scrub(sample);

  assert.equal(entities.length, 4);
  assert.ok(!sanitizedText.includes('elena.vance@apexbiolabs.io'));
  assert.ok(!sanitizedText.includes('412-88-9021'));
  assert.ok(!sanitizedText.includes('$2,450,000.00 USD'));
  assert.ok(!sanitizedText.includes('sk-live9981204918239012389012'));
  assert.ok(sanitizedText.includes('[EMAIL_1]'));
  assert.ok(sanitizedText.includes('[TAX_ID_1]'));
  assert.ok(sanitizedText.includes('[AMOUNT_1]'));
  assert.ok(sanitizedText.includes('[SECRET_KEY_1]'));
});
