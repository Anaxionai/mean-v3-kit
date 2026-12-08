import { Component } from '@angular/core';
import { UploadForm } from './upload-form/upload-form';

// TODO(task 13): import VideoList, put it in imports, and show <app-video-list /> in
//   app.html below the form.
@Component({
  imports: [UploadForm],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
