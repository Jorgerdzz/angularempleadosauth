import { Routes } from '@angular/router';
import { HomeComponent } from './components/home-component/home-component';
import { LoginComponent } from './components/login-component/login-component';
import { PerfilEmpleadoComponent } from './components/perfil-empleado-component/perfil-empleado-component';
import { EmpleadosSubordinadosComponent } from './components/empleados-subordinados-component/empleados-subordinados-component';

export const routes: Routes = [
    {path: "", component:HomeComponent},
    {path: "login", component:LoginComponent},
    {path: "perfil", component:PerfilEmpleadoComponent},
    {path: "subordinados", component:EmpleadosSubordinadosComponent}
];
