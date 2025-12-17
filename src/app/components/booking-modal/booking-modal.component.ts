import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Room } from '../../models/room.model';
import { RoomService } from '../../services/room.service';

@Component({
  selector: 'app-booking-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './booking-modal.component.html'
})
export class BookingModalComponent {

  @Input() room!: Room;
  @Output() close = new EventEmitter<void>();

  bookingForm;

  constructor(
    private fb: FormBuilder,
    private roomService: RoomService
  ) {
    this.bookingForm = this.fb.group({
      guestName: ['', Validators.required],
      checkIn: ['', Validators.required],
      checkOut: ['', Validators.required]
    });
  }

  submit(): void {
    if (this.bookingForm.valid) {
      this.roomService.bookRoom(this.room.id).subscribe(() => {
        alert('✅ Booking successful');
        this.close.emit();
      });
    }
  }
}

