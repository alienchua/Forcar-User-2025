import { Directive, EventEmitter, HostListener, Input, Output } from '@angular/core';

@Directive({
  selector: '[appDebounceClick]', // This is the directive selector
  standalone: true
})
export class DebounceClickDirective {
  @Input() debounceTime = 500; // Default debounce time in milliseconds
  @Output() debounceClick = new EventEmitter(); // Emits the click event after debounce time

  private timeout: any; // Tracks the timeout

  @HostListener('click', ['$event']) // Listen for click events on the host element
  handleClick(event: Event) {
    event.preventDefault(); // Prevent default click behavior (optional)

    // Clear existing timeout if a new click occurs
    if (this.timeout) {
      clearTimeout(this.timeout);
    }

    // Set a new timeout to emit the click event
    this.timeout = setTimeout(() => {
      this.debounceClick.emit(event); // Emit the event to the parent component
    }, this.debounceTime);
  }
}
