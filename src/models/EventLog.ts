import { DataTypes, Model } from "sequelize";
import type { Optional } from "sequelize";
import { sequelize } from "../config/database.js";

export type EventStatus = "pending" | "sent" | "failed";

interface EventLogAttributes {
  id: number;
  type: string;
  payload: object;
  status: EventStatus;
  recipientEmail: string;
  errorMessage: string | null;
}

type EventLogCreationAttributes = Optional<
  EventLogAttributes,
  "id" | "status" | "errorMessage"
>;

export class EventLog extends Model<
  EventLogAttributes,
  EventLogCreationAttributes
> {
  public id!: number;
  public type!: string;
  public payload!: string;
  public status!: EventStatus;
  public recipientEmail!: string;
  public errorMessage!: string | null;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

EventLog.init (
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        
        type: {
            type: DataTypes.STRING,
            allowNull: false
        },

        payload: {
            type: DataTypes.JSONB,
            allowNull: false
        },

        status: {
            type: DataTypes.ENUM("pending", "sent", "failed"),
            allowNull: false,
            defaultValue: "pending",
        },

        recipientEmail: {
            type: DataTypes.STRING,
            allowNull: false
        },

        errorMessage: {
            type: DataTypes.STRING,
            allowNull: true
        },
    },
    {
        sequelize,
        tableName: "event_logs",
        timestamps: true,
    }
)
