import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'navbar',
    loadComponent: () =>
      import('./shared/components/navbar/navbar.component').then((m) => m.NavbarComponent),
  },
  {
    path: 'footer',
    loadComponent: () =>
      import('./shared/components/footer/footer.component').then((m) => m.FooterComponent),
  },
  { path: 'book', loadChildren: () => import('./features/book/book.module').then(m => m.BookModule) },
  { path: 'auth', loadChildren: () => import('./features/auth/auth.module').then(m => m.AuthModule) },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
