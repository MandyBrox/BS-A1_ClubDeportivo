import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-monitor',
  styleUrl: './monitor.css',
  templateUrl: './monitor.html',
})
export class Monitor {
  @Input() nombre = '';
  @Input() especialidad = '';
  @Input() imagen = '';
}
