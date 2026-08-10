/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const companies = [
  { name: 'VORTEX', color: '#3B82F6', shape: '<circle cx="30" cy="50" r="20" fill="currentColor"/>' },
  { name: 'SYNTH', color: '#8B5CF6', shape: '<rect x="10" y="30" width="40" height="40" rx="8" fill="currentColor"/>' },
  { name: 'AURA', color: '#10B981', shape: '<polygon points="30,20 50,70 10,70" fill="currentColor"/>' },
  { name: 'QUANTUM', color: '#F59E0B', shape: '<circle cx="30" cy="50" r="20" fill="none" stroke="currentColor" stroke-width="8"/><circle cx="30" cy="50" r="8" fill="currentColor"/>' },
  { name: 'OMNI', color: '#EF4444', shape: '<path d="M10,50 Q30,10 50,50 T90,50" fill="none" stroke="currentColor" stroke-width="8"/>' },
  { name: 'LUMINA', color: '#EC4899', shape: '<polygon points="30,10 50,50 30,90 10,50" fill="currentColor"/>' },
  { name: 'ZENITH', color: '#6366F1', shape: '<rect x="15" y="15" width="30" height="30" fill="currentColor" transform="rotate(45 30 30)"/><rect x="35" y="35" width="30" height="30" fill="none" stroke="currentColor" stroke-width="6" transform="rotate(45 50 50)"/>' },
  { name: 'CYPHER', color: '#14B8A6', shape: '<circle cx="30" cy="50" r="15" fill="currentColor"/><circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="6"/>' },
  { name: 'ECHO', color: '#F43F5E', shape: '<path d="M10,30 L30,50 L10,70 M30,30 L50,50 L30,70" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' },
  { name: 'NEXA', color: '#8B5CF6', shape: '<rect x="10" y="20" width="15" height="60" fill="currentColor"/><rect x="35" y="20" width="15" height="60" fill="currentColor"/>' },
  { name: 'STRATOS', color: '#3B82F6', shape: '<polygon points="10,80 30,20 50,80" fill="none" stroke="currentColor" stroke-width="8"/><polygon points="20,80 30,50 40,80" fill="currentColor"/>' },
  { name: 'VELOCITY', color: '#F59E0B', shape: '<path d="M10,50 L40,20 L50,50 L20,80 Z" fill="currentColor" font-style="italic"/>' },
  { name: 'HORIZON', color: '#10B981', shape: '<circle cx="30" cy="50" r="20" fill="currentColor"/><rect x="10" y="50" width="40" height="20" fill="#ffffff"/>' },
  { name: 'EQUINOX', color: '#6366F1', shape: '<path d="M10,50 A 20 20 0 0 1 50 50 A 20 20 0 0 0 90 50" fill="none" stroke="currentColor" stroke-width="8"/>' },
  { name: 'PRISM', color: '#EC4899', shape: '<polygon points="10,20 50,20 30,80" fill="currentColor"/>' },
];

const dir = path.join(__dirname, 'public/images/partners');

companies.forEach((company, index) => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 100" width="250" height="100">
  <g style="color: ${company.color}">
    ${company.shape}
  </g>
  <text x="80" y="62" font-family="Arial, Helvetica, sans-serif" font-weight="900" font-size="32" letter-spacing="4" fill="#ffffff">${company.name}</text>
</svg>`;

  fs.writeFileSync(path.join(dir, `partner-${index + 1}.svg`), svg);
  console.log(`Created partner-${index + 1}.svg`);
});
