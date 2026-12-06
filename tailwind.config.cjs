// Build-time utilities; source templates remain the canonical class inventory.
const fs = require('node:fs');
const vm = require('node:vm');
const context = { window: {}, tailwind: {} };
vm.runInNewContext(fs.readFileSync('./src/config/tailwind.config.js', 'utf8'), context);
module.exports = {
  ...context.tailwind.config,
  // Tailwind 3 otherwise leaves hover states latched after taps.
  future: { hoverOnlyWhenSupported: true },
  content: ['./index.html', './src/**/*.js'],
  // These palettes are composed by app templates at runtime.
  safelist: [{ pattern: /^(bg|text|border)-(red|orange|amber|yellow|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|pink|rose|gray|slate|zinc)-(50|100|200|300|400|500|600|700|800|900|950)$/, variants: ['hover'] }],
};
