import { BaseEntity} from "src/database/base.entity";
import { Article } from "src/module/article/entities/article.entity";
import { AuthEntity } from "src/module/auth/entities/auth.entity";
import { Column,Entity, JoinColumn, ManyToMany,ManyToOne } from "typeorm";
@Entity({name:"tags"})
export class Tag extends BaseEntity {

  @Column({unique:true})
  name:string;


  //relatoins
@ManyToOne(() => AuthEntity, (user)=> user.tags)
@JoinColumn({name:"created_by"})
createdBy: AuthEntity;

@ManyToMany(() => Article, (article) => article.tags)
articles: Article[];



}