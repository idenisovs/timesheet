import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SyncService } from '../../sync/sync.service';
import { SyncStatusPanelComponent } from './sync-status-panel.component';

describe('SyncStatusPanelComponent', () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it('keeps the syncing badge visible for 1.5 seconds after sync finishes', async () => {
		const isSyncing = signal(false);
		const lastSyncedAt = signal<Date | null>(null);
		await TestBed.configureTestingModule({
			imports: [SyncStatusPanelComponent],
			providers: [{ provide: SyncService, useValue: { isSyncing, lastSyncedAt } }],
		}).compileComponents();

		const fixture = TestBed.createComponent(SyncStatusPanelComponent);
		const panel: HTMLElement = fixture.nativeElement;
		await fixture.whenStable();
		expect(panel.querySelector('.badge')).toBeNull();

		isSyncing.set(true);
		await fixture.whenStable();
		expect(panel.querySelector('.badge.text-bg-primary')?.textContent).toBe('Syncing…');

		const timestamp = new Date(2026, 10, 22, 15, 30);
		lastSyncedAt.set(timestamp);
		await fixture.whenStable();
		const badges = panel.querySelectorAll('.badge');
		expect(badges[0]?.textContent).toBe('Syncing…');
		expect(badges[1]?.textContent).toBe('Synced at 22 Nov 2026, 15:30');

		vi.useFakeTimers();
		isSyncing.set(false);
		fixture.detectChanges();

		vi.advanceTimersByTime(1499);
		fixture.detectChanges();
		expect(panel.querySelector('.badge.text-bg-primary')).not.toBeNull();

		vi.advanceTimersByTime(1);
		fixture.detectChanges();
		expect(panel.querySelector('.badge.text-bg-primary')).toBeNull();
		expect(panel.querySelector('.badge.text-bg-success')?.textContent).toBe('Synced at 22 Nov 2026, 15:30');
	});
});
