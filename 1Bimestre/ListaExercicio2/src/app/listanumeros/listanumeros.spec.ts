import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaNumeros } from './listanumeros';

describe('Listanumeros', () => {
  let component: ListaNumeros;
  let fixture: ComponentFixture<ListaNumeros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaNumeros],
    }).compileComponents();

    fixture = TestBed.createComponent(ListaNumeros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
