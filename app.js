function commonsThumb(f, w = 900) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(f)}?width=${w}`;
}

const OBS = {
    westminster: `Cold, overcast weather with low winter light; long sightlines toward Parliament amplified monumentality.
Visible police presence at junctions and near Parliament; barriers/bollards already structured where people could approach.
Pedestrian movement mostly linear and goal-oriented; tourists stopped for photos, others passed through quickly.
Benches sparse; stopping tended to happen at edges rather than in central desire lines.
Traffic noise constant; space felt exposed, with few cues supporting casual lingering.`.trim(),
    whitehall: `Dense security micro-infrastructure (bollards, cameras, guarded entrances) visible along the street.
Pedestrians moved quickly; stopping felt socially "out of script" except at crossings or tourist points.
Street-level amenities that support lingering were limited (seating, informal edges, inviting thresholds).
Traffic/siren noise and surveillance salience were noticeable.
Movement patterns were directional, especially around commuting peaks.`.trim(),
    city: `High proportion of formally dressed commuters; activity pulsed around workday rhythms.
Wide pavements and direct routes supported fast movement; seating/soft edges were limited.
Wind between tall buildings increased physical discomfort; noise reflected in street canyons.
Plazas read as public but lightly managed (subtle surveillance, private-public feel).
Most bodies moved with purpose; little non-instrumental use (hanging out without consuming).`.trim(),
    kingscross: `Heavy foot traffic with commuter–tourist mix; flows converged at station entrances and dispersed into redeveloped corridors.
Announcements, visible security staff, and cameras were prominent.
Redeveloped areas felt clean and curated; adjacent streets felt more improvisational.
People lingered mainly where seating and retail signaled permission to pause.
Circulation was guided by clear sightlines, paving cues, and chokepoints near entrances.`.trim(),
    barbican: `Complex multi-level circulation produced frequent reorientation pauses (even with signage).
Residents appeared more confident in routes; visitors visibly checked signs/phones or backtracked.
Quieter pockets existed; sound echoed in enclosed walkways.
Some spaces felt calm and enclosed; others felt blank/forbidding despite being accessible.
Wayfinding required attention; wrong turns had real "cost" (stairs, detours, dead ends).`.trim(),
    towerhamlets: `Major roads/rail edges read as strong barriers: crossing points felt limited and indirect.
Pedestrian routes required detours to reach "safe" crossings; straight-line distance wasn't usable distance.
Traffic noise persistent; underpasses and edge zones were dimmer and more vigilance-demanding.
Local residents moved with confidence; outsiders appeared more cautious at thresholds.
Proximity to central London contrasted with the effort required to navigate edges.`.trim(),
    richmond: `Soundscape was quieter (wind/birds more prominent than traffic).
