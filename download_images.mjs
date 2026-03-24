import fs from 'fs';
import https from 'https';
import path from 'path';

const imagesDirectory = path.join(process.cwd(), 'public', 'images');
if (!fs.existsSync(imagesDirectory)) {
  fs.mkdirSync(imagesDirectory, { recursive: true });
}

const images = [
  { name: 'hero.jpg', url: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?q=80&w=2070&auto=format&fit=crop' },
  { name: 'pano-1.jpg', url: 'https://images.unsplash.com/photo-1512413914441-df07dbf1725b?q=80&w=2600&auto=format&fit=crop' },
  { name: 'pano-2.jpg', url: 'https://images.unsplash.com/photo-1544365558-35aa4afcf11f?q=80&w=2600&auto=format&fit=crop' },
  { name: 'gallery-1.jpg', url: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?q=80&w=1400&auto=format&fit=crop' },
  { name: 'gallery-2.jpg', url: 'https://images.unsplash.com/photo-1565992441121-4367c2967103?q=80&w=1400&auto=format&fit=crop' },
  { name: 'gallery-3.jpg', url: 'https://images.unsplash.com/photo-1610484501460-aee8507ba5fc?q=80&w=1400&auto=format&fit=crop' },
  { name: 'gallery-4.jpg', url: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?q=80&w=1400&auto=format&fit=crop' },
  { name: 'gallery-5.jpg', url: 'https://images.unsplash.com/photo-1504280656669-7c8fcb0a1f9a?q=80&w=1400&auto=format&fit=crop' },
  { name: 'gallery-6.jpg', url: 'https://images.unsplash.com/photo-1548684206-ce6928cf69e9?q=80&w=1400&auto=format&fit=crop' },
  { name: 'kai.jpg', url: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?q=80&w=1400&auto=format&fit=crop' }
];

const downloadImage = (filename, url) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(path.join(imagesDirectory, filename));
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlinkSync(path.join(imagesDirectory, filename));
      reject(err);
    });
  });
};

const run = async () => {
  for (const img of images) {
    try {
      await downloadImage(img.name, img.url);
      console.log(`Downloaded ${img.name}`);
    } catch (e) {
      console.error(`Failed to download ${img.name}`, e);
    }
  }
};

run();
