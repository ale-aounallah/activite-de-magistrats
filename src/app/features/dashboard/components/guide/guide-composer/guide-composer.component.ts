import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-guide-composer',
  standalone: true,
  imports: [FormsModule, ButtonModule, InputTextModule, TranslateModule],
  templateUrl: './guide-composer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GuideComposerComponent {
  @Input() disabled = false;
  @Output() readonly faqQuery = new EventEmitter<string>();

  draft = '';

  submit(): void {
    const trimmed = this.draft.trim();
    if (!trimmed || this.disabled) {
      return;
    }
    this.faqQuery.emit(trimmed);
    this.draft = '';
  }
}
