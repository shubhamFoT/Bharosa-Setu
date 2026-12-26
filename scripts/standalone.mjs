import { readFileSync, writeFileSync } from 'node:fs'
import { basename } from 'node:path'
function load(path) {
  return readFileSync('dist/' + path, 'utf8')
}
function data(file, mime) {
  return (
    'data:' +
    mime +
    ';base64,' +
    readFileSync('dist/' + file).toString('base64')
  )
}
const html = load('index.html')
  .replace(/<script [^>]*src="([^"]+)"[^>]*><\/script>/, (_, src) => {
    const code = load('assets/' + basename(src)).replace(
      /(?:\.\/|\/[\w.-]+\/|\/)family\.png/g,
      () => data('family.png', 'image/png'),
    )
    return (
      '<script type="module">' +
      code.replace(/<\/script/gi, '<\\/script') +
      '</script>'
    )
  })
  .replace(/<link rel="stylesheet" [^>]*href="([^"]+)"[^>]*>/, (_, href) => {
    const css = load('assets/' + basename(href)).replace(
      /url\(([^()]+\.(?:woff2|svg))\)/g,
      (_, file) =>
        'url(' +
        (file.endsWith('.svg')
          ? data('sky.svg', 'image/svg+xml')
          : data('assets/' + basename(file), 'font/woff2')) +
        ')',
    )
    return '<style>' + css + '</style>'
  })
writeFileSync('dist/Bharosa-Setu.html', html)
