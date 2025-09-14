import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GitaAi } from './gita-ai';

describe('GitaAi', () => {
  let component: GitaAi;
  let fixture: ComponentFixture<GitaAi>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GitaAi]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GitaAi);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
