const fs = require('fs');
const https = require('https');
const path = require('path');

const companies = [
  { id: 'prestige', slug: 'prestige-estates-projects-limited' },
  { id: 'mahindra', slug: 'mahindra-lifespace-developers-limited' },
  { id: 'lt', slug: 'larsen-toubro' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');

companies.forEach(builder => {
  const pageUrl = `https://companieslogo.com/${builder.slug}/logo/`;
  
  https.get(pageUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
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
        console.log(`No match for ${builder.id}`);
      }
    });
  });
});
