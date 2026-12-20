import { Component } from '@angular/core';
import { Monitor } from '../monitor/monitor';

@Component({
  imports: [Monitor],
  selector: 'app-equipo',
  styleUrl: './equipo.css',
  templateUrl: './equipo.html',
})
export class Equipo {
  monitores = [
    {
      nombre: 'Daniel Romero',
      especialidad: 'Baloncesto',
      imagen: '/daniel.webp'
    },
    {
      nombre: 'Marcos Vidal',
      especialidad: 'Atletismo',
      imagen: '/marcos.webp'
    },
    {
      nombre: 'Lucía Ferrer',
      especialidad: 'Atletismo',
      imagen: '/lucia.webp'
    },
    {
      nombre: 'Elena Campos',
      especialidad: 'Aquafitness y Natación',
      imagen: '/elena.webp'
    },
    {
      nombre: 'Marta Soler',
      especialidad: 'Volleyball',
      imagen: '/marta.webp'
    },
    {
      nombre: 'Irene Navarro',
      especialidad: 'Yoga y Pilates',
      imagen: '/irene.webp'
    },
    {
      nombre: 'Pablo Martín',
      especialidad: 'Bodypower',
      imagen: '/pablo.webp'
    },
    {
      nombre: 'Clara Méndez',
      especialidad: 'Bodypower',
      imagen: '/clara.webp'
    }
  ];
}
