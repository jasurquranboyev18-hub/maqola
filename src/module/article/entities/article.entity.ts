import { BaseEntity } from "src/database/base.entity";
import { Entity, Column, ManyToMany, JoinTable, ManyToOne, DeleteDateColumn, OneToMany } from "typeorm";
import { AuthEntity } from "src/module/auth/entities/auth.entity";
import { Tag } from "src/module/tags/entities/tag.entity";
import { DeletedAt } from "sequelize-typescript";
import { ArticleImage } from "src/module/article-images/entities/article-image.entity";

@Entity({ name: "article" })
export class Article extends BaseEntity {
    @Column({ unique: true })
    heading: string;
    @Column({ type: "text" })
    body: string;
    @Column()
    backgroundImage: string; 



    @Column({default: true})
    IsAktive:boolean;


    @DeleteDateColumn()
    DeletedAt:Date

    // reletions

    @ManyToOne(() => AuthEntity, (user) => user.articles, { cascade: false, nullable: false })
    @JoinTable({ name: "article_id" })

    author: AuthEntity;

    @ManyToMany(() => Tag, (tag) => tag.articles)
    @JoinTable({ name: "article_id" })

    tags: Tag[];
    @OneToMany(()=> ArticleImage ,(ArticleImage)=> ArticleImage.article)
    images:ArticleImage[]
}

