
export interface Question {
  id: number;
  category: string;
  topic: string;
  level: 'Basic' | 'Intermediate' | 'Advanced';
  question: string;
  answer: string;
  codeExample?: string;
  language?: string;
  importantPoints: string[];
}
