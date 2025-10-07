import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";
const MAX_SIZE = 1000 * 1000 * 5
@Injectable()
export class FileSizeValidationPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    if (value.size > MAX_SIZE) {
      throw new BadRequestException('File too large');
    }
    return value
  }
}