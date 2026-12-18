import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-actividad',
  styleUrl: './actividad.css',
  templateUrl: './actividad.html',
})
export class Actividad {
  @Input() nombre = '';
  @Input() descripcion = '';
  @Input() imagen = '';
}