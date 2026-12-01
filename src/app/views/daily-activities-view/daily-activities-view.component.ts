import {
  Component,
  ElementRef,
  Injector,
  inject, OnDestroy, OnInit,
  signal,
  ViewChild,
  ChangeDetectionStrategy
} from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { Week } from '@entities';
import { Actions } from '@services/Actions';
import { ActionsService } from '@services/actions.service';
import { WeekComponent } from './week/week.component';
import { BottomLoadIndicatorComponent } from './bottom-load-indicator/bottom-load-indicator.component';
import { WeekHeaderMobileComponent } from './week/week-header-mobile/week-header-mobile.component';


@Component({
	selector: 'app-daily-activities-view',
	templateUrl: './daily-activities-view.component.html',
	styleUrls: ['./daily-activities-view.component.scss'],
	standalone: true,
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [WeekComponent, BottomLoadIndicatorComponent, WeekHeaderMobileComponent],
})
export class DailyActivitiesViewComponent implements OnInit, OnDestroy {
	private router = inject(Router);
	private actionsService = inject(ActionsService);
	private injector = inject(Injector);

	private actionSubs!: Subscription;

	@ViewChild('weeksList') weekListRef!: ElementRef;

	weeks = signal<Week[]>([]);

	public ngOnInit() {
		this.actionSubs = this.actionsService.on.subscribe(this.handlePageActions.bind(this));
	}

	public ngOnDestroy() {
		this.actionSubs.unsubscribe();
	}

	protected appendWeekList(week: Week) {
		this.weeks.update(prev => [...prev, week])
	}

	private async handlePageActions(action: Actions) {
		switch (action) {
			case Actions.Export: {
				const { ExportWorkflowService } = await import('@workflows/export/export-workflow.service');
				const exportWorkflow = this.injector.get(ExportWorkflowService);
				await exportWorkflow.run();
				break;
			}

			case Actions.Import:
				await this.router.navigate(['import']);
				break;
		}
	}
}
