import assert from 'node:assert/strict';
import { after, afterEach, test, mock } from 'node:test';
import { Window } from 'happy-dom';
import { mockStates, mockConfig, integrationStates, integrationConfig } from '../preview/fixtures.mjs';

const browser = new Window({ url: 'http://card.test/' });
for (const key of ['window', 'document', 'HTMLElement', 'Element', 'ShadowRoot', 'Document', 'CSSStyleSheet', 'customElements', 'Event', 'CustomEvent', 'MutationObserver', 'Node', 'HTMLInputElement', 'HTMLSelectElement']) Object.defineProperty(globalThis, key, { configurable: true, value: key === 'window' ? browser : browser[key] });
await import('../dist/nibe-dashboard.js');
const root = card => card.shadowRoot;
const query = (card, selector) => root(card).querySelector(selector);
const text = card => root(card).textContent.replace(/\s+/g, ' ');
const state = (value, attributes = {}) => ({ state: String(value), attributes });
async function settle(card) { await card.updateComplete; await Promise.resolve(); await card.updateComplete; }
async function fixture({ config = {}, states = {}, service, online = true } = {}) {
  const calls = [];
  const card = document.createElement('nibe-dashboard');
  card.setConfig({ ...structuredClone(mockConfig), ...config });
  card.hass = { connected: online, states: { ...mockStates(), ...states }, async callService(domain, action, data) { calls.push({ domain, action, data }); return service?.(domain, action, data); } };
  document.body.append(card);
  await settle(card);
  return { card, calls };
}
async function change(card, patch) { card.hass = { ...card.hass, states: { ...card.hass.states, ...patch } }; await settle(card); }
async function nav(card, page) { query(card, `[data-nav="${page}"]`).click(); await settle(card); }
const launchers = { water: '[data-metric="hot_water"] button', details: '[data-metric="circuit_power"] button', settings: '[data-page="settings"]' };
async function page(card, page) { query(card, launchers[page]).click(); await settle(card); }
const chip = card => query(card, 'header .family-chip');
const steps = (card, where = '') => { const found = [...root(card).querySelectorAll(`${where} [data-step]`)]; assert.ok(found.length); return found; };
afterEach(() => { for (const child of [...document.body.children]) child.remove(); delete window.loadCardHelpers; mock.timers.reset(); });
after(async () => { await browser.happyDOM.abort(); browser.close(); });

test('registers HACS picker metadata and supports standard HA layout APIs', async () => {
  const { card } = await fixture();
  assert.ok(window.customCards.some(c => c.type === 'nibe-dashboard'));
  assert.equal(card.getGridOptions().rows, 'auto');
  assert.equal(card.getCardSize(), 8);
  assert.equal(customElements.get('nibe-dashboard').getStubConfig().type, 'custom:nibe-dashboard');
});

