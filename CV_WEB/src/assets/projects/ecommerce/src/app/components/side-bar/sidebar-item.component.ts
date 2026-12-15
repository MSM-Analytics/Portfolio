import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-sidebar-item',
  standalone: true,
  templateUrl: './sidebar-item.component.html',
  
  imports: [SidebarItemComponent]
})
export class SidebarItemComponent {

  @Input({ required: true })
  item!: any;

  isOpen = false;

  toggle() {
    this.isOpen = !this.isOpen;
  }

}