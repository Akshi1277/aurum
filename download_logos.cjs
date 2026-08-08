const fs = require('fs');
const https = require('https');
const path = require('path');

const builders = [
  { id: 'dlf', domain: 'dlf.in' },
  { id: 'lodha', domain: 'lodhagroup.in' },
  { id: 'godrej', domain: 'godrejproperties.com' },
  { id: 'prestige', domain: 'prestigeconstructions.com' },
  { id: 'sobha', domain: 'sobha.com' },
  { id: 'brigade', domain: 'brigadegroup.com' },
  { id: 'hiranandani', domain: 'hiranandani.com' },
  { id: 'oberoi', domain: 'oberoirealty.com' },
  { id: 'puravankara', domain: 'puravankara.com' },
  { id: 'kraheja', domain: 'krahejacorp.com' },
  { id: 'tata', domain: 'tatahousing.com' },
  { id: 'mahindra', domain: 'mahindralifespaces.com' },
  { id: 'shapoorji', domain: 'shapoorjipallonji.com' },
  { id: 'piramal', domain: 'piramalrealty.com' },
  { id: 'lt', domain: 'ltrealty.com' },
  { id: 'rustomjee', domain: 'rustomjee.com' },
  { id: 'kalpataru', domain: 'kalpataru.com' },
  { id: 'wadhwa', domain: 'thewadhwagroup.com' },
  { id: 'sattva', domain: 'sattvagroup.in' },
  { id: 'adani', domain: 'adanirealty.com' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');
if (!fs.existsSync(dir)){
    fs.mkdirSync(dir, { recursive: true });
}

builders.forEach(builder => {
  // Using Google's highly reliable favicon/logo CDN which bypasses adblockers
  const url = `https://t0.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=http://${builder.domain}&size=128`;
  const dest = path.join(dir, `${builder.id}.png`);
  
  https.get(url, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded Google Logo for: ${builder.id}`);
      });
    } else {
      console.log(`Failed to download ${builder.id}: ${res.statusCode}`);
    }
  }).on('error', (err) => {
    console.log(`Error downloading ${builder.id}: ${err.message}`);
  });
});
