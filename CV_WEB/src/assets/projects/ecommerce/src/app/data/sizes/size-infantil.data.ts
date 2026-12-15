export function generateSizesInfa(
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

    if (gender === 'Infantil') {

        if (section === 'calçados') {

            if (
                subcategory === 'aventura' ||
                subcategory === 'chinelos' ||
                subcategory === 'sapatos' ||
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

                return [
                    1, 2, 3, 4,
                    5, 6, 7, 8,
                    9, 10, 11, 12,
                    13, 14, 15, 16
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
            }
            if (subcategory === "cintos") {
                return [
                    1, 2, 3, 4,
                    5, 6, 7, 8,
                    9, 10, 11, 12,
                    13, 14, 15, 16
                ];
            }
            if (subcategory === "mochilas") {
                return [
                    'P',
                    'M',
                    'G',
                    'GG'
                ]
            }
            if (subcategory === "malas") {
                return [
                    'P',
                    'M',
                    'G'
                ]
            } if (subcategory === "relógios") {
                return [
                    '20',
                    '22',
                    '24',
                    '28'
                ]
            }
            return []
        }
    }

    return [];
}