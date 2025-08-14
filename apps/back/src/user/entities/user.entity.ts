import { ArticleXX } from 'src/article/entities/article.entity';
import {  Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number

    
    @Column({unique: true})
    username: string

    @OneToMany(() => ArticleXX, (article) => article.myUser)
    myarticles: ArticleXX[]
}
