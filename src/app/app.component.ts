import { Component } from '@angular/core';
import { RoomListComponent } from './components/room-list/room-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RoomListComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {}
