export interface DialogueLine {
  id: string;
  speaker: 'A' | 'B';
  text: string;
  start: number; // in seconds
  end: number;   // in seconds
  translation: string;
}

export interface ShadowingLesson {
  id: string;
  title: string;
  category: string;
  audioUrl: any;
  duration: number; // in seconds
  dialogue: DialogueLine[];
}

export interface ChunkingLesson {
  id: string;
  title: string;
  sentence: string;
  audioUrl: any;
  chunks: {
    id: string;
    text: string;
    start: number; // in seconds
    end: number;   // in seconds
    translation: string;
    ipa: string;
    definition: string;
  }[];
}

export const SHADOWING_LESSONS: ShadowingLesson[] = [
  {
    id: 'shadowing-business',
    title: 'Business Meeting Negotiations',
    category: 'Business English',
    audioUrl: require('../../assets/business_meeting.mp3'),
    duration: 6.432,
    dialogue: [
      {
        id: 'd1',
        speaker: 'A',
        text: 'Good morning, everyone. Let\'s start the meeting.',
        start: 0.0,
        end: 3.5,
        translation: 'শুভ সকাল, সবাই। আসুন সভা শুরু করি।',
      },
      {
        id: 'd2',
        speaker: 'B',
        text: 'Sure, I have the agenda ready.',
        start: 3.5,
        end: 6.432,
        translation: 'অবশ্যই, আমার কাছে কার্যসূচী প্রস্তুত আছে।',
      }
    ]
  }
];

export const CHUNKING_LESSONS: ChunkingLesson[] = [
  {
    id: 'chunking-1',
    title: 'Polite Conversation Phrases',
    sentence: 'As a matter of fact, I was just leaving.',
    audioUrl: require('../../assets/polite_phrase.mp3'),
    chunks: [
      {
        id: 'c1',
        text: 'As a matter of fact,',
        start: 0.0,
        end: 1.5,
        translation: 'প্রকৃতপক্ষে, / সত্যি বলতে কি,',
        ipa: '/æz ə ˈmætər ʌv fækt/',
        definition: 'Idiomatic expression used to introduce a fact or detail that is surprising or contrary.',
      },
      {
        id: 'c2',
        text: 'I was just',
        start: 1.5,
        end: 2.4,
        translation: 'আমি কেবলই / মাত্রই',
        ipa: '/aɪ wʌz dʒʌst/',
        definition: 'Expresses an action that was occurring at the immediate moment prior to speaking.',
      },
      {
        id: 'c3',
        text: 'leaving.',
        start: 2.4,
        end: 3.312,
        translation: 'প্রস্থান করছিলাম / চলে যাচ্ছিলাম।',
        ipa: '/ˈliːvɪŋ/',
        definition: 'Present participle of the verb "leave" - meaning departing from a physical space.',
      }
    ]
  }
];