People walked more slowly; stopping/sitting looked normal and unremarkable.
Paths and sightlines reduced navigational effort; the environment supported downshifting attention.
Cold weather but the space still read as restorative and legible.
Access clearly required time/transit; visitors looked more planned than incidental.`.trim()
};

const STOPS = [{
        id: "westminster",
        n: 1,
        title: "Westminster (state spectacle + controlled approach)",
        sub: "Ceremony scripts bodies through axes, thresholds, visibility",
        coords: [-0.1276, 51.5033],
        claim: "Westminster turns political authority into predictable behavior by concentrating monumental sightlines and pairing them with control infrastructure (barriers, policing cues, sparse places to linger), producing high visibility but low improvisational 'publicness'.",
        nyc: "The National Mall in DC is similar (monumental + secured), but NYC has no equivalent ceremonial center. Wall Street's Federal Hall is symbolic but functionally absorbed into financial district flow. Power in NYC is corporate, not sovereign.",
        concepts: ["Massey: power geometry (visibility + mobility differentials)", "Lewin: paths/barriers as field forces", "Heft: affordances and anti-affordances", "Seamon: insideness/outsideness (felt authorization)"],
        prompts: {
            read: ["Identify 'official' approach routes. What is centered vs relegated to edges?", "Catalog control cues. Soft deterrents vs hard constraints?", "Separate openness (can enter) from access (can meaningfully occupy)"],
            sensory: ["Sound + exposure: vigilance or relaxation?", "Scale and enclosure: watched vs sheltered?", "Legibility: empowers choice or narrows it?"],
            power: ["Who is the ideal user? Which role least supported?", "What gathering is feasible without intervention?"]
        },
        media: [{ label: "Palace of Westminster", fileName: "Palace of Westminster, London - Feb 2007.jpg", filePage: "https://commons.wikimedia.org/wiki/File:Palace_of_Westminster,_London_-_Feb_2007.jpg", credit: "Wikimedia Commons", licenseHint: "See file page" }]
    },
    {
        id: "whitehall",
        n: 2,
        title: "Whitehall (bureaucratic power + everyday securitization)",
        sub: "The street becomes a low-grade security apparatus",
        coords: [-0.1245, 51.5047],
        claim: "Whitehall demonstrates 'ambient governance': dispersed security cues (bollards, surveillance, guarded thresholds) accumulate into self-regulation, narrowing acceptable behaviors (pause, loiter, gather) without explicit prohibition.",
        nyc: "Post-9/11 security is everywhere but operationalized differently. NYC uses NYPD checkpoints, jersey barriers around targets. London's bollards feel permanent/architectural. NYC's feel provisional/reactive. Different security aesthetics, same exclusion.",
        concepts: ["Heft: anti-affordances (deterring lingering, funneling movement)", "Gifford: stress/vigilance cues", "Lewin: environmental field constraining routes + actions"],
        prompts: {
            read: ["List micro-infrastructure of control. Targets vehicles vs bodies vs attention?", "Find soft boundaries: what discourages without stating rules?", "How does street enforce 'proper' movement script?"],
            sensory: ["Surveillance salience. Increases or decreases perceived safety? For whom?", "Where is cognitive demand high?"],
            power: ["Who reads cues as protection vs intimidation?", "Where does 'public' behave like 'guest' space?"]
        },
        media: [{ label: "Whitehall", fileName: "ENG London Whitehall 03.jpg", filePage: "https://commons.wikimedia.org/wiki/File:ENG_London_Whitehall_03.jpg", credit: "Wikimedia Commons", licenseHint: "CC BY-SA" }]
    },
    {
        id: "city",
        n: 3,
        title: "City of London (global node + time-discipline)",
        sub: "Connectivity leaves traces: throughput, thresholds, control",
        coords: [-0.088, 51.5136],
        claim: "The City operationalizes power geometry as throughput: it designs for fast, predictable commuting (high legibility, direct routes) while making non-instrumental presence costly (limited seating/soft edges, private-public management, sensory discomfort), effectively filtering who can 'be' here without a purpose.",
        nyc: "Midtown/FiDi Manhattan shares throughput logic but the grid makes it more legible. London's medieval street pattern creates accidental complexity; NYC's is intentional efficiency. Both hostile to lingering, but NYC's hostility is faster, more transparent.",
        concepts: ["Massey: differential connectivity (some plug in; others bounce off)", "Gifford: sensory load + attentional demand", "Heft: narrowed affordance set (move/transact/leave)"],
        prompts: {
            read: ["Where is environment optimized for flow?", "Spot private-public spaces. What rules implied by design?", "How tell who 'belongs' at different times?"],
            sensory: ["Canyon effects (wind, noise). Where does body feel pressured to move?", "Visual complexity: how many signals compete?"],
            power: ["Who moves frictionlessly vs pays cognitive/social cost?", "What local uses displaced by global flow requirements?"]
        },
        media: [{ label: "City skyline", fileName: "City of London skyline 27.12.2019.jpg", filePage: "https://commons.wikimedia.org/wiki/File:City_of_London_skyline_27.12.2019.jpg", credit: "Wikimedia Commons", licenseHint: "See file page" }]
    },
    {
        id: "kingscross",
        n: 4,
        title: "King's Cross (mobility gateway + curated redevelopment)",
        sub: "Welcome is conditional on role-performance",
        coords: [-0.1257, 51.5319],
        claim: "King's Cross shows how 'publicness' can be curated: redevelopment produces legible, attractive space while regulating unscripted uses through subtle management (security presence, spatial scripting, consumption-oriented pause points), turning the area into a controlled interface between global mobility and local life.",
        nyc: "Hudson Yards or Moynihan Hall. Same curated publicness, same soft policing. But NYC transit hubs are more explicitly commercial. King's Cross pretends to be a neighborhood; Hudson Yards doesn't hide that it's a mall with trains.",
        concepts: ["Massey: differential mobility (passing through vs being allowed to stay)", "Seamon: displacement + rewriting place-worlds", "Lewin: chokepoints/channeling as field forces"],
        prompts: {
            read: ["Map desire lines: where people want to go vs where guided?", "Identify front-stage vs back-stage spaces", "Which behaviors feel out of script? What cues enforce script?"],
            sensory: ["Announcements/crowds/surveillance: what elevates arousal?", "Does legibility empower users or remove improvisation?"],
            power: ["Where is access conditional on performing 'commuter' or 'consumer'?", "Who gets moved along, by what mechanism?"]
        },
        media: [{ label: "St Pancras entrance", fileName: "St Pancras international entrance.jpg", filePage: "https://commons.wikimedia.org/wiki/File:St_Pancras_international_entrance.jpg", credit: "Mike Peel", licenseHint: "CC BY-SA 4.0" }]
    },
    {
        id: "barbican",
        n: 5,
        title: "Barbican Estate (insideness by complexity)",
        sub: "Complexity as boundary: a competence test disguised as design",
        coords: [-0.0946, 51.5199],
        claim: "The Barbican produces selective insideness by coupling multi-level circulation with non-intuitive wayfinding: insiders gain frictionless movement, while outsiders absorb cognitive load and reorientation costs that quietly discourage casual entry and extended occupancy.",
        nyc: "Co-op City or Stuyvesant Town have insular logic but not elevated complexity. NYC public housing is more defensible-space model (Oscar Newman). Barbican's modernist maze is uniquely British. Closest analog: Penn Station's labyrinth, but that's infrastructure failure, not design.",
        concepts: ["Seamon: insideness/outsideness (lived orientation + legitimacy)", "Gifford: cognitive load as stressor", "Heft: affordances shaped by levels, edges, hidden routes"],
        prompts: {
            read: ["Count path options and error costs. What does complexity do to confidence?", "Where is social contact invited vs suppressed?", "Argue: complexity as richness or gatekeeping? List what would disconfirm."],
            sensory: ["Echo/enclosure/visual density: where attention taxed?", "Find micro-restoration pockets. What design features create them?"],
            power: ["Who benefits when navigation requires local knowledge?", "What is semi-private in practice even if nominally public?"]
        },
        media: [{ label: "Barbican Estate", fileName: "London, Barbican Estate, 2015-1.JPG", filePage: "https://commons.wikimedia.org/wiki/File:London,_Barbican_Estate,_2015-1.JPG", credit: "Wikimedia Commons", licenseHint: "CC BY-SA 4.0" }]
    },
    {
        id: "towerhamlets",
        n: 6,
        title: "Tower Hamlets (edge conditions + 'near but far' access)",
        sub: "Time + stress taxes built into crossings",
        coords: [-0.033, 51.515],
        claim: "This stop demonstrates 'proximity without access': infrastructural edges (roads/rail/underpasses) convert short geographic distance into high time and vigilance cost, producing psychological and temporal segregation that aligns with social inequality.",
        nyc: "South Bronx separated from Manhattan by bridges/expressways; Red Hook cut off by BQE. Same infrastructural violence. But NYC's grid means edges are legible even if hostile. London's organic growth makes edges feel natural/inevitable rather than imposed.",
        concepts: ["Massey: near/far is produced, not given", "Lewin: barriers/channeling produce field effects", "Heft: constrained affordances at crossings/thresholds"],
        prompts: {
            read: ["Identify the edge. What does it block, funnel?", "Compute mobility tax: straight-line vs safe crossing distance/time", "Where does environment demand vigilance?"],
            sensory: ["Noise/lighting/smell: increases threat appraisal or fatigue?", "Does area reward local knowledge? How tell?"],
            power: ["Who can avoid these edges (mode choice, taxi, private routes)?", "What policies enforced by concrete/traffic vs explicit law?"]
        },
        media: [{ label: "Balfron Tower (Poplar / Tower Hamlets)", fileName: "Balfron Tower1.JPG", filePage: "https://commons.wikimedia.org/wiki/File:Balfron_Tower1.JPG", credit: "Wikimedia Commons", licenseHint: "CC BY-SA 3.0" }]
    },
    {
        id: "richmond",
        n: 7,
        title: "Richmond Park (restoration as unevenly distributed resource)",
        sub: "Restoration is psychological infrastructure—access is political",
        coords: [-0.2777, 51.4468],
        claim: "Richmond Park illustrates restoration as infrastructure: predictable paths, quieter soundscape, and expansive views reduce sensory load and support recovery—yet access is uneven because time, transit, and social norms determine who can use restoration routinely.",
        nyc: "Central Park is more accessible (subway proximity) but more surveilled and programmed. Prospect Park closer analog but still more urban. NYC's restorative spaces exist within the grid; Richmond is outside it. Different class politics: NYC parks are democratic in theory, exclusive in practice. Richmond is frank about its distance.",
        concepts: ["Gifford: stress/recovery and restorative environments", "Seamon: place meaning + attachment", "Massey: uneven access to restorative resources"],
        prompts: {
            read: ["Name concrete restorative features (soundscape, prospect/refuge, legibility, soft fascination)", "List real barriers to routine use (time, transit, perceived legitimacy, safety norms)", "Compare attention and pacing here vs high-load stop—what changes?"],
            sensory: ["Which cues signal 'downshift permitted'?", "Where does park feel welcoming vs subtly regulated?"],
            power: ["Is restoration treated as public right or positional good?", "Who accesses casually vs must plan/logistically work for it?"]
        },
        media: [{ label: "Richmond Park deer", fileName: "Two deer at Richmond Park, London.jpg", filePage: "https://commons.wikimedia.org/wiki/File:Two_deer_at_Richmond_Park,_London.jpg", credit: "Wikimedia Commons", licenseHint: "See file page" }]
    }
];

let map, markers = [],
    activeId = null;

const mapStyle = {
    version: 8,
    sources: { osm: { type: "raster", tiles: ["https://tile.openstreetmap.org/{z}/{x}/{y}.png"], tileSize: 256, attribution: '© OpenStreetMap' } },
    layers: [{ id: "osm", type: "raster", source: "osm" }]
};

function el(id) { return document.getElementById(id); }

function esc(s) { return String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m])); }

function renderList() {
    const html = STOPS.map(s => `
    <div class="stop-item" data-id="${s.id}">
      <div class="stop-num">${s.n}</div>
      <div>
        <div class="stop-title">${esc(s.title)}</div>
        <div class="stop-sub">${esc(s.sub)}</div>
      </div>
    </div>
  `).join('');
    el('stopList').innerHTML = html;

    document.querySelectorAll('.stop-item').forEach(item => {
        item.addEventListener('click', () => {
            selectStop(item.dataset.id, true);
        });
    });
}

function addMarkers() {
    markers.forEach(m => m.remove());
    markers = [];

    STOPS.forEach(s => {
        const div = document.createElement('div');
        div.className = 'marker';
        div.addEventListener('click', () => {
            selectStop(s.id, true);
        });
        const m = new maplibregl.Marker({ element: div, anchor: 'center' }).setLngLat(s.coords).addTo(map);
        markers.push(m);
    });
}

function fitAll() {
    const bounds = new maplibregl.LngLatBounds();
    STOPS.forEach(s => bounds.extend(s.coords));
    map.fitBounds(bounds, { padding: 80, duration: 700 });
}


function renderGallery(images) {
    if (!images.length) return '';

    const imageElements = images.map(image => `
    <div class="figure">
      <img loading="lazy" src="${commonsThumb(image.fileName)}" alt="${escapeHtml(image.label)}">
      <div class="figcap">
        <strong>${escapeHtml(image.label)}</strong>
        <div>Credit: ${escapeHtml(image.credit)}</div>
        <div><a href="${image.filePage}" target="_blank">Source</a> • ${escapeHtml(image.licenseHint)}</div>
      </div>
    </div>
  `).join('');

    return `<div class="gallery">${imageElements}</div>`;
}

function escapeHtml(string) {
    return string.replace(/[&<>"']/g, (s, tag) => {
        const tags = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
        return tags[tag] || s;
    });
}

function commonsThumb(fileName) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${fileName}`;
}

