export function generateSizesFemi(
    section: string,
    category: string,
    subcategory: string,
    title?: string
): (string | number)[] {
    
    if (section === 'Feminino') {

        // CALÇADOS
        if (
            subcategory === 'Aventura' ||
            subcategory === 'Chinelos' ||
            subcategory === 'Sapatos' ||
            subcategory === 'Tênis' ||
            subcategory === 'Treino'
        ) {

            return [
                33, 34, 35, 36,
                37, 38, 39, 40,
                41, 42, 43, 44
            ];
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
                        34, 36, 38,
                        40, 42, 44
                    ];
                }
                return [
                    'PP',
                    'P',
                    'M',
                    'G'
                ];
            }
        }


    }

    return [];
}