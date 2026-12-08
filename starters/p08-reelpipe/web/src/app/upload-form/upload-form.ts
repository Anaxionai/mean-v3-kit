// The upload form (task 10). The labels and names are the course's UI contract.
// You will need: inject and signal from '@angular/core', switchMap and tap from 'rxjs', and Api.
import { Component } from '@angular/core';

/**
 * A file input labelled "Video file" (accept="video/*") and a button "Upload".
 * On submit: createUpload, switchMap to putWithProgress, tap into a progress signal, and show
 * <progress [value]="progress()" max="1" aria-label="Upload progress"> while it runs (its role
 * is progressbar). When the PUT ends, show "Uploaded <video_id>" and enable the button again;
 * show an error in an element with role="alert".
 * TODO(task 10): write it, in this class and upload-form.html.
 * TODO(task 11): call completeUpload after the PUT.
 * TODO(task 13): call videos.load() when the upload is complete.
 */
@Component({
  selector: 'app-upload-form',
  templateUrl: './upload-form.html',
  styleUrl: './upload-form.css',
})
export class UploadForm {}