function notesKey(id) { return `london:${id}:notes`; }

function loadNotes(id) {
    try {
        const raw = localStorage.getItem(notesKey(id));
        if (raw) {
            const obj = JSON.parse(raw);
            return { observed: obj.observed || '', inferred: obj.inferred || '', disconfirm: obj.disconfirm || '' };
        }
    } catch {}
    return { observed: OBS[id] || '', inferred: '', disconfirm: '' };
}

function saveNotes(id, notes) {
    localStorage.setItem(notesKey(id), JSON.stringify(notes));
}

function renderNotes(id) {
    const n = loadNotes(id);
    return `
    <h4>Field Notes (Structured)</h4>
    <div class="notes">
      <label>OBSERVED</label>
      <textarea id="noteObs">${esc(n.observed)}</textarea>

      <label>INFERRED (LESSON PLAN ACTIVITY) </label>
      <textarea id="noteInf" placeholder="Connect observations → to behavior and mechanisms → to power effect">${esc(n.inferred)}</textarea>

      <label>DISCONFIRMING EVIDENCE (LESSON PLAN ACTIVITY)</label>
      <textarea id="noteDis" placeholder="What observation would render your inference false?">${esc(n.disconfirm)}</textarea>

      <div class="notes-footer">
        <span id="badge" class="badge">Saved locally</span>
        <button id="btnReset" class="btn-sm">Reset</button>
      </div>
    </div>
  `;
}

