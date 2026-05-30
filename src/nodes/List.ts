import { RenderEventPublisher } from "../RenderEventPublisher";

export class List {
  constructor(private items: string[]) {}

  render(): string {
    const start = performance.now();
    
    // Базовий рендеринг списку в форматі Markdown за замовчуванням
    const result = this.items.map(item => `- ${item}`).join("\n") + "\n\n";
    
    const end = performance.now();

    // Надсилаємо подію підписникам
    RenderEventPublisher.notify({
      type: 'List',
      content: this.items.join(', '),
      items: this.items,
      renderTime: end - start
    });

    return result;
  }
}