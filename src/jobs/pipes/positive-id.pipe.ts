import { ArgumentMetadata, BadRequestException, Injectable, PipeTransform } from "@nestjs/common";

@Injectable()
export class PositiveIdPipe implements PipeTransform<number, number> {
    transform(id: number): number {
        if (!Number.isSafeInteger(id) || id < 1) {
            throw new BadRequestException("ID must be a positive-safe integer");
        }
        return id;
    }
}