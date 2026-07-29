import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Search } from '../../components/search/search';
import { LanguageSwitcher } from '../../components/language-switcher/language-switcher';
import { Nav_links, Action_links } from '../../enums/nav-links_enum';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Search, TranslatePipe, LanguageSwitcher],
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
