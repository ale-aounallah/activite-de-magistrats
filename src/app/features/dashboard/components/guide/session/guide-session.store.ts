import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

import { GuideContentService } from '../content/guide-content.service';
import type { GuideScreen, GuideSessionState, GuideTurn } from '../models/guide.models';

function createTurnId(): string {
  return `turn-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

@Injectable()
export class GuideSessionStore {
  constructor(private readonly content: GuideContentService) {}

  private readonly stateSubject = new BehaviorSubject<GuideSessionState>({
    drawerOpen: false,
    screen: 'unknown',
    turns: [],
  });

  readonly state$ = this.stateSubject.asObservable();

  get snapshot(): GuideSessionState {
    return this.stateSubject.value;
  }

  setDrawerOpen(open: boolean): void {
    const current = this.snapshot;
    if (current.drawerOpen === open) {
      return;
    }

    const next: GuideSessionState = { ...current, drawerOpen: open };
    if (open && next.turns.length === 0) {
      next.turns = [this.buildWelcomeTurn(next.screen)];
    }
    this.stateSubject.next(next);
  }

  setScreen(screen: GuideScreen): void {
    const current = this.snapshot;
    if (current.screen === screen) {
      return;
    }

    const turns = [...current.turns];
    if (current.drawerOpen) {
      turns.push(this.buildScreenContextTurn(screen));
    }

    this.stateSubject.next({ ...current, screen, turns });
  }

  appendVisitorRawText(text: string): void {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const current = this.snapshot;
    this.stateSubject.next({
      ...current,
      turns: [
        ...current.turns,
        {
          turnId: createTurnId(),
          actor: 'visitor',
          at: Date.now(),
          segments: [{ kind: 'raw', text: trimmed }],
        },
      ],
    });
  }

  appendFallbackAnswer(): void {
    const current = this.snapshot;
    this.stateSubject.next({
      ...current,
      turns: [
        ...current.turns,
        {
          turnId: createTurnId(),
          actor: 'guide',
          at: Date.now(),
          segments: [{ kind: 'text', translationKey: 'guide.fallback.answer' }],
        },
      ],
    });
  }

  selectFaq(faqId: string): void {
    const entry = this.content.findFaqEntry(faqId);
    if (!entry) {
      return;
    }

    const current = this.snapshot;
    this.stateSubject.next({
      ...current,
      turns: [
        ...current.turns,
        {
          turnId: createTurnId(),
          actor: 'visitor',
          at: Date.now(),
          segments: [{ kind: 'raw', text: entry.question }],
        },
        {
          turnId: createTurnId(),
          actor: 'guide',
          at: Date.now(),
          segments: [{ kind: 'raw', text: entry.answer }],
        },
      ],
    });
  }

  private buildWelcomeTurn(screen: GuideScreen): GuideTurn {
    const key =
      screen === 'result'
        ? 'guide.welcome.result'
        : screen === 'input'
          ? 'guide.welcome.input'
          : 'guide.welcome.generic';

    return {
      turnId: createTurnId(),
      actor: 'guide',
      at: Date.now(),
      segments: [{ kind: 'text', translationKey: key }],
    };
  }

  private buildScreenContextTurn(screen: GuideScreen): GuideTurn {
    const key =
      screen === 'result'
        ? 'guide.context.result'
        : screen === 'input'
          ? 'guide.context.input'
          : 'guide.context.generic';

    return {
      turnId: createTurnId(),
      actor: 'guide',
      at: Date.now(),
      segments: [
        { kind: 'context', screen },
        { kind: 'text', translationKey: key },
      ],
    };
  }
}
