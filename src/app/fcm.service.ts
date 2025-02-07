import { Injectable } from '@angular/core';
import { io } from "socket.io-client";
import { baseUrl } from 'src/environments/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class FcmService {
  constructor() {
  }

  socket:any;
  setupSocketConnection() {
    this.socket = io(baseUrl);
  }

  joinRoom(x:string) {
    this.socket.emit('joinRoom', (x));
  }

  leaveRoom(x:string) {
    this.socket.emit('leaveRoom', (x));
  }

  getSocket() {
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
    }
  }

}