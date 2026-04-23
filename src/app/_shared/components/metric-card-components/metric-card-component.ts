import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-metric-card-component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './metric-card-component.html'
})
export class MetricCardComponent {
  @Input() label: string = '';
  @Input() value: string | number = '';
  @Input() trend: number = 0; // e.g., 12 or -5
  @Input() icon: string = ''; // Heroicons or Lucide name
}
