import { Component } from '@angular/core';
import {Home} from './home/home';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [Home, NgOptimizedImage],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
}
