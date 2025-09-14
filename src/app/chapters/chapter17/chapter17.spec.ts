import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter17 } from './chapter17';

describe('Chapter17', () => {
  let component: Chapter17;
  let fixture: ComponentFixture<Chapter17>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter17]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter17);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
