// Schémas de survie : SVG au trait blanc, redessinés d'après les schémas classiques.
(function () {
  const S = 'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const svg = (body) => `<svg viewBox="0 0 320 240" ${S}>${body}</svg>`;
  const T = (x, y, s, a) => `<text x="${x}" y="${y}" stroke="none"${a ? ` text-anchor="${a}"` : ''}>${s}</text>`;
  const lead = (d) => `<path d="${d}" stroke="#48484a" stroke-width="1"/>`;
  const range = (n) => Array.from({ length: n }, (_, i) => i);
  window.SCHEMAS = {
    eau: svg(`<path d="M70 20 H170"/><path d="M75 20 V150 Q75 168 105 176 V196 H135 V176 Q165 168 165 150 V20"/>
      <path d="M78 52 H162 M78 92 H162 M78 128 H162" stroke="#8e8e93"/><path d="M80 158 Q120 170 160 158" stroke="#8e8e93"/>
      <g fill="#8e8e93" stroke="none">${range(7).map(i => `<circle cx="${88 + i * 12}" cy="${40 + (i % 2) * 6}" r="4.5"/>`).join('')}${range(22).map(i => `<circle cx="${84 + (i % 11) * 7}" cy="${66 + Math.floor(i / 11) * 12}" r="1.4"/>`).join('')}</g>
      <g fill="#48484a" stroke="none">${range(6).map(i => `<rect x="${86 + i * 13}" y="${100 + (i % 2) * 10}" width="8" height="8" rx="2"/>`).join('')}</g>
      <path d="M86 140 H154 M88 148 H152" stroke="#d1d1d6" stroke-dasharray="4 4"/>
      <path d="M120 204 V214" stroke="#64d2ff"/><path d="M95 218 V236 H145 V218"/><path d="M120 2 V12 M114 8 L120 14 L126 8" stroke="#64d2ff"/>
      ${lead('M166 42 H200 M166 74 H200 M166 110 H200 M162 152 H200 M148 226 H200')}
      ${T(206, 46, 'Gravier')}${T(206, 78, 'Sable fin')}${T(206, 114, 'Charbon de bois')}${T(206, 156, 'Tissu / coton')}${T(206, 230, 'Eau à faire bouillir')}`),
    feu: svg(`<path d="M20 206 H300" stroke="#48484a"/>
      ${[[70, 204, 150, 40], [240, 204, 170, 40], [100, 206, 156, 52], [214, 206, 164, 52]].map(l => `<path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke-width="7" stroke="#8e8e93"/>`).join('')}
      ${[[112, 204, 158, 86], [208, 204, 162, 86], [130, 206, 159, 92], [190, 206, 161, 92], [160, 206, 160, 84]].map(l => `<path d="M${l[0]} ${l[1]} L${l[2]} ${l[3]}" stroke-width="2.5"/>`).join('')}
      <path d="M136 204 Q140 176 160 172 Q180 176 184 204 Z" stroke="#ff9f0a" stroke-dasharray="3 3"/>
      <path d="M156 198 Q150 186 160 178 Q168 188 162 198" stroke="#ff9f0a" fill="#ff9f0a" fill-opacity=".25"/>
      ${lead('M186 190 H250 M178 120 H250 M216 70 H250')}${T(256, 194, 'Amadou')}${T(256, 124, 'Petit bois')}${T(256, 74, 'Bûches')}${T(22, 230, 'Ouverture face au vent')}`),
    appentis: svg(`<path d="M20 205 H300" stroke="#48484a"/>
      <path d="M60 205 V40 M200 205 V40" stroke-width="6" stroke="#8e8e93"/><path d="M45 60 Q60 30 75 60 M185 60 Q200 30 215 60" stroke="#8e8e93"/>
      <path d="M50 100 H210" stroke-width="4"/>
      ${range(8).map(i => `<path d="M${60 + i * 20} 100 L${120 + i * 20} 205"/>`).join('')}
      ${range(14).map(i => `<path d="M${80 + i * 12} ${130 + (i % 3) * 22} q6 -8 12 0" stroke="#30d158" stroke-width="1.5"/>`).join('')}
      <path d="M300 140 H262 M270 132 L262 140 L270 148" stroke="#64d2ff"/>
      ${lead('M120 100 V80')}${T(120, 74, 'Perche', 'middle')}${T(300, 128, 'Vent', 'end')}${T(22, 230, 'Branches et feuillage, dos au vent')}`),
    ombre: svg(`<path d="M30 80 H290" stroke="#48484a" stroke-dasharray="4 6"/>
      <circle cx="160" cy="200" r="7" fill="#fff"/><path d="M160 200 L100 84 M160 200 L220 84" stroke="#8e8e93" stroke-dasharray="5 5"/>
      <circle cx="100" cy="80" r="8"/><circle cx="220" cy="80" r="8"/>${T(100, 84, '1', 'middle')}${T(220, 84, '2', 'middle')}
      <path d="M232 80 H285 M277 73 L285 80 L277 87" stroke="#ff9f0a"/><path d="M160 80 V28 M153 36 L160 28 L167 36" stroke="#64d2ff"/>
      ${T(172, 32, 'Nord')}${T(286, 100, 'Est', 'end')}${T(36, 100, 'Ouest')}${T(176, 214, 'Bâton (vu de dessus)')}${T(64, 146, 'Ombres')}`),
    dakota: svg(`<path d="M20 90 H60 M120 90 H190 M220 90 H300" stroke="#8e8e93"/>
      <path d="M60 90 V180 Q90 192 120 180 V90"/><path d="M190 90 L120 170 M220 90 L130 182" />
      <path d="M78 178 Q74 150 90 136 Q106 152 102 178" stroke="#ff9f0a" fill="#ff9f0a" fill-opacity=".25"/>
      <path d="M70 140 L110 140 M70 128 H110" stroke="#8e8e93" stroke-width="4"/>
      <path d="M270 60 L215 105 M222 92 L214 106 L229 103" stroke="#64d2ff"/><path d="M180 120 L150 152" stroke="#64d2ff" stroke-dasharray="4 4"/>
      <path d="M90 84 Q84 60 92 40 M100 84 Q108 64 100 46" stroke="#48484a"/>
      ${T(90, 210, 'Foyer', 'middle')}${T(248, 50, 'Air (côté vent)', 'middle')}${T(130, 34, 'Peu de fumée')}`),
    solaire: svg(`<path d="M20 205 H300" stroke="#48484a"/>
      <path d="M110 200 L230 100" stroke-width="7"/><path d="M215 113 V205 M150 167 V205" stroke="#8e8e93"/>
      <path d="M110 200 H180" stroke="#8e8e93" stroke-dasharray="4 4"/><path d="M162 200 A52 52 0 0 0 150 167" stroke="#ff9f0a"/>
      <circle cx="56" cy="56" r="18" stroke="#ffd60a"/>${range(8).map(i => { const a = i * Math.PI / 4; return `<path d="M${56 + Math.cos(a) * 25} ${56 + Math.sin(a) * 25} L${56 + Math.cos(a) * 33} ${56 + Math.sin(a) * 33}" stroke="#ffd60a"/>`; }).join('')}
      <path d="M80 76 L150 130" stroke="#ffd60a" stroke-dasharray="4 5"/>
      ${T(170, 190, '≈ latitude')}${T(236, 94, 'Panneau')}${T(22, 230, '← Sud (hémisphère nord)')}`),
    polaire: svg(`${[[16, 168], [38, 160], [58, 168], [85, 180], [80, 210], [110, 213], [125, 183]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="${i > 4 ? 5 : 4}" fill="#fff" stroke="none"/>`).join('')}
      <path d="M16 168 L38 160 L58 168 L85 180 L80 210 L110 213 L125 183 L85 180" stroke="#8e8e93" stroke-width="1.2"/>
      <path d="M125 183 L208 30" stroke="#64d2ff" stroke-dasharray="5 6"/>
      <circle cx="212" cy="24" r="7" fill="#ffd60a" stroke="none"/>
      ${[[240, 40], [262, 52], [276, 72], [300, 70], [305, 95], [282, 98]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.5" fill="#8e8e93" stroke="none"/>`).join('')}
      <path d="M212 24 L240 40 L262 52 L276 72 L300 70 L305 95 L282 98 L276 72" stroke="#48484a" stroke-width="1"/>
      ${T(200, 20, 'Étoile polaire', 'end')}${T(10, 234, 'Grande Ourse')}${T(176, 120, '× 5')}${T(300, 120, 'Petite Ourse', 'end')}`),
    alambic: svg(`<path d="M10 80 H50 M270 80 H310" stroke="#8e8e93"/><path d="M50 80 Q60 190 160 196 Q260 190 270 80" stroke="#8e8e93"/>
      <path d="M40 78 L160 150 L280 78" stroke="#64d2ff"/><circle cx="160" cy="146" r="6" fill="#8e8e93" stroke="none"/>
      <path d="M142 165 V192 H178 V165"/><path d="M160 156 V160" stroke="#64d2ff"/>
      ${range(6).map(i => `<path d="M${70 + i * 10 + (i > 2 ? 120 : 0)} 170 q-6 -14 0 -24 q6 10 0 24" stroke="#30d158" stroke-width="1.5"/>`).join('')}
      <circle cx="40" cy="30" r="14" stroke="#ffd60a"/>
      ${lead('M220 100 L255 70')}${T(258, 66, 'Bâche')}${lead('M166 146 L215 130')}${T(218, 134, 'Caillou')}${T(160, 222, 'Récipient', 'middle')}${T(30, 196, 'Végétation')}`),
    tente: svg(`<path d="M20 205 H300" stroke="#48484a"/><path d="M20 70 H300" stroke="#8e8e93"/>
      <path d="M20 40 V205 M300 40 V205" stroke-width="6" stroke="#8e8e93"/>
      <path d="M160 70 L70 200 M160 70 L250 200" stroke-width="3"/><path d="M160 70 L120 200 M160 70 L200 200" stroke="#48484a"/>
      <path d="M70 200 L60 214 M250 200 L260 214" stroke="#ff9f0a"/><path d="M95 198 H225" stroke="#30d158" stroke-width="4"/>
      ${T(170, 62, 'Corde')}${T(228, 150, 'Bâche')}${T(160, 230, 'Isolant au sol', 'middle')}${T(30, 230, 'Piquets')}`),
    montre: svg(`<circle cx="150" cy="125" r="85"/><circle cx="150" cy="125" r="4" fill="#fff"/>
      ${range(12).map(i => { const a = i * Math.PI / 6 - Math.PI / 2; return `<path d="M${150 + Math.cos(a) * 74} ${125 + Math.sin(a) * 74} L${150 + Math.cos(a) * 82} ${125 + Math.sin(a) * 82}" stroke="#8e8e93"/>`; }).join('')}
      ${T(150, 60, '12', 'middle')}
      <path d="M150 125 L203 155" stroke-width="5"/><path d="M150 125 L150 70" stroke="#8e8e93" stroke-dasharray="4 4"/>
      <path d="M150 125 L237 75" stroke="#ff9f0a" stroke-width="2.5"/>
      <circle cx="268" cy="190" r="14" stroke="#ffd60a"/><path d="M210 160 L250 182" stroke="#ffd60a" stroke-dasharray="4 5"/>
      ${T(242, 72, 'Sud')}${T(268, 222, 'Soleil', 'middle')}${T(10, 230, 'Petite aiguille vers le soleil')}`),
    cabane: svg(`<path d="M20 205 H300" stroke="#48484a"/>
      ${range(4).map(i => i % 2 === 0 ? `<circle cx="100" cy="${194 - i * 26}" r="11" stroke="#8e8e93" stroke-width="3"/><circle cx="220" cy="${194 - i * 26}" r="11" stroke="#8e8e93" stroke-width="3"/>` : `<rect x="86" y="${183 - i * 26}" width="148" height="20" rx="10" stroke="#8e8e93" stroke-width="3"/>`).join('')}
      <path d="M150 200 Q142 176 160 160 Q178 176 170 200" stroke="#ff9f0a" fill="#ff9f0a" fill-opacity=".25"/>
      ${lead('M238 115 H260')}${T(264, 119, 'Bûchettes')}${T(264, 135, 'croisées')}${lead('M176 196 H260')}${T(264, 200, 'Amadou')}`),
    pluie: svg(`<path d="M30 100 L110 40 L190 100"/><path d="M40 100 V200 H180 V100" stroke="#8e8e93"/>
      <path d="M186 104 H214 V112" stroke-width="3"/><path d="M210 112 V150 H250" />
      <path d="M230 150 V176" stroke="#ff9f0a"/><rect x="236" y="150" width="60" height="70" rx="6"/>
      <path d="M240 186 H292" stroke="#64d2ff" stroke-dasharray="4 4"/><path d="M296 205 H308" />
      ${range(5).map(i => `<path d="M${60 + i * 25} 14 l-6 14" stroke="#64d2ff"/>`).join('')}
      ${T(220, 98, 'Gouttière')}${T(150, 186, 'Premier flot', '')}${lead('M226 172 H214 V180')}${T(266, 238, 'Cuve', 'middle')}${T(256, 142, 'Filtre')}`),
    triangle: svg(`<path d="M160 40 L60 200 L260 200 Z" stroke="#48484a" stroke-dasharray="6 6"/>
      ${[[160, 40], [60, 200], [260, 200]].map(p => `<path d="M${p[0] - 12} ${p[1] + 10} Q${p[0] - 14} ${p[1] - 10} ${p[0]} ${p[1] - 26} Q${p[0] + 14} ${p[1] - 10} ${p[0] + 12} ${p[1] + 10} Z" stroke="#ff9f0a" fill="#ff9f0a" fill-opacity=".25"/>`).join('')}
      ${T(160, 226, '≈ 30 m', 'middle')}${T(90, 120, '≈ 30 m', 'end')}${T(230, 120, '≈ 30 m')}`),
    batterie: svg(`${[[30, 70], [90, 70], [190, 50], [190, 130]].map(p => `<rect x="${p[0]}" y="${p[1]}" width="50" height="34" rx="4"/>${T(p[0] + 25, p[1] + 22, '12 V', 'middle')}`).join('')}
      <path d="M80 87 H90" stroke="#ff9f0a" stroke-width="3"/>
      <path d="M180 60 H170 V140 H190 M240 60 H260 V140 H240" stroke="#ff9f0a" stroke-width="3"/>
      ${T(85, 140, 'En série', 'middle')}${T(85, 160, '= 24 V', 'middle')}${T(215, 196, 'En parallèle', 'middle')}${T(215, 216, '= 12 V, capacité × 2', 'middle')}`),
    regle3: svg(`${[['3 min', 'sans air'], ['3 h', 'sans abri, par grand froid'], ['3 jours', 'sans eau'], ['3 semaines', 'sans nourriture']].map((r, i) => `<circle cx="40" cy="${40 + i * 52}" r="18" stroke="${['#64d2ff', '#ff9f0a', '#0a84ff', '#30d158'][i]}"/>${T(40, 44 + i * 52, '3', 'middle')}${T(74, 38 + i * 52, r[0])}${T(74, 54 + i * 52, r[1])}`).join('')}`),
    compost: svg(`<path d="M30 40 V200 H210 V40" stroke-width="3"/>
      ${range(5).map(i => `<rect x="34" y="${52 + i * 29}" width="172" height="27" stroke="none" fill="${i % 2 ? '#30d158' : '#8e5a2b'}" fill-opacity="${i % 2 ? .35 : .45}"/>`).join('')}
      ${range(6).map(i => `<path d="M${42 + i * 28} 30 q6 -8 12 0" stroke="#48484a"/>`).join('')}
      ${T(218, 70, 'Brun :')}${T(218, 86, 'feuilles,')}${T(218, 102, 'carton')}${T(218, 128, 'Vert :')}${T(218, 144, 'épluchures')}${T(120, 226, 'Deux fois plus de brun que de vert', 'middle')}`)
  };
})();
