import { Component, EventEmitter, Output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

export interface SidebarItem {
  id: string;
  label: string;
  icon: string;
  count?: number;
  value: string; // This is what we pass to the Board (and eventually the API)
  color?: string;
}

@Component({
  selector: 'app-sidebar-filter',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './sidebar-filter.html'
})
export class SidebarFilter {
  @Output() filterChanged = new EventEmitter<string>();

  activeFilter = signal<string>('all');

  // Your JSON structure prepared for API mapping
  incidentFilters = signal<SidebarItem[]>([
    { id: '1', label: 'All Tickets', icon: 'confirmation_number', count: 14, value: 'all' },
    { id: '2', label: 'My Tickets', icon: 'person_outline', count: 4, value: 'mine' }, // Added My Tickets
    { id: '3', label: 'Assigned to me', icon: 'assignment_ind', count: 1, value: 'assigned' },
    { id: '4', label: 'Urgent', icon: 'bolt', count: 5, value: 'urgent', color: 'text-red-500' },
  ]);

  selectFilter(value: string) {
    this.activeFilter.set(value);
    this.filterChanged.emit(value); // Passing the value to the Ticket Board
  }
}
