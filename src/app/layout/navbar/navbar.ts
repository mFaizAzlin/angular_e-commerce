import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Search } from '../../shared/components/search/search';
import { Nav_links, Action_links } from '../../shared/enums/nav-links_enum';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Search, TranslatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  navLinks = Nav_links;
  actionLinks = Action_links;

  onSearch(searchTerm: string): void {
    console.log('Search performed:', searchTerm);
    // Implement search logic here
  }

  onSearchFocus(hasFocus: boolean): void {
    console.log('Search focus:', hasFocus);
    // Implement focus handling if needed
  }
}
