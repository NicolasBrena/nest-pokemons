import { IsOptional, IsPositive, Min, Max, IsNumber } from "class-validator";

export class PaginationDto {
    @IsOptional()
    @IsNumber()
    @IsPositive()
    @Min(10)
    limit?: number;
    @IsOptional()
    @IsNumber()
    @IsPositive()
    @Max(250)
    offset?: number;
}