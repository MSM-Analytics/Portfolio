export function generateSizesMasc(
    gender: string,
    section: string,
    subcategory: string,
    title?: string
): (string | number)[] {

    function normalize(value: string = ''): string {
        return value
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    // =====================================
    // MASCULINO
    // =====================================
    if (gender === 'masculino') {

        // CALÇADOS
        if (section === 'calcados') {

            if (
                subcategory === 'aventura' ||
                subcategory === 'chinelo' ||
                subcategory === 'sapato' ||
                subcategory === 'tênis' ||
                subcategory === 'treino'
            ) {

                return [
                    37, 38, 39, 40,
                    41, 42, 43, 44,
                    45, 46, 47, 48
                ];
            }

            if (subcategory === 'chinelo') {

                return [
                    37, 38, 39,
                    40, 41, 42,
                    43, 44
                ];
            }
        }

        // ROUPAS
        if (section === 'roupas') {

            if (
                subcategory === 'bermudas' ||
                subcategory === 'calças' ||
                subcategory === 'camisas' ||
                subcategory === 'camisetas' ||
                subcategory === 'jaquetas' ||
                subcategory === 'moletons' ||
                subcategory === 'polos' ||
                subcategory === 'shorts' ||
                subcategory === 'seuters'
            ) {

                if (
                    subcategory === 'bermudas' ||
                    subcategory === 'calças'
                ) {

                    return [
                        36, 38, 40, 
                        42, 44, 46, 
                        48, 50, 52
                    ];
                }

                return [
                    'PP',
                    'P',
                    'M',
                    'G',
                    'GG',
                    'XGG'
                ];
            }

        }

    }

    if (section === "acessorios") {

        if (
            subcategory === "bonés" ||
            subcategory === "carteiras" ||
            subcategory === "cintos" ||
            subcategory === "malas" ||
            subcategory === "mochilas" ||
            subcategory === "óculos" ||
            subcategory === "pastas" ||
            subcategory === "relógios"
        ) {
            if (subcategory === "bonés") {
                return [
                    'P/M',
                    'M/G',
                    'G/GG'
                ]
            } if (subcategory === "cintos") {
                return [
                    38, 40, 42,
                    44, 46, 48
                ];
            } if (subcategory === "mochilas") {
                return [
                    'P',
                    'M',
                    'G',
                    'GG'
                ]
            } if (subcategory === "malas") {
                return [
                    'P',
                    'M',
                    'G'
                ]
            } if (subcategory === "relógios") {
                return [
                    '32',
                    '34',
                    '36',
                    '38',
                    '40',
                    '42',
                    '44'
                ]
            }
            return []
        }
    }
    return [];
}