test('integration mappings use native comfort controls, not legacy helpers', async () => {
  const { card, calls } = await fixture({ config: { ...integrationConfig, rooms: undefined }, states: integrationStates() });
  assert.match(text(card), /Monitor only/);
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  assert.deepEqual(calls, [{ domain: 'number', action: 'set_value', data: { entity_id: 'number.comfort', value: 23 } }]);
  await change(card, { 'number.comfort': state(23, { min: 18, max: 30, step: .5, nibe_autopilot_control: 'comfort_target' }) });
  assert.equal(query(card, '[data-action="autopilot"]'), null);
  assert.equal(calls.length, 1);
});
test('selected integration supplies only its configured rooms unless explicitly overridden', async () => {
  const { card, calls } = await fixture({ config: { ...integrationConfig, rooms: undefined }, states: integrationStates('active') });
  await nav(card, 'rooms');
  assert.equal(root(card).querySelectorAll('[data-room]').length, 2);
  query(card, '[data-room="climate.bedroom"] [data-step="up"]').click(); await settle(card);
  assert.equal(calls[0].data.entity_id, 'climate.bedroom');
  card.setConfig({ ...integrationConfig, rooms: [] }); await settle(card);
  assert.equal(root(card).querySelectorAll('[data-room]').length, 0);
});
test('unavailable or unmarked backend never falls back to legacy comfort helpers', async () => {
  for (const backend of [state('unavailable'), state('active')]) {
    const { card, calls } = await fixture({ config: integrationConfig, states: { ...integrationStates(), 'sensor.controller_status': backend } });
    assert.match(text(card), /Controller unavailable/);
    assert.equal(query(card, '.adjust-target [data-step="up"]'), null);
    assert.equal(query(card, '[data-action="autopilot"]'), null);
    assert.equal(calls.length, 0);
    card.remove();
  }
});
test('native controls require both the controller binding and correct role marker', async () => {
  const { card, calls } = await fixture({ config: { ...integrationConfig, entities: { target: 'number.heat_offset_s1_47011' } }, states: { ...integrationStates(), 'number.heat_offset_s1_47011': state(0, { min: -10, max: 10, step: 1 }) } });
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
  query(card, '.adjust-target [data-step="up"]').click();
  card.adjust('target', 1);
  card.setConfig(integrationConfig);
  await change(card, { 'number.comfort': state(22.5, { min: 18, max: 30, step: .5, nibe_autopilot_control: 'heater_cap' }) });
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
  assert.equal(calls.length, 0);
});
test('blocked controller is visible and does not misreport stopped YAML as a failure', async () => {
  const states = integrationStates('blocked');
  states['automation.heat_controller'].state = 'off';
  const { card, calls } = await fixture({ config: integrationConfig, states });
  assert.match(text(card), /Controller blocked/);
  assert.match(text(card), /Legacy writer active or unavailable/);
  assert.doesNotMatch(text(card), /Controller needs attention/);
  assert.equal(calls.length, 0);
});
test('native controls also honor read-only mode', async () => {
  const { card, calls } = await fixture({ config: { ...integrationConfig, read_only: true }, states: integrationStates() });
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
  card.adjust('target', 1);
  assert.equal(query(card, '[data-action="autopilot"]'), null);
  assert.equal(calls.length, 0);
});
test('native editor offers only controller-bound comfort numbers, not raw registers', async () => {
  const editor = await customElements.get('nibe-dashboard').getConfigElement();
  editor.hass = { states: integrationStates() };
  editor.setConfig(integrationConfig);
  document.body.append(editor); await settle(editor);
  const choices = [...query(editor, '[data-role="target"]').options].map(o => o.value);
  assert.deepEqual(choices, ['', 'number.comfort']);
  assert.equal(query(editor, '[data-controller]').value, 'sensor.controller_status');
});
test('daily view is compact and only opening pages never writes', async () => {
  const { card, calls } = await fixture();
  assert.match(text(card), /22\.3/);
  assert.match(text(card), /0\.86\s*kW/);
  assert.doesNotMatch(query(card, 'main').textContent, /Degree minutes|Condenser|COP/);
  await page(card, 'water'); await nav(card, 'rooms'); await nav(card, 'details'); await page(card, 'settings');
  assert.equal(calls.length, 0);
});
test('rejects raw pump register targets and invalid config', () => {
  const card = document.createElement('nibe-dashboard');
  for (const config of [
    { entities: { target: 'number.heat_offset_s1_47011' } },
    { entities: { autopilot: 'switch.periodic_hw_47050' } },
    { entities: { invalid: 'sensor.foo' } }, { rooms: [{ entity: 'switch.room' }] },
    { rooms: [{ entity: 'climate.room' }, { entity: 'climate.room' }] },
    { history_hours: 0 }, { history_hours: 2.5 }, { history_hours: 1000 },
    { watch_automations: ['switch.test'] }, { read_only: 'false' }, { entities: [] },
  ]) assert.throws(() => card.setConfig({ type: 'custom:nibe-dashboard', ...config }));
});
test('null mappings hide controls without silently restoring defaults', async () => {
  const { card } = await fixture({ config: { entities: { target: null, autopilot: null, outdoor: null } } });
  assert.equal(query(card, '.adjust-target [data-step="up"]'), null);
  assert.equal(query(card, '[data-action="autopilot"]'), null);
  assert.doesNotMatch(text(card), /Outside/);
});
test('target increment writes only its helper and waits for entity acknowledgement', async () => {
  const { card, calls } = await fixture();
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  assert.deepEqual(calls, [{ domain: 'input_number', action: 'set_value', data: { entity_id: 'input_number.indoor_target_temperature', value: 23 } }]);
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
  assert.match(text(card), /Waiting for the entity/);
  query(card, '.adjust-target [data-step="up"]').click(); assert.equal(calls.length, 1);
  await change(card, { 'sensor.unrelated': state(4) });
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
  await change(card, { 'input_number.indoor_target_temperature': state(23, { min: 18, max: 30, step: .5 }) });
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, false);
  assert.match(text(card), /Setting updated in Home Assistant/);
});
test('state arriving before service response does not prematurely confirm', async () => {
  let resolve;
  const { card } = await fixture({ service: () => new Promise(r => { resolve = r; }) });
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  await change(card, { 'input_number.indoor_target_temperature': state(23, { min: 18, max: 30, step: .5 }) });
  assert.match(text(card), /Sending setting/);
  resolve(); await settle(card);
  assert.match(text(card), /Setting updated in Home Assistant/);
});
test('autopilot is status-only and the card cannot disable it', async () => {
  const { card, calls } = await fixture();
  assert.equal(query(card, '[data-action="autopilot"]'), null);
  assert.deepEqual(calls, []);
});
test('heater allowance and trim use separate input_number helpers', async () => {
  const { card, calls } = await fixture();
  await page(card, 'settings');
  query(card, '.adjust-heater_cap [data-step="down"]').click(); await settle(card);
  assert.deepEqual(calls[0], { domain: 'input_number', action: 'set_value', data: { entity_id: 'input_number.nibe_max_add_heat_kw', value: 2.5 } });
  await change(card, { 'input_number.nibe_max_add_heat_kw': state(2.5, { min: 0, max: 6, step: .5 }) });
  query(card, '.adjust-bias [data-step="down"]').click(); await settle(card);
  assert.equal(calls[1].data.entity_id, 'input_number.nibe_heat_bias');
  assert.equal(calls[1].data.value, -.5);
});
test('bounds clamp the final step and disable at both endpoints', async () => {
  const { card, calls } = await fixture({ states: { 'input_number.indoor_target_temperature': state(29.8, { min: 18, max: 30, step: .5 }) } });
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  assert.equal(calls[0].data.value, 30);
  await change(card, { 'input_number.indoor_target_temperature': state(30, { min: 18, max: 30, step: .5 }) });
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
  await change(card, { 'input_number.indoor_target_temperature': state(18, { min: 18, max: 30, step: .5 }) });
  assert.equal(query(card, '.adjust-target [data-step="down"]').disabled, true);
});
test('malformed bounds and unavailable numeric values disable writes', async () => {
  for (const entity of [state('unavailable'), state('unknown'), state(''), state('NaN'), state('Infinity'), state(22, { min: 18, max: 30 }), state(22, { min: null, max: 30, step: .5 }), state(22, { min: 18, max: 30, step: 0 }), state(35, { min: 18, max: 30, step: .5 })]) {
    const { card, calls } = await fixture({ states: { 'input_number.indoor_target_temperature': entity } });
    assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
    query(card, '.adjust-target [data-step="up"]').click(); assert.equal(calls.length, 0);
    card.remove();
  }
});
test('unavailable sensor readings do not become zero', async () => {
  const { card } = await fixture({ states: { 'sensor.home_temperature_average': state('unavailable'), 'sensor.nibe_circuit_input_power_kw': state('unknown') } });
  assert.match(query(card, '.comfort .family-main-reading').textContent, /Unavailable/);
  assert.match(query(card, launchers.details).textContent, /Unavailable/);
  assert.doesNotMatch(query(card, launchers.details).textContent, /0 kW/);
});
test('offline and read-only modes disable every command without hiding telemetry', async () => {
  for (const options of [{ online: false }, { config: { read_only: true } }]) {
    const { card, calls } = await fixture(options);
    assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, true);
    assert.equal(query(card, '[data-action="autopilot"]'), null);
    await nav(card, 'rooms');
    assert.ok(steps(card, 'dialog [data-room]').every(b => b.disabled));
    await page(card, 'settings');
    assert.ok(steps(card, 'dialog').every(b => b.disabled));
    assert.equal(calls.length, 0); card.remove();
  }
});
test('connection.connected=false is also treated as offline', async () => {
  const { card } = await fixture();
  card.hass = { ...card.hass, connection: { connected: false } }; await settle(card);
  assert.equal(query(card, '[data-action="autopilot"]'), null);
  const notice = [...root(card).querySelectorAll('.family-notice')].find(e => /Home Assistant is disconnected/.test(e.textContent));
  assert.equal(notice.dataset.tone, 'warning');
  assert.match(notice.querySelector('.family-notice-message').textContent, /^Readings may be out of date, and controls are paused\.$/);
});
test('alarm 181 remains prominent on every page and no reset is sent', async () => {
  const { card, calls } = await fixture({ states: { 'sensor.alarm_45001': state(181) } });
  for (const value of ['home', 'rooms', 'details', 'history']) {
    if (value !== 'home') await nav(card, value);
    assert.match(query(card, '[role="alert"]').textContent, /Periodic hot-water boost failed/);
    assert.match(query(card, '[role="alert"]').textContent, /not been confirmed/);
  }
  assert.equal(calls.length, 0);
});
test('zero alarm does not claim a completed periodic cycle', async () => {
  const { card } = await fixture(); await page(card, 'water');
  assert.match(text(card), /no active alarm does not confirm success/);
  assert.doesNotMatch(text(card), /Hygiene complete|Disinfection successful/);
});
test('unknown alarms, periodic boost off and stopped controllers warn', async () => {
  const { card } = await fixture({ states: { 'sensor.alarm_45001': state('unavailable'), 'switch.periodic_hw_47050': state('off'), 'automation.heat_controller': state('off') } });
  assert.match(text(card), /Alarm status unavailable/);
  assert.match(text(card), /Periodic hot-water boost is disabled/);
  assert.match(text(card), /Controller needs attention/);
});
test('priority supports HEAT, HEATING and DHW without mistaking standby for active heating', async () => {
  const { card } = await fixture();
  for (const [raw, label] of [['HEAT', 'Heating your home'], ['HEATING', 'Heating your home'], ['HOT WATER', 'Heating hot water'], ['OFF', 'On standby'], ['unknown', 'Priority unavailable']]) {
    await change(card, { 'sensor.prio_43086': state(raw) });
    assert.equal(chip(card).textContent.trim(), label);
  }
});
test('room adjustments preserve individual targets and never switch mode', async () => {
  const { card, calls } = await fixture(); await nav(card, 'rooms');
  query(card, '[data-room="climate.bedroom"] [data-step="up"]').click(); await settle(card);
  assert.deepEqual(calls, [{ domain: 'climate', action: 'set_temperature', data: { entity_id: 'climate.bedroom', temperature: 21.5 } }]);
  assert.match(text(card), /relay demand, not confirmed valve position/);
});
test('off, unsupported and incomplete thermostats cannot be adjusted', async () => {
  for (const entity of [state('off', { min_temp: 10, max_temp: 30, target_temp_step: .5, temperature: 21, supported_features: 1 }), state('heat', { min_temp: 10, max_temp: 30, temperature: 21, supported_features: 1 }), state('heat', { min_temp: 10, max_temp: 30, target_temp_step: .5, temperature: 21, supported_features: 0 })]) {
    const { card } = await fixture({ states: { 'climate.bedroom': entity } }); await nav(card, 'rooms');
    assert.equal(query(card, '[data-room="climate.bedroom"] [data-step="up"]').disabled, true); card.remove();
  }
});
test('service failures are visible and release pending controls', async () => {
  const { card } = await fixture({ service: async () => { throw new Error('Permission denied'); } });
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  assert.match(text(card), /Setting failed: Permission denied/);
  assert.equal(query(card, '.adjust-target [data-step="up"]').disabled, false);
});
test('unacknowledged writes time out without retrying', async () => {
  mock.timers.enable({ apis: ['setTimeout'] });
  const { card, calls } = await fixture();
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  mock.timers.tick(15001); await settle(card);
  assert.match(text(card), /No confirmation received/);
  assert.equal(calls.length, 1);
});
test('config changes invalidate pending response callbacks', async () => {
  let resolve;
  const { card } = await fixture({ service: () => new Promise(r => { resolve = r; }) });
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  card.setConfig({ ...mockConfig, title: 'Reconfigured' }); await settle(card);
  resolve(); await settle(card);
  assert.doesNotMatch(text(card), /Request accepted|Sending setting|Setting updated/);
});
test('details are read-only, preserve units and do not invent COP', async () => {
  const { card } = await fixture(); await nav(card, 'details');
  const rows = [...root(card).querySelectorAll('.family-fact')];
  assert.equal(rows.find(r => r.textContent.includes('Controller heater permission')).tagName, 'DIV');
  assert.equal(rows.find(r => r.textContent.includes('Operating mode')).tagName, 'DIV');
  assert.match(text(card), /Produced heat and COP are not inferred/);
  const input = rows.find(r => r.textContent.includes('Whole heat-pump circuit input'));
  assert.equal(input.querySelector('.family-fact-value').textContent, '0.86\u00a0kW');
  assert.equal(input.getAttribute('aria-label'), 'Whole heat-pump circuit input: 0.86 kW. Open history');
  assert.equal(query(card, launchers.details).querySelector('.family-device-value').textContent, '0.86kW');
});
test('sensor history uses native more-info and register rows cannot emit it', async () => {
  const { card } = await fixture(); await nav(card, 'details');
  const events = []; card.addEventListener('hass-more-info', e => events.push(e.detail.entityId));
  const rows = [...root(card).querySelectorAll('.family-fact')];
  rows.find(r => r.textContent.includes('Compressor input')).click();
  assert.deepEqual(events, ['sensor.compr_in_power_43141']);
  rows.find(r => r.textContent.includes('Controller heater permission')).click();
  assert.equal(events.length, 1);
});
test('native history loads only on demand and propagates fresh hass', async () => {
  const configs = [];
  window.loadCardHelpers = async () => ({ createCardElement(config) { configs.push(config); return document.createElement('history-test'); } });
  const { card } = await fixture(); assert.equal(configs.length, 0);
  await nav(card, 'history'); await settle(card);
  assert.equal(configs.length, 3);
  assert.ok(configs.every(c => c.type === 'history-graph' && c.hours_to_show === 24));
  assert.ok(configs.flatMap(c => c.entities).every(e => e.entity.startsWith('sensor.')));
  await change(card, { 'sensor.prio_43086': state('OFF') });
  assert.equal(query(card, 'history-test').hass, card.hass);
  query(card, 'dialog [title="Close"]').click(); await settle(card); await nav(card, 'history'); assert.equal(configs.length, 3);
});
test('history loader rejects gracefully and does not retry in a render loop', async () => {
  let attempts = 0;
  window.loadCardHelpers = async () => { attempts++; throw new Error('History not ready'); };
  const { card } = await fixture(); await nav(card, 'history'); await settle(card);
  assert.match(text(card), /History not ready/);
  await change(card, { 'sensor.unrelated': state('on') }); assert.equal(attempts, 1);
});
test('disconnected cards discard pending history creation', async () => {
  let resolve, creations = 0;
  window.loadCardHelpers = () => new Promise(r => { resolve = r; });
  const { card } = await fixture(); await nav(card, 'history'); card.remove();
  resolve({ createCardElement() { creations++; return document.createElement('div'); } }); await settle(card);
  assert.equal(creations, 0);
});
test('visual editor preserves unavailable mappings and emits config changes', async () => {
  const editor = await customElements.get('nibe-dashboard').getConfigElement();
  editor.setConfig({ ...mockConfig, entities: { target: 'input_number.renamed_target' } });
  editor.hass = { states: mockStates() }; document.body.append(editor); await settle(editor);
  const select = query(editor, 'select[aria-label="House comfort target"]');
  assert.equal(select.value, 'input_number.renamed_target');
  let emitted; editor.addEventListener('config-changed', e => { emitted = e.detail.config; });
  select.value = ''; select.dispatchEvent(new Event('change')); await settle(editor);
  assert.equal(emitted.entities.target, null);
  assert.deepEqual(emitted.rooms, mockConfig.rooms);
});
test('unsafe text is rendered as text, not markup', async () => {
  const { card } = await fixture({ config: { title: '<img src=x onerror=alert(1)>' } });
  assert.equal(query(card, 'h1').textContent.trim(), '<img src=x onerror=alert(1)>');
  assert.equal(query(card, 'img'), null);
});
test('editor keeps read-only mode and duplicate room selections consistent', async () => {
  const editor = await customElements.get('nibe-dashboard').getConfigElement();
  editor.setConfig({ ...mockConfig, read_only: true }); editor.hass = { states: mockStates() };
  document.body.append(editor); await settle(editor);
  assert.equal(query(editor, 'select[aria-label="Control access"]').value, 'true');
  const room = query(editor, 'select[aria-label="Room 1 thermostat"]');
  assert.equal(room.value, 'climate.living_room');
  room.value = 'climate.bedroom'; room.dispatchEvent(new Event('change')); await settle(editor);
  assert.equal(room.value, 'climate.living_room');
});


