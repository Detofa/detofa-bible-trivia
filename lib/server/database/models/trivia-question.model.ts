import {
  Column,
  DataType,
  Default,
  Index,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { Language } from "../../language";

@Table({
  tableName: "trivia_questions",
  timestamps: true,
  indexes: [
    {
      fields: ["weekStartDate", "language"],
      name: "trivia_week_language_idx",
    },
  ],
})
export class TriviaQuestion extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Index
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
    comment: "Monday of the liturgical/ISO week, YYYY-MM-DD",
  })
  declare weekStartDate: string;

  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
  })
  declare weekEndDate: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare question: string;

  @Column({
    type: DataType.JSON,
    allowNull: false,
    defaultValue: [],
  })
  declare options: string[];

  @Column({
    type: DataType.STRING(512),
    allowNull: false,
  })
  declare correctAnswer: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare explanation: string;

  @Column({
    type: DataType.STRING(8),
    allowNull: false,
  })
  declare language: Language;

  @Index
  @Column({
    type: DataType.STRING(16),
    allowNull: false,
    defaultValue: "over10",
    comment: "under10 | over10",
  })
  declare ageBand: string;

  @Column({
    type: DataType.STRING(16),
    allowNull: false,
    defaultValue: "active",
    comment: "active | censored | eliminated",
  })
  declare status: string;
}
