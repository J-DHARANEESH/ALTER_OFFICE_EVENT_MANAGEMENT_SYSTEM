import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event.service';

@Component({
  standalone:false,
  selector: 'app-event-list',
  templateUrl: './event-list.component.html'
})
export class EventListComponent implements OnInit {
  events: any[] = [];
  loading = true;

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.fetchEvents();
  }

  fetchEvents() {
    this.loading = true;
    this.eventService.getEvents().subscribe({
      next: (res) => {
        this.events = res?.data?.events || [];
        this.loading = false;
      },
      error: (err) => {
        console.error("Error fetching events", err);
        this.loading = false;
      }
    });
  }

  getOwnerName(inventory: any, event: any): string {
  if (!event.productOwners) return 'Unassigned';

  const owner = event.productOwners.find((po: { userId: number; fullName: string }) =>
    inventory.projectOwnerUserIds.includes(po.userId)
  );

  return owner ? owner.fullName : 'Unassigned';
}

}
