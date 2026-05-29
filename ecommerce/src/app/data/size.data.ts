import { generateSizesMasc } from './sizes/size-adulto-masc.data';
import { generateSizesFemi } from './sizes/size-adulto-femi.data';
import { generateSizesInfa } from './sizes/size-infantil.data';

export function generateSizes(
    section: string,
    category: string,
    subcategory: string,
    title?: string
): (string | number)[] {

    // =====================================
    // MASCULINO
    // =====================================
    if (section === 'Masculino') {

        return generateSizesMasc(
            section,
            category,
            subcategory
        );
    }

    // =====================================
    // FEMININO
    // =====================================
    if (section === 'Feminino') {

        return generateSizesFemi(
            section,
            category,
            subcategory
        );
    }

    // =====================================
    // INFANTIL
    // =====================================
    if (section === 'Infantil') {

        return generateSizesInfa(
            section,
            category,
            subcategory
        );
    }

    return [];
}