#!/usr/bin/env node
/**
 * model-logger.js — Claude Model Usage Logger
 * Part of Module 01 Exercise: Understanding AI Models
 *
 * Usage:
 *   node model-logger.js log --model sonnet --task "write lockCollateral()" --quality 5
 *   node model-logger.js summary
 *   node model-logger.js stats
 */

const fs = require('fs');
const path = require('path');

const LOG_DIR  = path.join(process.cwd(), '.claude');
const LOG_FILE = path.join(LOG_DIR, 'session-log.jsonl');

const COST_TIER = { opus: 4, sonnet: 2, haiku: 1 };
const MODEL_MAP  = {
  opus:    'claude-opus-4',
  sonnet:  'claude-sonnet-4',
  haiku:   'claude-haiku-4-5',
  'claude-opus-4':    'claude-opus-4',
  'claude-sonnet-4':  'claude-sonnet-4',
  'claude-haiku-4-5': 'claude-haiku-4-5',
};

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    if (argv[i].startsWith('--')) {
      args[argv[i].slice(2)] = argv[i + 1];
      i++;
    }
  }
  return args;
}

function readLog() {
  if (!fs.existsSync(LOG_FILE)) return [];
  return fs.readFileSync(LOG_FILE, 'utf8')
    .split('\n')
    .filter(Boolean)
    .map(line => JSON.parse(line));
}

function log(args) {
  const model = args.model || 'sonnet';
  const modelFull = MODEL_MAP[model] || model;
  const modelShort = model.includes('opus') ? 'opus' : model.includes('haiku') ? 'haiku' : 'sonnet';

  const entry = {
    ts:        new Date().toISOString(),
    model:     modelFull,
    task:      args.task || '(no description)',
    quality:   parseInt(args.quality || '0') || 0,
    cost_tier: COST_TIER[modelShort] || 2,
    project:   args.project || path.basename(process.cwd()),
  };

  fs.mkdirSync(LOG_DIR, { recursive: true });
  fs.appendFileSync(LOG_FILE, JSON.stringify(entry) + '\n');
  console.log('\n✅ Session logged:');
  console.log(`   Model:   ${entry.model}`);
  console.log(`   Task:    ${entry.task}`);
  console.log(`   Quality: ${'★'.repeat(entry.quality)}${'☆'.repeat(5 - entry.quality)} (${entry.quality}/5)`);
  console.log(`   Cost:    ${'$'.repeat(entry.cost_tier)}`);
  console.log(`   File:    ${LOG_FILE}\n`);
}

function summary() {
  const entries = readLog();
  if (entries.length === 0) {
    console.log('No sessions logged yet. Use: node model-logger.js log --model sonnet --task "..." --quality 5');
    return;
  }

  const counts = {};
  const qualities = {};
  entries.forEach(e => {
    const m = e.model.includes('opus') ? 'opus' : e.model.includes('haiku') ? 'haiku' : 'sonnet';
    counts[m] = (counts[m] || 0) + 1;
    qualities[m] = (qualities[m] || []);
    if (e.quality) qualities[m].push(e.quality);
  });

  console.log('\n📊 Model Usage Summary');
  console.log('='.repeat(40));
  const total = entries.length;
  Object.entries(counts).sort((a, b) => b[1] - a[1]).forEach(([model, count]) => {
    const pct = Math.round(count / total * 100);
    const avgQ = qualities[model].length
      ? (qualities[model].reduce((a, b) => a + b, 0) / qualities[model].length).toFixed(1)
      : 'N/A';
    console.log(`  ${model.padEnd(8)} ${String(count).padStart(3)} sessions  (${String(pct).padStart(3)}%)  avg quality: ${avgQ}/5`);
  });
  console.log(`${'='.repeat(40)}`);
  console.log(`  Total: ${total} sessions\n`);

  const sonnetPct = Math.round((counts.sonnet || 0) / total * 100);
  if (sonnetPct >= 80) {
    console.log('✅ Good model distribution! Sonnet is primary as recommended.\n');
  } else {
    console.log(`⚠  Sonnet usage ${sonnetPct}% < 80% target. Review which Opus tasks could use Sonnet.\n`);
  }
}

function stats() {
  const entries = readLog();
  if (entries.length === 0) { console.log('No sessions logged yet.'); return; }

  console.log('\n📋 All Sessions');
  console.log('='.repeat(80));
  entries.slice(-20).forEach(e => {
    const m = e.model.split('-')[1] || e.model;
    const q = e.quality ? '★'.repeat(e.quality) : '?';
    const date = e.ts.slice(0, 10);
    console.log(`  [${date}] ${m.padEnd(7)} Q:${q.padEnd(5)} ${e.task.slice(0, 50)}`);
  });
  console.log('='.repeat(80));
  if (entries.length > 20) console.log(`  (showing last 20 of ${entries.length} entries)\n`);
}

// ── Main ──
const cmd = process.argv[2];
const args = parseArgs(process.argv.slice(3));

switch (cmd) {
  case 'log':     log(args); break;
  case 'summary': summary(); break;
  case 'stats':   stats(); break;
  default:
    console.log('Usage:');
    console.log('  node model-logger.js log --model [sonnet|opus|haiku] --task "description" --quality [1-5]');
    console.log('  node model-logger.js summary   # show model usage distribution');
    console.log('  node model-logger.js stats     # show all recent sessions');
}
