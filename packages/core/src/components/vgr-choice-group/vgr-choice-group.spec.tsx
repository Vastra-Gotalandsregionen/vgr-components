import { describe, it, expect, render, h } from '@stencil/vitest';

/**
 * Helpers
 */
const getGroup = (root: Element) => root.querySelector('fieldset') as HTMLFieldSetElement;

const getDescription = (root: Element) => root.querySelector(`#${getGroup(root).getAttribute('aria-describedby')}`)?.textContent;

/**
 * Tests
 */
describe('vgr-choice-group', () => {
  it('names the group with its label', async () => {
    const { root } = await render(<vgr-choice-group type="radio" label="Frukt"></vgr-choice-group>);

    const label = root.querySelector(`#${getGroup(root).getAttribute('aria-labelledby')}`);

    expect(label?.textContent).toBe('Frukt');
  });

  it('Sets aria-required on radio groups with required prop', async () => {
    const radio = await render(<vgr-choice-group type="radio" required></vgr-choice-group>);
    const checkbox = await render(<vgr-choice-group type="checkbox" required></vgr-choice-group>);

    expect(getGroup(radio.root).getAttribute('role')).toBe('radiogroup');
    expect(getGroup(radio.root).getAttribute('aria-required')).toBe('true');
    expect(getGroup(checkbox.root).getAttribute('role')).toBe('group');
    expect(getGroup(checkbox.root).hasAttribute('aria-required')).toBe(false);
  });

  it('replaces the help text with the error', async () => {
    const { root, waitForChanges } = await render(<vgr-choice-group type="radio" helpText="Välj en"></vgr-choice-group>);

    expect(getDescription(root)).toBe('Välj en');
    expect(getGroup(root).hasAttribute('aria-invalid')).toBe(false);

    (root as HTMLVgrChoiceGroupElement).error = 'Du måste välja';
    await waitForChanges();

    expect(getDescription(root)).toContain('Du måste välja');
    expect(getGroup(root).getAttribute('aria-invalid')).toBe('true');
    expect(root.textContent).not.toContain('Välj en');
  });
});
