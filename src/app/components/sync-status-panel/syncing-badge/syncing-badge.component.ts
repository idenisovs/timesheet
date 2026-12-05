import { Component, effect, inject, signal, untracked } from '@angular/core';
import ms from 'ms';

import { SyncService } from '../../../sync/sync.service';

@Component({
	selector: 'app-syncing-badge',
	styleUrl: './syncing-badge.component.scss',
	templateUrl: './syncing-badge.component.html',
})
export class SyncingBadgeComponent {
	private static readonly OFF_DELAY = ms('1.5ms');

	private readonly syncService = inject(SyncService);

	protected readonly isVisible = signal(false);

	constructor() {
		effect((onCleanup) => {
			if (this.syncService.isSyncing()) {
				this.isVisible.set(true);
				return;
			}

			// Skip the timer when the badge is already hidden.
			if (!untracked(() => this.isVisible())) {
				return;
			}

			const hideTimeout = setTimeout(
				() => this.isVisible.set(false),
				SyncingBadgeComponent.OFF_DELAY,
			);

			onCleanup(() => clearTimeout(hideTimeout));
		});
	}
}
