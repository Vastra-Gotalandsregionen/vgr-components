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

const basicElement = <vgr-radio-button label="Grön" name="color" value="green"></vgr-radio-button>;

/**
 * Tests
 */
describe('vgr-radio-button', () => {
  it('connects the label to a radio input with name and value', async () => {
    const { root } = await render(basicElement);

    const input = getInput(root);
    const label = root.querySelector('label');

    expect(input.getAttribute('type')).toBe('radio');
    expect(input.getAttribute('name')).toBe('color');
    expect(input.getAttribute('value')).toBe('green');
    expect(label?.getAttribute('for')).toBe(input.id);
    expect(label?.textContent?.trim()).toBe('Grön');
  });

  it('updates checked and emits vgrChange', async () => {
    const { root, waitForChanges } = await render(basicElement);
    const onChange = vi.fn();
    root.addEventListener('vgrChange', (event: CustomEvent) => onChange(event.detail));

    await check(root, true, waitForChanges);

    expect((root as HTMLVgrRadioButtonElement).checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith({ value: 'green', checked: true });
  });

  it('describes why it is disabled and blocks clicks', async () => {
    const { root } = await render(<vgr-radio-button label="Grön" disabled srOnlyDisabledReason="Inte tillgängligt"></vgr-radio-button>);

    const input = getInput(root);
    const reason = root.querySelector(`#${input.getAttribute('aria-describedby')}`);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    input.dispatchEvent(click);

    expect(input.getAttribute('aria-disabled')).toBe('true');
    expect(input.hasAttribute('disabled')).toBe(false);
    expect(reason?.textContent).toBe('Inte tillgängligt');
    expect(click.defaultPrevented).toBe(true);
  });

  it('reflects preselected children on load', async () => {
    const { root, waitForChanges } = await render(<vgr-radio-button label="Grön" name="color" value="green" checked></vgr-radio-button>);
    await waitForChanges();

    expect((root as HTMLVgrRadioButtonElement).checked).toBe(true);
  });
});
