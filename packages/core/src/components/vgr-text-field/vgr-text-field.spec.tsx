import { describe, it, expect, render, h } from '@stencil/vitest';

/**
 * Helpers
 */
const getField = (root: Element) => root.querySelector('input, textarea') as HTMLInputElement;

const getDescriptions = (root: Element) => (getField(root).getAttribute('aria-describedby')?.split(' ') ?? []).map(id => root.querySelector(`#${id}`)?.textContent);

/**
 * Tests
 */
describe('vgr-text-field', () => {
  it('connects the label to the field', async () => {
    const { root } = await render(<vgr-text-field label="Namn"></vgr-text-field>);

    expect(root.querySelector('label')?.getAttribute('for')).toBe(getField(root).id);
    expect(getField(root).getAttribute('type')).toBe('text');
  });

  it('renders a textarea with rows and value', async () => {
    const { root } = await render(<vgr-text-field type="textarea" rows={5} value="Hej"></vgr-text-field>);

    const textarea = root.querySelector('textarea') as HTMLTextAreaElement;

    expect(textarea.getAttribute('rows')).toBe('5');
    expect(textarea.getAttribute('value')).toBe('Hej');
    expect(root.querySelector('input')).toBeNull();
  });

  it('replaces the help text with the error', async () => {
    const { root } = await render(<vgr-text-field helpText="Skriv ditt namn" error="Namn saknas"></vgr-text-field>);

    expect(getField(root).getAttribute('aria-invalid')).toBe('true');
    expect(getDescriptions(root)).toEqual(['*Namn saknas']);
  });

  it('is readonly + aria disabled instead of disabled', async () => {
    const { root } = await render(<vgr-text-field disabled srOnlyDisabledReason="Låst"></vgr-text-field>);

    const field = getField(root);

    expect(field.getAttribute('aria-disabled')).toBe('true');
    expect(field.readOnly).toBe(true);
    expect(field.hasAttribute('disabled')).toBe(false);
    expect(getDescriptions(root)).toEqual(['Låst']);
  });

  it('does not repeat a reason that equals the help text', async () => {
    const { root } = await render(<vgr-text-field disabled helpText="Låst" srOnlyDisabledReason="Låst"></vgr-text-field>);

    expect(getDescriptions(root)).toEqual(['Låst']);
  });

  it('ignores the error and keeps the help text when disabled', async () => {
    const { root } = await render(<vgr-text-field disabled helpText="Skriv ditt namn" error="Namn saknas"></vgr-text-field>);

    expect(getField(root).hasAttribute('aria-invalid')).toBe(false);
    expect(getDescriptions(root)).toEqual(['Skriv ditt namn']);
  });
});
