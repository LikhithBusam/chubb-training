import { CurrencyPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { Course } from '../../services/course.service';

@Component({
  selector: 'app-course-detail',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './course-detail.html',
})
export class CourseDetail {
  private readonly route = inject(ActivatedRoute);
  
  readonly course = toSignal(
    this.route.data.pipe(map(data => data['course'] as Course | null)),
    { initialValue: this.route.snapshot.data['course'] as Course | null },
  );
}
