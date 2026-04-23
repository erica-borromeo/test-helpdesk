import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Ticket } from '../../../core/types';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ticket-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-card.component.html',
  styleUrl: './ticket-card.component.css',
  imports: [CommonModule],
})
export class TicketCard {
  ticket = input.required<Ticket>();
  isHighlighted = input<boolean>(false);
  cardClick = output<Ticket>();

  onCardClick() {
    this.cardClick.emit(this.ticket());
  }

  priorityClass() {
    const p = this.ticket().priority;
    switch (p) {
      case 'HIGH': return 'bg-rose-50 text-rose-700 border border-rose-100';
      case 'MEDIUM': return 'bg-amber-50 text-amber-700 border border-amber-100';
      case 'LOW': return 'bg-indigo-50 text-indigo-700 border border-indigo-100';
      default: return 'bg-slate-50 text-slate-600 border border-slate-100';
    }
  }
}
