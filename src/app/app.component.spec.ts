import { TestBed } from '@angular/core/testing';
import { App } from './app.component';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the name and role', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Gowtham P Raj');
    expect(compiled.querySelector('p')?.textContent).toContain('Senior Software Engineer');
  });

  it('keeps unavailable sections and actions non-interactive', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('nav a')).toHaveLength(7);
    expect(compiled.querySelectorAll('nav [aria-disabled="true"]')).toHaveLength(0);
    expect(compiled.querySelector('.hero__actions button')).toBeNull();
  });

  it('renders the About section below the Hero', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const about = compiled.querySelector<HTMLElement>('section#about');
    expect(about).not.toBeNull();
    expect(about?.querySelector('h2')?.textContent).toContain('Engineering experience');
    expect(about?.querySelectorAll('.about__paragraphs p')).toHaveLength(3);
    expect(about?.querySelectorAll('.about__highlight')).toHaveLength(5);
  });

  it('renders the Technical Skills section below About', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const skills = compiled.querySelector<HTMLElement>('section#skills');
    expect(skills).not.toBeNull();
    expect(skills?.querySelectorAll('.skill-group')).toHaveLength(7);
    expect(skills?.querySelectorAll('.skill-tag')).toHaveLength(39);
  });

  it('renders the Professional Experience section below Skills', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const experience = compiled.querySelector<HTMLElement>('section#experience');
    expect(experience).not.toBeNull();
    expect(experience?.querySelectorAll('.experience-item')).toHaveLength(3);
    expect(experience?.querySelectorAll('.experience-item__responsibilities li').length).toBeGreaterThan(0);
  });

  it('renders the Featured Projects section below Experience', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const projects = compiled.querySelector<HTMLElement>('section#projects');
    expect(projects).not.toBeNull();
    expect(projects?.querySelectorAll('.project-card')).toHaveLength(6);
    expect(projects?.querySelectorAll('.projects__additional .project-card')).toHaveLength(2);
    expect(projects?.textContent).toContain('SMARTShip');
    expect(projects?.textContent).toContain('DWP');
    expect(projects?.textContent).toContain('CSI Administration Platform');
    expect(projects?.textContent).toContain('Askpaper');
    expect(projects?.textContent).toContain('LegaSea Maritime');
    expect(projects?.textContent).toContain('Delta Lights');

    const projectLinks = [...(projects?.querySelectorAll<HTMLAnchorElement>('.project-card__links a') ?? [])];
    expect(projectLinks).toHaveLength(3);
    expect(projectLinks.map((link) => link.href)).toEqual([
      'https://github.com/anandhuvijayank/client',
      'https://legaseamaritime.com/',
      'https://www.deltalightskollam.com/',
    ]);
    for (const link of projectLinks) {
      expect(link.target).toBe('_blank');
      expect(link.rel).toBe('noopener noreferrer');
      expect(link.getAttribute('aria-label')).toContain('(opens in a new tab)');
    }
  });

  it('renders verified Education and Contact details without a Resume placeholder', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;

    const education = compiled.querySelector<HTMLElement>('section#education');
    expect(education).not.toBeNull();
    expect(education?.textContent).toContain('B.Tech, Electronics and Communication Engineering');
    expect(education?.textContent).toContain('Kerala Technological University');
    expect(education?.textContent).toContain('2015–2019');
    expect(education?.textContent).toContain('Post Graduate Diploma, Industrial Automation');
    expect(education?.textContent).toContain('SMEC Automation');
    expect(education?.textContent).toContain('2019–2020');

    const contact = compiled.querySelector<HTMLElement>('section#contact');
    expect(contact).not.toBeNull();
    expect(contact?.textContent).toContain('Kerala, India');
    expect(contact?.querySelector('a[href="mailto:gowthampraj8@gmail.com"]')).not.toBeNull();

    const github = contact?.querySelector<HTMLAnchorElement>('a[href="https://github.com/gowthampraj"]');
    expect(github?.target).toBe('_blank');
    expect(github?.rel).toBe('noopener noreferrer');
    expect(github?.getAttribute('aria-label')).toContain('(opens in a new tab)');

    const linkedin = contact?.querySelector<HTMLAnchorElement>('a[href="https://linkedin.com/in/gowtham-p-raj-4b1417181"]');
    expect(linkedin?.target).toBe('_blank');
    expect(linkedin?.rel).toBe('noopener noreferrer');
    expect(linkedin?.getAttribute('aria-label')).toContain('(opens in a new tab)');

    expect(compiled.querySelectorAll('a[href="resume.pdf"]')).toHaveLength(2);
    for (const resumeLink of compiled.querySelectorAll<HTMLAnchorElement>('a[href="resume.pdf"]')) {
      expect(resumeLink.download).toBe('Gowtham_P_Raj_Resume.pdf');
      expect(resumeLink.textContent).toContain('Download Resume');
    }
  });

  it('does not render the removed portrait caption', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.portrait-caption')).toBeNull();
  });

  it('renders the supplied portrait and technology highlights', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const portrait = compiled.querySelector<HTMLImageElement>('.portrait-frame img');
    expect(portrait?.getAttribute('src')).toBe('images/gowtham-portrait.webp');
    expect(portrait?.getAttribute('alt')).toBe('Portrait of Gowtham P Raj');
    expect(portrait?.getAttribute('fetchpriority')).toBe('high');
    expect(compiled.querySelectorAll('.expertise__list li')).toHaveLength(6);
  });

  it('toggles and closes the mobile navigation with Escape', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const button = compiled.querySelector<HTMLButtonElement>('.menu-toggle')!;
    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
  });
});
