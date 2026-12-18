import { Component } from '@angular/core';
import { Actividad } from '../actividad/actividad';

@Component({
  imports: [Actividad],
  selector: 'app-actividades',
  styleUrl: './actividades.css',
  templateUrl: './actividades.html',
})

export class Actividades {

  actividades = [
    {
      nombre: 'Baloncesto',
      descripcion: 'Apúntate con alguno de nuestros equipos para prácticar este deporte en equipo.',
      imagen: '/baloncesto.webp'
    },
    {
      nombre: 'Atletismo',
      descripcion: 'Tenemos varias disciplinas al aire libre entre las que escoger.',
      imagen: '/atletismo.webp'
    },
    {
      nombre: 'Aquafitness',
      descripcion: 'Diviértete haciendo ejercicio en el agua.',
      imagen: '/aquafitness.webp'
    },
    {
      nombre: 'Volleyball',
      descripcion: 'Un deporte en quipo de agilidad y rapidez para mantenerte activo.',
      imagen: '/volleyball.webp'
    },
    {
      nombre: 'Pilates',
      descripcion: 'Ejercicios de control corporal y flexibilidad para dominar tu cuerpo.',
      imagen: '/pilates.webp'
    },
    {
      nombre: 'Bodypower',
      descripcion: 'Entrenamiento de fuerza y resistencia que busca la satisfaccióon personal.',
      imagen: '/bodypower.webp'
    },
    {
      nombre: 'Yoga',
      descripcion: 'Trabaja tu cuerpo y tu mente en una clase para conocer tu cuerpo.',
      imagen: '/yoga.webp'
    },
    {
      nombre: 'Natación',
      descripcion: 'Nada como los mejores en nuestra piscina olímpica.',
      imagen: '/natacion.webp'
    }
  ];

}
