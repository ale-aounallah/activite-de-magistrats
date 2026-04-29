import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  Renderer2,
  RendererStyleFlags2,
  SimpleChanges,
} from '@angular/core';

/**
 * Variables CSS de ligne (--category-color, --bar-fill-width) via Renderer2,
 * sans [style.*] dans le template.
 */
@Directive({
  selector: '[tableRowColor]',
  standalone: true,
})
export class TableRowThemeDirective implements OnChanges {
  @Input({ required: true }) tableRowColor!: string;
  @Input() tableRowBarPct = 0;

  constructor(
    private readonly el: ElementRef<HTMLElement>,
    private readonly r: Renderer2,
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['tableRowColor'] && !changes['tableRowBarPct']) {
      return;
    }
    const host = this.el.nativeElement;
    const c = (this.tableRowColor ?? '').trim();
    if (c) {
      this.r.setStyle(host, '--category-color', c, RendererStyleFlags2.DashCase);
    } else {
      this.r.removeStyle(host, '--category-color', RendererStyleFlags2.DashCase);
    }
    const raw = this.tableRowBarPct;
    const pct =
      typeof raw === 'number' && Number.isFinite(raw)
        ? Math.max(0, Math.min(100, Math.round(raw)))
        : 0;
    this.r.setStyle(host, '--bar-fill-width', `${pct}%`, RendererStyleFlags2.DashCase);
  }
}
