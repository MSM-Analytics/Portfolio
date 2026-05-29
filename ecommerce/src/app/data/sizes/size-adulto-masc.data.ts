export function generateSizesMasc(
    section: string,
    category: string,
    subcategory: string,
    title?: string
): (string | number)[] {

    // =====================================
    // MASCULINO
    // =====================================
    if (section === 'Masculino') {

        // CALÇADOS
        if (category === 'Calçados') {

            if (
                subcategory === 'Aventura' ||
                subcategory === 'Chinelos' ||
                subcategory === 'Sapatos' ||
                subcategory === 'Tênis' ||
                subcategory === 'Treino'
            ) {

                return [
                    37, 38, 39, 40,
                    41, 42, 43, 44,
                    45, 46, 47, 48
                ];
            }

            if (subcategory === 'Chinelo') {

                return [
                    37, 38, 39,
                    40, 41, 42,
                    43, 44
                ];
            }
        }

        // ROUPAS
        if (category === 'Roupas') {

            if (
                subcategory === 'Bermuda' ||
                subcategory === 'Calças' ||
                subcategory === 'Camisa' ||
                subcategory === 'Camisetas' ||
                subcategory === 'Jaquetas' ||
                subcategory === 'Moleton' ||
                subcategory === 'Polo' ||
                subcategory === 'Shorts' ||
                subcategory === 'Seuter'
            ) {

                if (
                    subcategory === 'Calças'
                ) {

                    return [
                        38, 40, 42,
                        44, 46, 48
                    ];
                }

                return [
                    'P',
                    'M',
                    'G',
                    'GG',
                    'XG'
                ];
            }

        }

    }
    return[];
}