// The video list (task 13). The status words are the course's UI contract.
// You will need: DestroyRef and inject from '@angular/core', and Videos.
import { Component } from '@angular/core';

/**
 * Call videos.load() in the constructor, and inject(DestroyRef).onDestroy(() => videos.stop()).
 * A <ul> with one <li> per video (@for, track the id): its id and the status word (a colour
 * too, never colour alone); the error of a failed video; the two output names of a ready one.
 * TODO(task 13): write it, in this class and video-list.html, and show it from app.html.
 */
@Component({
  selector: 'app-video-list',
  templateUrl: './video-list.html',
  styleUrl: './video-list.css',
})
export class VideoList {}
