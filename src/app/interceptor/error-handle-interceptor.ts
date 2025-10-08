import { ErrorHandlingService } from './../services/error-handling-service';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { catchError, Observable } from "rxjs";

@Injectable()

export class ErrorHandleInterceptor implements HttpInterceptor {

  private ErrorHandlingService=inject(ErrorHandlingService);
  intercept(rer:HttpRequest<any>,next:HttpHandler):Observable<HttpEvent<any>>{
  return next.handle(rer).pipe(
    catchError(this.ErrorHandlingService.handleError)
  )};
  
}
