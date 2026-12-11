import { render, h, describe, it, expect, vi } from '@stencil/vitest';
import { beforeEach, afterEach } from 'vitest';

/**
 * Mocks
 */
class DataTransferMock {
  files: File[] = [];
  items = { add: (file: File) => this.files.push(file) };
}

const createFile = (name: string, type = 'application/pdf') => new File(['x'], name, { type });

/**
 * Basic setup
 */
async function setup(template: any) {
  const { root, waitForChanges } = await render(template);
  const input = root.querySelector('input') as HTMLInputElement;
  Object.defineProperty(input, 'files', { value: [], writable: true, configurable: true });

  const onChange = vi.fn();
  root.addEventListener('vgrChange', (event: CustomEvent<{ files: File[] }>) => onChange(event.detail.files.map(file => file.name)));

  const select = async (...files: File[]) => {
    input.files = files as unknown as FileList;
    input.dispatchEvent(new Event('change'));
    await waitForChanges();
  };

  const remove = async (index: number) => {
    (root.querySelectorAll('li button')[index] as HTMLButtonElement).click();
    await waitForChanges();
  };

  const inputNames = () => Array.from(input.files).map(file => file.name);
  const listNames = () => Array.from(root.querySelectorAll('li')).map((li: Element) => li.querySelector('div span').textContent);
  const status = () => root.querySelector('[role="status"]').textContent;

  return { root, input, onChange, select, remove, inputNames, listNames, status, waitForChanges };
}

/**
 * Tests
 */
describe('vgr-file-upload', () => {
  beforeEach(() => {
    vi.stubGlobal('DataTransfer', DataTransferMock);
    vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:preview');
    vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  /**
   * Basics
   */

  it('has the essential attributes', async () => {
    const { root, input, select } = await setup(<vgr-file-upload label="CV" name="cv" accept=".pdf" />);
    await select(createFile('a.pdf'));

    expect(input.getAttribute('type')).toBe('file');
    expect(input.getAttribute('name')).toBe('cv');
    expect(input.getAttribute('accept')).toBe('.pdf');
    expect(input.hasAttribute('hidden')).toBe(true);
    expect(root.querySelector('vgr-button button').getAttribute('aria-label')).toBe('Välj fil, CV');

    const removeButton = root.querySelector('li button');
    expect(removeButton.getAttribute('type')).toBe('button');
    expect(removeButton.getAttribute('aria-label')).toContain('a.pdf');
  });

  it('updates the status text', async () => {
    const { select, remove, status } = await setup(<vgr-file-upload multiple />);
    expect(status()).toBe('Ingen fil vald');

    await select(createFile('a.pdf'));
    expect(status()).toBe('1 fil vald: a.pdf');

    await select(createFile('b.pdf'));
    expect(status()).toBe('2 filer valda');

    await remove(0);
    await remove(0);
    expect(status()).toBe('Ingen fil vald');
  });

  it('opens the file dialog from the button', async () => {
    const { root, input } = await setup(<vgr-file-upload />);
    const click = vi.spyOn(input, 'click').mockImplementation(() => {});

    (root.querySelector('vgr-button button') as HTMLButtonElement).click();

    expect(click).toHaveBeenCalledTimes(1);
  });

  it('does not open the dialog or remove files when disabled', async () => {
    const { root, input, select, remove, listNames, waitForChanges } = await setup(<vgr-file-upload />);
    await select(createFile('a.pdf'));
    root.setAttribute('disabled', '');
    await waitForChanges();
    const click = vi.spyOn(input, 'click').mockImplementation(() => {});

    (root.querySelector('vgr-button button') as HTMLButtonElement).click();
    await remove(0);

    expect(click).not.toHaveBeenCalled();
    expect(listNames()).toEqual(['a.pdf']);
    expect(root.querySelector('li button').getAttribute('aria-disabled')).toBe('true');
  });

  /**
   * File handling
   */

  it('keeps input, list and event in sync when files are added and removed', async () => {
    const { select, remove, inputNames, listNames, onChange } = await setup(<vgr-file-upload multiple />);

    await select(createFile('a.pdf'));
    await select(createFile('b.pdf'), createFile('c.pdf'));

    expect(inputNames()).toEqual(['a.pdf', 'b.pdf', 'c.pdf']);
    expect(listNames()).toEqual(['a.pdf', 'b.pdf', 'c.pdf']);
    expect(onChange).toHaveBeenLastCalledWith(['a.pdf', 'b.pdf', 'c.pdf']);

    await remove(1);

    expect(inputNames()).toEqual(['a.pdf', 'c.pdf']);
    expect(listNames()).toEqual(['a.pdf', 'c.pdf']);
    expect(onChange).toHaveBeenLastCalledWith(['a.pdf', 'c.pdf']);
  });

  it('replaces the file when multiple is not set', async () => {
    const { select, inputNames, listNames } = await setup(<vgr-file-upload />);

    await select(createFile('a.pdf'));
    await select(createFile('b.pdf'));

    expect(inputNames()).toEqual(['b.pdf']);
    expect(listNames()).toEqual(['b.pdf']);
  });

  it('only links to file types that are safe to preview', async () => {
    const { root, select } = await setup(<vgr-file-upload multiple />);

    await select(createFile('a.pdf'), createFile('b.html', 'text/html'), createFile('c.svg', 'image/svg+xml'));

    const links = root.querySelectorAll('li a');
    expect(links.length).toBe(1);
    expect(links[0].textContent).toContain('a.pdf');
  });
});
