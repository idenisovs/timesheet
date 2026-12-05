import { DatePipe } from '@angular/common';
import { Component, effect, inject, signal, untracked } from '@angular/core';
import ms from 'ms';

import { SyncService } from '../../sync/sync.service';

@Component({
	imports: [DatePipe],
	selector: 'app-sync-status-panel',
	styleUrl: './sync-status-panel.component.scss',
	templateUrl: './sync-status-panel.component.html',
})
export class SyncStatusPanelComponent {
	private readonly syncService = inject(SyncService);

	protected readonly isSyncing = signal(false);
	protected readonly lastSyncedAt = this.syncService.lastSyncedAt;

	constructor() {
		effect((onCleanup) => {
			if (this.syncService.isSyncing()) {
				this.isSyncing.set(true);
				return;
			}

			// Call for value of isSyncing signal but tell Angular to skip the
			// tracking. If isSyncing is true, then skip calling additional
			// setTimeout.
			if (!untracked(() => this.isSyncing())) {
				return;
			}

			const hideTimeout = setTimeout(
				() => this.isSyncing.set(false),
				ms('1.5s'),
			);

			onCleanup(() => clearTimeout(hideTimeout));
		});
	}
}
