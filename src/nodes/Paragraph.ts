import { RenderEventPublisher } from "../RenderEventPublisher";

export class Paragraph {
  constructor(private text: string) {}

  render(): string {
    const start = performance.now();
    
    // Базовий рендеринг параграфа
    const result = `${this.text}\n\n`;
    
    const end = performance.now();

    // Надсилаємо подію підписникам
    RenderEventPublisher.notify({
      type: 'Paragraph',
      content: this.text,
      renderTime: end - start
    });

    return result;
  }
}