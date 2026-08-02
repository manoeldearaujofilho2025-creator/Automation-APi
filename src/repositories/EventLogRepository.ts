import { EventLog, type EventStatus } from "../models/EventLog.js";

interface CreateEventLogData {
    type: string;
    payload: object;
    recipientEmail: string;
}

export class EventLogRepository {
    async create(data: CreateEventLogData) {
        return EventLog.create({ ...data, status: "pending"});
    }

    async updateStatus(event: EventLog, status: EventStatus, errorMessage: string | null = null) {
        return event.update({status, errorMessage});
    }

    async findAll() {
        return EventLog.findAll({ order: [["createdAt", "DESC"]] });
    }
}