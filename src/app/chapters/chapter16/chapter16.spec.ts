import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter16 } from './chapter16';

describe('Chapter16', () => {
  let component: Chapter16;
  let fixture: ComponentFixture<Chapter16>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter16]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter16);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
