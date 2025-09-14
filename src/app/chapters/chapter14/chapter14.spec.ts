import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter14 } from './chapter14';

describe('Chapter14', () => {
  let component: Chapter14;
  let fixture: ComponentFixture<Chapter14>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter14]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter14);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
