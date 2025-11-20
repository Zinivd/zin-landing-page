import { Routes } from '@angular/router';
import { HeroPageComponent } from './hero-page/hero-page.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { LayoutComponent } from './layout/layout.component';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '',
  },

  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        component: HeroPageComponent,
      },
      {
        path: 'contact-us',
        component: ContactUsComponent,
      },
    ],
  },
];
