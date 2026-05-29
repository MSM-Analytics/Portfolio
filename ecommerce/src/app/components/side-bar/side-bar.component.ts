import {
  Component,
  Output,
  EventEmitter
} from '@angular/core';

import { SIDEBAR_DATA } from '../../data/side-bar/sidebar.data';

import { SidebarSectionComponent } from './sidebar-section.component';

@Component({
  selector: 'app-side-bar',

  standalone: true,

  imports: [
    SidebarSectionComponent
  ],

  templateUrl: './side-bar.component.html'
})
export class SideBarComponent {

  sections = SIDEBAR_DATA;

  openSection: string | null = null;

  @Output()
  filterChange = new EventEmitter<any>();

  onSectionSelect(section: string) {

    this.filterChange.emit({

      section,

      category: null,

      subcategory: null
    });
  }

  onCategorySelect(data: any) {

    // FECHANDO CATEGORY
    if (!data.category) {

      this.filterChange.emit({

        section: data.section,

        category: null,

        subcategory: null
      });

      return;
    }

    // ABRINDO CATEGORY
    this.filterChange.emit({

      section: data.section,

      category: data.category,

      subcategory: null
    });
  }

  onSubcategorySelect(data: any) {

    this.filterChange.emit({

      section: data.section,

      category: data.category,

      subcategory: data.subcategory
    });
  }

  toggleSection(sectionLabel: string): void {

    if (this.openSection === sectionLabel) {

      this.openSection = null;

      // REMOVE FILTRO
      this.filterChange.emit({

        section: null,

        category: null,

        subcategory: null
      });

      return;
    }

    this.openSection = sectionLabel;
  }

}