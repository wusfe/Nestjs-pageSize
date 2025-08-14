import { Label } from "src/label/entities/label.entity";
import { User } from "src/user/entities/user.entity";
import { Column, PrimaryGeneratedColumn, Entity, ManyToOne, JoinColumn, ManyToMany, JoinTable } from "typeorm";



@Entity()
export class ArticleXX {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;


    @ManyToOne(() => User, (user) => user.myarticles)
    @JoinColumn({name: 'user_id'})
    myUser: User;

    @ManyToMany(() => Label, (label) => label.articles)
    @JoinTable({
        name: 'article_label',
        joinColumn: {name: 'article_id'},
        inverseJoinColumn: {name: 'label_id'}
    })
    labels: Label[];

}

/**
 *   @JoinTable()
 * 
 *  默认中间表名为实体名_实体名
 * 
 * 取名规则为：中间表名 = 实体名1_实体名2
 * 
 * 列的取名规则为：实体名1_+ 实体名1主键列名 , 实体名2_id + 实体名2主键列名
 * 
 */