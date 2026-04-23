import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { Column, Ticket } from '../../core/types';
import { TicketCard } from './ticket-card/ticket-card.component';
import { TicketPreviewComponent } from './ticket-preview/ticket-preview.component';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { SidebarFilter } from '../sidebar-filter/sidebar-filter';
// Ensure this path is 100% correct based on your folder structure
import { MetricCardComponent } from '../../_shared/components/metric-card-components/metric-card-component';

@Component({
  selector: 'app-ticket-board',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './ticket-board.html',
  styleUrl: './ticket-board.css',
  imports: [
    CommonModule,
    TicketCard,
    TicketPreviewComponent,
    MatIconModule,
    SidebarFilter,
    MetricCardComponent
  ],
})
export class TicketBoard {
  selectedTicket = signal<Ticket | null>(null);
  viewMode = signal<'grid' | 'list'>('grid');

  columns = signal<Column[]>([
    {
      id: 'backlog',
      title: 'Backlog',
      statusLabel: '4 Items',
      tickets: [
        {
          id: 'TK-4029',
          title: 'Dashboard reporting metrics mismatching on mobile view',
          description: 'The mobile dashboard trims card counts incorrectly on small screens.',
          priority: 'LOW',
          assignees: ['https://i.pravatar.cc/150?img=1', 'https://i.pravatar.cc/150?img=2'],
          comments: 2,
          attachments: 4
        },
        {
          id: 'TK-4031',
          title: 'API endpoint timeout on customer export large datasets',
          description: 'Export jobs fail when dataset size exceeds 50MB.',
          priority: 'MEDIUM',
          assignees: ['https://i.pravatar.cc/150?img=3'],
          comments: 1
        }
      ]
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      statusLabel: '1 Item',
      tickets: [
        {
          id: 'TK-3988',
          title: 'System latency spike during peak UTC hours',
          description: 'Investigate and stabilize API response times for peak traffic.',
          priority: 'HIGH',
          assignees: ['https://i.pravatar.cc/150?img=4'],
          comments: 4,
          timeLeft: '2h left'
        }
      ]
    },
    {
      id: 'approval',
      title: 'Awaiting Approval',
      statusLabel: '1 Item',
      tickets: [
        {
          id: 'TK-3912',
          title: 'Update terms of service footer links',
          description: 'Legal team has approved content changes pending deployment.',
          priority: 'LOW',
          assignees: ['https://i.pravatar.cc/150?img=5'],
          attachments: 1,
          comments: 1,
          statusBadge: 'QA Passed'
        }
      ]
    }
  ]);

  onFilterApplied(filterValue: string) {
    console.log('Filtering by:', filterValue);
  }

  selectTicket(ticket: Ticket) {
    this.selectedTicket.set(ticket);
  }

  toggleViewMode() {
    this.viewMode.update(mode => mode === 'grid' ? 'list' : 'grid');
  }
}
