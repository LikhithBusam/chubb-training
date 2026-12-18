import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Course, CourseService } from '../services/course.service';

export const courseResolver: ResolveFn<Course | null> = route =>
  inject(CourseService).findById(route.paramMap.get('id'));
