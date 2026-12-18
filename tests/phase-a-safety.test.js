const fs = require('fs');
const vm = require('vm');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const js = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let store = {};
let failWrites = false;
const app = { innerHTML: '' };
const list = { innerHTML: '' };
const quietConsole = { ...console, error() {}, warn() {} };
const context = {
  console: quietConsole,
  Date,
  Math,
  JSON,
  Promise,
  setTimeout: () => 1,
  clearTimeout: () => {},
  setInterval: () => 1,
  localStorage: {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { if (failWrites) throw new Error('quota'); store[k] = String(v); }
  },
  document: {
    documentElement: { style: { setProperty() {} }, removeAttribute() {}, setAttribute() {} },
    hidden: false,
    addEventListener() {},
    getElementById(id) { return id === 'app' ? app : id === 'lst' ? list : null; },
    createElement() { return { style: {}, remove() {}, set textContent(v) {} }; },
    body: { appendChild() {} }
  },
  window: { addEventListener() {}, Capacitor: null },
  navigator: {},
  history: { pushState() {}, go() {} },
  location: { href: '' },
  Response,
  URL,
  TextEncoder,
};
vm.createContext(context);
vm.runInContext(js, context);
context.toast = function () {};

// Test migration is idempotent and preserves existing person/group/entry identifiers.
store = { hk2: JSON.stringify({ people:[{id:'p1',name:'Customer',kind:'cust',gid:'g1'}], groups:[{id:'g1',name:'Group'}], entries:[{id:'e1',pid:'p1',t:'gave',amt:50,d:'2026-01-01'}], pin:null, lang:'bn', hide:false }) };
context.load();
if (context.S.groupMembers.length !== 1) throw new Error('Expected one migrated membership');
if (context.S.people[0].id !== 'p1' || context.S.groups[0].id !== 'g1' || context.S.entries[0].id !== 'e1') throw new Error('Legacy IDs were not preserved');
context.migrateLocalState();
if (context.S.groupMembers.length !== 1) throw new Error('Migration is not idempotent');
if (context.S.hide !== false) throw new Error('Saved hide preference was overwritten');

// Test failed migration persistence rolls in-memory state back.
store = { hk2: JSON.stringify({ people:[{id:'p2',name:'Customer 2',kind:'cust',gid:'g2'}], groups:[{id:'g2',name:'Group 2'}], entries:[] }) };
failWrites = true;
context.S = JSON.parse(store.hk2);
const before = JSON.stringify(context.S);
let failed = false;
try { context.migrateLocalState(); } catch (_) { failed = true; }
if (!failed || JSON.stringify(context.S) !== before) throw new Error('Failed migration did not roll back in-memory state');
failWrites = false;

// Test deletion refuses to erase a customer with transaction history.
context.S = { lang:'bn', people:[{id:'p3',name:'History customer',kind:'cust'}], groups:[], entries:[{id:'e3',pid:'p3',t:'gave',amt:10}], groupMembers:[], ledgerEntries:[], groupNotes:[] };
context.armed = 'p3';
context.delP('p3');
if (!context.S.people.some(p => p.id === 'p3') || !context.S.entries.some(e => e.id === 'e3')) throw new Error('Customer history was deleted');
console.log('PHASE_A_LOGIC_TESTS_OK');
