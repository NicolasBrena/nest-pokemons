import { join } from 'path';
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ServeStaticModule } from '@nestjs/serve-static';
import { PokemonModule } from './pokemon/pokemon.module';
import { Connection } from 'mongoose';
import { CommonModule } from './common/common.module';
import { SeedModule } from './seed/seed.module';
import { ConfigModule } from '@nestjs/config';
import { AppConfiguration } from './common/config/app.config';
import { JoiValidationSchema } from './common/config/joi.validation';

@Module({
  imports: [ConfigModule.forRoot({
    // envFilePath: ''
    load: [AppConfiguration],
    validationSchema: JoiValidationSchema
  }),
    ServeStaticModule.forRoot({
    rootPath: join(__dirname, '..', 'public'),
  }), MongooseModule.forRoot(process.env.MONGODB! ?? 'mongodb://localhost:27017', {
    dbName: 'pokemonsdb',
    onConnectionCreate: (connection: Connection) => {
      connection.on('connected', () => console.log('connected'));
      connection.on('open', () => console.log('open'));
      connection.on('disconnected', () => console.log('disconnected'));
      connection.on('reconnected', () => console.log('reconnected'));
      connection.on('disconnecting', () => console.log('disconnecting'));
      return connection;
    },
  }), PokemonModule, CommonModule, SeedModule],
  controllers: [],
  providers: [],
  exports: []
})
export class AppModule {
  constructor() {
    // console.log(process.env);
  }
}
