const sharp = require('sharp'), fs = require('fs'), path = require('path')
const pub = path.join(__dirname, '../public'), src = path.join(__dirname, '../src/assets')
const svg = (w, h, body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)
;(async () => {
  await sharp(svg(1200, 630, `<rect width="1200" height="630" fill="#111310"/><circle cx="980" cy="120" r="260" fill="#c6a77a" opacity=".12"/>
  <rect x="80" y="210" width="90" height="3" fill="#c6a77a"/>
  <text x="80" y="300" font-family="Arial" font-size="72" font-weight="700" fill="#f2f0e9">International lighting</text>
  <text x="80" y="390" font-family="Arial" font-size="72" font-weight="700" fill="#f2f0e9">expertise, delivered on site.</text>
  <text x="80" y="520" font-family="Arial" font-size="30" fill="#c6a77a">Modern Specialties for Projects · Riyadh · Jeddah · Dammam</text>`)).jpeg({ quality: 88 }).toFile(path.join(pub, 'og-image.jpg'))
  const logo = svg(480, 140, `<rect width="480" height="140" fill="none"/><text x="0" y="100" font-family="Arial" font-size="104" font-weight="700" fill="#c6a77a" letter-spacing="6">MSP</text>`)
  await sharp(logo).png().toFile(path.join(pub, 'logo.png'))
  await sharp(logo).webp().toFile(path.join(src, 'logo.webp'))
  await sharp(svg(256, 256, `<rect width="256" height="256" fill="#111310"/><rect x="64" y="200" width="128" height="6" fill="#c6a77a"/><text x="128" y="158" text-anchor="middle" font-family="Arial" font-size="96" font-weight="700" fill="#f2f0e9">MSP</text>`)).png().toFile(path.join(pub, 'favicon.png'))
  console.log('OG image, logo and favicon generated')
})()
