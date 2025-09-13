import { Component, OnInit } from '@angular/core';
import { EventService } from '../../services/event.service';

interface Inventory {
  id: number;
  projectOwnerUserIds: number[];
  blockedIndustryIdsToAdd: number[];
  blockedIndustryIdsToRemove: number[];
  blockedIndustryIds: number[];
  smeUserIds: number[];
}

interface EventPayload {
  name: string;
  type: string;
  startDate: string;
  endDate: string;
  closeByDate: string;
  locations: any[];
  description: string;
  inventories: Inventory[];
  links: any;
}

@Component({
  standalone: false,
  selector: 'app-event-form',
  templateUrl: './event-form.component.html'
})
export class EventFormComponent implements OnInit {
  owners: any[] = [];

  event: EventPayload = {
    name: '',
    type: '',
    startDate: '',
    endDate: '',
    closeByDate: '',
    locations: [],
    description: '',
    inventories: [],
    links: null
  };

  constructor(private eventService: EventService) {}

  ngOnInit(): void {
    this.eventService.getProjectOwners().subscribe({
      next: (res) => this.owners = res?.data?.users || [],
      error: (err) => console.error("Error fetching owners", err)
    });
  }

  addInventory() {
    const newInventory: Inventory = {
      id: Date.now(),
      projectOwnerUserIds: this.owners.length ? [this.owners[0].userId] : [1],
      blockedIndustryIdsToAdd: [],
      blockedIndustryIdsToRemove: [],
      blockedIndustryIds: [],
      smeUserIds: []
    };
    this.event.inventories.push(newInventory);
  }

  removeInventory(index: number) {
    this.event.inventories.splice(index, 1);
  }

  submitEvent() {
    const payload = {
      events: [
        {
          name: this.event.name,
          type: this.event.type.toUpperCase(),
          startDate: new Date(this.event.startDate).toISOString(),
          endDate: new Date(this.event.endDate).toISOString(),
          closeByDate: this.event.closeByDate ? new Date(this.event.closeByDate).toISOString() : new Date(this.event.endDate).toISOString(),
          locations: this.event.locations,
          description: this.event.description,
          inventories: this.event.inventories,
          links: this.event.links
        }
      ]
    };

    this.eventService.createEvent(payload).subscribe({
      next: () => {
        alert("Event created successfully!");
        this.event = {
          name: '',
          type: '',
          startDate: '',
          endDate: '',
          closeByDate: '',
          locations: [],
          description: '',
          inventories: [],
          links: null
        };
      },
      error: (err) => console.error("Error creating event", err)
    });
  }
}
