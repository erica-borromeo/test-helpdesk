import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TicketBoard } from './ticket-board';

describe('TicketBoard', () => {
  let component: TicketBoard;
  let fixture: ComponentFixture<TicketBoard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketBoard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketBoard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
