export interface SidebarSubcategory {

  label: string;
  value: string;

}

export interface SidebarSection {

  label: string;
  value: string;

  subcategories: SidebarSubcategory[];

}

export interface SidebarGender {

  label: string;
  value: string;

  sections: SidebarSection[];

}