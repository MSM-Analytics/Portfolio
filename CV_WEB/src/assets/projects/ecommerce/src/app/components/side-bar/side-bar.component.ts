import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  SidebarGender
} from '../../data/sidebar-metadata';

import {
  SidebarSectionComponent
} from './sidebar-section.component';

@Component({
  selector: 'app-side-bar',

  standalone: true,

  imports: [
    CommonModule,
    SidebarSectionComponent
  ],

  templateUrl: './side-bar.component.html'
})
export class SideBarComponent {

  @Input()
  sections: SidebarGender[] = [];

  openSection: string | null = null;

  currentGender: string | null = null;
  currentSection: string | null = null;
  currentSubcategory: string | null = null;

  maxCatalogPrice = 0;
  maxPrice = 0;

  @Output()
  filterChange =
    new EventEmitter<{
      gender: string | null;
      section: string | null;
      subcategory: string | null;
      maxPrice: number;
    }>();

  @Input()
  set catalogMaxPrice(value: number) {

    if (!value || value <= 0) {
      return;
    }

    this.maxCatalogPrice = value;
    this.maxPrice = value;

  }

  onPriceChange(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    this.maxPrice =
      Number(input.value);

    this.filterChange.emit({

      gender: this.currentGender,

      section: this.currentSection,

      subcategory: this.currentSubcategory,

      maxPrice: this.maxPrice

    });

  }

  onManualPriceChange(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    let value =
      Number(input.value);

    if (Number.isNaN(value)) {
      return;
    }

    value =
      Math.max(
        0,
        Math.min(this.maxCatalogPrice, value)
      );

    this.maxPrice = value;

    this.filterChange.emit({

      gender: this.currentGender,

      section: this.currentSection,

      subcategory: this.currentSubcategory,

      maxPrice: this.maxPrice

    });

  }

  onGenderSelect(
    gender: string
  ): void {

    this.currentGender = gender;
    this.currentSection = null;
    this.currentSubcategory = null;

    this.filterChange.emit({

      gender,

      section: null,

      subcategory: null,

      maxPrice: this.maxPrice

    });

  }

  onSectionSelect(
    data: {
      gender: string;
      section: string | null;
      subcategory: string | null;
    }
  ): void {

    // =====================
    // FECHANDO SECTION
    // =====================

    if (!data.section) {

      this.currentSection = null;
      this.currentSubcategory = null;

      this.filterChange.emit({

        gender: data.gender,

        section: null,

        subcategory: null,

        maxPrice: this.maxPrice

      });

      return;

    }

    // =====================
    // ABRINDO SECTION
    // =====================

    this.currentGender = data.gender;
    this.currentSection = data.section;
    this.currentSubcategory = null;

    this.filterChange.emit({

      gender: data.gender,

      section: data.section,

      subcategory: null,

      maxPrice: this.maxPrice

    });

  }

  onSubcategorySelect(
    data: {
      gender: string;
      section: string;
      subcategory: string;
    }
  ): void {

    this.currentGender = data.gender;
    this.currentSection = data.section;
    this.currentSubcategory = data.subcategory;

    this.filterChange.emit({

      gender: data.gender,

      section: data.section,

      subcategory: data.subcategory,

      maxPrice: this.maxPrice

    });

  }

  toggleSection(
    genderLabel: string
  ): void {

    if (
      this.openSection ===
      genderLabel
    ) {

      this.openSection = null;

      this.currentGender = null;
      this.currentSection = null;
      this.currentSubcategory = null;

      this.filterChange.emit({

        gender: null,

        section: null,

        subcategory: null,

        maxPrice: this.maxPrice

      });

      return;

    }

    this.openSection =
      genderLabel;

  }

}