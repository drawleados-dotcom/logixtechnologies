// Crops and resizes full-size source photos into images/ at high quality.
// After running, re-create the half-size copies used in srcset (e.g. name-1200.jpg).
// Usage: node scripts/prepare-photos.mjs <sourceDir>
// Sources are Pexels photos (free to use); file names are their Pexels ids.
import sharp from "sharp";
import path from "node:path";

const src = process.argv[2];
if (!src) throw new Error("Pass the folder that holds the downloaded source photos.");
const out = "images";
const jpeg = { quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" };

/** crop: [left, top, width, height] in source pixels (optional); size: output width (and height). */
const jobs = [
  { id: 40350770, name: "hero-kharagpur.jpg", crop: [848, 0, 2214, 2768], width: 1600, height: 2000 },
  { id: 4622108, name: "students-laptop.jpg", width: 2400 },
  { id: 267885, name: "graduation.jpg", width: 2400 },
  { id: 37145891, name: "campus-redbrick.jpg", width: 2400 },
  { id: 40259574, name: "students-classroom.jpg", width: 2400 },
  { id: 4308091, name: "hiring-team.jpg", width: 2400 },
  { id: 39006532, name: "campus-students.jpg", width: 2400 },
  { id: 8197553, name: "mentor-lecture.jpg", width: 2400 },
  { id: 7213187, name: "team-office.jpg", width: 2400 },
  { id: 14509186, name: "graduate-portrait.jpg", crop: [2216, 1176, 1600, 1600], width: 480, height: 480 },
];

for (const j of jobs) {
  let img = sharp(path.join(src, `${j.id}.jpg`)).rotate();
  if (j.crop) {
    const [left, top, width, height] = j.crop;
    img = img.extract({ left, top, width, height });
  }
  img = img.resize({ width: j.width, height: j.height, fit: "cover", withoutEnlargement: true });
  const info = await img.jpeg(jpeg).toFile(path.join(out, j.name));
  console.log(`${j.name.padEnd(24)} ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`);
}
