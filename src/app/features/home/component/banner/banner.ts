import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-banner',
  imports: [],
  templateUrl: './banner.html',
  styleUrl: './banner.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class Banner {

  banners = [
    'images/banner-1.png',
    'images/banner-1.png',
    'images/banner-1.png',
    'images/banner-1.png',
    'images/banner-1.png'
  ];
}
