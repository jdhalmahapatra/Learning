import { LightningElement, api } from 'lwc';

const STATUS = {
    IN_PROGRESS: 'In Progress',
    NOT_STARTED: 'Not Started',
    COMPLETED: 'Completed'
};

const STATUS_CLASS_MAP = {
    [STATUS.IN_PROGRESS]: 'status-pill status-in-progress',
    [STATUS.NOT_STARTED]: 'status-pill status-not-started',
    [STATUS.COMPLETED]: 'status-pill status-completed'
};

const RAW_ROWS = [
    { id: '1', section: 'Overview > Details', contributors: 'Smith, John', status: STATUS.IN_PROGRESS },
    { id: '2', section: 'Bear, Fozzie > General', contributors: 'Smith, John, Johnson, Sarah', status: STATUS.IN_PROGRESS },
    { id: '3', section: 'Bear, Fozzie > Narrative', contributors: 'Smith, John', status: STATUS.IN_PROGRESS },
    { id: '4', section: 'Bear, Fozzie > Restraints', contributors: '', status: STATUS.NOT_STARTED },
    { id: '5', section: 'Bear, Fozzie > Response', contributors: '', status: STATUS.NOT_STARTED },
    { id: '6', section: 'Frog, Kermit > General', contributors: '', status: STATUS.NOT_STARTED },
    { id: '7', section: 'Frog, Kermit > Narrative', contributors: '', status: STATUS.NOT_STARTED },
    { id: '8', section: 'Frog, Kermit > Response', contributors: '', status: STATUS.NOT_STARTED }
];

export default class Finalization extends LightningElement {
    @api recordId;

    contributorRows = RAW_ROWS.map((row) => ({
        ...row,
        statusClass: STATUS_CLASS_MAP[row.status] || STATUS_CLASS_MAP[STATUS.NOT_STARTED]
    }));

    mediationMeetings = [];

    get hasMediationMeetings() {
        return this.mediationMeetings && this.mediationMeetings.length > 0;
    }

    handleScheduleMediation() {
        this.dispatchEvent(
            new CustomEvent('schedulemediation', {
                detail: { recordId: this.recordId }
            })
        );
    }

    handleFinalize() {
        this.dispatchEvent(
            new CustomEvent('finalize', {
                detail: { recordId: this.recordId }
            })
        );
    }
}
