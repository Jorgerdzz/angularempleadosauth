import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
import { User } from "../models/user";
import { HttpClient, HttpHeaders, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Empleado } from "../models/empleado";

@Injectable()
export class ServiceEmpleado{

    constructor(private _http:HttpClient){}

    login(user: User): Observable<any>{
        let url = environment.urlApiEmpleadosOAuth;
        let request = "Auth/Login";
        let header = new HttpHeaders();
        header = header.set("Content-type", "application/json")
        return this._http.post(url + request, user, {headers: header});
    }

    getPerfilEmpleado(): Observable<Empleado>{
        let url = environment.urlApiEmpleadosOAuth;
        let request = "api/Empleados/PerfilEmpleado";
        let header = new HttpHeaders();
        header = header.set("Authorization", "bearer " + sessionStorage.getItem('token'));
        return this._http.get<Empleado>(url + request, {headers:header});
    }

    getSubordinados(): Observable<Array<Empleado>>{
        let url = environment.urlApiEmpleadosOAuth;
        let request = "api/Empleados/Subordinados";
        let header = new HttpHeaders();
        header = header.set("Authorization", "bearer " + sessionStorage.getItem('token'));
        return this._http.get<Array<Empleado>>(url + request, {headers: header});
    }

}