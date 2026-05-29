import {
  Component,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

@Component({
  selector: 'app-sidebar-category',

  standalone: true,

  templateUrl: './sidebar-category.component.html'
})
export class SidebarCategoryComponent {

  @Input()
  category!: any;

  @Input()
  section!: string;

  @Output()
  categorySelect = new EventEmitter<any>();

  @Output()
  subcategorySelect = new EventEmitter<any>();

  isOpen = false;

  onToggle(): void {

    this.isOpen = !this.isOpen;

    // =========================
    // ABRINDO
    // =========================
    if (this.isOpen) {

      this.selectCategory();

      return;
    }

    // =========================
    // FECHANDO
    // =========================
    this.categorySelect.emit({

      section: this.section,

      category: '',

      subcategory: ''
    });
  }

  selectCategory(): void {

    this.categorySelect.emit({

      section: this.section,

      category: this.category.label,

      subcategory: ''
    });
  }

  selectSubcategory(subcategory: string): void {

    this.subcategorySelect.emit({

      section: this.section,

      category: this.category.label,

      subcategory
    });
  }
}