import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LanguageSwitcher } from './components/language-switcher/language-switcher';
import { Search } from './components/search/search';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    LanguageSwitcher,
    Search
  ],
  exports: [
    LanguageSwitcher,
    Search,
    CommonModule
  ]
})
export class SharedModule {
  static forRoot() {
    return {
      ngModule: SharedModule,
      providers: []
    };
  }
}
