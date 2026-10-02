import {
  Column,
  DataType,
  Default,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import { Language } from "../../language";

@Table({
  tableName: "bible_versions",
  timestamps: true,
})
export class BibleVersion extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Unique
  @Column({
    type: DataType.STRING(32),
    allowNull: false,
  })
  declare code: string;

  @Column({
    type: DataType.STRING(128),
    allowNull: false,
  })
  declare name: string;

  @Column({
    type: DataType.STRING(8),
    allowNull: false,
  })
  declare language: Language;
}
