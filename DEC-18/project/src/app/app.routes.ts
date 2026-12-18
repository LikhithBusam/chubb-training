import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Courses } from './components/courses/courses';
import { CourseList } from './components/course-list/course-list';
import { CourseDetail } from './components/course-detail/course-detail';
import { Dashboard } from './components/dashboard/dashboard';
import { Profile } from './components/profile/profile';
import { Progress } from './components/progress/progress';
import { Login } from './components/login/login';
import { authGuard } from './guards/auth.guard';
import { courseResolver } from './resolvers/course.resolver';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'courses',
    component: Courses,
    children: [
      { path: '', component: CourseList },
      { path: ':id', component: CourseDetail, resolve: { course: courseResolver } },
    ],
  },
  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'progress', component: Progress },
    ],
  },
  { path: 'login', component: Login },
  { path: '**', redirectTo: '' },
];
