// The list of videos and its polling (task 13). VideoList shows it; UploadForm calls load()
// after an upload completes, so the new video appears at once and polling starts.
import { Service } from '@angular/core';

@Service()
export class Videos {
  // TODO(task 13): inject Api; a list signal (Video[]), an error signal and a private timer.

  /**
   * Clear the timer first, then get GET /videos into list (an error goes into error).
   * Only if a video is 'uploaded' or 'processing', set
   * this.timer = setTimeout(() => this.load(), 2000).
   * TODO(task 13): write it.
   */
  load(): void {
    throw new Error('TODO(task 13): load the videos');
  }

  /** Clear the timer. TODO(task 13): write it. */
  stop(): void {
    throw new Error('TODO(task 13): stop polling');
  }
}
