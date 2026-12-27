// jsdom has no <dialog> behaviour; this stands in for the browser's in every test.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
   this.open = true
}
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
   this.open = false
}

// The saved theme must not leak from one test into the next.
beforeEach(() => localStorage.clear())
