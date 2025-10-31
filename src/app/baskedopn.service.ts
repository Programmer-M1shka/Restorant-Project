import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BaskedopnService {
  static subject: any;
  constructor(public api:ApiService) { }
  public subject = new BehaviorSubject(0)
 
}
