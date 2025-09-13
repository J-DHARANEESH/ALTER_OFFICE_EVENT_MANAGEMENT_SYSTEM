import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = environment.apiToken;
    if (!token) {
      return next.handle(req);
    }
    const authReq = req.clone({
      setHeaders: {
        'X-Authorization-Token': token,
        'accept': 'application/json'
      }
    });
    return next.handle(authReq);
  }
}
