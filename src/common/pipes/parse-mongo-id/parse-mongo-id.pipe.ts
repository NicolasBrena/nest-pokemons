import { ArgumentMetadata, BadRequestException, Injectable, Logger, PipeTransform } from '@nestjs/common';
import { isValidObjectId } from 'mongoose';

@Injectable()
export class ParseMongoIdPipe implements PipeTransform {
  transform(value: string, metadata: ArgumentMetadata) {
    // Logger.log({value, metadata});
    if (!isValidObjectId(value)) {
      throw new BadRequestException('No es un id válido de Mongo');
    }
    return value;
  }
}
