import { DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';

import { SyncService } from '../../../sync/sync.service';

@Component({
	imports: [DatePipe],
	selector: 'app-last-synced-at-badge',
	styleUrl: './last-synced-at-badge.component.scss',
	templateUrl: './last-synced-at-badge.component.html',
})
export class LastSyncedAtBadgeComponent {
	private readonly syncService = inject(SyncService);

	protected readonly lastSyncedAt = this.syncService.lastSyncedAt;
}
