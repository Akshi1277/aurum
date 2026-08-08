const fs = require('fs');
const https = require('https');
const http = require('http');
const path = require('path');

const sites = [
  { id: 'hiranandani', url: 'https://www.hiranandani.com/' },
  { id: 'shapoorji', url: 'https://www.shapoorjipallonji.com/' },
  { id: 'lt', url: 'https://www.ltrealty.com/' },
  { id: 'piramal', url: 'https://www.piramalrealty.com/' },
  { id: 'rustomjee', url: 'https://www.rustomjee.com/' },
  { id: 'kalpataru', url: 'https://www.kalpataru.com/' },
  { id: 'wadhwa', url: 'https://www.thewadhwagroup.com/' },
  { id: 'sattva', url: 'https://www.sattvagroup.in/' },
  { id: 'kraheja', url: 'https://www.krahejacorp.com/' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');

sites.forEach(site => {
  const client = site.url.startsWith('https') ? https : http;
  
  client.get(site.url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
      // Look for og:image or logo in Schema JSON
      let logoUrl = null;
      
      const jsonMatch = data.match(/"logo"\s*:\s*"([^"]+)"/i);
      const ogMatch = data.match(/property="og:image"\s+content="([^"]+)"/i) || data.match(/content="([^"]+)"\s+property="og:image"/i);
      
      if (jsonMatch) {
        logoUrl = jsonMatch[1].replace(/\\/g, '');
      } else if (ogMatch) {
        logoUrl = ogMatch[1];
      }
      
      if (logoUrl) {
        if (!logoUrl.startsWith('http')) {
          const u = new URL(site.url);
          logoUrl = `${u.protocol}//${u.host}${logoUrl.startsWith('/') ? '' : '/'}${logoUrl}`;
        }
        
        const imgClient = logoUrl.startsWith('https') ? https : http;
        const dest = path.join(dir, `${site.id}_official.png`);
        
        imgClient.get(logoUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (imgRes) => {
          const file = fs.createWriteStream(dest);
          imgRes.pipe(file);
          file.on('finish', () => {
            file.close();
            console.log(`DOWNLOADED REAL LOGO FOR: ${site.id}`);
          });
        }).on('error', e => console.log(`Err downloading ${site.id}: ${e.message}`));
      } else {
        console.log(`Could not find logo on site for ${site.id}`);
      }
    });
  }).on('error', e => console.log(`Err fetching site ${site.id}: ${e.message}`));
});
