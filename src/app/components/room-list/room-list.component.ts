import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoomService } from '../../services/room.service';
import { Room } from '../../models/room.model';
import { RoomCardComponent } from '../room-card/room-card.component';
import { BookingModalComponent } from '../booking-modal/booking-modal.component';

@Component({
  selector: 'app-room-list',
  standalone: true,
  imports: [CommonModule, RoomCardComponent, BookingModalComponent],
  templateUrl: './room-list.component.html'
})
export class RoomListComponent implements OnInit {

  rooms: Room[] = [];
  selectedRoom?: Room;

  constructor(private roomService: RoomService) {}

  ngOnInit(): void {
    this.roomService.getRooms().subscribe((data: Room[]) => {
      this.rooms = data;
    });
  }

  openBooking(room: Room): void {
    this.selectedRoom = room;
  }

  closeModal(): void {
    this.selectedRoom = undefined;
  }
}
