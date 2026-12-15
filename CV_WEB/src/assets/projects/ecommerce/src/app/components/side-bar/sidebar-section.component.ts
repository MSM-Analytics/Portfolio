import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import {
  SidebarGender
} from '../../data/sidebar-metadata';

import {
  SidebarCategoryComponent
} from './sidebar-category.component';

@Component({
  selector: 'app-sidebar-section',

  standalone: true,

  imports: [
    SidebarCategoryComponent
  ],

  templateUrl: './sidebar-section.component.html'
})
export class SidebarSectionComponent {

  @Input()
  gender!: SidebarGender;

  @Input()
  isOpen = false;

  @Input()
  first = false;

  @Output()
  toggleSection =
    new EventEmitter<string>();

  @Output()
  genderSelect =
    new EventEmitter<string>();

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

  selectGender(): void {

    this.genderSelect.emit(
      this.gender.value
    );

  }

  onSectionSelect(
    data: {
      section: string | null;
      subcategory: string | null;
    }
  ): void {

    this.sectionSelect.emit({

      gender:
        this.gender.value,

      section:
        data.section,

      subcategory:
        data.subcategory

    });

  }

  onSubcategorySelect(
    data: {
      section: string;
      subcategory: string;
    }
  ): void {

    this.subcategorySelect.emit({

      gender:
        this.gender.value,

      section:
        data.section,

      subcategory:
        data.subcategory

    });

  }

  onToggle(): void {

    this.toggleSection.emit(
      this.gender.label
    );

    if (!this.isOpen) {

      this.selectGender();

    }

  }

}