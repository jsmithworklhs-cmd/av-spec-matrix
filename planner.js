function createPlanner(state, catalog, renderBom) {
  const dialog = document.getElementById('planner');
  const body = document.getElementById('planBody');
  const defaults = { capacity: 42, reserve: 0, margin: 20 };
  const settings = { ...defaults, ...JSON.parse(document.getElementById('saved-plan').textContent) };
  const reset = () => Object.assign(settings, defaults);
  const rackSize = (entry, i) => {
    const value = entry.plan?.[i]?.ru;
    return value === undefined ? catalog.get(entry.id)?.rackUnits : value;
  };

  function rackTotal(entry) {
    let used = 0, unknown = 0;
    for (let i = 0; i < entry.qty; i++) {
      const ru = rackSize(entry, i);
      if (ru == null) unknown++;
      else used += ru;
    }
    const label = unknown === entry.qty ? 'RU unknown' :
      fmt(used) + ' RU total' + (unknown ? ' + ' + unknown + ' unknown' : '');
    return { used, unknown, label };
  }

  function removeUnit(id, index) {
    const key = id + ':' + index;
    for (const entry of state.bom) {
      if (entry.id === id && entry.plan) entry.plan.length = index;
      for (const unit of entry.plan || []) {
        if (unit.source === key) unit.source = '';
        if (unit.channel?.startsWith(key + '/')) unit.channel = '';
      }
    }
  }

  function element(parent, tag, text = '', className = '') {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    parent.append(node);
    return node;
  }

  let checks;
  const update = () => checks.forEach(check => check());
  function section(title, help) {
    const panel = element(body, 'details');
    const summary = element(panel, 'summary', title);
    const status = element(summary, 'small');
    element(panel, 'p', help);
    return { panel, status };
  }
  function line(parent, name, hint) {
    const row = element(parent, 'div', '', 'line');
    const title = element(row, 'strong', name);
    if (hint) element(title, 'small', hint);
    return row;
  }
  function number(row, label, data, key, min = 0.01, max = 100000, step = 'any') {
    const field = element(element(row, 'label', label), 'input');
    Object.assign(field, { type: 'number', min, max, step, placeholder: 'Unknown', value: data[key] ?? '' });
    field.oninput = () => {
      data[key] = field.validity.valid && field.value !== '' ? field.valueAsNumber : null;
      update();
    };
    return field.parentElement;
  }
  function select(row, label, data, key, options) {
    const field = element(element(row, 'label', label, 'wide'), 'select');
    for (const [value, title] of options) element(field, 'option', title).value = value;
    field.value = data[key];
    field.onchange = () => { data[key] = field.value; update(); };
    return field;
  }
  const fmt = value => Number(value.toFixed(3));
  function report(node, text, danger, uncertain) {
    node.textContent = text;
    node.className = danger ? 'over' : uncertain ? 'warn' : '';
  }
  function balance(output, used, limit, unit, incomplete, extra = '', conflict = false) {
    const over = limit != null && used > limit + 1e-8;
    const delta = limit == null ? 'limit unknown' :
      fmt(Math.abs(limit - used)) + unit + (over ? ' over' : ' remaining');
    const uncertain = incomplete || limit == null;
    report(output, fmt(used) + unit + ' known · ' + delta + extra +
      (uncertain ? ' · incomplete' : ''), over || conflict, uncertain);
    return over || conflict || uncertain;
  }

  function rack(units) {
    const { panel, status } = section('Rack space', 'Enter 0 for equipment outside the rack. Reserve space for ventilation, shelves and growth. Blank values are excluded.');
    const meter = element(panel, 'meter');
    meter.setAttribute('aria-label', 'Rack units used including reserve');
    const row = line(panel, 'Rack allocation');
    number(row, 'Size (RU)', settings, 'capacity', 1);
    number(row, 'Reserve (RU)', settings, 'reserve', 0);
    for (const u of units) number(line(panel, u.name), 'Installed RU', u.data, 'ru', 0);
    checks.push(() => {
      const missing = units.filter(u => u.data.ru == null).length;
      const used = units.reduce((sum, u) => sum + (u.data.ru ?? 0), settings.reserve ?? 0);
      meter.max = settings.capacity || 1;
      meter.value = used;
      balance(status, used, settings.capacity, ' RU', missing || settings.reserve == null,
        ' · includes reserve' + (missing ? ' · ' + missing + ' unknown' : ''));
    });
  }

  function power(units) {
    const { panel, status } = section('PoE budget', 'Assign one port per endpoint. Enter maximum watts at the source, including cable loss. Confirm powered port counts, supply configuration and IEEE class. Select other power for locally powered devices.');
    const sources = units.filter(u => u.injector || (u.category === 'Network Switches' && u.item.poe !== 'None'));
    const devices = units.filter(u => !sources.includes(u));
    const options = [['', 'Unassigned'], ['external', 'Other power / N/A']];
    if (!sources.length) element(panel, 'p', 'Add a PoE switch or midspan injector to supply endpoints.');
    for (const u of sources) {
      options.push([u.key, u.name]);
      const d = u.data;
      if (d.ports === undefined) {
        d.ports = u.injector ? 1 : u.item.accessPorts;
        d.budget = u.injector ? parseFloat(u.spec.poeBudget) : null;
        d.limit = u.injector ? d.budget : u.item.poe === 'PoE+' ? 30 : null;
      }
      const row = line(panel, u.name, u.spec.poeStandard);
      number(row, 'PoE ports', d, 'ports', 1, 1024, 1);
      number(row, 'Total W', d, 'budget');
      number(row, 'W / port', d, 'limit');
      u.powerResult = element(row, 'output');
    }
    for (const u of devices) {
      const row = line(panel, u.name, u.item.power?.includes('POE_PLUS_PLUS') ? 'PoE++ listed' : u.poe ? 'PoE listed' : 'PoE unconfirmed');
      select(row, 'Supply', u.data, 'source', options);
      const draw = number(row, 'Source W', u.data, 'watts');
      checks.push(() => { draw.hidden = u.data.source === 'external'; });
    }
    checks.push(() => {
      const pending = devices.filter(u => !u.data.source).length;
      let issues = 0;
      for (const u of sources) {
        const d = u.data;
        const loads = devices.filter(v => v.data.source === u.key);
        const high = loads.filter(v => d.limit != null && v.data.watts > d.limit);
        const sum = loads.reduce((total, v) => total + (v.data.watts || 0), 0);
        const unknown = d.ports == null || d.limit == null || loads.some(v => !v.data.watts);
        const full = d.ports != null && loads.length > d.ports;
        const mismatch = u.item.poe !== 'PoE++' && loads.some(v => v.item.power?.includes('POE_PLUS_PLUS'));
        const unverified = mismatch || loads.some(v => !v.poe);
        const extra = ' · ' + loads.length + '/' + (d.ports ?? '?') + ' ports' +
          (full ? ' · too many endpoints' : '') +
          (high.length ? ' · over port limit: ' + high.map(v => v.name).join(', ') : '') +
          (mismatch ? ' · PoE++ endpoint on lower-class supply' : unverified ? ' · verify PoE support' : '');
        if (balance(u.powerResult, sum, d.budget, ' W', unknown || unverified, extra, full || high.length)) issues++;
      }
      report(status, 'Supplies: ' + sources.length + ' · Unassigned: ' + pending + ' · Review: ' + issues, false, issues || pending);
    });
  }

  function audio(units) {
    const { panel, status } = section('Amplifiers & speakers', 'Use the rated watts for each distributed channel at the selected line voltage. Reserve reduces usable watts. Low-Z assumes parallel wiring and checks nominal impedance only. Verify shared amplifier power, speaker ratings and transformer settings separately.');
    const speakers = units.filter(u => u.category === 'Speakers');
    const channels = [];
    const options = [['', 'Unassigned']];
    number(line(panel, 'Distributed audio'), 'Reserve (%)', settings, 'margin', 0, 99);
    for (const amp of units.filter(u => u.category === 'Amplifiers')) {
      const modes = [['low', 'Low-Z']];
      if (amp.spec.ampTopology.includes('70V')) modes.unshift(['70', '70 V'], ['100', '100 V']);
      amp.data.outputs ??= [];
      for (let i = 0; i < amp.spec.ampChannels; i++) {
        const key = amp.key + '/' + i;
        const name = amp.name + ' · Ch ' + (i + 1);
        const d = amp.data.outputs[i] ??= { mode: modes[0][0] };
        const row = line(panel, name);
        select(row, 'Output', d, 'mode', modes);
        const watts = number(row, 'Rated W', d, 'rating');
        const ohms = number(row, 'Minimum Ω', d, 'minimum');
        channels.push({ key, d, watts, ohms, result: element(row, 'output') });
        options.push([key, name]);
      }
    }
    if (!channels.length || !speakers.length) element(panel, 'p', 'Add an amplifier and speakers to check loads.');
    for (const u of speakers) {
      const row = line(panel, u.name, u.spec.connection);
      u.low = u.spec.connection === 'Low impedance';
      select(row, 'Channel', u.data, 'channel', options);
      number(row, u.low ? 'Nominal Ω' : 'Tap W', u.data, 'load');
    }
    checks.push(() => {
      let issues = 0;
      for (const { key, d, watts, ohms, result } of channels) {
        const low = d.mode === 'low';
        watts.hidden = low;
        ohms.hidden = !low;
        const assigned = speakers.filter(u => u.data.channel === key);
        if (!assigned.length) { report(result, 'Unused'); continue; }
        if (assigned.some(u => u.low !== low)) {
          report(result, 'Incompatible speaker and output modes', true);
          issues++;
          continue;
        }
        const missing = assigned.some(u => !u.data.load);
        if (low) {
          const parallel = 1 / assigned.reduce((sum, u) => sum + 1 / u.data.load, 0);
          const unsafe = !missing && d.minimum != null && parallel + 1e-8 < d.minimum;
          const incomplete = missing || d.minimum == null;
          report(result, (missing ? 'Missing impedance' : fmt(parallel) + ' Ω parallel') +
            (unsafe ? ' · below minimum' : incomplete ? ' · incomplete' : ' · meets minimum'), unsafe, incomplete);
          if (unsafe || incomplete) issues++;
        } else {
          const sum = assigned.reduce((total, u) => total + (u.data.load || 0), 0);
          const usable = d.rating && settings.margin != null ? d.rating * (1 - settings.margin / 100) : null;
          if (balance(result, sum, usable, ' W', missing, ' · after reserve')) issues++;
        }
      }
      const pending = speakers.filter(u => !u.data.channel).length;
      report(status, 'Channels: ' + channels.length + ' · Unassigned speakers: ' + pending + ' · Review: ' + issues, false, issues || pending);
    });
  }

  function compatibility(units) {
    const { panel, status } = section('Video compatibility', 'Checks standalone extender counts by connection and AV-over-IP roles. Kits are self-contained. Confirm protocol, model interoperability, link speed, HDCP and distance before ordering.');
    const extenders = units.filter(u => u.category === 'Video Extenders' && u.spec.kind !== 'Kit');
    const endpoints = units.filter(u => u.category === 'AVoIP');
    let issues = 0;
    for (const type of new Set(extenders.map(u => u.spec.connection))) {
      const group = extenders.filter(u => u.spec.connection === type);
      const tx = group.filter(u => u.spec.kind === 'Transmitter').length;
      const rx = group.length - tx;
      report(element(line(panel, type), 'output'), tx + ' TX · ' + rx + ' RX' +
        (tx !== rx ? ' · check unmatched units' : ' · counts match'), false, tx !== rx);
      if (tx !== rx) issues++;
    }
    if (endpoints.length) {
      const count = role => endpoints.filter(u => u.spec.avoipRole === role).length;
      const tx = count('Encoder'), rx = count('Decoder'), both = count('Transceiver');
      const missing = both < Number(!tx) + Number(!rx);
      const rates = [...new Set(endpoints.map(u => u.spec.avoipBandwidth))];
      report(element(line(panel, 'AV over IP', rates.join(' / ')), 'output'),
        tx + ' encoders · ' + rx + ' decoders · ' + both + ' transceivers' +
        (missing ? ' · missing end of signal path' : '') +
        (rates.length > 1 ? ' · verify mixed link rates' : ''), false, missing || rates.length > 1);
      if (missing || rates.length > 1) issues++;
    }
    report(status, 'Endpoints: ' + (endpoints.length + extenders.length) + ' · Groups to review: ' + issues, false, issues);
  }

  document.getElementById('openPlanner').onclick = () => {
    body.replaceChildren();
    checks = [];
    const units = [];
    for (const entry of state.bom) {
      const item = catalog.get(entry.id);
      if (!item) continue;
      const poe = item.power?.some(p => p.startsWith('POE'));
      entry.plan ??= [];
      for (let i = 0; i < entry.qty; i++) {
        const data = entry.plan[i] ??= { ru: item.rackUnits, source: poe ? '' : 'external', channel: '' };
        units.push({ item, data, poe, spec: item.specialties, category: item.category,
          injector: item.category === 'Midspan Injectors', key: item.id + ':' + i,
          name: item.model + (entry.qty > 1 ? ' #' + (i + 1) : '') });
      }
    }
    element(body, 'p', 'Planning estimates only. Verify catalog values against manufacturer data. Export the app as HTML to keep your assignments and edits.');
    rack(units);
    power(units);
    audio(units);
    compatibility(units);
    update();
    dialog.showModal();
    dialog.scrollTop = 0;
  };
  dialog.onclose = renderBom;
  return { settings, reset, removeUnit, rackTotal };
}
