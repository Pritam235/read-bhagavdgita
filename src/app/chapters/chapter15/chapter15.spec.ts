import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter15 } from './chapter15';

describe('Chapter15', () => {
  let component: Chapter15;
  let fixture: ComponentFixture<Chapter15>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter15]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter15);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
