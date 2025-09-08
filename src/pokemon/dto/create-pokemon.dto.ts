import { IsInt, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreatePokemonDto {
    @IsInt({
        message: 'El número debe ser entero'
    })
    @IsPositive({
        message: 'El número debe ser un entero positivo'
    })
    @Min(1, {
        message: 'El número debe ser un entero mayor a 1'
    })
    no: number;
    @IsString({
        message: 'El nombre no debe ser vacío'
    })
    @MinLength(2, {
        message: 'El nombre debe tener más de un dígito'
    })
    name: string;
}
