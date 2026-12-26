import { Component } from '@angular/core';
import { ArcToastStackComponent } from './arc';
import { ShowcaseComponent } from './showcase/showcase.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ShowcaseComponent, ArcToastStackComponent],
  template: `
    <arc-showcase />
    <arc-toast-stack />
  `,
})
export class App {}
