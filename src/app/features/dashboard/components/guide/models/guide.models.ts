export type GuideContext = 'input' | 'result';

export type GuideScreen = GuideContext | 'unknown';

export type GuideActor = 'visitor' | 'guide';

export interface GuideTextSegment {
  kind: 'text';
  translationKey: string;
  params?: Record<string, string | number>;
}

export interface GuideContextSegment {
  kind: 'context';
  screen: GuideScreen;
}

export interface GuideRawSegment {
  kind: 'raw';
  text: string;
}

export type GuideSegment = GuideTextSegment | GuideContextSegment | GuideRawSegment;

export interface GuideTurn {
  turnId: string;
  actor: GuideActor;
  at: number;
  segments: GuideSegment[];
}

export interface GuideSessionState {
  drawerOpen: boolean;
  screen: GuideScreen;
  turns: GuideTurn[];
}

export interface GuideFaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface GuideSectionContent {
  welcome: string;
  quickReplies: readonly GuideFaqEntry[];
}

export interface GuideContent {
  input: GuideSectionContent;
  result: GuideSectionContent;
}
