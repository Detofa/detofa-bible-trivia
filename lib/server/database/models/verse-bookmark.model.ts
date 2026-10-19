import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { Verse } from "./verse.model";

@Table({
  tableName: "verse_bookmarks",
  timestamps: true,
  updatedAt: false,
  indexes: [
    {
      unique: true,
      fields: ["verseId", "userId"],
      name: "verse_bookmarks_verse_user_unique",
    },
  ],
})
export class VerseBookmark extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @ForeignKey(() => Verse)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  declare verseId: string;

  // constraints: false — avoid self-FK from model reload; see ensureForeignKeys.
  @BelongsTo(() => Verse, {
    foreignKey: "verseId",
    targetKey: "id",
    constraints: false,
  })
  declare verse?: Verse;

  @Column({
    type: DataType.STRING(128),
    allowNull: false,
    defaultValue: "anonymous",
  })
  declare userId: string;
}
