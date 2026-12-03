/* Swoonfolk avatar add-ons: small extra pieces (ears, fangs, horns...) drawn onto the
   cartoon avatars, in the same flat style. Coordinates are the avatar's own 280 x 280 grid:
   head about x 82-198, side ears at x 75 / 205 (y 100-135), eyes y 112, mouth y 147-165,
   neck down to y 200, shoulders below that.
   back(look)  draws behind the avatar (hair covers the base of ears and horns)
   front(look) draws on top
   fade        makes the whole avatar see-through
   eyewear     the piece is glasses/goggles/a mask, so the avatar's own glasses are left off
   hatBrim     y of a hat's brim: hair above it is hidden so it can't poke out around the hat
   Later these can be sold or earned as add-ons for the player's own avatar too. */
const AVATAR_ADDONS = (() => {
  const hair = (l, d = '4a312c') => '#' + (l.hairColor || d);
  const skin = l => '#' + (l.skinColor || 'edb98a');
  const mirror = s => s + `<g transform="translate(280 0) scale(-1 1)">${s}</g>`;
  return {
    wolfEars: {
      label: 'Wolf ears',
      back: l => mirror(`<path d="M72 96 Q68 34 84 -2 Q120 18 138 50 Z" fill="${hair(l)}"/>` +
        `<path d="M84 72 Q84 36 92 16 Q114 32 124 50 Z" fill="#f4a6b8"/>`),
    },
    finEars: {
      label: 'Fin ears',
      front: l => mirror(`<path d="M84 100 L44 70 Q30 82 38 96 Q26 110 36 124 Q28 140 42 152 L84 136 Z" fill="#9be8de" stroke="#3aa597" stroke-width="2"/>` +
        `<path d="M82 108 L44 88 M82 118 L38 112 M82 128 L44 138" stroke="#3aa597" stroke-width="2" stroke-linecap="round" fill="none"/>` +
        `<path d="M84 100 L44 70 Q30 82 38 96 Q26 110 36 124 Q28 140 42 152 L84 136 Z" fill="#000" opacity=".12" transform="translate(84 118) scale(.55) translate(-84 -118)"/>` +
        `<circle cx="98" cy="134" r="3.5" fill="${hair(l, '2bb3a3')}" opacity=".7"/><circle cx="106" cy="140" r="3" fill="${hair(l, '2bb3a3')}" opacity=".6"/>`),
    },
    fangs: {
      label: 'Fangs and collar',
      back: () => `<path d="M48 250 L58 170 L112 206 L140 196 L168 206 L222 170 L232 250 Z" fill="#1a1a2e"/>` +
        `<path d="M66 214 L70 188 L112 214 L140 206 L168 214 L210 188 L214 214 Z" fill="#8b1e3f"/>`,
      front: () => `<path d="M126 150 L134 150 L130 161 Z M146 150 L154 150 L150 161 Z" fill="#fff" stroke="#d9d9e3" stroke-width="1"/>`,
    },
    pointedEars: {
      label: 'Pointed ears',
      front: l => mirror(`<path d="M84 102 L46 70 Q60 112 84 138 Z" fill="${skin(l)}"/>` +
        `<path d="M80 110 L58 86 Q66 112 80 128 Z" fill="#000" opacity=".1"/>`) +
        `<path d="M206 40 l3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z M64 60 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" fill="#ffe36e"/>`,
    },
    ghostly: {
      label: 'Ghostly glow',
      fade: 0.72,
      back: () => `<ellipse cx="140" cy="130" rx="118" ry="122" fill="#dfe9ff" opacity=".55"/>`,
      front: () => `<circle cx="62" cy="70" r="5" fill="#fff" opacity=".8"/><circle cx="222" cy="96" r="4" fill="#fff" opacity=".7"/><circle cx="214" cy="52" r="3" fill="#fff" opacity=".6"/>`,
    },
    stoneHorns: {
      label: 'Stone horns and wings',
      back: () => mirror(`<path d="M60 230 Q20 170 6 120 Q30 140 40 132 Q44 160 62 158 Q66 186 92 200 Z" fill="#6f787d"/>`),
      front: () => mirror(`<path d="M98 52 Q78 30 86 2 Q96 30 120 40 Z" fill="#8a9397" stroke="#5f686d" stroke-width="2"/>`),
    },
    pearls: {
      label: 'Pearls and shell',
      front: () => [96, 106, 117, 128, 140, 152, 163, 174, 184].map((x, i) =>
        `<circle cx="${x}" cy="${206 + Math.round(10 * Math.sin(Math.PI * i / 8))}" r="5" fill="#fff8f0" stroke="#e8d8c8" stroke-width="1"/>`).join('') +
        `<path d="M170 52 Q190 20 212 52 Q190 60 170 52 Z" fill="#ffb5c5" stroke="#e0789a" stroke-width="2"/><path d="M191 30 L191 56 M181 38 L184 56 M201 38 L198 56" stroke="#e0789a" stroke-width="2"/>`,
    },
    courierStrap: {
      label: 'Courier strap',
      front: () => `<path d="M88 206 L104 200 L214 280 L190 280 Z" fill="#7a4a2a"/>` +
        `<path d="M150 234 a9 9 0 1 1 18 0 l0 8 -5 0 0 -8 a4 4 0 1 0 -8 0 l0 8 -5 0 Z" fill="#c9cfd3"/>`,
    },
    /* ----- Dark Romance Pack ----- */
    rose: {
      label: 'Lapel rose',
      front: () => `<path d="M100 218 L106 240" stroke="#2f7a3b" stroke-width="3.5"/><path d="M103 230 q11 -6 15 3 q-9 5 -15 -3" fill="#3c9a4a"/>` +
        `<circle cx="98" cy="208" r="14" fill="#c2183b"/><path d="M88 207 q10 -13 20 0 q-10 10 -20 0" fill="#e8506e"/><path d="M94 205 q4 -5 8 0" stroke="#8f1028" stroke-width="2" fill="none"/>`,
    },
    leatherJacket: {
      label: 'Leather jacket',
      front: () => mirror(`<path d="M38 280 L42 224 Q58 204 102 200 L124 244 L114 280 Z" fill="#4a3226"/>` +
        `<path d="M102 200 L124 244 L108 238 L90 210 Z" fill="#6b4a38"/>` +
        [214, 226, 238].map(y => `<circle cx="${(y - 200) * 0.5 + 102}" cy="${y}" r="3" fill="#dfe4e8"/>`).join('')),
    },
    bandana: {
      label: 'Bandana',
      front: () => `<path d="M108 194 Q140 206 172 194 L178 208 Q140 262 102 208 Z" fill="#b3261e"/>` +
        `<path d="M170 200 L196 192 L188 210 Z" fill="#8f1d17"/>` +
        [[124, 214], [140, 226], [156, 214], [140, 208], [132, 238], [148, 238]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5" fill="#fff" opacity=".85"/>`).join(''),
    },
    earpiece: {
      label: 'Earpiece',
      front: () => `<circle cx="203" cy="122" r="6" fill="#222"/>` +
        `<path d="M203 128 q-9 7 0 13 q9 6 0 13 q-9 6 0 13 q8 8 -4 34" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    },
    hood: {
      label: 'Dark hood',
      back: () => `<path d="M140 6 Q238 12 234 130 Q232 196 252 280 L28 280 Q48 196 46 130 Q42 12 140 6 Z" fill="#2f3640"/>` +
        `<path d="M140 22 Q220 28 216 130 Q214 180 202 212 L78 212 Q66 180 64 130 Q60 28 140 22 Z" fill="#1c2128"/>`,
    },
    shadowCrown: {
      label: 'Shadow crown',
      front: () => crown('#2a1f3d', '#4a3a66', '#b48cff'),
    },
    plaster: {
      label: 'Cheek plaster',
      front: () => `<g transform="rotate(-30 182 130)"><rect x="162" y="122" width="40" height="16" rx="8" fill="#f6d2ac" stroke="#b88a60" stroke-width="2"/>` +
        `<rect x="175" y="123" width="14" height="14" fill="#e8b386"/></g>`,
    },
    mask: {
      label: 'Domino mask',
      eyewear: true,
      front: () => `<path fill-rule="evenodd" fill="#1d1d26" d="M76 104 Q110 86 140 100 Q170 86 204 104 Q206 128 176 131 Q156 133 140 119 Q124 133 104 131 Q74 128 76 104 Z ` +
        `M95 112 a15 10 0 1 0 30 0 a15 10 0 1 0 -30 0 Z M155 112 a15 10 0 1 0 30 0 a15 10 0 1 0 -30 0 Z"/>` +
        `<path d="M78 108 L60 100 L64 114 Z M202 108 L220 100 L216 114 Z" fill="#1d1d26"/>`,
    },
    /* ----- Fantasy Court Pack ----- */
    goldCrown: {
      label: 'Gold crown',
      front: () => crown('#f2c14e', '#c9962c', '#e0405f'),
    },
    armour: {
      label: 'Knight armour',
      front: () => `<path d="M110 196 L170 196 L178 224 Q140 238 102 224 Z" fill="#cfd6db" stroke="#7d8790" stroke-width="2"/>` +
        mirror(`<path d="M32 244 Q36 202 94 200 Q112 214 106 236 Q70 224 32 244 Z" fill="#b9c2c9" stroke="#7d8790" stroke-width="2"/>` +
          `<circle cx="62" cy="220" r="3" fill="#7d8790"/><circle cx="84" cy="214" r="3" fill="#7d8790"/>`),
    },
    mageHat: {
      label: 'Wizard hat',
      hatBrim: 58,
      front: () => `<path d="M92 64 Q118 30 142 4 Q160 32 188 64 Z" fill="#3b2a7a"/>` +
        `<ellipse cx="140" cy="64" rx="86" ry="13" fill="#2c1f5e"/>` +
        `<path d="M136 26 l2.5 6 6 1.5 -5 3.5 1.5 6 -5 -3.5 -5 3.5 1.5 -6 -5 -3.5 6 -1.5 Z M162 46 l2 4.5 4.5 1 -3.5 2.5 1 4.5 -4 -2.5 -4 2.5 1 -4.5 -3.5 -2.5 4.5 -1 Z M114 50 l1.5 3.5 3.5 1 -3 2 1 3.5 -3 -2 -3 2 1 -3.5 -3 -2 3.5 -1 Z" fill="#ffe36e"/>`,
    },
    goggles: {
      label: 'Flight goggles',
      eyewear: true,
      front: () => `<rect x="78" y="54" width="124" height="10" rx="3" fill="#5a3a22"/>` +
        [118, 162].map(x => `<circle cx="${x}" cy="58" r="17" fill="#b07a45" stroke="#5a3a22" stroke-width="3"/><circle cx="${x}" cy="58" r="11" fill="#8fd3e8"/><circle cx="${x - 4}" cy="54" r="3" fill="#fff" opacity=".8"/>`).join(''),
    },
    elfEars: {
      label: 'Elf ears and leaves',
      front: l => mirror(`<path d="M84 102 L42 64 Q58 112 84 138 Z" fill="${skin(l)}"/>` +
        `<path d="M80 110 L56 82 Q64 112 80 128 Z" fill="#000" opacity=".1"/>` +
        `<path d="M92 50 q-14 -2 -18 -14 q14 0 18 14 Z M104 42 q-10 -8 -8 -20 q12 6 8 20 Z" fill="#5fae5a"/>`),
    },
    bardCap: {
      label: 'Feathered cap',
      front: () => `<path d="M168 30 Q196 0 232 -6 Q206 14 176 36 Z" fill="#f2c14e"/><path d="M176 32 Q204 8 228 -2" stroke="#c9962c" stroke-width="1.5" fill="none"/>` +
        `<ellipse cx="132" cy="36" rx="64" ry="22" fill="#2f7a5b" transform="rotate(-8 132 36)"/>` +
        `<path d="M74 48 Q132 30 192 36 L192 44 Q132 40 76 56 Z" fill="#1f5a42"/>`,
    },
    cloakKey: {
      label: 'Cloak and key',
      back: () => `<path d="M44 260 L54 176 Q96 190 112 206 L140 198 L168 206 Q184 190 226 176 L236 260 Z" fill="#2f5a4c"/>` +
        `<path d="M70 214 L72 192 Q100 200 114 212 L140 206 L166 212 Q180 200 208 192 L210 214 Z" fill="#1f3b33"/>`,
      front: () => `<circle cx="140" cy="208" r="6" fill="none" stroke="#e0b44c" stroke-width="3"/>` +
        `<path d="M140 214 L140 236 M140 228 L147 228 M140 234 L145 234" stroke="#e0b44c" stroke-width="3" stroke-linecap="round"/>`,
    },
    witchHat: {
      label: 'Witch hat',
      hatBrim: 58,
      front: () => `<path d="M96 64 L126 16 Q140 2 160 10 Q150 18 152 30 L184 64 Z" fill="#2b2233"/>` +
        `<ellipse cx="140" cy="66" rx="98" ry="14" fill="#211a28"/>` +
        `<path d="M101 50 L179 50 L183 60 L97 60 Z" fill="#7b4bb7"/><rect x="132" y="48" width="15" height="14" rx="2" fill="none" stroke="#f2c14e" stroke-width="3"/>`,
    },
  };
  function crown(fill, band, gem) {
    return `<path d="M100 44 L94 6 L118 24 L140 -2 L162 24 L186 6 L180 44 Z" fill="${fill}" stroke="${band}" stroke-width="2" stroke-linejoin="round"/>` +
      `<rect x="98" y="38" width="84" height="11" rx="3" fill="${band}"/>` +
      `<circle cx="140" cy="20" r="4.5" fill="${gem}"/><circle cx="118" cy="43" r="3.5" fill="${gem}"/><circle cx="162" cy="43" r="3.5" fill="${gem}"/>`;
  }
})();
/* which add-on each pack character type wears */
const TYPE_ADDONS = {
  // Monster Pack
  wolf: 'wolfEars', mer: 'finEars', vampire: 'fangs', fae: 'pointedEars',
  ghost: 'ghostly', gargoyle: 'stoneHorns', siren: 'pearls', centaur: 'courierStrap',
  // Dark Romance Pack
  mafia: 'rose', biker: 'leatherJacket', outlaw: 'bandana', guard: 'earpiece',
  assassin: 'hood', prince: 'shadowCrown', rival: 'plaster', vigilante: 'mask',
  // Fantasy Court Pack
  royal: 'goldCrown', knight: 'armour', mage: 'mageHat', dragonrider: 'goggles',
  elf: 'elfEars', bard: 'bardCap', spy: 'cloakKey', witch: 'witchHat',
};
/* draws an add-on into an avatar's SVG data URL */
function withAddon(src, key, look = {}) {
  const a = AVATAR_ADDONS[key];
  if (!a || !src.startsWith('data:image/svg+xml')) return src;
  const i = src.indexOf(',') + 1;
  let svg = decodeURIComponent(src.slice(i));
  const open = svg.indexOf('>') + 1, close = svg.lastIndexOf('</svg>');
  let body = svg.slice(open, close);
  if (a.fade) body = `<g opacity="${a.fade}">${body}</g>`;
  if (a.hatBrim) body = `<clipPath id="hatClip"><rect x="-50" y="${a.hatBrim}" width="380" height="400"/></clipPath><g clip-path="url(#hatClip)">${body}</g>`;
  svg = svg.slice(0, open) + (a.back ? a.back(look) : '') + body + (a.front ? a.front(look) : '') + '</svg>';
  return src.slice(0, i) + encodeURIComponent(svg);
}
