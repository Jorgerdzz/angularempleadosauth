import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmpleadosSubordinadosComponent } from './empleados-subordinados-component';

describe('EmpleadosSubordinadosComponent', () => {
  let component: EmpleadosSubordinadosComponent;
  let fixture: ComponentFixture<EmpleadosSubordinadosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmpleadosSubordinadosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmpleadosSubordinadosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
