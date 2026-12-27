import { TitleCasePipe } from '@angular/common'
import { Component, type ElementRef, inject, viewChild } from '@angular/core'
import { SettingsIcon } from '@icons/settings-icon'
import { Settings, THEMES } from '@shared/settings'

/** Opens the settings dialog. */
@Component({
   imports: [SettingsIcon, TitleCasePipe],
   selector: 'app-settings-button',
   templateUrl: './settings-button.html',
   styleUrl: './settings-button.css',
   host: { '(click)': 'closeIfOutside($event)' },
})
export class SettingsButton {
   private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog')
   protected readonly settings = inject(Settings)
   protected readonly themes = THEMES

   protected closeIfOutside(event: MouseEvent): void {
      const dialog = this.dialog().nativeElement
      // The content fills the dialog's box, so only taps outside it target the dialog itself.
      if (event.target === dialog) {
         dialog.close()
      }
   }
}
