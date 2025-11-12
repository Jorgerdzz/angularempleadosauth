import { Component, OnInit } from '@angular/core';
import { Empleado } from '../../models/empleado';
import { ServiceEmpleado } from '../../services/service.empleado';
import { Router } from '@angular/router';

@Component({
  selector: 'app-empleados-subordinados-component',
  imports: [],
  templateUrl: './empleados-subordinados-component.html',
  styleUrl: './empleados-subordinados-component.css',
  providers: [ServiceEmpleado]
})
export class EmpleadosSubordinadosComponent implements OnInit{

  public subordinados!: Array<Empleado>

  constructor(
    private _service:ServiceEmpleado,
    private _router: Router
  ){}

  ngOnInit(): void {
    if(sessionStorage.length===0){
      this._router.navigate(['/login'])
    }else{
      this._service.getSubordinados().subscribe(response=>{
        this.subordinados = response;
      })
    }
  }

}
