import { BadRequestException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Model, Connection, isValidObjectId } from 'mongoose';
import { CreatePokemonDto } from './dto/create-pokemon.dto';
import { UpdatePokemonDto } from './dto/update-pokemon.dto';
import { Pokemon } from './entities/pokemon.entity';
import { PaginationDto } from 'src/common/dto/pagination.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class PokemonService {
  private defaultLimit: number;
  constructor(@InjectConnection() private readonly connection: Connection, @InjectModel(Pokemon.name) private readonly pokemonModel: Model<Pokemon>, private readonly configService: ConfigService) {
    this.defaultLimit = configService.getOrThrow<number>('DEFAULT_LIMIT');
  }

  async startTransaction() {
    const session = await this.connection.startSession();
    session.startTransaction();
    // Your transaction logic here
    // session.commitTransaction();
    // session.abortTransaction();
  }

  async create(createPokemonDto: CreatePokemonDto) {
    try {
      const pokemon = await this.pokemonModel.create(createPokemonDto);
      return pokemon;
    }
    catch (error) {
      throw new InternalServerErrorException('Hubo un error en el registro del pokemon');
    }
  }

  async findAll() {
    try {
      const pokemons = await this.pokemonModel.find().exec();
      return pokemons;
    }
    catch (error) {
      throw new InternalServerErrorException('Hubo un error en la consulta general de pokemon');
    }
  }

  async findAllByParams(paginationDto: PaginationDto) {
    try {
      const { limit = 10, offset = 0 } = paginationDto;
      const pokemon = await this.pokemonModel.find().skip(offset).limit(limit).sort({no: 1}).select('-__v').exec();
      return pokemon;
    }
    catch (error) {
      throw new InternalServerErrorException('Hubo un error en la consulta general de pokemon');
    }
  }

  async findOne(id: string) {
    try {
      if (isValidObjectId(id)) {
        const pokemon = await this.pokemonModel.findById(id).exec();
        if (!pokemon) {
          throw new NotFoundException('El pokemon indicado no existe');
        }
        return pokemon;
      }
      else {
        throw new BadRequestException('El id ingresado no es válido');
      }
    }
    catch (error) {
      throw new InternalServerErrorException('Hubo un error en la consulta del pokemon');
    }
  }

  async findOneByNumber(number: string) {
    try {
      if (!isNaN(+number)) {
        const pokemon = await this.pokemonModel.findOne({
          no: Number(number)
        }).exec();
        if (!pokemon) {
          throw new NotFoundException('El pokemon indicado no existe');
        }
        return pokemon;
      }
      else {
        throw new BadRequestException('El número ingresado no es válido');
      }
    }
    catch (error) {
      throw new InternalServerErrorException('Hubo un error en la consulta del pokemon');
    }
  }

  async update(id: string, updatePokemonDto: UpdatePokemonDto) {
    let pokemon = await this.findOne(id);
    if (pokemon) {
      if (await !this.pokemonModel.exists({ no: updatePokemonDto.no })) {
        throw new BadRequestException('El número ingresado no existe');
      }
      await pokemon.updateOne(updatePokemonDto, { new: true });
    }
    else {
      throw new BadRequestException('El id ingresado no existe');
    }
    return { ...pokemon.toJSON(), ...updatePokemonDto };
  }

  async remove(id: string) {
    const result = await this.pokemonModel.deleteOne({ _id: id });
    if (result.deletedCount == 0) {
      throw new NotFoundException('El pokemon indicado no existe');
    }
  }
}
