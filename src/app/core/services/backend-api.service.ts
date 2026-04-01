import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatRequestDto, ChatResponseDto } from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class BackendApiService {
  private baseUrl = 'http://localhost:8100';
  private headers = new HttpHeaders({ 'Content-Type': 'application/json' });

  constructor(private http: HttpClient) {}

  health(): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/health`);
  }

  chat(request: ChatRequestDto): Observable<ChatResponseDto> {
    return this.http.post<ChatResponseDto>(`${this.baseUrl}/chat/`, request, { headers: this.headers });
  }

  // Returns an observable that emits each SSE 'data' chunk as a string.
  chatStream(request: ChatRequestDto): Observable<string> {
    const url = `${this.baseUrl}/chat/stream`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json'
    };

    return new Observable<string>((observer) => {
      const controller = new AbortController();

      fetch(url, {
        method: 'POST',
        headers,
        body: JSON.stringify(request),
        signal: controller.signal
      }).then((response) => {
        if (!response.body) {
          observer.error(new Error('No response body'));
          return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        function read() {
          reader.read().then(({ done, value }) => {
            if (done) {
              // If buffer still has data, try to flush final SSE events
              if (buffer) {
                parseBuffer(buffer, observer);
                buffer = '';
              }
              observer.complete();
              return;
            }

            buffer += decoder.decode(value, { stream: true });
            // SSE events are separated by double-newline
            const parts = buffer.split('\n\n');
            buffer = parts.pop() || '';
            for (const part of parts) {
              parseBuffer(part, observer);
            }

            read();
          }).catch((err) => observer.error(err));
        }

        function parseBuffer(part: string, observerRef: any) {
          const lines = part.split('\n\n');
          for (const line of lines) {
            observerRef.next(line + '\n');
          }
        }

        read();
      }).catch((err) => {
        observer.error(err);
      });

      return () => controller.abort();
    });
  }
}
