import { describe, it, expect, render, h, vi } from '@stencil/vitest';

/**
 * Helpers
 */
const getInput = (element: Element) => element.querySelector('input') as HTMLInputElement;

async function check(element: Element, checked: boolean, waitForChanges: () => Promise<unknown>) {
  const input = getInput(element);
  input.checked = checked;
  input.dispatchEvent(new Event('change'));
  await waitForChanges();
}

const basicElement = <vgr-toggle label="Visa alla" name="showAll"></vgr-toggle>;

/**
 * Tests
 */
describe('vgr-toggle', () => {
  it('connects the label to a checkbox input with the expected attributes', async () => {
    const { root } = await render(basicElement);

    const input = getInput(root);
    const label = root.querySelector('label');

    expect(input.getAttribute('type')).toBe('checkbox');
    expect(input.getAttribute('name')).toBe('showAll');
    expect(label?.getAttribute('for')).toBe(input.id);
    expect(label?.textContent?.trim()).toBe('Visa alla');
  });

  it('updates checked and emits vgrChange', async () => {
    const { root, waitForChanges } = await render(basicElement);
    const onChange = vi.fn();
    root.addEventListener('vgrChange', (event: CustomEvent) => onChange(event.detail));

    await check(root, true, waitForChanges);

    expect((root as HTMLVgrToggleElement).checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith({ checked: true });
  });

  it('describes why it is disabled and blocks clicks', async () => {
    const { root } = await render(<vgr-toggle label="Visa alla" disabled srOnlyDisabledReason="Inte tillgängligt"></vgr-toggle>);

    const input = getInput(root);
    const reason = root.querySelector(`#${input.getAttribute('aria-describedby')}`);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    input.dispatchEvent(click);

    expect(input.getAttribute('aria-disabled')).toBe('true');
    expect(input.hasAttribute('disabled')).toBe(false);
    expect(reason?.textContent).toBe('Inte tillgängligt');
    expect(click.defaultPrevented).toBe(true);
  });

  it('reflects preselected toggles on load', async () => {
    const { root, waitForChanges } = await render(<vgr-toggle label="Visa alla" name="showAll" checked></vgr-toggle>);
    await waitForChanges();

    expect((root as HTMLVgrToggleElement).checked).toBe(true);
  });
});
