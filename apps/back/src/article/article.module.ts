import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ArticleXX } from './entities/article.entity';
import { UserModule } from 'src/user/user.module';
import { LabelModule } from 'src/label/label.module';
import { Label } from 'src/label/entities/label.entity';
import { User } from 'src/user/entities/user.entity';

@Module({
  imports: [UserModule, LabelModule, TypeOrmModule.forFeature([ArticleXX, Label, User])],
  controllers: [ArticleController],
  providers: [ArticleService],

})
export class ArticleModule {}
