import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user';
import { ServiceEmpleado } from '../../services/service.empleado';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-component',
  imports: [FormsModule],
  templateUrl: './login-component.html',
  styleUrl: './login-component.css',
  providers: [ServiceEmpleado]
})
export class LoginComponent implements OnInit{

  public user!: User;

  constructor(
    private _service:ServiceEmpleado,
    private _router:Router
  ){
    this.user = {
      userName: "",
      password: ""
    }
  }

  ngOnInit(): void {
    
  }

  login(): void{
    this._service.login(this.user).subscribe((response)=>{
      let token = response.response;
      sessionStorage.setItem('token', token);
      console.log("Login completado");
      this._router.navigate(['/perfil']);
    })
  }


}
