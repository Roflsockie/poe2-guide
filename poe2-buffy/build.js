
function cleanMod(line) {
  let t = String(line || "");
  while (/^(\([A-Za-z_]+\)|\[[A-Za-z_]+\]|\{[A-Za-z_:]+\})/.test(t)) {
    t = t.replace(/^(\([A-Za-z_]+\)|\[[A-Za-z_]+\]|\{[A-Za-z_:]+\})\s*/, "");
  }
  t = t.replace(/range:[0-9.]+\+?/g, "");
  return t.trim();
}

function attrs(tag) {
  const out = {};
  const re = /(\w+)="([^"]*)"/g;
  let m;
  while ((m = re.exec(tag)) !== null) out[m[1]] = m[2];
  return out;
}

function parseWithDom(xml) {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  const buildEl = doc.querySelector("Build");
  const buildAttrs = buildEl ? attrs(buildEl.outerHTML.match(/<Build\b[^>]*>/)[0]) : {};
  const specEl = doc.querySelector("Spec");
  const specAttrs = specEl ? attrs(specEl.outerHTML.match(/<Spec\b[^>]*>/)[0]) : {};
  const nodes = (specAttrs.nodes || "").split(",").map((s) => s.trim()).filter(Boolean);

  const stats = {};
  doc.querySelectorAll("PlayerStat").forEach(function (ps) {
    const name = ps.getAttribute("stat");
    const val = ps.getAttribute("value");
    if (name != null) stats[name] = Number(val);
  });

  const itemSetEl = doc.querySelector('ItemSet[id="1"]') || doc.querySelector("ItemSet");
  const slotMap = {};
  if (itemSetEl) {
    itemSetEl.querySelectorAll("Slot").forEach((sl) => {
      const ia = sl.getAttribute("itemId");
      const nm = sl.getAttribute("name");
      if (ia && nm) slotMap[ia] = nm;
    });
  }

  const items = [];
  doc.querySelectorAll("Item").forEach((it) => {
    const id = it.getAttribute("id");
    const lines = (it.textContent || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const rarity = lines.length ? lines[0].replace(/^Rarity:\s*/, "") : "";
    const name = lines.length > 1 ? lines[1] : "";
    const baseType = lines.length > 2 ? lines[2] : "";
    const skip = /^(Rarity:|Unique ID:|Crafted:|Prefix:|Suffix:|Item Level:|Quality:|Sockets:|Rune:|LevelReq:|Implicits:|Catalyst:|\d)/;
    const mods = lines.slice(3).filter((l) => !skip.test(l)).map((l) => cleanMod(l.replace(/^(\{tags:[^}]*\})+/, "")));
    items.push({ id, slot: slotMap[id] || null, rarity, name, baseType, mods });
  });

  const skillSetEl = doc.querySelector('SkillSet[id="1"]') || doc.querySelector("SkillSet");
  const skills = [];
  if (skillSetEl) {
    skillSetEl.querySelectorAll("Skill").forEach((sk) => {
      const gems = Array.from(sk.querySelectorAll("Gem"));
      if (!gems.length) return;
      const first = gems[0];
      const supports = gems.slice(1).map((g) => g.getAttribute("nameSpec"));
      skills.push({
        name: first.getAttribute("nameSpec"),
        level: Number(first.getAttribute("level") || 0),
        supports,
      });
    });
  }

  return {
    level: Number(buildAttrs.level || 0),
    className: buildAttrs.className,
    ascendancyName: buildAttrs.ascendClassName,
    ascendancyId: specAttrs.ascendancyInternalId,
    nodes,
    items,
    skills,
    stats,
  };
}

function parseWithRegex(xml) {
  const buildM = xml.match(/<Build\b[^>]*>/);
  const buildAttrs = buildM ? attrs(buildM[0]) : {};
  const specM = xml.match(/<Spec\b[^>]*>/);
  const specAttrs = specM ? attrs(specM[0]) : {};
  const nodes = (specAttrs.nodes || "").split(",").map((s) => s.trim()).filter(Boolean);

  const stats = {};
  const statRe = /<PlayerStat\b[^>]*\/>/g;
  let stm;
  while ((stm = statRe.exec(xml)) !== null) {
    const a = attrs(stm[0]);
    if (a.stat != null) stats[a.stat] = Number(a.value);
  }
  // also handle stat after value order already covered by attrs

  const itemSetM = xml.match(/<ItemSet\b[^>]*id="1"[^>]*>[\s\S]*?<\/ItemSet>/) || xml.match(/<ItemSet\b[^>]*>[\s\S]*?<\/ItemSet>/);
  const slotMap = {};
  if (itemSetM) {
    const slotRe = /<Slot\b[^>]*itemId="(\d+)"[^>]*name="([^"]*)"[^>]*\/?>/g;
    let m;
    while ((m = slotRe.exec(itemSetM[0])) !== null) slotMap[m[1]] = m[2];
    const slotRe2 = /<Slot\b[^>]*name="([^"]*)"[^>]*itemId="(\d+)"[^>]*\/?>/g;
    let m2;
    while ((m2 = slotRe2.exec(itemSetM[0])) !== null) if (!slotMap[m2[2]]) slotMap[m2[2]] = m2[1];
  }

  const items = [];
  const itemRe = /<Item\b[^>]*id="([^"]*)"[^>]*>([\s\S]*?)<\/Item>/g;
  let im;
  while ((im = itemRe.exec(xml)) !== null) {
    const id = im[1];
    const lines = im[2].split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const rarity = lines.length ? lines[0].replace(/^Rarity:\s*/, "") : "";
    const name = lines.length > 1 ? lines[1] : "";
    const baseType = lines.length > 2 ? lines[2] : "";
    const skip = /^(Rarity:|Unique ID:|Crafted:|Prefix:|Suffix:|Item Level:|Quality:|Sockets:|Rune:|LevelReq:|Implicits:|Catalyst:|\d)/;
    const mods = lines.slice(3).filter((l) => !skip.test(l)).map((l) => cleanMod(l.replace(/^(\{tags:[^}]*\})+/, "")));
    items.push({ id, slot: slotMap[id] || null, rarity, name, baseType, mods });
  }

  const skillSetM = xml.match(/<SkillSet\b[^>]*id="1"[^>]*>[\s\S]*?<\/SkillSet>/) || xml.match(/<SkillSet\b[^>]*>[\s\S]*?<\/SkillSet>/);
  const skills = [];
  if (skillSetM) {
    const skillRe = /<Skill\b[^>]*>([\s\S]*?)<\/Skill>/g;
    let sm;
    while ((sm = skillRe.exec(skillSetM[0])) !== null) {
      const inner = sm[1];
      const gemRe = /<Gem\b[^>]*\/>/g;
      const gems = inner.match(gemRe) || [];
      if (!gems.length) continue;
      const gemAttrs = gems.map((g) => attrs(g));
      const first = gemAttrs[0];
      const supports = gemAttrs.slice(1).map((g) => g.nameSpec);
      skills.push({
        name: first.nameSpec,
        level: Number(first.level || 0),
        supports,
      });
    }
  }

  return {
    level: Number(buildAttrs.level || 0),
    className: buildAttrs.className,
    ascendancyName: buildAttrs.ascendClassName,
    ascendancyId: specAttrs.ascendancyInternalId,
    nodes,
    items,
    skills,
    stats,
  };
}

export function parsePobXml(xml) {
  if (typeof DOMParser !== "undefined") {
    try {
      return parseWithDom(xml);
    } catch (e) {
      return parseWithRegex(xml);
    }
  }
  return parseWithRegex(xml);
}
