import { describe, it, expect, render, h, vi } from '@stencil/vitest';

/**
 * Helpers
 */
const info = { title: 'Rubrik', text: 'Hjälptext' };

async function setup() {
  const { root, waitForChanges } = await render(<vgr-help-icon-and-text info={info}></vgr-help-icon-and-text>);

  const toggle = root.querySelector('button') as HTMLButtonElement;
  const status = () => root.querySelector('[role="status"]');
  const panel = () => root.querySelector(`#${toggle.getAttribute('aria-controls')}`);
  const open = async () => {
    toggle.click();
    await waitForChanges();
  };

  return { root, toggle, status, panel, open, waitForChanges };
}

/**
 * Tests
 */
describe('vgr-help-icon-and-text', () => {
  it('starts closed with a named button and an empty live region', async () => {
    const { toggle, status, panel } = await setup();

    expect(toggle.getAttribute('type')).toBe('button');
    expect(toggle.getAttribute('aria-label')).toBe('Visa information');
    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(panel()).toBeNull();
    expect(status()?.textContent).toBe('');
  });

  it('shows the information and announces it when opened', async () => {
    const { toggle, status, panel, open } = await setup();

    await open();

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(panel()?.textContent).toContain('Hjälptext');
    expect(status()?.textContent).toBe('Rubrik. Hjälptext');
  });

  it('closes with the close button and returns focus', async () => {
    const { toggle, panel, open, waitForChanges } = await setup();
    const focus = vi.spyOn(toggle, 'focus');
    await open();

    const closeButton = panel()?.querySelector('button') as HTMLButtonElement;
    expect(closeButton.getAttribute('aria-label')).toBe('Dölj information');
    closeButton.click();
    await waitForChanges();

    expect(panel()).toBeNull();
    expect(focus).toHaveBeenCalled();
  });

  it('closes with Escape and returns focus', async () => {
    const { toggle, panel, open, waitForChanges } = await setup();
    const focus = vi.spyOn(toggle, 'focus');
    await open();

    toggle.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await waitForChanges();

    expect(panel()).toBeNull();
    expect(focus).toHaveBeenCalled();
  });

  it('closes on outside clicks without moving focus, but stays open on inside clicks', async () => {
    const { toggle, panel, open, waitForChanges } = await setup();
    const focus = vi.spyOn(toggle, 'focus');
    await open();

    (panel() as HTMLElement).click();
    await waitForChanges();
    expect(panel()).not.toBeNull();

    document.body.click();
    await waitForChanges();
    expect(panel()).toBeNull();
    expect(focus).not.toHaveBeenCalled();
  });
});
