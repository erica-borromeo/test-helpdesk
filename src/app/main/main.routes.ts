import { Routes } from '@angular/router';
import { LayoutComponent } from './layout-component/layout-component';
import { DesignSystemComponent } from './design-system/design-system.component';
import { TicketBoard } from './ticket-board/ticket-board';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'ticket-board', pathMatch: 'full' },
      { path: 'ticket-board', component: TicketBoard },
      { path: 'design-system', component: DesignSystemComponent },
    ]
  }
];