function attachNotes(id) {
    const o = el('noteObs'),
        i = el('noteInf'),
        d = el('noteDis');
    if (!o) return;

    let timer;
    const save = () => {
        saveNotes(id, { observed: o.value, inferred: i.value, disconfirm: d.value });
        el('badge').textContent = 'Saved ✓';
        clearTimeout(timer);
        timer = setTimeout(() => { el('badge').textContent = 'Saved locally'; }, 1000);
    };

    let debounce;
    const onInput = () => {
        clearTimeout(debounce);
        debounce = setTimeout(save, 300);
    };

    o.addEventListener('input', onInput);
    i.addEventListener('input', onInput);
    d.addEventListener('input', onInput);

    el('btnReset').addEventListener('click', () => {
        saveNotes(id, { observed: '', inferred: '', disconfirm: '' });
        o.value = OBS[id] || '';
        i.value = '';
        d.value = '';
        el('badge').textContent = 'Reset to defaults';
        setTimeout(() => { el('badge').textContent = 'Saved locally'; }, 1000);
    });
}

function selectStop(id, fly) {
    const stop = STOPS.find(s => s.id === id);
    if (!stop) return;

    activeId = id;

    markers.forEach((m, i) => {
        m.getElement().classList.toggle('is-active', STOPS[i].id === id);
    });

    el('drawerKicker').textContent = `STOP ${stop.n}`;
    el('drawerTitle').textContent = stop.title;

    el('drawerBody').innerHTML = `
    <p><strong>CLAIM:</strong> ${esc(stop.claim)}</p>

    ${stop.nyc ? `<p><strong>NYC COMPARISON:</strong> ${esc(stop.nyc)}</p>` : ''}

    <h4>Media (Open License)</h4>
     ${renderGallery(stop.media)}

    ${renderNotes(id)}

    <h4>Concepts</h4>
    <ul>${stop.concepts.map(c => `<li>${esc(c)}</li>`).join('')}</ul>

    <h4>Read Environment</h4>
    <ul>${stop.prompts.read.map(p => `<li>${esc(p)}</li>`).join('')}</ul>

    <h4>Sensory + Attention</h4>
    <ul>${stop.prompts.sensory.map(p => `<li>${esc(p)}</li>`).join('')}</ul>

    <h4>Power Geometry</h4>
    <ul>${stop.prompts.power.map(p => `<li>${esc(p)}</li>`).join('')}</ul>

    <p class="small muted">If "Observed" can't support claim, downgrade claim. Don't inflate inference.</p>
  `;

  attachNotes(id);

  if (fly) {
    map.flyTo({ center: stop.coords, zoom: Math.max(map.getZoom(), 13), essential: true });
  }
}

function init() {
  map = new maplibregl.Map({
    container: 'map',
    style: mapStyle,
    center: [-0.118092, 51.509865],
    zoom: 11
  });

  map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'bottom-right');

  map.on('load', () => {
    console.log('Map loaded successfully');
    renderList();
    addMarkers();
    fitAll();
    selectStop(STOPS[0].id, false);
  });

  map.on('error', (e) => {
    console.error('Map error:', e);
  });

  el('btnFit').addEventListener('click', () => {
    fitAll();
  });

  el('btnThesis').addEventListener('click', () => {
    el('thesisBlock').scrollIntoView({ behavior: 'smooth' });
  });

  el('btnClose').addEventListener('click', () => {
    markers.forEach(m => m.getElement().classList.remove('is-active'));
    el('drawerTitle').textContent = 'Select a marker';
    el('drawerBody').innerHTML = '<p class="muted">Click a marker on the map or select a stop from the list.</p>';
  });
}

window.addEventListener('load', init);