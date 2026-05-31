import {Component, input} from '@angular/core';
import {HousingLocationInfo} from '../housinglocation';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-housing-location',
  imports: [
    NgOptimizedImage
  ],
  templateUrl: './housing-location.html',
  styleUrl: './housing-location.scss',
})
export class HousingLocation {
  housingLocation = input.required<HousingLocationInfo>();
}
