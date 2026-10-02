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
  tableName: "user_scores",
  timestamps: true,
})
export class UserScore extends Model {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Index
  @Column({
    type: DataType.STRING(128),
    allowNull: false,
    defaultValue: "anonymous",
  })
  declare userId: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare score: number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 0,
  })
  declare total: number;

  @Index
  @Column({
    type: DataType.STRING(16),
    allowNull: false,
  })
  declare weekStartDate: string;

  @Column({
    type: DataType.STRING(8),
    allowNull: true,
  })
  declare language?: Language | null;

  @Default(DataType.NOW)
  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  declare completedAt: Date;
}