test('shared navigation remains descriptive and never sends equipment commands', async () => {
  const {card,calls}=await fixture();
  assert.equal(query(card,'[data-nav="home"]'),null);
  assert.equal(card.shadowRoot.querySelectorAll('[data-nav]').length,3);
  assert.equal(query(card,'[data-nav="history"] ha-icon').icon,'mdi:history');
  assert.equal(query(card,'[data-nav="details"] ha-icon').icon,'mdi:information-outline');
  for(const page of ['rooms','history','details']) await nav(card,page);
  assert.equal(calls.length,0);
});

test('shared modal keeps the overview intact and X/Escape return to its opener', async () => {
  const { card, calls } = await fixture();
  const hero = query(card, '.comfort');
  const opener = query(card, '[data-page="settings"]');
  opener.focus(); opener.click(); await settle(card);
  const dialog = query(card, 'dialog');
  assert.equal(dialog.open, true);
  assert.equal(dialog.getAttribute('aria-label'), 'Settings');
  assert.equal(query(card, '.comfort'), hero);
  assert.equal(query(card, 'dialog [aria-label="Back"]'), null);
  query(card, 'dialog [aria-label="Close Settings"]').click(); await settle(card);
  assert.equal(query(card, 'dialog'), null);
  assert.equal(root(card).activeElement, opener);
  await nav(card, 'details');
  assert.equal(query(card, 'dialog').classList.contains('long'), false);
  query(card, 'dialog').dispatchEvent(new Event('cancel', { cancelable: true }));
  await settle(card);
  assert.equal(query(card, 'dialog'), null);
  assert.equal(query(card, '.comfort'), hero);
  assert.deepEqual(calls, []);
});

