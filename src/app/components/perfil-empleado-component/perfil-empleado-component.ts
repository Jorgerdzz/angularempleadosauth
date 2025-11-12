import { Component, OnInit } from '@angular/core';
import { Empleado } from '../../models/empleado';
import { ServiceEmpleado } from '../../services/service.empleado';

@Component({
  selector: 'app-perfil-empleado-component',
  imports: [],
  templateUrl: './perfil-empleado-component.html',
  styleUrl: './perfil-empleado-component.css',
  providers: [ServiceEmpleado]
})
export class PerfilEmpleadoComponent implements OnInit{

  public perfilEmpleado!: Empleado

  constructor(
    private _service:ServiceEmpleado
  ){}

  ngOnInit(): void {
    
  }


}
