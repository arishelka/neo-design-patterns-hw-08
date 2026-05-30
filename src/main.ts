import { writeFileSync } from 'fs';
import { Section } from './nodes/Section';
import { Paragraph } from './nodes/Paragraph';
import { List } from './nodes/List';

// Імпорт системи подій
import { RenderEventPublisher } from './RenderEventPublisher';
import { RenderLoggerSubscriber } from './subscribers/RenderLoggerSubscriber';
import { SummaryCollector } from './subscribers/SummaryCollector';
import { PerformanceSubscriber } from './subscribers/PerformanceSubscriber';

// Створюємо та підключаємо підписників
const logger = new RenderLoggerSubscriber();
const summary = new SummaryCollector();
const perf = new PerformanceSubscriber();

RenderEventPublisher.subscribe(logger);
RenderEventPublisher.subscribe(summary);
RenderEventPublisher.subscribe(perf);

function createDocument(): string {
  // Корнева секція
  const doc = new Section("Структурні патерни", [], 1);

  // Підсекція "Основні патерни"
  const patterns = new Section("Основні патерни", [
    new Paragraph("Розглянемо два важливих структурних патерни."),
    
    new Section("Composite", [
      new Paragraph("Дозволяє створювати деревоподібні структури об'єктів."),
      new List(["Спрощує структуру", "Гнучкий код", "Легка підтримка"])
    ], 2),
    
    new Section("Bridge", [
      new Paragraph("Розділяє абстракцію та реалізацію."),
      new List(["Незалежні зміни", "Краща масштабованість"])
    ], 2)
  ], 2);

  doc.add(patterns);
  return doc.render();
}

const output = process.argv[3] || 'output.md';

console.log("=== Старт рендерингу ===");
const result = createDocument();
console.log("=== Рендеринг завершено ===\n");

// Виводимо зібрану підписниками статистику
summary.printSummary();
perf.printPerformance();

// Записуємо результат у файл
writeFileSync(output, result, 'utf-8');