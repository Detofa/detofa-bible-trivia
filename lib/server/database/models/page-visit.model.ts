import {
  Column,
  DataType,
  Default,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";

@Table({
  tableName: "page_visits",
  timestamps: false,
})
export class PageVisit extends Model {
  @PrimaryKey
  @Column(DataType.DATEONLY)
  declare visitDate: string;

  @Default(0)
  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare count: number;
}
