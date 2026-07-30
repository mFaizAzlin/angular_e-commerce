import { Component } from '@angular/core';
import { Banner } from '../component/banner/banner';

@Component({
  selector: 'app-homepage',
  imports: [Banner,],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {}
