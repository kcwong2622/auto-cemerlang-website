const BROCHURE_BASE_URL = 'https://pub-4defa58255af4ac99fe47760073c7af4.r2.dev';

const brochureFiles = [
  { brand: 'Jetour', slug: 'jetour', model: 'T1', path: 'Car Brochure/Jetour/T1 Brochure_Booklet_NEW_FA_E.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Alphard / Vellfire', path: 'Car Brochure/Toyota/Alphard Vellfire Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'bZ4X', path: 'Car Brochure/Toyota/Bz4X Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Camry HEV', path: 'Car Brochure/Toyota/Camry Hev Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Camry', path: 'Car Brochure/Toyota/Camry Ice Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Corolla', path: 'Car Brochure/Toyota/Corolla Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Corolla Cross HEV', path: 'Car Brochure/Toyota/Corolla Cross HEV Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Corolla Cross HEV GR Sport', path: 'Car Brochure/Toyota/Corolla Cross HEV GR Sport Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Corolla GR Sport', path: 'Car Brochure/Toyota/Corolla GR Sport Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Fortuner', path: 'Car Brochure/Toyota/Fortuner Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'GR86', path: 'Car Brochure/Toyota/GR86 Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'GR Corolla', path: 'Car Brochure/Toyota/Gr Corolla Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'GR Yaris', path: 'Car Brochure/Toyota/Gr Yaris Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Harrier HEV', path: 'Car Brochure/Toyota/Harrier HEV Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Hiace', path: 'Car Brochure/Toyota/Hiace Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Hilux BEV', path: 'Car Brochure/Toyota/Hilux Bev Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Hilux GR Sport Rogue', path: 'Car Brochure/Toyota/Hilux GR Sport Rogue Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Innova Zenix', path: 'Car Brochure/Toyota/Innova Zenix Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Urban Cruiser', path: 'Car Brochure/Toyota/Urban Cruiser Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Veloz', path: 'Car Brochure/Toyota/Veloz Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Vios', path: 'Car Brochure/Toyota/Vios Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Vios HEV', path: 'Car Brochure/Toyota/Vios HEV Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Vios HEV GR Sport', path: 'Car Brochure/Toyota/Vios HEV GR Sport Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Yaris', path: 'Car Brochure/Toyota/Yaris Brochure.pdf' },
  { brand: 'Toyota', slug: 'toyota', model: 'Yaris Cross', path: 'Car Brochure/Toyota/Yaris Cross Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'ES 350h', path: 'Car Brochure/Lexus/ES 350h Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'GX', path: 'Car Brochure/Lexus/GX Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'LBX', path: 'Car Brochure/Lexus/LBX Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'LS', path: 'Car Brochure/Lexus/LS Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'LX', path: 'Car Brochure/Lexus/LX Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'NX 350h', path: 'Car Brochure/Lexus/NX 350h Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'NX', path: 'Car Brochure/Lexus/NX Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'RX F Sport', path: 'Car Brochure/Lexus/RX F Sport Brochure.pdf' },
  { brand: 'Lexus', slug: 'lexus', model: 'RX Luxury', path: 'Car Brochure/Lexus/RX Luxury Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J5', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/J5 Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J5 (2026 brochure)', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/2026_JAECOO_J5_Brochure_FAOL_MAR03.pdf', available: false },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J5 EV', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/J5 EV Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J7', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/J7 Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J7 PHEV', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/J7 PHEV Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J7 (Stratanet brochure)', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/Stratanet_J7 Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Jaecoo J8', path: 'Car Brochure/Omoda & Jaecoo/Jaecoo/J8 Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Omoda C9', path: 'Car Brochure/Omoda & Jaecoo/Omoda/C9 Brochure.pdf' },
  { brand: 'Omoda / Jaecoo', slug: 'omoda-jaecoo', model: 'Omoda C9 PHEV', path: 'Car Brochure/Omoda & Jaecoo/Omoda/C9 PHEV Brochure.pdf' }
];

const groups = document.querySelector('#brochure-groups');
const search = document.querySelector('#brochure-search');
const emptyState = document.querySelector('#brochure-empty');
const params = new URLSearchParams(window.location.search);
const selectedBrand = params.get('brand') || 'all';
const selectedNames = {
  all: 'Vehicle brochures',
  jetour: 'Jetour brochures',
  toyota: 'Toyota brochures',
  lexus: 'Lexus brochures',
  'omoda-jaecoo': 'Omoda / Jaecoo brochures'
};

document.querySelector('#brochure-title').textContent = selectedNames[selectedBrand] || selectedNames.all;
document.title = `${selectedNames[selectedBrand] || selectedNames.all} — AUTO CEMERLANG`;

function renderBrochures() {
  const query = search.value.trim().toLowerCase();
  const filtered = brochureFiles.filter((file) => {
    const brandMatch = selectedBrand === 'all' || file.slug === selectedBrand;
    const textMatch = `${file.brand} ${file.model}`.toLowerCase().includes(query);
    return brandMatch && textMatch;
  });
  const byBrand = new Map();
  filtered.forEach((file) => {
    if (!byBrand.has(file.brand)) byBrand.set(file.brand, []);
    byBrand.get(file.brand).push(file);
  });

  groups.replaceChildren();
  byBrand.forEach((files, brand) => {
    const section = document.createElement('section');
    section.className = 'brochure-brand';
    const heading = document.createElement('h2');
    heading.textContent = brand;
    const list = document.createElement('div');
    list.className = 'brochure-list';
    files.forEach((file) => {
      const link = document.createElement(file.available === false ? 'div' : 'a');
      link.className = 'brochure-item';
      if (file.available === false) {
        link.classList.add('brochure-item--unavailable');
        link.setAttribute('aria-disabled', 'true');
      } else {
        const filename = file.path.split('/').pop();
        link.href = `${BROCHURE_BASE_URL}/${encodeURIComponent(filename)}`;
        link.target = '_blank';
        link.rel = 'noopener';
      }
      const title = document.createElement('span');
      title.textContent = file.model;
      const action = document.createElement('span');
      action.className = 'brochure-item__action';
      action.textContent = file.available === false ? 'PDF pending upload' : 'Open PDF ↗';
      link.append(title, action);
      list.append(link);
    });
    section.append(heading, list);
    groups.append(section);
  });
  emptyState.hidden = filtered.length > 0;
}

search.addEventListener('input', renderBrochures);
renderBrochures();
