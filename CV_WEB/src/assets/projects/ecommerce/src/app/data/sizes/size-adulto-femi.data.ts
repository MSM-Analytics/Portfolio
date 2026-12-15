export function generateSizesFemi(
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

    if (gender === 'Feminino') {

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

                if (
                    subcategory === 'calças'
                ) {

                    return [
                        36, 38, 40,
                        42, 44, 46, 
                        48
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