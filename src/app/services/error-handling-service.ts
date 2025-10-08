import { HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';
import { errorContext } from 'rxjs/internal/util/errorContext';

@Injectable({
  providedIn: 'root'
})
export class ErrorHandlingService {

  handleError(erorRespons:HttpErrorResponse){
    console.error("Error Occurred",erorRespons);

    let errorMsg="An unkown error occurred";

    if(erorRespons.status===0){
      errorMsg=`Network Error : plz check ur connection `;
    }
    else if(erorRespons.status>=400 && erorRespons.status<500){
      errorMsg=`Client Error (${erorRespons.status}) : ${erorRespons.message}`;
    }
    else if(erorRespons.status>=500){
      errorMsg=`Server Error . plz try again later`
    }

    return throwError(()=> new Error(errorMsg));

  }


}
