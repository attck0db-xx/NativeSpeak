export interface Example {
  english: string;
  chinese: string;
}

export interface DictionaryEntry {
  expression: string;
  partOfSpeech: string;
  ipaUS: string;
  ipaUK: string;
  meaningEnglish: string;
  meaningChinese: string;
  contextNuance: string;
  contextNuanceChinese: string;
  examples: Example[];
  timestamp: number;
}

export interface VocabularySession {
  count: number;
  entries: DictionaryEntry[];
}

export enum TTSLocale {
  US = 'en-US',
  UK = 'en-GB'
}