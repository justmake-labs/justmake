export default {
  '*.{js,mjs,cjs,jsx,ts,tsx,json,jsonc,css,yml,yaml,svg}':
    'biome check --write --no-errors-on-unmatched',
  '*.rs': 'rustfmt --edition 2024 --check --config skip_children=true',
}
