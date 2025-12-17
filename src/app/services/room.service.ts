import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Room } from '../models/room.model';

@Injectable({
  providedIn: 'root'
})
export class RoomService {

  private rooms: Room[] = [
    { id: 1, name: '201', type: 'Single', price: 120, available: true },
    { id: 2, name: '202', type: 'Double', price: 180, available: true },
    { id: 3, name: '203', type: 'Suite', price: 300, available: false }
  ];

  getRooms(): Observable<Room[]> {
    return of(this.rooms);
  }

  bookRoom(roomId: number): Observable<boolean> {
    const room = this.rooms.find(r => r.id === roomId);
    if (room) {
      room.available = false;
      return of(true);
    }
    return of(false);
  }
}
