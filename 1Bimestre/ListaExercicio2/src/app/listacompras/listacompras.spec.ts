import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Listacompras } from './listacompras';

describe('Listacompras', () => {
  let component: Listacompras;
  let fixture: ComponentFixture<Listacompras>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Listacompras]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Listacompras);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});