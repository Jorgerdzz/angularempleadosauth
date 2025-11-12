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

    getPerfilEmpleado(): Promise<Empleado>{
        let url = environment.urlApiEmpleadosOAuth;
        let request = "api/Empleados/PerfilEmpleado";
        const perfilEmpleado = fetch(url + request).then(response=>response.json());
        return perfilEmpleado;
    }

}