test('hot-water history is a child route with one dialog and Back preserves its parent', async () => {
  window.loadCardHelpers = async () => ({ createCardElement: () => document.createElement('div') });
  const { card, calls } = await fixture();
  await page(card, 'water');
  const dialog = query(card, 'dialog');
  [...dialog.querySelectorAll('button')].find(b => b.textContent.includes('View history')).click();
  await settle(card);
  assert.equal(query(card, 'dialog'), dialog);
  assert.equal(dialog.getAttribute('aria-label'), 'History');
  assert.equal(dialog.classList.contains('long'), true);
  query(card, 'dialog [aria-label="Back"]').click(); await settle(card);
  assert.equal(dialog.getAttribute('aria-label'), 'Hot water');
  assert.equal(query(card, 'dialog [aria-label="Back"]'), null);
  query(card, 'dialog [aria-label="Close Hot water"]').click(); await settle(card);
  assert.equal(query(card, 'dialog'), null);
  assert.deepEqual(calls, []);
});

test('native sensor handoff closes the shared top layer before emitting HA more-info', async () => {
  const { card } = await fixture();
  await nav(card, 'details');
  let opened;
  card.addEventListener('hass-more-info', event => {
    assert.equal(query(card, 'dialog').open, false);
    opened = event.detail.entityId;
  });
  query(card, 'dialog button.family-fact').click(); await settle(card);
  assert.ok(opened?.startsWith('sensor.'));
  assert.equal(query(card, 'dialog'), null);
});

