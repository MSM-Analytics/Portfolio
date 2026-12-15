import { ProductMetadata } from './product-metadata';
import {
  SidebarGender,
  SidebarSection,
  SidebarSubcategory
} from './sidebar-metadata';

export class SidebarGenerator {

  static generate(
    products: ProductMetadata[]
  ): SidebarGender[] {

    const gendersMap =
      new Map<string, SidebarGender>();

    for (const product of products) {

      // =====================
      // GENDER
      // =====================

      if (
        !gendersMap.has(product.gender)
      ) {

        gendersMap.set(
          product.gender,
          {
            label:
              this.toLabel(
                product.gender
              ),

            value:
              product.gender,

            sections: []
          }
        );
      }

      const gender =
        gendersMap.get(
          product.gender
        )!;

      // =====================
      // SECTION
      // =====================

      let section =
        gender.sections.find(
          item =>
            item.value ===
            product.section
        );

      if (!section) {

        section = {

          label:
            this.toLabel(
              product.section
            ),

          value:
            product.section,

          subcategories: []
        };

        gender.sections.push(
          section
        );
      }

      // =====================
      // SUBCATEGORY
      // =====================

      const exists =
        section.subcategories.some(
          item =>
            item.value ===
            product.subcategory
        );

      if (!exists) {

        section.subcategories.push({

          label:
            this.toLabel(
              product.subcategory
            ),

          value:
            product.subcategory

        });
      }
    }

    return Array.from(
      gendersMap.values()
    )
      .map(gender => ({

        ...gender,

        sections:
          gender.sections
            .sort(
              (a, b) =>
                a.label.localeCompare(
                  b.label
                )
            )
            .map(section => ({

              ...section,

              subcategories:
                section.subcategories.sort(
                  (a, b) =>
                    a.label.localeCompare(
                      b.label
                    )
                )

            }))

      }))
      .sort(
        (a, b) =>
          a.label.localeCompare(
            b.label
          )
      );
  }

  private static toLabel(
    value: string
  ): string {

    return value
      .normalize('NFD')
      .replace(
        /[\u0300-\u036f]/g,
        ''
      )
      .split(' ')
      .map(
        word =>
          word.charAt(0)
            .toUpperCase() +
          word.slice(1)
      )
      .join(' ');
  }

}