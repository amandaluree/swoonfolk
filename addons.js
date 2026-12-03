/* Swoonfolk avatar add-ons: small extra pieces (ears, fangs, horns...) drawn onto the
   cartoon avatars, in the same flat style. Coordinates are the avatar's own 280 x 280 grid:
   head about x 82-198, side ears at x 75 / 205 (y 100-135), eyes y 112, mouth y 147-165,
   neck down to y 200, shoulders below that.
   back(look)  draws behind the avatar (hair covers the base of ears and horns)
   front(look) draws on top
   fade        makes the whole avatar see-through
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
  };
})();
/* which add-on each pack character type wears */
const TYPE_ADDONS = {
  wolf: 'wolfEars', mer: 'finEars', vampire: 'fangs', fae: 'pointedEars',
  ghost: 'ghostly', gargoyle: 'stoneHorns', siren: 'pearls', centaur: 'courierStrap',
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
  svg = svg.slice(0, open) + (a.back ? a.back(look) : '') + body + (a.front ? a.front(look) : '') + '</svg>';
  return src.slice(0, i) + encodeURIComponent(svg);
}
