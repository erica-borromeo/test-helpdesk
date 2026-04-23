import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
// Import the reusable card from its shared location
import { MetricCardComponent } from '../../_shared/components/metric-card-components/metric-card-component';

@Component({
  selector: 'app-ticket-metrics',
  standalone: true,
  imports: [CommonModule, MetricCardComponent], // Add the card here
  templateUrl: './ticket-metrics.html',
  styleUrls: ['./ticket-metrics.css']
})
export class TicketMetrics {
  // You could also move your data to signals or properties here
}
