import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: "", redirectTo: "autores", pathMatch: "full"
    },
    {
        path: "",
        children: [
            {
                path: "autores",
                loadComponent: () => import("./features/autores-dashboard-page/autores-dashboard-page").then(m => m.AutoresDashboardPage)
            }
        ]
    }

];
