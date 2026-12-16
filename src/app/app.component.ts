
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QUESTIONS } from './data/questions';
import { Question } from './models/question.model';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { VIDEOS } from './data/videos';
import { LearningVideo } from './models/video.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  questions = QUESTIONS;

  categories = [
    'All',
    ...new Set(QUESTIONS.map(q => q.category))
  ];

  selectedCategory = 'All';
  selectedQuestion: Question | null = null;
  searchText = '';
  showAnswer = false;
  practiceMode = false;
  darkMode = false;
  mobileAnswerView = false;
  videos = VIDEOS;
  selectedVideo: LearningVideo | null = null;

  constructor(private sanitizer: DomSanitizer) {}

  get filteredQuestions(): Question[] {
    return this.questions.filter(q => {
      const matchesCategory =
        this.selectedCategory === 'All' ||
        q.category === this.selectedCategory;

      const search = this.searchText.toLowerCase();

      const matchesSearch =
        q.question.toLowerCase().includes(search) ||
        q.answer.toLowerCase().includes(search) ||
        q.topic.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }

  get totalCategories(): number {
    return this.categories.length - 1;
  }

  get intermediateCount(): number {
    return this.questions.filter(q => q.level === 'Intermediate').length;
  }

  get advancedCount(): number {
    return this.questions.filter(q => q.level === 'Advanced').length;
  }

  categoryCount(category: string): number {
    return this.questions.filter(q => q.category === category).length;
  }

  selectCategory(category: string): void {
  this.selectedCategory = category;
  this.selectedQuestion = null;
  this.showAnswer = false;
  this.mobileAnswerView = false;
}

  openQuestion(question: Question): void {
  this.selectedQuestion = question;
  this.showAnswer = false;
  this.practiceMode = false;
  this.mobileAnswerView = true;
}

  toggleAnswer(): void {
    this.showAnswer = !this.showAnswer;
  }

  startPractice(): void {
    if (!this.filteredQuestions.length) return;

    const index = Math.floor(
      Math.random() * this.filteredQuestions.length
    );

    this.selectedQuestion = this.filteredQuestions[index];
    this.practiceMode = true;
    this.showAnswer = false;
    this.mobileAnswerView = true;
  }

  backToQuestions(): void {
    this.mobileAnswerView = false;
  }

  toggleTheme(): void {
    this.darkMode = !this.darkMode;
  }
  get currentQuestionIndex(): number {
  if (!this.selectedQuestion) return -1;

  return this.filteredQuestions.findIndex(
    q => q.id === this.selectedQuestion?.id
  );
}

get hasPreviousQuestion(): boolean {
  return this.currentQuestionIndex > 0;
}

get hasNextQuestion(): boolean {
  return this.currentQuestionIndex >= 0 &&
    this.currentQuestionIndex < this.filteredQuestions.length - 1;
}

previousQuestion(): void {
  if (!this.hasPreviousQuestion) return;

  this.openQuestion(
    this.filteredQuestions[this.currentQuestionIndex - 1]
  );
}

nextQuestion(): void {
  if (!this.hasNextQuestion) return;

  this.openQuestion(
    this.filteredQuestions[this.currentQuestionIndex + 1]
  );
}

getVideoEmbedUrl(url: string): SafeResourceUrl {
  const videoId = url.includes('youtu.be/')
    ? url.split('youtu.be/')[1].split(/[?&]/)[0]
    : new URL(url).searchParams.get('v');

  return this.sanitizer.bypassSecurityTrustResourceUrl(
    `https://www.youtube.com/embed/${videoId}`
  );
}

selectVideo(video: LearningVideo): void {
  this.selectedVideo = video;
}
}
