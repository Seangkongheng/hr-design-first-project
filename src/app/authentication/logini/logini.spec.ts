import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Logini } from './logini';

describe('Logini', () => {
  let component: Logini;
  let fixture: ComponentFixture<Logini>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Logini]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Logini);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
