import { ArticleXX } from "src/article/entities/article.entity";
import { Column, Entity, ManyToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Label {
    @PrimaryGeneratedColumn()
    lid: number;

    @Column()
    name: string;


    @ManyToMany(() => ArticleXX, (article) => article.labels)
    articles: ArticleXX[]

}
