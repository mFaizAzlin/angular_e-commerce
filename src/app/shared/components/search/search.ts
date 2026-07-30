import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-search',
  imports: [CommonModule, FormsModule, TranslatePipe],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  @Output() search = new EventEmitter<string>();
  @Output() searchFocus = new EventEmitter<boolean>();

  searchTerm = '';

  onSearch(event: Event): void {
    event.preventDefault();
    if (this.searchTerm.trim()) {
      this.search.emit(this.searchTerm);
    }
  }

  onInputFocus(): void {
    this.searchFocus.emit(true);
  }

  onInputBlur(): void {
    this.searchFocus.emit(false);
  }

  clearSearch(event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.searchTerm = '';
    this.search.emit('');
  }
}
