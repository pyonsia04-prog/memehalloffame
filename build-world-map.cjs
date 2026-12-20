const fs = require('fs');
const geo = JSON.parse(fs.readFileSync('world-countries.geojson', 'utf8'));
const project = ([lon, lat]) => [Math.round((lon + 180) * 200) / 100, Math.round((85 - lat) * 200) / 100];
const ring = points => points.map((p, i) => `${i ? 'L' : 'M'}${project(p).join(' ')}`).join('') + 'Z';
const shapes = geo.features.filter(f => f.properties.ADMIN !== 'Antarctica').map(f => {
  const p = f.properties;
  const id = (p.ISO_A2 === '-99' ? p.ISO_A2_EH : p.ISO_A2).toLowerCase();
  const polygons = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  return [id, polygons.map(poly => poly.map(ring).join('')).join('')];
});
fs.writeFileSync('world-map.js', '/* Natural Earth 1:110m, public domain. https://www.naturalearthdata.com/downloads/110m-cultural-vectors/110m-admin-0-countries/ */\n' +
  'globalThis.MemeWorldShapes=' + JSON.stringify(shapes) + ';\n');
