import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Index,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { Language } from "../../language";
import { Verse } from "./verse.model";

@Table({
  tableName: "verse_questions",
  timestamps: true,
})
export class VerseQuestion extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Verse)
  @Index
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare verseId: string;

  // constraints: false — sequelize-typescript can emit a self-FK under Next reloads.
  // Real FK is enforced in ensureForeignKeys (lib/server/db.ts).
  @BelongsTo(() => Verse, {
    foreignKey: "verseId",
    targetKey: "id",
    constraints: false,
  })
  declare verse?: Verse;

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
