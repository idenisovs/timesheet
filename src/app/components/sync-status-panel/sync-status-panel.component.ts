import { Component } from '@angular/core';

import { LastSyncedAtBadgeComponent } from './last-synced-at-badge/last-synced-at-badge.component';
import { SyncingBadgeComponent } from './syncing-badge/syncing-badge.component';

@Component({
	imports: [SyncingBadgeComponent, LastSyncedAtBadgeComponent],
	selector: 'app-sync-status-panel',
	styleUrl: './sync-status-panel.component.scss',
	templateUrl: './sync-status-panel.component.html',
})
export class SyncStatusPanelComponent {}
