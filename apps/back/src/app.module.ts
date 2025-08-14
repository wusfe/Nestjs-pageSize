import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { ArticleModule } from './article/article.module';
import { LabelModule } from './label/label.module';

import { TypeOrmModule } from "@nestjs/typeorm" 

@Module({
  imports: [UserModule, ArticleModule, LabelModule, 
    // 建立数据库连接
    TypeOrmModule.forRoot({
    type: 'mysql',
    host: 'localhost',
    port: 3307,
    username: 'root',
    password: 'example',
    database: 'demo',
    entities: [__dirname + '/**/*.entity{.ts,.js}'],

    // 让实体类和数据库表自动同步

    /**
     * 
     * 它会自动做的事情包括：

创建新表（如果表不存在）

增加新列（如果实体里有新增字段）

修改列类型或长度（根据实体更新）
     */
    synchronize: true
  })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
