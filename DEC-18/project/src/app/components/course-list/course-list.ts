import { CurrencyPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-course-list',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './course-list.html',
})
export class CourseList {
  private readonly route = inject(ActivatedRoute);
  private readonly courseService = inject(CourseService);


  private readonly queryParams = toSignal(this.route.queryParamMap, {
    initialValue: this.route.snapshot.queryParamMap,
  });

  readonly category = computed(() => this.queryParams().get('category') || 'All');

  
  readonly courses = computed(() =>
    this.courseService.courses.filter(course =>
      this.category() === 'All' || course.category === this.category(),
    ),
  );
}
