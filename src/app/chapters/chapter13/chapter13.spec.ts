import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Chapter13 } from './chapter13';

describe('Chapter13', () => {
  let component: Chapter13;
  let fixture: ComponentFixture<Chapter13>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Chapter13]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Chapter13);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
