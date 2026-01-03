import { Controller, Get, Post, Body, Patch, Param, Delete, Sse, Req, MessageEvent, UseGuards } from '@nestjs/common';
import { NotificationService } from './notification.service';
import { filter, map, Observable } from 'rxjs';
import { AuthGuard } from '@nestjs/passport';

@Controller('notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  @Sse('stream')
  @UseGuards(AuthGuard('jwt'))
  streamNotifications(@Req() req): Observable<MessageEvent>{
    const userID = req.user.UserID
    return this.notificationService.notifSpeaker$.pipe(
      filter((event) => event.targetUserID === userID),
      map((event) => ({data: event.data} as MessageEvent))
    )
  }
}
