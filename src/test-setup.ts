// jsdom has no <dialog> behaviour; this stands in for the browser's in every test.
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
   this.open = true
}
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
   this.open = false
}

// Nor does it have this: nobody has used a page that a test has just opened.
Object.defineProperty(navigator, 'userActivation', { value: { hasBeenActive: false } })

// The saved settings must not leak from one test into the next.
beforeEach(() => localStorage.clear())
