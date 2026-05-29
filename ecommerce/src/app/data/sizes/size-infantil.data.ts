export function generateSizesInfa(
    section: string,
    category: string,
    subcategory: string,
    title?: string
): (string | number)[] {

    if (section === 'Infantil') {

        // CALÇADOS
        if (
            subcategory === 'Aventura' ||
            subcategory === 'Chinelos' ||
            subcategory === 'Sapatos' ||
            subcategory === 'Tênis' ||
            subcategory === 'Treino'
        ) {

            return [
                15, 16, 17, 18,
                19, 20, 21, 22,
                23, 24, 25, 26,
                27, 28, 29, 30,
                31, 32, 33, 34,
                35, 36
            ];
        }

        // ROUPAS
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

            return [
                '2',
                '4',
                '6',
                '8',
                '10',
                '12',
                '14'
            ];
        }
    }

    return [];
}