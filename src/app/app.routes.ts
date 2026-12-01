import { DailyActivitiesViewComponent } from '@views/daily-activities-view/daily-activities-view.component';
import { Routes } from '@angular/router';
import {
	DailyActivitiesViewActionsComponent
} from '@views/daily-activities-view/daily-activities-view-actions/daily-activities-view-actions.component';
import { IssuesViewComponent } from '@views/issues-view/issues-view.component';
import { IssuesViewActionsComponent } from '@views/issues-view/issues-view-actions/issues-view-actions.component';
import { IssueViewComponent } from '@views/issue-view/issue-view.component';
import { ProjectsViewComponent } from '@views/projects-view/projects-view.component';
import {
	ProjectsViewActionsComponent
} from '@views/projects-view/projects-view-actions/projects-view-actions.component';
import { ProjectViewComponent } from '@views/project-view/project-view.component';
import { projectResolver } from '@resolvers/index';
import { SettingsViewComponent } from '@views/settings-view/settings-view.component';
import { SyncViewComponent } from '@views/sync-view/sync-view.component';
import { syncRouteGuard } from '@views/sync-view/sync-route.guard';
import { GeneralSettingsComponent } from '@views/settings-view/general-settings/general-settings.component';
import { SyncSettingsComponent } from '@views/settings-view/sync-settings/sync-settings.component';
import { DiagnosticsSettingsComponent } from '@views/settings-view/diagnostics-settings/diagnostics-settings.component';
import { restoreSettingsRoute, saveSettingsRoute } from '@views/settings-view/settings-route';

export const routes: Routes = [
	{
		path: '',
		children: [
			{
				path: '',
				component: DailyActivitiesViewComponent
			},
			{
				path: '',
				component: DailyActivitiesViewActionsComponent,
				outlet: 'page-actions'
			}
		]
	},
	{
		path: 'issues',
		children: [{
			path: '',
			component: IssuesViewComponent
		}, {
			path: '',
			component: IssuesViewActionsComponent,
			outlet: 'page-actions'
		}]
	},
	{
		path: 'issues/:issueKey',
		component: IssueViewComponent
	},
	{
		path: 'projects',
		children: [
			{
				path: '',
				component: ProjectsViewComponent
			},
			{
				path: '',
				component: ProjectsViewActionsComponent,
				outlet: 'page-actions'
			}
		]
	},
	{
		path: 'projects/:projectId',
		component: ProjectViewComponent,
		resolve: {
			project: projectResolver
		}
	},
	{
		path: 'import',
		loadComponent: () => import('@views/import-view/import-view.component')
			.then(module => module.ImportViewComponent)
	},
	{
		path: 'sync',
		component: SyncViewComponent,
		canActivate: [syncRouteGuard]
	},
	{
		path: 'settings',
		component: SettingsViewComponent,
		children: [
			{ path: '', redirectTo: restoreSettingsRoute, pathMatch: 'full' },
			{ path: 'general', component: GeneralSettingsComponent, canActivate: [saveSettingsRoute] },
			{ path: 'diagnostics', component: DiagnosticsSettingsComponent, canActivate: [saveSettingsRoute] },
			{ path: 'sync', component: SyncSettingsComponent, canActivate: [saveSettingsRoute] },
		]
	}
];
