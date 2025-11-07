import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TestModule } from './test/test.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'MyHanh',
      password: '12345',
      database: 'demo_nestjs',
      autoLoadEntities: true,
      synchronize: true,
    }),
    TestModule, // <-- module con, nơi chứa forFeature
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
