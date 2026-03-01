import { Routes } from '@angular/router';
import { ProductTableComponent } from './product-table/product-table.component';
import { ProductFormComponent } from './product-form/product-form.component';
import { LoginComponent } from './login/login.component';
import { RegisterComponent } from './register/register.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
    {path:"product-form", component: ProductFormComponent, canActivate: [authGuard] },
    {path:"product-table", component: ProductTableComponent, canActivate: [authGuard] },
    {path:"",redirectTo:'product-form',pathMatch:'full'},
    {path:"login",component:LoginComponent},
    {path:"register",component:RegisterComponent},
    {path:"product-form/:id", component: ProductFormComponent }

];
