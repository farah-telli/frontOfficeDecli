import { Injectable } from '@angular/core';
import { throwError } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class LoggerService {
    log(message: string, data: any) {
        console.log(`[LoggerService] ${message}`, JSON.stringify(data, null, 2));
    }

    logResponse(message: string, response: any) {
        console.log(`[LoggerService] ${message}:`, JSON.stringify(response, null, 2));
    }

    logError(message: string, error: any) {
        console.error(`[LoggerService] ${message}:`, JSON.stringify(error, null, 2));
    }

    handleError(error: any) {
        let errorMsg = 'An error occurred with the API request.';
        if (error.error instanceof ErrorEvent) {
            errorMsg = `Client-side error: ${error.error.message}`;
        } else if (error.status) {
            errorMsg = `Server returned code ${error.status}: ${error.statusText || ''}`;
            if (error.error && typeof error.error === 'string') {
                errorMsg += ` - ${error.error}`;
            } else if (error.error?.message) {
                errorMsg += ` - ${error.error.message}`;
            }
        }
        console.error('API Error:', error);
        return throwError(() => new Error(errorMsg));
    }
}
