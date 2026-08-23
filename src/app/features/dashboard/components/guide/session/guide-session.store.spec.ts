import { GuideContentService } from '../content/guide-content.service';
import { GuideSessionStore } from './guide-session.store';
import type { GuideContent } from '../models/guide.models';

const mockContent: GuideContent = {
  input: {
    welcome: 'Welcome input',
    quickReplies: [
      {
        id: 'period-picker',
        question: 'How to pick a period?',
        answer: 'Use the date picker in the toolbar.',
      },
    ],
  },
  result: {
    welcome: 'Welcome result',
    quickReplies: [],
  },
};

function createStore(): GuideSessionStore {
  const content = {
    findFaqEntry: (id: string) =>
      [...mockContent.input.quickReplies, ...mockContent.result.quickReplies].find(
        (entry) => entry.id === id,
      ),
    faqEntriesForScreen: () => mockContent.input.quickReplies,
    content$: { subscribe: () => ({ unsubscribe: () => undefined }) },
  } as unknown as GuideContentService;

  return new GuideSessionStore(content);
}

describe('GuideSessionStore', () => {
  let store: GuideSessionStore;

  beforeEach(() => {
    store = createStore();
  });

  it('seeds a welcome turn when the drawer opens', () => {
    store.setScreen('input');
    store.setDrawerOpen(true);

    const state = store.snapshot;
    expect(state.drawerOpen).toBe(true);
    expect(state.turns).toHaveLength(1);
    expect(state.turns[0].actor).toBe('guide');
    expect(state.turns[0].segments[0]).toEqual({
      kind: 'text',
      translationKey: 'guide.welcome.input',
    });
  });

  it('appends visitor and guide turns when an FAQ is selected', () => {
    store.setScreen('input');
    store.setDrawerOpen(true);
    store.selectFaq('period-picker');

    const state = store.snapshot;
    expect(state.turns).toHaveLength(3);
    expect(state.turns[1].actor).toBe('visitor');
    expect(state.turns[2].actor).toBe('guide');
    expect(state.turns[2].segments[0]).toEqual({
      kind: 'raw',
      text: 'Use the date picker in the toolbar.',
    });
  });

  it('adds a context turn when the screen changes while open', () => {
    store.setScreen('input');
    store.setDrawerOpen(true);
    store.setScreen('result');

    const last = store.snapshot.turns.at(-1);
    expect(last?.segments.some((s) => s.kind === 'context' && s.screen === 'result')).toBe(true);
  });
});
