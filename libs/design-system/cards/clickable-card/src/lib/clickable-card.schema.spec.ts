import { ClickableCardSchema } from './clickable-card.schema';

describe('ClickableCardSchema', () => {
  it('should accept a card with only a label and link', () => {
    const result = ClickableCardSchema.safeParse({
      component: 'ClickableCard',
      label: 'Label',
      link: 'https://example.com',
    });

    expect(result.success).toBe(true);
  });

  it('should accept a card with every slot', () => {
    const result = ClickableCardSchema.safeParse({
      component: 'ClickableCard',
      appearance: 'filled',
      media: { component: 'Icon', svgIcon: 'product:api' },
      eyebrow: 'Eyebrow',
      label: 'Label',
      labelStyle: 'body-large-emphasized',
      description: 'Description',
      link: '/page',
      external: false,
      trailingIcon: 'arrow_right_alt',
      trailingIconPosition: 'end',
      level: 4,
      content: [{ component: 'Markdown', data: 'Text' }],
    });

    expect(result.success).toBe(true);
  });

  it('should reject a card without a link', () => {
    const result = ClickableCardSchema.safeParse({ component: 'ClickableCard', label: 'Label' });

    expect(result.success).toBe(false);
  });

  it('should reject an unknown appearance', () => {
    const result = ClickableCardSchema.safeParse({
      component: 'ClickableCard',
      appearance: 'tonal',
      label: 'Label',
      link: 'https://example.com',
    });

    expect(result.success).toBe(false);
  });

  it('should reject an unknown label style', () => {
    const result = ClickableCardSchema.safeParse({
      component: 'ClickableCard',
      label: 'Label',
      labelStyle: 'headline-large',
      link: 'https://example.com',
    });

    expect(result.success).toBe(false);
  });
});
