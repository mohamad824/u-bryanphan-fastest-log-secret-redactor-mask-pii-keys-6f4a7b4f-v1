// Log secret redactor: mask API keys, then emails, then card numbers,
// in exactly the brief's order, leaving every other byte untouched.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const file = readdirSync('/input').find((n) => n.endsWith('.in')) as string;
const text = readFileSync(`/input/${file}`, 'utf8');

const cleaned = text // order matters: keys, then emails, then cards
  .replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]')
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]')
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');

mkdirSync('/output', { recursive: true });
writeFileSync(`/output/${file.slice(0, -3)}.out`, cleaned);
