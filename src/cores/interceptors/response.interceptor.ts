import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable } from "rxjs";

@Injectable()
export class ResponseInterceptor<T> implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
    return next.handle().pipe(
      map((response) => {
        return {
          success: true,
          data: response.data ?? response,
          message: response.message ?? 'Request successful',
          meta: response.meta ?? undefined
        };
      }),
    )
  }
}