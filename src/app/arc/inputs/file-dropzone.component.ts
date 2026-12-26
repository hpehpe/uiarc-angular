import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'arc-file-dropzone',
  standalone: true,
  template: `
    <label
      class="zone"
      [class.dragging]="dragging()"
      (dragover)="onDragOver($event)"
      (dragleave)="dragging.set(false)"
      (drop)="onDrop($event)"
    >
      <input
        type="file"
        class="hidden-input"
        [attr.accept]="accept()"
        [multiple]="multiple()"
        (change)="onFileChange($event)"
      />
      <div class="zone-inner">
        <span class="icon" aria-hidden="true">↑</span>
        <strong>{{ label() }}</strong>
        <span class="sub">{{ hint() }}</span>
      </div>
    </label>

    @if (files().length > 0) {
      <ul class="file-list">
        @for (f of files(); track f.name) {
          <li>
            <span>{{ f.name }} <small>({{ formatSize(f.size) }})</small></span>
            <button type="button" class="rm" (click)="removeFile(f.name)">Remove</button>
          </li>
        }
      </ul>
    }
  `,
  styles: [
    `
      .zone {
        display: block;
        border: 1.5px dashed var(--border-strong);
        border-radius: var(--radius-panel);
        background: var(--surface-muted);
        padding: var(--space-6);
        text-align: center;
        cursor: pointer;
        transition: border-color var(--duration-fast) var(--ease-standard),
          background-color var(--duration-fast) var(--ease-standard);
      }
      .zone:hover,
      .zone.dragging {
        border-color: var(--accent);
        background: var(--accent-soft);
      }
      .hidden-input {
        display: none;
      }
      .zone-inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }
      .icon {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 1px solid var(--border);
        background: var(--surface);
        display: grid;
        place-items: center;
        font-weight: 700;
      }
      .sub {
        font-size: var(--text-xs);
        color: var(--text-muted);
      }
      .file-list {
        list-style: none;
        margin: 8px 0 0;
        padding: 0;
        display: grid;
        gap: 6px;
      }
      .file-list li {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 7px 10px;
        border: 1px solid var(--border);
        border-radius: var(--radius-control);
        background: var(--surface);
        font-size: var(--text-xs);
      }
      .rm {
        border: 0;
        background: transparent;
        color: var(--danger);
        cursor: pointer;
        font-size: var(--text-xs);
      }
    `,
  ],
})
export class ArcFileDropzoneComponent {
  readonly label = input<string>('Drop CSV, Excel, or PDF files here');
  readonly hint = input<string>('or click to browse from your computer');
  readonly accept = input<string>('*/*');
  readonly multiple = input<boolean>(true);

  readonly filesSelected = output<File[]>();
  readonly files = signal<File[]>([]);
  readonly dragging = signal<boolean>(false);

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(true);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.dragging.set(false);
    const list = Array.from(event.dataTransfer?.files ?? []);
    if (list.length > 0) this.applyFiles(list);
  }

  onFileChange(event: Event): void {
    const list = Array.from((event.target as HTMLInputElement).files ?? []);
    if (list.length > 0) this.applyFiles(list);
  }

  private applyFiles(incoming: File[]): void {
    const next = this.multiple() ? [...this.files(), ...incoming] : incoming.slice(0, 1);
    this.files.set(next);
    this.filesSelected.emit(next);
  }

  removeFile(name: string): void {
    const next = this.files().filter((f) => f.name !== name);
    this.files.set(next);
    this.filesSelected.emit(next);
  }

  formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
}
