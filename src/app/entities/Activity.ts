import { Issue } from './Issue';
import { ImportedActivity } from '@views/import-view/Imports';
import { ActivityRecord } from '@store/records';
import { getCurrentDate } from '@utils/date-v2';
import { getId } from '@utils/get-id';

export class Activity {
	id = getId();
	name = '';
	date = getCurrentDate();
	from = '';
	till = '';
	duration = '';
	color?: string;
	createdAt = new Date();
	updatedAt = new Date();

	constructor(entity?: Activity) {
		if (!entity) {
			return;
		}

		Object.assign(this, entity);
	}

	hasCategory(): boolean {
		return this.name.includes(':');
	}

	getCategoryName(): string | null {
		const index = this.name.indexOf(':');

		if (index === -1) {
			return null;
		}

		return this.name.slice(0, index).trim();
	}

	hasIssueKey(): boolean {
		return this.getIssueKey() !== null;
	}

	getIssueKey(): string | null {
		const match = this.name.match(Issue.KEY_PATTERN);

		if (!match) {
			return null;
		}

		const [issueKey] = match;
		const separator = this.name[issueKey.length];

		if (separator !== ':') {
			return null;
		}

		return issueKey;
	}

	getProjectKey(): string | null {
		const issueKey = this.getIssueKey();

		if (!issueKey) {
			return null;
		}

		const [projectKey] = issueKey.split('-');

		return projectKey;
	}

	getShortName(): string {
		const categoryName = this.getCategoryName();

		let name = this.name;

		if (categoryName) {
			name = name.replace(categoryName, '');
		}

		if (name.startsWith(':')) {
			name = name.slice(1);
		}

		return name.trim();
	}

	equals(other: Activity): boolean {
		return this.id === other.id
			&& this.name === other.name
			&& this.date === other.date
			&& this.from === other.from
			&& this.till === other.till
			&& this.duration === other.duration
			&& this.color === other.color;
	}

	overlaps(other: Activity): boolean {
		return this.from < other.till && other.from < this.till;
	}

	regenerateId(): Activity {
		this.id = getId();
		this.createdAt = new Date();
		this.updatedAt = this.createdAt;
		return this;
	}

	static fromImport(activityImport: ImportedActivity): Activity {
		const activity = new Activity();
		Object.assign(activity, activityImport);
		activity.createdAt = activityImport.createdAt ? new Date(activityImport.createdAt) : new Date();
		activity.updatedAt = activityImport.updatedAt ? new Date(activityImport.updatedAt) : activity.createdAt;
		return activity;
	}

	static fromRecord(record: ActivityRecord): Activity {
		const activity = new Activity();
		Object.assign(activity, record);
		return activity;
	}
}
