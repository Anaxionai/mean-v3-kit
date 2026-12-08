// The web app's calls to the ReelPipe API, with HttpClient. The API address is
// environment.apiUrl in src/environments/.
import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

/** Where to PUT the file, and the headers to send with it unchanged. */
export type UploadTarget = { url: string; headers: Record<string, string> };
export type CreatedUpload = { video_id: string; upload: UploadTarget };

// TODO(task 13): type VideoStatus ('uploaded' | 'processing' | 'ready' | 'failed') and an
//   interface Video that matches your status record (video_id, status, updated_at, and the
//   optional error and outputs).

@Service()
export class Api {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  /**
   * POST /uploads with the file's name, type and size ({ filename, content_type, size }).
   * An answer that is not 2xx reaches the subscriber as an error.
   * TODO(task 10): write it.
   */
  createUpload(file: File): Observable<CreatedUpload> {
    throw new Error(`TODO(task 10): ask ${this.base} for an upload URL for ${file.name}`);
  }

  /**
   * PUT file to url with each header in headers unchanged, and the options
   * reportUploadProgress: true, observe: 'events', responseType: 'text'.
   * With filter and map: emit loaded / (total ?? file.size) for each UploadProgress event
   * and 1 for the Response, then complete.
   * It needs provideHttpClient(withXhr()) in app.config.ts.
   * TODO(task 10): write it.
   */
  putWithProgress(url: string, headers: Record<string, string>, file: File): Observable<number> {
    throw new Error(`TODO(task 10): PUT ${file.name} to ${url} with ${Object.keys(headers)}`);
  }

  // TODO(task 11): completeUpload(videoId): POST /uploads/<videoId>/complete after the PUT.
  // TODO(task 13): listVideos(): GET /videos.
}
