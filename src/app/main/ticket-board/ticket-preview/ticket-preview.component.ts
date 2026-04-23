import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Ticket } from '../../../core/types';

@Component({
  selector: 'app-ticket-preview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-preview.component.html',
  styleUrl: './ticket-preview.component.css',
  imports: [CommonModule],
})
export class TicketPreviewComponent {
  ticket = input.required<Ticket>();
}
