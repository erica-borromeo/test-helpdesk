import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketMetrics } from './ticket-metrics';
// You don't necessarily need to import MetricCardComponent here if TicketMetrics already does,
// but it's good practice to ensure the environment is clean.

describe('TicketMetrics', () => {
  let component: TicketMetrics;
  let fixture: ComponentFixture<TicketMetrics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TicketMetrics] // Standalone components bring their own imports with them
    })
    .compileComponents();

    fixture = TestBed.createComponent(TicketMetrics);
    component = fixture.componentInstance;
    fixture.detectChanges(); // Use detectChanges instead of just whenStable for initial rendering
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
