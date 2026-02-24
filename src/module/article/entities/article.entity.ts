import { BaseEntity } from "src/database/base.entity";
import { Entity, Column, ManyToMany, JoinTable, ManyToOne } from "typeorm";
import { AuthEntity } from "src/module/auth/entities/auth.entity";
import { Tag } from "src/module/tags/entities/tag.entity";

@Entity({ name: "article" })
export class Article extends BaseEntity {  
    @Column({unique:true})
    heading: string;
    @Column({ type: "text" })
    body: string;
    @Column()
    backgroundImage: string;

    // reletions

    @ManyToOne(() => AuthEntity, (user) => user.articles,{cascade:false,nullable:false})
        @JoinTable({name:"article_id"})

    author: AuthEntity;

    @ManyToMany(()=> Tag, (tag) => tag.articles)
            @JoinTable({name:"article_id"})

   tags :Tag[];
}

