import { RenderEventPublisher } from "../RenderEventPublisher";

export class Section {
  // Нам більше не потрібен інтерфейс DocNode, використовуємо any або union тип,
  // але оскільки класи мають однаковий метод render(), можемо типізувати як об'єкт з методом render
  constructor(
    private title: string,
    private children: any[] = [],
    private level: number = 1
  ) {}

  add(child: any): void {
    this.children.push(child);
  }

  render(): string {
    const start = performance.now();
    
    // Формуємо заголовок секції (наприклад, Markdown стиль)
    const hashes = "#".repeat(this.level);
    let result = `${hashes} ${this.title}\n\n`;
    
    // Збираємо рендер усіх дочірніх елементів
    for (const child of this.children) {
      result += child.render();
    }
    
    const end = performance.now();

    // Надсилаємо подію підписникам
    RenderEventPublisher.notify({
      type: 'Section',
      content: this.title,
      level: this.level,
      renderTime: end - start
    });

    return result;
  }
}