test('one canonical settings launcher and modal-aware metrics send no navigation commands', async () => {
  const {card,calls}=await fixture();
  assert.equal(root(card).querySelectorAll('[aria-label="Settings"]').length,1);
  assert.equal(query(card,'[aria-label="Settings"] ha-icon').getAttribute('icon'),'mdi:cog-outline');
  const metric=query(card,launchers.water);
  assert.equal(metric.getAttribute('aria-haspopup'),'dialog');
  assert.equal(metric.hasAttribute('aria-expanded'),false);
  metric.click();await settle(card);
  assert.equal(metric.hasAttribute('aria-expanded'),false);
  assert.equal(query(card,'dialog').getAttribute('aria-label'),'Hot water');
  query(card,'dialog [title="Close"]').click();await settle(card);
  assert.equal(root(card).activeElement,metric);
  assert.equal(metric.hasAttribute('aria-expanded'),false);
  assert.deepEqual(calls,[]);
});
test('unmapped controller settings explain the empty state without an empty control tile',async()=>{
  const{card,calls}=await fixture({config:integrationConfig,states:{...integrationStates(),'sensor.controller_status':state('unavailable')}});
  await page(card,'settings');
  assert.equal(query(card,'dialog .family-stepper'),null);
  assert.equal(query(card,'dialog .family-group'),null);
  assert.match(query(card,'dialog').textContent,/Comfort controls are not configured/);
  assert.equal(query(card,'dialog [title="Close"]').disabled,false);
  assert.deepEqual(calls,[]);
});


test('Rooms opens a shared modal without replacing the overview or its controls', async () => {
  const {card,calls}=await fixture();
  const main=query(card,'main');
  const content=main.innerHTML;
  const opener=query(card,'[data-nav="rooms"]');
  assert.equal(opener.getAttribute('aria-haspopup'),'dialog');
  opener.click();await settle(card);
  const dialog=query(card,'dialog');
  assert.equal(dialog.getAttribute('aria-label'),'Rooms');
  assert.ok(dialog.querySelector('[data-room]'));
  assert.equal(query(card,'main'),main);
  assert.equal(main.innerHTML,content);
  assert.equal(main.querySelector('[data-room]'),null);
  query(card,'dialog [title="Close"]').click();await settle(card);
  assert.equal(query(card,'dialog'),null);
  assert.equal(root(card).activeElement,opener);
  opener.click();await settle(card);
  query(card,'dialog').dispatchEvent(new Event('cancel',{cancelable:true}));await settle(card);
  assert.equal(query(card,'dialog'),null);
  assert.equal(root(card).activeElement,opener);
  assert.equal(calls.length,0);
});

