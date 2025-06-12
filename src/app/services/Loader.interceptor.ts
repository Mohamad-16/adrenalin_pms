import { Injectable } from "@angular/core";
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";
import { finalize } from "rxjs/operators";
import { AeSLoadingBarService } from '@adrenalinesystems/aesmaxcontrols'

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {
    constructor(private AeSLoadingBar: AeSLoadingBarService) { }
    requestCount = 0;
    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        this.requestCount++;
        // this.AeSLoadingBar.Show(null, 150);
        return next.handle(req).pipe(
            finalize(() => {
                this.requestCount--;
                if (this.requestCount === 0) {
                    // this.AeSLoadingBar.Hide();
                }
            })
        );
    }
}