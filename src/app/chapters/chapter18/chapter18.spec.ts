import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter18 } from './chapter18';

describe('Chapter18', () => {
  let component: Chapter18;
  let fixture: ComponentFixture<Chapter18>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter18]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter18);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
