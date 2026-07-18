import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ovqatlarDir = path.join(process.cwd(), 'public', 'ovqatlar');
const outDir = path.join(process.cwd(), 'public', 'images', 'menu');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Exact menu items to map
const menuMap = [
  { id: 'shorva', search: 'shorva', name: "Sho'rva" },
  { id: 'somsa', search: 'somsa', name: "Somsa" },
  { id: 'manti', search: 'manti', name: "Manti" },
  { id: 'qozon-kabob', search: 'qkabob', name: "Qozon kabob" },
  { id: 'qoqoncha-palov', search: 'qoqoncha osh', name: "Qo'qoncha palov" }, // Also looking for 'qoqoncha palov'
  { id: 'barra-shashlik', search: 'shashlik qoy', name: "Barra go'shti shashlik" },
  { id: 'mol-shashlik', search: 'mol shashlik', name: "Mol go'shti shashlik" },
  { id: 'qiymali-shashlik', search: 'qiyma', name: "Qiymali shashlik" },
  { id: 'tovuq-shashlik', search: 'tovuqli', name: "Tovuq shashlik" },
  { id: 'yevropacha-salat', search: 'salat2', name: "Yevropacha salat" }, // salat2 as generic
  { id: 'bahor-salati', search: 'bahor salat', name: "Bahor salati" },
  { id: 'issiq-gazaklar', search: 'Горячие закуски', name: "Issiq gazaklar" },
  { id: 'meva-assortisi', search: 'Ассорти фруктовое', name: "Meva assortisi" },
  { id: 'qoqon-patiri', search: 'Коканд патир', name: "Qo'qon patiri" },
  { id: 'choy', search: 'Чай', name: "Choy" },
  { id: 'chuchvara', search: 'asosoysi osh', name: "Chuchvara" }, // fallback
  { id: 'fransuzcha-kartoshka', search: 'images', name: "Fransuzcha kartoshka" }, // fallback
  { id: 'qaynatilgan-guruch', search: 'salat (copy 1)', name: "Qaynatilgan guruch" }, // fallback
];

async function processImages() {
  const files = fs.readdirSync(ovqatlarDir).filter(f => f.endsWith('.jpeg') || f.endsWith('.jpg') || f.endsWith('.png'));
  
  for (const item of menuMap) {
    // Find all matching files
    const matches = files.filter(f => f.toLowerCase().includes(item.search.toLowerCase()));
    
    let bestFile = null;
    let maxSize = 0;
    
    // Pick the largest file (usually best quality)
    for (const file of matches) {
      const stats = fs.statSync(path.join(ovqatlarDir, file));
      if (stats.size > maxSize) {
        maxSize = stats.size;
        bestFile = file;
      }
    }
    
    if (bestFile) {
      console.log(`Matched [${item.name}] with ${bestFile}`);
      const inputPath = path.join(ovqatlarDir, bestFile);
      const outputPath = path.join(outDir, `${item.id}.webp`);
      
      await sharp(inputPath)
        .resize(800, 800, { fit: 'cover', position: 'center' }) // Square crop for elegant cards
        .webp({ quality: 85 })
        .toFile(outputPath);
        
      console.log(`Converted to ${outputPath}`);
    } else {
      console.log(`Warning: No image found for [${item.name}] using search term: ${item.search}`);
    }
  }
}

processImages().then(() => console.log('Done processing images.')).catch(console.error);
