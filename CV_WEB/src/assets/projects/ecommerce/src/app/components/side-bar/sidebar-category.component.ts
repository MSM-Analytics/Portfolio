import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import {
  SidebarSection
} from '../../data/sidebar-metadata';

@Component({
  selector: 'app-sidebar-category',

  standalone: true,

  templateUrl: './sidebar-category.component.html'
})
export class SidebarCategoryComponent {

  @Input()
  section!: SidebarSection;

  @Input()
  gender!: string;

  @Output()
  sectionSelect =
    new EventEmitter<{
      gender: string;
      section: string | null;
      subcategory: string | null;
    }>();

  @Output()
  subcategorySelect =
    new EventEmitter<{
      gender: string;
      section: string;
      subcategory: string;
    }>();

  isOpen = false;

  onToggle(): void {

    this.isOpen = !this.isOpen;

    // =========================
    // ABRINDO
    // =========================
    if (this.isOpen) {

      this.selectSection();

      return;
    }

    // =========================
    // FECHANDO
    // =========================
    this.sectionSelect.emit({

      gender: this.gender,

      section: null,

      subcategory: null

    });

  }

  selectSection(): void {

    this.sectionSelect.emit({

      gender: this.gender,

      section: this.section.value,

      subcategory: null

    });

  }

  selectSubcategory(
    subcategory: string
  ): void {

    this.subcategorySelect.emit({

      gender: this.gender,

      section: this.section.value,

      subcategory

    });

  }

}