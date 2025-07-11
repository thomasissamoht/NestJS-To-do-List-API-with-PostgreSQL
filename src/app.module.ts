import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodosModule } from './todos/todos.module';
import { User } from './users/user.entity';
import { Todo } from './todos/todo.entity';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'kevin-t-lau-poc-db.cluster-clfdo8q9p5uc.ap-east-1.rds.amazonaws.com',
      port: 5432,
      username: 'thomas',
      password: '98DbQ5Q8990xvY93CJUuVcaT',
      database: 'poc_thomas',
      entities: [User, Todo],
      synchronize: true, // Re-enabled once permissions are granted
      ssl: {
        rejectUnauthorized: false
      },
      retryAttempts: 10,
      retryDelay: 3000,
    }),
    TodosModule,
    UsersModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
