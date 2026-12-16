
import { Question } from '../models/question.model';

export const QUESTIONS: Question[] = [
  {
    id: 1,
    category: 'Core Java',
    topic: 'OOP Concepts',
    level: 'Intermediate',
    question: 'What is Encapsulation in Java?',
    answer: `Encapsulation means wrapping data and methods into a single unit.

We achieve it by making variables private and providing public getter and setter methods.

It helps protect data and control access.`,
    language: 'java',
    codeExample: `class Employee {
    private String name;

    public void setName(String name) {
        this.name = name;
    }

    public String getName() {
        return name;
    }
}`,
    importantPoints: ['Data hiding', 'Private variables', 'Getters and Setters']
  },
  {
    id: 2,
    category: 'Core Java',
    topic: 'OOP Concepts',
    level: 'Basic',
    question: 'What is Inheritance in Java?',
    answer: `Inheritance allows one class to acquire properties and methods of another class.

We use the extends keyword. It helps with code reusability.`,
    language: 'java',
    codeExample: `class Animal {
    void eat() {
        System.out.println("Eating");
    }
}

class Dog extends Animal {
    void bark() {
        System.out.println("Barking");
    }
}`,
    importantPoints: ['Code reusability', 'Parent and Child classes', 'extends keyword']
  },
  {
    id: 3,
    category: 'Spring Boot',
    topic: 'REST API',
    level: 'Intermediate',
    question: 'What is Spring Boot?',
    answer: `Spring Boot is a framework built on top of Spring.

It simplifies application development using auto configuration, starter dependencies and embedded servers.`,
    importantPoints: ['Auto Configuration', 'Starter Dependencies', 'Embedded Server']
  },
  {
    id: 4,
    category: 'Angular',
    topic: 'Components',
    level: 'Basic',
    question: 'What is a Component in Angular?',
    answer: `A component is the basic building block of an Angular application.

It contains TypeScript logic, HTML template and CSS styling.`,
    importantPoints: ['TypeScript', 'HTML Template', 'CSS Styling']
  },
  {
    id: 5,
    category: 'SQL',
    topic: 'Queries',
    level: 'Intermediate',
    question: 'How do you find the second highest salary?',
    answer: `We can use DISTINCT with ORDER BY and LIMIT to find the second highest unique salary.`,
    language: 'sql',
    codeExample: `SELECT DISTINCT salary
FROM employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;`,
    importantPoints: ['DISTINCT removes duplicates', 'ORDER BY DESC', 'OFFSET skips highest salary']
  },
  {
    id: 6,
    category: 'Microservices',
    topic: 'Architecture',
    level: 'Intermediate',
    question: 'What are Microservices?',
    answer: `Microservices is an architectural style where an application is divided into small, independent services.

Each service handles specific business functionality and communicates using APIs.`,
    importantPoints: ['Independent services', 'Separate deployment', 'API communication']
  }
];
