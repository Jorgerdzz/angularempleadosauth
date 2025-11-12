import { Component, OnInit } from '@angular/core';
import { Empleado } from '../../models/empleado';
import { ServiceEmpleado } from '../../services/service.empleado';
import { User } from '../../models/user';
import { Router } from '@angular/router';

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
    private _service:ServiceEmpleado,
    private _router:Router
  ){}

  ngOnInit(): void {
    this.loadPerfil();
  }

  loadPerfil(): void{
    if(sessionStorage.length===0){
      this._router.navigate(['/login']);
    }else{
      this._service.getPerfilEmpleado().subscribe(response=>{
        this.perfilEmpleado = response
      })
    }
  }


}
