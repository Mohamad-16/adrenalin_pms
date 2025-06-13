import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { CommonHttpService } from './common-http-service';
import { GoalData, ApiResponse } from '../models/goal.interface';
import { HttpHeaders, HttpClient } from '@angular/common/http';
import { environment } from 'src/environments/environment';
declare var AesEnDe: any;

@Injectable({
  providedIn: 'root'
})
export class GoalService {
   
  constructor(private httpService: CommonHttpService, private http: HttpClient) { }

  apiUrl = "https://maxsandbox1.myadrenalin.com"

  getGoalReview(token: string, calendarId:string, perfReviewSetupId:string) {
    const url = this.apiUrl + '/PMS/PerformanceReview/GetGoalReview';

    const body = {
      Token: token,
      CalendarId: calendarId,
      PERF_REVIEW_SETUP_ID_NEW: perfReviewSetupId
    };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(url, body, { headers });
  }
  
  getGoalPendingReview(
    token: string,
    queueId: string,
    empStaffId: string,
    levelNo: number,
    seqNo: number,
    calendarId: string,
    adhocSeqNo: number
  ): Observable<any> {
    const url = this.apiUrl + '/PMS/PerformanceReview/GetGoalPendingReview';
    const body = {
      Token: token,
      QueueId: queueId,
      EmpStaffId: empStaffId,
      LevelNo: levelNo,
      SeqNo: seqNo,
      CalendarId: calendarId,
      ADHOCSEQNO: adhocSeqNo
    };
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
    return this.http.post(url, body, { headers });
  }
} 