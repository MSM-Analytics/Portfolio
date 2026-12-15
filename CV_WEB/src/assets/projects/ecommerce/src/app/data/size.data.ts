import { generateSizesMasc } from './sizes/size-adulto-masc.data';
import { generateSizesFemi } from './sizes/size-adulto-femi.data';
import { generateSizesInfa } from './sizes/size-infantil.data';

function normalize(value: string = ''): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

export function generateSizes(
  section: string,
  category: string,
  subcategory: string,
  title?: string
): (string | number)[] {

  const normalizedSection = normalize(section);

  // =====================================
  // MASCULINO
  // =====================================
  if (normalizedSection === 'masculino') {
    return generateSizesMasc(section, category, subcategory);
  }

  // =====================================
  // FEMININO
  // =====================================
  if (normalizedSection === 'feminino') {
    return generateSizesFemi(section, category, subcategory);
  }

  // =====================================
  // INFANTIL
  // =====================================
  if (normalizedSection === 'infantil') {
    return generateSizesInfa(section, category, subcategory);
  }

  return [];
}