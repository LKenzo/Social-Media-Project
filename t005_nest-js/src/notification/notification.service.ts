import { Injectable } from '@nestjs/common';
import { Subject } from 'rxjs';

@Injectable()
export class NotificationService {
  private notifSubject = new Subject<any>()

  get notifSpeaker$() {
    return this.notifSubject.asObservable()
  }

  sendNotification(userID: number, message: string) {
    this.notifSubject.next({
      targetUserID:userID,
      data: {message}
    })
  }
}