test('alarms and controller warnings use shared notices with tone, title and severity icon', async () => {
  const { card } = await fixture({ states: { 'sensor.alarm_45001': state(181), 'switch.periodic_hw_47050': state('off') } });
  const alarm = query(card, '.family-notice[data-tone="error"]');
  assert.equal(alarm.getAttribute('role'), 'alert');
  assert.equal(alarm.querySelector('.family-notice-title').textContent, 'Periodic hot-water boost failed');
  assert.ok(alarm.querySelector('.family-notice-icon'));
  const periodic = query(card, '.family-notice[data-tone="warning"]');
  assert.equal(periodic.getAttribute('role'), 'status');
  assert.match(periodic.textContent, /Periodic hot-water boost is disabled/);
  assert.equal(query(card, '.notice'), null);
});
test('history separates loading, not-configured and failed states with one shared retry', async () => {
  let attempts = 0;
  window.loadCardHelpers = async () => { attempts++; throw new Error('History not ready'); };
  const { card } = await fixture(); await nav(card, 'history'); await settle(card);
  const failed = query(card, 'dialog .family-notice[data-tone="error"]');
  assert.match(failed.textContent, /History not ready/);
  assert.equal(query(card, '.text-button'), null);
  window.loadCardHelpers = () => new Promise(() => {});
  failed.querySelector('button.family-action').click(); await settle(card);
  assert.equal(attempts, 1);
  assert.match(query(card, 'dialog .family-async-state[role="status"]').textContent, /Loading history/);
  card.remove();
  const empty = Object.fromEntries(['indoor', 'hot_water', 'tank_top', 'circuit_power', 'compressor_power', 'heater_power', 'frequency'].map(role => [role, null]));
  window.loadCardHelpers = async () => ({ createCardElement: () => document.createElement('history-test') });
  const other = await fixture({ config: { entities: empty } }); await nav(other.card, 'history'); await settle(other.card);
  assert.match(query(other.card, 'dialog .family-async-state[role="status"]').textContent, /No configured history entities/);
  assert.equal(query(other.card, 'dialog [role="alert"]'), null);
  assert.equal(query(other.card, 'dialog .family-notice button'), null);
  other.card.setConfig({ ...structuredClone(mockConfig), entities: { ...empty, indoor: 'sensor.late_indoor' } }); await settle(other.card);
  await nav(other.card, 'history'); await settle(other.card);
  assert.match(query(other.card, 'dialog .family-async-state[role="status"]').textContent, /No configured history entities/);
  await change(other.card, { 'sensor.late_indoor': state(21) });
  assert.equal(root(other.card).querySelectorAll('dialog history-test').length, 1);
  assert.equal(query(other.card, 'dialog .family-async-state'), null);
});
test('details keep technical sections closed until asked, and close them again with the page', async () => {
  const { card } = await fixture(); await nav(card, 'details');
  assert.match(query(card, 'dialog .family-hint').textContent, /This page is read only/);
  const toggles = () => [...root(card).querySelectorAll('dialog .family-disclosure-toggle')];
  const heating = () => toggles().find(button => button.textContent.includes('Heating circuit & source'));
  assert.equal(toggles().length, 2);
  for (const button of toggles()) {
    assert.equal(button.getAttribute('aria-expanded'), 'false');
    assert.ok(button.querySelector('.family-row-disc ha-icon'));
    assert.equal(button.lastElementChild.icon, 'mdi:chevron-down');
  }
  assert.doesNotMatch(query(card, 'dialog').textContent, /Degree minutes|Brine in|Hot gas|Compressor governor/);
  heating().click(); await settle(card);
  assert.equal(heating().getAttribute('aria-expanded'), 'true');
  assert.match(query(card, 'dialog').textContent, /Degree minutes[\s\S]*Brine in/);
  assert.doesNotMatch(query(card, 'dialog').textContent, /Hot gas/);
  toggles()[1].click(); await settle(card);
  assert.match(query(card, 'dialog').textContent, /Degree minutes[\s\S]*Hot gas[\s\S]*Compressor governor/);
  query(card, 'dialog [title="Close"]').click(); await settle(card); await nav(card, 'details');
  assert.ok(toggles().every(button => button.getAttribute('aria-expanded') === 'false'));
});
test('missing room and stepper values say Unavailable instead of double dashes', async () => {
  const { card } = await fixture({ states: { 'climate.bedroom': state('heat', { hvac_action: 'idle' }), 'input_number.indoor_target_temperature': state('unknown') } });
  assert.match(query(card, '.adjust-target output').textContent, /Unavailable/);
  await nav(card, 'rooms');
  const room = query(card, '[data-room="climate.bedroom"]');
  assert.match(room.querySelector('.family-control-copy small').textContent, /^\s*Unavailable\s*Satisfied\s*$/);
  assert.match(room.querySelector('output').textContent, /Unavailable/);
  assert.doesNotMatch(text(card), /--/);
  assert.equal(query(card, '[data-room="climate.living_room"] .room-unit').textContent, '°');
});
test('readings follow the Home Assistant number format and cooling has its own tone', async () => {
  const { card } = await fixture({ states: { 'sensor.prio_43086': state('COOLING') } });
  assert.ok(chip(card).classList.contains('cool'));
  card.hass = { ...card.hass, locale: { language: 'de', number_format: 'language' } }; await settle(card);
  assert.match(query(card, '.comfort .family-main-reading').textContent, /22,3/);
  assert.match(query(card, launchers.details).textContent, /0,86/);
  assert.equal(query(card, '.adjust-target output').textContent.trim(), '22,5');
});
test('the stepper being written is marked busy until Home Assistant confirms it', async () => {
  const { card } = await fixture();
  query(card, '.adjust-target [data-step="up"]').click(); await settle(card);
  assert.equal(query(card, '.adjust-target').getAttribute('aria-busy'), 'true');
  assert.match(text(card), /Waiting for the entity to update…/);
  await change(card, { 'input_number.indoor_target_temperature': state(23, { min: 18, max: 30, step: .5 }) });
  assert.equal(query(card, '.adjust-target').getAttribute('aria-busy'), 'false');
  await nav(card, 'rooms');
  const room = query(card, '[data-room="climate.bedroom"] .family-stepper');
  assert.equal(room.getAttribute('aria-label'), `${room.closest('[data-room]').querySelector('strong').textContent} target`);
  room.querySelector('[data-step="up"]').click(); await settle(card);
  assert.equal(query(card, '[data-room="climate.bedroom"] .family-stepper').getAttribute('aria-busy'), 'true');
  assert.equal(query(card, '[data-room="climate.living_room"] .family-stepper').getAttribute('aria-busy'), 'false');
});

