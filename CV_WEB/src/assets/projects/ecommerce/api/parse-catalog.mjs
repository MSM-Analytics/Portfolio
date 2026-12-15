import { BRANDS, COLORS, COLORS_MAP } from './catalog-dictionary.mjs';

const orderedBrands = [...BRANDS].sort(
  (a, b) => b.length - a.length
);

const orderedColors = [...COLORS].sort(
  (a, b) => b.length - a.length
);

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function findColors(text) {

  let lower = text.toLowerCase();

  const found = [];

  for (const color of orderedColors) {

    if (lower.includes(color.toLowerCase())) {

      found.push(color);

      lower = lower.replace(
        color.toLowerCase(),
        ''
      );
    }
  }

  return found;
}

function normalizeText(text) {

  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');

}

function findBrand(text) {

  const lower = text.toLowerCase();

  return (
    orderedBrands.find(item =>
      lower.includes(item.toLowerCase())
    ) ?? null
  );

}

function removeColors(text) {

  let cleaned = text;

  for (const color of orderedColors) {
    cleaned = cleaned.replace(
      new RegExp(escapeRegExp(color), 'ig'),
      ' '
    );
  }

  return cleaned
    .replace(/[+/_-]+/g, ' ')
    .replace(/\s+-\s*/g, ' ')
    .replace(/\b[e]\b/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

}

function buildGroupKey(description) {

  const cleaned = description
    .replace(/\s*[-–]\s*.*$/, '')
    .trim();

  return normalizeText(cleaned);

}

export function parseProductPath(pathname) {

  const parts = pathname.split('/');

  if (parts.length < 6) {
    return null;
  }

  const audience = parts[0];
  const gender = parts[1];
  const section = parts[2];
  const subcategory = parts[3];
  const productFolder = parts[4];

  // =========================
  // PREÇO
  // =========================

  const priceMatch =
    productFolder.match(/(\d+[.,]\d+)$/u);

  const rawPrice =
    priceMatch?.[1] ?? '';

  const rawInfo =
    productFolder
      .replace(
        /[_\s–-]*\d+[.,]\d+$/u,
        ''
      )
      .trim();

  const price =
    Number(rawPrice.replace(',', '.'));

  if (Number.isNaN(price)) {
    console.log('PREÇO INVÁLIDO:', productFolder);
  }

  // =========================
  // MARCA
  // =========================

  const brand = findBrand(rawInfo);

  // =========================
  // CORES
  // =========================

  const colors = findColors(rawInfo);

  // =========================
  // TITLE
  // =========================

  let title = rawInfo;

  if (brand) {
    title = title.replace(
      new RegExp(escapeRegExp(brand), 'i'),
      ''
    );
  }

  title = title
    .replace(/\s+/g, ' ')
    .trim();

  // =========================
  // DESCRIPTION
  // =========================

  let description = rawInfo;

  if (brand) {
    description = description.replace(
      new RegExp(escapeRegExp(brand), 'i'),
      ''
    );
  }

  description = removeColors(description)
    .replace(/\s+/g, ' ')
    .trim();

  // =========================
  // GROUP KEY
  // =========================

  const groupKey = buildGroupKey(description);

  // =========================
  // SLUG
  // =========================

  const slug =
    `${section}-${subcategory}-${title}-${brand}`
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  return {

    slug,

    groupKey,

    title,

    brand,

    colors,

    description,

    price,

    audience,

    gender,

    section,

    subcategory

  };

}