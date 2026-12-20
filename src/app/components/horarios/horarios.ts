import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-horarios',
  styleUrl: './horarios.css',
  templateUrl: './horarios.html',
})

export class Horarios {

  dias = [
    'Lunes',
    'Martes',
    'Miércoles',
    'Jueves',
    'Viernes',
    'Sábado',
    'Domingo'
  ];

  horas = [
    '7:00 - 8:00',
    '8:00 - 9:00',
    '9:00 - 10:00',
    '10:00 - 11:00',
    '11:00 - 12:00',
    '12:00 - 13:00',
    '13:00 - 14:00',
    '14:00 - 15:00',
    '15:00 - 16:00',
    '16:00 - 17:00',
    '17:00 - 18:00',
    '18:00 - 19:00',
    '19:00 - 20:00',
    '20:00 - 21:00'
  ];

  actividades = [
    { nombre: 'Pilates', dia: 'Lunes', hora: 7, duracion: 1 },
    { nombre: 'Yoga', dia: 'Martes', hora: 7, duracion: 1 },
    { nombre: 'Yoga', dia: 'Jueves', hora: 7, duracion: 1 },
    { nombre: 'Pilates', dia: 'Viernes', hora: 7, duracion: 1 },

    { nombre: 'Natación', dia: 'Lunes', hora: 8, duracion: 1 },
    { nombre: 'Aquafitness', dia: 'Miércoles', hora: 8, duracion: 1 },
    { nombre: 'Natación', dia: 'Jueves', hora: 8, duracion: 1 },

    { nombre: 'Bodypower', dia: 'Lunes', hora: 9, duracion: 1 },
    { nombre: 'Pilates', dia: 'Martes', hora: 9, duracion: 1 },
    { nombre: 'Bodypower', dia: 'Miércoles', hora: 9, duracion: 1 },
    { nombre: 'Bodypower', dia: 'Viernes', hora: 9, duracion: 1 },

    { nombre: 'Atletismo', dia: 'Martes', hora: 10, duracion: 1 },
    { nombre: 'Atletismo', dia: 'Jueves', hora: 10, duracion: 1 },
    { nombre: 'Yoga', dia: 'Viernes', hora: 10, duracion: 1 },

    { nombre: 'Aquafitness', dia: 'Lunes', hora: 11, duracion: 1 },
    { nombre: 'Natación', dia: 'Miércoles', hora: 11, duracion: 1 },
    { nombre: 'Aquafitness', dia: 'Viernes', hora: 11, duracion: 1 },

    { nombre: 'Natación', dia: 'Martes', hora: 12, duracion: 1 },
    { nombre: 'Pilates', dia: 'Jueves', hora: 12, duracion: 1 },

    { nombre: 'Yoga', dia: 'Lunes', hora: 13, duracion: 1 },
    { nombre: 'Yoga', dia: 'Miércoles', hora: 13, duracion: 1 },
    { nombre: 'Natación', dia: 'Viernes', hora: 13, duracion: 1 },

    { nombre: 'Pilates', dia: 'Lunes', hora: 15, duracion: 1 },
    { nombre: 'Yoga', dia: 'Martes', hora: 15, duracion: 1 },
    { nombre: 'Pilates', dia: 'Jueves', hora: 15, duracion: 1 },
    { nombre: 'Yoga', dia: 'Viernes', hora: 15, duracion: 1 },

    { nombre: 'Baloncesto', dia: 'Lunes', hora: 16, duracion: 2 },
    { nombre: 'Volleyball', dia: 'Martes', hora: 16, duracion: 2 },
    { nombre: 'Baloncesto', dia: 'Miércoles', hora: 16, duracion: 2 },
    { nombre: 'Baloncesto', dia: 'Viernes', hora: 16, duracion: 2 },

    { nombre: 'Bodypower', dia: 'Lunes', hora: 18, duracion: 1 },
    { nombre: 'Aquafitness', dia: 'Miércoles', hora: 18, duracion: 1 },
    { nombre: 'Bodypower', dia: 'Jueves', hora: 18, duracion: 1 },

    { nombre: 'Natación', dia: 'Lunes', hora: 19, duracion: 1 },
    { nombre: 'Yoga', dia: 'Martes', hora: 19, duracion: 1 },
    { nombre: 'Natación', dia: 'Jueves', hora: 19, duracion: 1 },
    { nombre: 'Pilates', dia: 'Viernes', hora: 19, duracion: 1 },

    { nombre: 'Yoga', dia: 'Miércoles', hora: 20, duracion: 1 },

    { nombre: 'Natación', dia: 'Sábado', hora: 8, duracion: 1 },
    { nombre: 'Atletismo', dia: 'Sábado', hora: 10, duracion: 2 },
    { nombre: 'Pilates', dia: 'Sábado', hora: 12, duracion: 1 },
    { nombre: 'Baloncesto', dia: 'Sábado', hora: 17, duracion: 2 },
    { nombre: 'Yoga', dia: 'Sábado', hora: 19, duracion: 1 },

    { nombre: 'Yoga', dia: 'Domingo', hora: 9, duracion: 1 },
    { nombre: 'Natación', dia: 'Domingo', hora: 11, duracion: 1 },
    { nombre: 'Aquafitness', dia: 'Domingo', hora: 12, duracion: 1 },
    { nombre: 'Volleyball', dia: 'Domingo', hora: 17, duracion: 2 }
  ];

  obtenerActividad(dia: string, hora: number) {
    return this.actividades.find(actividad =>
      actividad.dia === dia &&
      hora >= actividad.hora &&
      hora < actividad.hora + actividad.duracion
    );
  }

  obtenerColor(nombre: string) {
    const colores: { [key: string]: string } = {
      'Baloncesto': '#DCEBFA',
      'Volleyball': '#FCE8D5',
      'Pilates': '#DDF1E2',
      'Yoga': '#E9DDF7',
      'Natación': '#D5F0F2',
      'Aquafitness': '#F8DFE8',
      'Bodypower': '#F5EDC9',
      'Atletismo': '#E8E2D5'
    };

    return colores[nombre] || 'transparent';
  }

  esInicioActividad(dia: string, hora: number) {
    return this.actividades.find(actividad =>
      actividad.dia === dia &&
      actividad.hora === hora
    );
  }

}
