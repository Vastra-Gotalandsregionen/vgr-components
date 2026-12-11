import { describe, it, expect, render, h, vi } from '@stencil/vitest';

/**
 * Helpers
 */
const getInput = (element: Element) => element.querySelector('input') as HTMLInputElement;

const getBoxes = (root: Element) => Array.from(root.querySelectorAll('vgr-checkbox')) as HTMLVgrCheckboxElement[];

async function toggle(element: Element, checked: boolean, waitForChanges: () => Promise<unknown>) {
  const input = getInput(element);
  input.checked = checked;
  input.dispatchEvent(new Event('change'));
  await waitForChanges();
}

const tree = (
  <vgr-checkbox label="Parent" value="parent">
    <vgr-checkbox label="First" value="first"></vgr-checkbox>
    <vgr-checkbox label="Second" value="second"></vgr-checkbox>
  </vgr-checkbox>
);

/**
 * Tests
 */
describe('vgr-checkbox', () => {
  it('connects the label to a checkbox with name and value', async () => {
    const { root } = await render(<vgr-checkbox label="Nyheter" name="topics" value="news"></vgr-checkbox>);

    const input = getInput(root);
    const label = root.querySelector('label');

    expect(input.getAttribute('type')).toBe('checkbox');
    expect(input.getAttribute('name')).toBe('topics');
    expect(input.getAttribute('value')).toBe('news');
    expect(label?.getAttribute('for')).toBe(input.id);
    expect(label?.textContent?.trim()).toBe('Nyheter');
  });

  it('updates checked and emits vgrChange', async () => {
    const { root, waitForChanges } = await render(<vgr-checkbox label="Nyheter" value="news"></vgr-checkbox>);
    const onChange = vi.fn();
    root.addEventListener('vgrChange', (event: CustomEvent) => onChange(event.detail));

    await toggle(root, true, waitForChanges);

    expect((root as HTMLVgrCheckboxElement).checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith({ value: 'news', checked: true });
  });

  it('describes why it is disabled and blocks clicks', async () => {
    const { root } = await render(<vgr-checkbox label="Nyheter" disabled srOnlyDisabledReason="Inte tillgängligt"></vgr-checkbox>);

    const input = getInput(root);
    const reason = root.querySelector(`#${input.getAttribute('aria-describedby')}`);
    const click = new MouseEvent('click', { bubbles: true, cancelable: true });
    input.dispatchEvent(click);

    expect(input.getAttribute('aria-disabled')).toBe('true');
    expect(input.hasAttribute('disabled')).toBe(false);
    expect(reason?.textContent).toBe('Inte tillgängligt');
    expect(click.defaultPrevented).toBe(true);
  });

  it('checks and unchecks all children from the parent', async () => {
    const { root, waitForChanges } = await render(tree);
    const children = getBoxes(root);

    await toggle(root, true, waitForChanges);
    expect(children.map(child => child.checked)).toEqual([true, true]);

    await toggle(root, false, waitForChanges);
    expect(children.map(child => child.checked)).toEqual([false, false]);
  });

  it('updates the parent when children change', async () => {
    const { root, waitForChanges } = await render(tree);
    const parent = root as HTMLVgrCheckboxElement;
    const [first, second] = getBoxes(root);

    await toggle(first, true, waitForChanges);
    expect([parent.checked, parent.indeterminate]).toEqual([false, true]);
    expect(getInput(parent).indeterminate).toBe(true);

    await toggle(second, true, waitForChanges);
    expect([parent.checked, parent.indeterminate]).toEqual([true, false]);
  });

  it('reflects preselected children on load', async () => {
    const { root, waitForChanges } = await render(
      <vgr-checkbox label="Parent">
        <vgr-checkbox label="First" checked></vgr-checkbox>
        <vgr-checkbox label="Second"></vgr-checkbox>
      </vgr-checkbox>,
    );
    await waitForChanges();

    expect((root as HTMLVgrCheckboxElement).indeterminate).toBe(true);
  });
});
