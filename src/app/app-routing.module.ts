import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EventListComponent } from './events/components/event-list/event-list.component';
import { EventFormComponent } from './events/components/event-form/event-form.component';

const routes: Routes = [
  { path: '', redirectTo: '/events', pathMatch: 'full' }, // default route
  { path: 'events', component: EventListComponent },
  { path: 'events/new', component: EventFormComponent },
  { path: '**', redirectTo: '/events' } // fallback for unknown routes
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