test('readings and pages are tiles of one shape in one grid, icon first', async () => {
  const { card } = await fixture();
  const grids = [...root(card).querySelectorAll('.family-tile-grid')];
  assert.equal(grids.length, 2);
  const [readings, pages] = grids;
  assert.deepEqual([...readings.children].map(tile => tile.dataset.metric), ['hot_water', 'outdoor', 'circuit_power']);
  assert.deepEqual([...pages.children].map(tile => tile.dataset.nav), ['rooms', 'history', 'details']);
  for (const layout of [...readings.children, ...pages.children].map(tile => tile.querySelector('.family-device-layout')).concat(query(card, '.comfort-top'))) {
    assert.ok(layout.firstElementChild.matches('.family-device-disc'));
    assert.equal(layout.querySelectorAll('ha-icon').length, 1, 'no chevron or second icon');
  }
  // A reading without a page behind it is not a button.
  assert.equal(query(card, '[data-metric="outdoor"] button'), null);
  assert.match(query(card, '[data-metric="outdoor"]').textContent, /Outside[\s\S]*8\.7/);
  assert.equal(query(card, launchers.water).getAttribute('aria-label'), 'Hot water: 48.6 °C. Open details');
  assert.equal(query(card, launchers.details).getAttribute('aria-label'), 'Electrical input: 0.86 kW. Open details');
});
test('a reading that is not mapped says so instead of looking like a fault', async () => {
  const { card } = await fixture({ config: { entities: { circuit_power: null, outdoor: null } } });
  assert.equal(query(card, '[data-metric="outdoor"]'), null);
  const tile = query(card, '[data-metric="circuit_power"]');
  assert.match(tile.textContent, /Not configured/);
  assert.equal(tile.querySelector('.unavailable'), null);
});
test('the header and the tile being heated light up only while the compressor works', async () => {
  const { card } = await fixture();
  const lit = () => ({
    brand: query(card, '.family-brand').classList.contains('on') ? query(card, '.family-brand').getAttribute('style') : '',
    house: !!query(card, '.comfort.on .family-device-disc.on') && !!query(card, '.family-tile-wrap:has(> .comfort) .glow-overlay'),
    water: !!query(card, '[data-metric="hot_water"] .family-device-disc.on') && !!query(card, '[data-metric="hot_water"] .glow-overlay'),
  });
  const heat = '--family-brand-fill:var(--status-heat-color)', water = '--family-brand-fill:var(--family-active)';
  assert.deepEqual(lit(), { brand: heat, house: true, water: false });
  await change(card, { 'sensor.prio_43086': state('HOT WATER') });
  assert.deepEqual(lit(), { brand: water, house: false, water: true });
  assert.match(query(card, launchers.water).getAttribute('aria-label'), /48\.6 °C, heating now\. Open details/);
  await change(card, { 'sensor.compressor_frequency_actual_43136': state(0) });
  assert.deepEqual(lit(), { brand: '', house: false, water: false });
  assert.equal(chip(card).textContent.trim(), 'Heating hot water');
  // Without a frequency reading the priority is what there is to go by.
  await change(card, { 'sensor.compressor_frequency_actual_43136': state('unavailable') });
  assert.equal(lit().water, true);
  for (const raw of ['OFF', 'unavailable']) {
    await change(card, { 'sensor.prio_43086': state(raw), 'sensor.compressor_frequency_actual_43136': state(36) });
    assert.deepEqual(lit(), { brand: '', house: false, water: false });
  }
});
test('rooms and settings are rows with their disc on the left and the control at the end', async () => {
  const { card } = await fixture({ states: { 'climate.study': state('unavailable') } });
  await nav(card, 'rooms');
  const rooms = [...root(card).querySelectorAll('dialog [data-room] .family-control-row')];
  assert.equal(rooms.length, 4);
  await page(card, 'settings');
  const settings = [...root(card).querySelectorAll('dialog [aria-label="Comfort settings"] .family-control-row')];
  assert.equal(settings.length, 2);
  for (const row of [...rooms, ...settings]) {
    assert.ok(row.firstElementChild.matches('.family-row-disc'));
    assert.ok(row.lastElementChild.querySelector('.family-stepper'));
  }
  const byRoom = id => rooms.find(row => row.closest('[data-room]').dataset.room === id);
  const lit = id => { const row = byRoom(id); return [row.closest('.family-surface').classList.contains('on'), !!row.querySelector('.family-row-disc.on[data-device-tone="heat"]'), !!row.closest('[data-room]').querySelector('.glow-overlay')]; };
  assert.deepEqual(lit('climate.living_room'), [true, true, true]);
  assert.match(byRoom('climate.living_room').textContent, /Heat requested/);
  assert.deepEqual(lit('climate.bedroom'), [false, false, false]);
  assert.equal(byRoom('climate.study').querySelector('.family-row-disc').dataset.tone, 'error');
});
test('the electrical input has a short name for a third of a phone and its full name for a screen reader', async () => {
  const { card } = await fixture();
  const tile = query(card, launchers.details);
  assert.equal(tile.querySelector('.family-device-name.full').textContent, 'Electrical input');
  assert.equal(tile.querySelector('.family-device-name.short').textContent, 'Power');
  assert.match(tile.getAttribute('aria-label'), /^Electrical input: /);
});
test('states are worded, never the raw lower-case value', async () => {
  const facts = card => Object.fromEntries([...root(card).querySelectorAll('dialog .family-fact')].map(row => [row.querySelector('.family-fact-label').textContent, row.querySelector('.family-fact-value').textContent]));
  const openAll = async card => { for (const button of root(card).querySelectorAll('dialog .family-disclosure-toggle')) button.click(); await settle(card); };
  const { card } = await fixture({ states: { 'automation.compressor_governor': state('unavailable', { friendly_name: 'Compressor governor' }) } });
  await nav(card, 'details'); await openAll(card);
  const plain = facts(card);
  assert.equal(plain['Mains readings fresh'], 'On');
  assert.equal(plain['Operating mode'], 'AUTO');
  assert.equal(plain['Warm-room guard'], 'Off');
  assert.equal(plain['Heat controller'], 'On');
  assert.equal(plain['Compressor governor'], 'Unavailable');
  assert.ok(root(card).querySelector('dialog .family-fact-value.family-unavailable'));
  // Home Assistant's own wording comes first, for states and not for numbers.
  card.hass = { ...card.hass, formatEntityState: entity => `HA ${entity.state}` }; await settle(card);
  assert.equal(facts(card)['Mains readings fresh'], 'HA on');
  assert.equal(facts(card)['Compressor actual'], '36\u00a0Hz');
  await page(card, 'water');
  assert.equal(facts(card)['Periodic boost enabled'], 'HA on');
  await change(card, { 'climate.bedroom': state('heat', { current_temperature: 21, hvac_action: 'preheating' }) });
  await nav(card, 'rooms');
  assert.match(query(card, '[data-room="climate.bedroom"]').textContent, /Preheating/);
});
test('a hold reported as a timestamp is a date and time in the user\'s format', async () => {
  const states = integrationStates('active');
  states['sensor.controller_status'].attributes.dashboard_entities.global_hold = 'sensor.hold_until';
  states['sensor.hold_until'] = state('2026-01-02T03:04:00+00:00', { device_class: 'timestamp' });
  const { card } = await fixture({ config: integrationConfig, states });
  card.hass = { ...card.hass, locale: { language: 'en-GB', time_zone: 'server' }, config: { time_zone: 'UTC' } }; await settle(card);
  await nav(card, 'details'); [...root(card).querySelectorAll('dialog .family-disclosure-toggle')].at(-1).click(); await settle(card);
  const hold = [...root(card).querySelectorAll('dialog .family-fact')].find(row => row.textContent.includes('Global fault hold until'));
  assert.match(hold.textContent, /2 Jan 2026, 0?3:04/);
});
test('a page has one title, notes below its content and no footer', async () => {
  window.loadCardHelpers = async () => ({ createCardElement: () => document.createElement('history-test') });
  const { card } = await fixture({ config: { history_hours: 48 } });
  for (const name of ['rooms', 'history', 'details', 'water', 'settings']) {
    await (launchers[name] && name !== 'details' ? page : nav)(card, name); await settle(card);
    const dialog = query(card, 'dialog');
    assert.equal(dialog.querySelectorAll('h1, h2').length, 1, name);
    assert.equal(dialog.querySelector('footer'), null, name);
    const first = dialog.querySelector('.modal-content').firstElementChild;
    assert.ok(dialog.querySelector('.family-hint'), name);
    assert.equal(first.matches('.family-hint'), false, name);
    if (name === 'history') assert.match(dialog.querySelector('.family-hint').textContent, /The last 48 hours/);
    if (name === 'details') assert.match(dialog.querySelector('.family-hint').textContent, /read only/);
  }
});
test('the result of a command is the last thing on the page that sent it', async () => {
  const { card } = await fixture({ service: async () => { throw new Error('Permission denied'); } });
  await nav(card, 'rooms');
  query(card, 'dialog [data-room="climate.bedroom"] [data-step="up"]').click(); await settle(card);
  const result = query(card, 'dialog .modal-content').lastElementChild;
  assert.match(result.textContent, /Setting failed: Permission denied/);
  assert.equal(result.getAttribute('role'), 'alert');
  assert.equal(root(card).querySelectorAll('.feedback').length, 1);
});
test('the main tile keeps its shape without a reading, and nothing glows around an alert', async () => {
  const { card } = await fixture();
  const disc = () => query(card, '.comfort .family-device-disc.large');
  assert.ok(disc().classList.contains('on'));
  assert.equal(disc().dataset.deviceTone, 'heat');
  await change(card, { 'sensor.home_temperature_average': state('unavailable') });
  assert.ok(disc().classList.contains('unavailable'));
  assert.equal(query(card, '.comfort').classList.contains('on'), false);
  assert.equal(query(card, 'main .glow-overlay'), null);
  assert.match(query(card, '.comfort .family-main-reading').textContent, /Inside\s*Unavailable/);
  await change(card, { 'sensor.prio_43086': state('HOT WATER'), 'sensor.bt6_hw_load_40014': state('unavailable') });
  assert.equal(query(card, 'main .glow-overlay'), null);
  assert.ok(query(card, '[data-metric="hot_water"] .family-device-disc.unavailable'));
});
test('while Home Assistant is disconnected nothing is lit and nothing glows', async () => {
  const { card } = await fixture();
  await nav(card, 'rooms');
  assert.ok(query(card, '.family-brand.on') && query(card, '.comfort.on') && query(card, 'main .glow-overlay') && query(card, 'dialog .glow-overlay'));
  assert.equal(chip(card).dataset.tone, 'accent');
  for (const priority of ['HEAT', 'HOT WATER']) {
    await change(card, { 'sensor.prio_43086': state(priority) });
    card.hass = { ...card.hass, connected: false }; await settle(card);
    assert.equal(root(card).querySelectorAll('.glow-overlay, .on').length, 0, priority);
    // The last known state is still there to read, without the colour of work.
    assert.match(chip(card).textContent, /Heating/); assert.equal(chip(card).dataset.tone, 'neutral');
    assert.match(query(card, '.comfort .family-main-value').textContent, /22\.3/);
    card.hass = { ...card.hass, connected: true }; await settle(card);
  }
});
