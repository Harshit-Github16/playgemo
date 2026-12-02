import fs from 'fs';

// Minimal 1x1 PNG transparent / indigo
const pngBuffer = Buffer.from(
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkWL5+PQAHOQISy55nOAAAAABJRU5ErkJggg==',
  'base64'
);

// Minimal 1x1 JPEG
const jpgBuffer = Buffer.from(
  '/9j/4AAQSkZJRgABAQEASABIAAD/2wBDAP//////////////////////////////////////////////////////////////////////////////////////wgALCAABAAEBAREA/8QAFBABAAAAAAAAAAAAAAAAAAAAAP/aAAgBAQABPxA=',
  'base64'
);

fs.writeFileSync('public/images/logo.png', pngBuffer);
fs.writeFileSync('public/images/og-default.jpg', jpgBuffer);
fs.writeFileSync('public/favicon.ico', pngBuffer);
console.log('Static fallback assets written successfully.');

