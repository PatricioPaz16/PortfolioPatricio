import { TestBed } from '@angular/core/testing';

import { App } from './app';
import { projects } from './content';

describe('App', () => {
  it('renders every project and links to each one from the hero', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelectorAll('#projects article').length).toBe(projects.length);
    for (const { id } of projects) {
      expect(page.querySelector(`a[href="#${id}"]`), id).toBeTruthy();
    }
  });

  it('switches the whole page between languages', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const heading = () => fixture.nativeElement.querySelector('#projects-title').textContent.trim();
    const before = heading();

    fixture.nativeElement.querySelector('header button').click();
    await fixture.whenStable();

    expect([before, heading()].sort()).toEqual(['Freelance projects', 'Proyectos freelance']);
  });
});
