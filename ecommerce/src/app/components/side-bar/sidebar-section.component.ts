import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

import { SidebarCategoryComponent } from './sidebar-category.component';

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
  section!: any;

  @Input()
  isOpen = false;

  @Input()
  first = false;

  @Output()
  toggleSection = new EventEmitter<string>();

  @Output()
  sectionSelect = new EventEmitter<string>();

  @Output()
  categorySelect = new EventEmitter<any>();

  @Output()
  subcategorySelect = new EventEmitter<any>();

  selectSection() {

    this.sectionSelect.emit(
      this.section.label
    );
  }

  onCategorySelect(data: any) {

    this.categorySelect.emit({

      section: this.section.label,

      category: data.category,

      subcategory: data.subcategory
    });
  }

  onSubcategorySelect(data: any) {

    this.subcategorySelect.emit({

      section: this.section.label,

      category: data.category,

      subcategory: data.subcategory
    });
  }

  onToggle(): void {

    this.toggleSection.emit(this.section.label);

    // SE ESTÁ FECHADA -> VAI ABRIR
    if (!this.isOpen) {

      this.selectSection();
    }
  }

}