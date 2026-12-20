import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Actividades } from './components/actividades/actividades';
import { Horarios } from './components/horarios/horarios';
import { Equipo } from './components/equipo/equipo';
import { Footer } from './components/footer/footer';
import { Copyright } from './components/copyright/copyright';

@Component({
  imports: [Navbar, Hero, Actividades, Horarios, Equipo, Footer, Copyright],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {}
