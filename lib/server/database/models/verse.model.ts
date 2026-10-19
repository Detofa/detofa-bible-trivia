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
import { BibleVersion } from "./bible-version.model";

@Table({
  tableName: "verses",
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ["date", "versionId", "language"],
      name: "verses_date_version_language_unique",
    },
  ],
})
export class Verse extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Index
  @Column({
    type: DataType.DATEONLY,
    allowNull: false,
    comment: "Calendar day in YYYY-MM-DD",
  })
  declare date: string;

  @Column({
    type: DataType.STRING(128),
    allowNull: false,
  })
  declare reference: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare text: string;

  @ForeignKey(() => BibleVersion)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare versionId: string;

  // constraints: false — DB FK is applied in ensureForeignKeys.
  @BelongsTo(() => BibleVersion, {
    foreignKey: "versionId",
    targetKey: "id",
    constraints: false,
  })
  declare version?: BibleVersion;

  @Column({
    type: DataType.STRING(8),
    allowNull: false,
  })
  declare language: Language;
}
