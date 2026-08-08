const fs = require('fs');
const https = require('https');
const path = require('path');

const companies = [
  { id: 'dlf', slug: 'dlf' },
  { id: 'lodha', slug: 'lodha-group' },
  { id: 'godrej', slug: 'godrej-properties' },
  { id: 'prestige', slug: 'prestige-estates-projects' },
  { id: 'sobha', slug: 'sobha' },
  { id: 'brigade', slug: 'brigade-enterprises' },
  { id: 'oberoi', slug: 'oberoi-realty' },
  { id: 'puravankara', slug: 'puravankara' },
  { id: 'mahindra', slug: 'mahindra-lifespace-developers' },
  { id: 'lt', slug: 'larsen-toubro' },
  { id: 'adani', slug: 'adani-enterprises' },
  { id: 'tata', stroke: 'tata-consultancy-services' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

function fetchLogo(builder) {
  const pageSlug = builder.slug || builder.stroke;
  const pageUrl = `https://companieslogo.com/${pageSlug}/logo/`;
  
  const req = https.get(pageUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      // Extract original PNG/SVG logo
      const match = data.match(/\/img\/orig\/[^"]+?\.(?:png|svg)\?t=\d+/);
      if (match) {
        const imgUrl = `https://companieslogo.com${match[0]}`;
        const ext = imgUrl.includes('.svg') ? '.svg' : '.png';
        const dest = path.join(dir, `${builder.id}${ext}`);
        
        https.get(imgUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (imgRes) => {
          const file = fs.createWriteStream(dest);
          imgRes.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log(`SUCCESS: Official high-res logo downloaded for ${builder.id}`);
          });
        });
      } else {
        console.log(`No image match found for ${builder.id}`);
      }
    });
  });
  req.on('error', err => console.log(`Error fetching ${builder.id}: ${err.message}`));
}

companies.forEach(fetchLogo);
