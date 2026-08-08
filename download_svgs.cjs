const fs = require('fs');
const https = require('https');
const path = require('path');

const wikimediaFiles = [
  { id: 'dlf', url: 'https://upload.wikimedia.org/wikipedia/commons/1/18/DLF_logo.svg' },
  { id: 'tata', url: 'https://upload.wikimedia.org/wikipedia/commons/8/8e/Tata_logo.svg' },
  { id: 'godrej', url: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Godrej_Logo.svg' },
  { id: 'adani', url: 'https://upload.wikimedia.org/wikipedia/commons/5/53/Adani_logo.svg' },
  { id: 'shapoorji', url: 'https://upload.wikimedia.org/wikipedia/commons/e/eb/Shapoorji_Pallonji_Group_logo.svg' },
  { id: 'lt', url: 'https://upload.wikimedia.org/wikipedia/commons/e/e5/L%26T.svg' },
  { id: 'mahindra', url: 'https://upload.wikimedia.org/wikipedia/commons/8/8b/Mahindra_Rise_logo.svg' },
  { id: 'puravankara', url: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Puravankara_Limited.svg' }
];

const dir = path.join(__dirname, 'public', 'images', 'logos');

wikimediaFiles.forEach(builder => {
  const dest = path.join(dir, `${builder.id}.svg`);
  const options = {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    }
  };

  https.get(builder.url, options, (res) => {
    if (res.statusCode === 200) {
      const file = fs.createWriteStream(dest);
      res.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log(`Downloaded crisp SVG for: ${builder.id}`);
      });
    } else {
      console.log(`Failed SVG download for ${builder.id}: ${res.statusCode}`);
    }
  }).on('error', (err) => {
    console.log(`Error downloading ${builder.id}: ${err.message}`);
  });
});
