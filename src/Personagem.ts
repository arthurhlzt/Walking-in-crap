export class Personagem{
    protected _nome: string;
    protected _forca: number;
    protected _habilidadeMental: number;
    protected _poderDeAtaque: number;
    protected _esquiva: number;
    protected _resistencia: number;
    protected _vidaAtual: number;
    protected _vidaMaxima: number;

    constructor(nome: string, forca: number, habilidadeMental: number, poderDeAtaque: number, esquiva: number, resistencia: number, vidaAtual: number, vidaMaxima: number){
        this._nome = nome;
        this._forca = forca;
        this._habilidadeMental = habilidadeMental;
        this._poderDeAtaque = poderDeAtaque;
        this._esquiva = esquiva;
        this._resistencia = resistencia;
        this._vidaAtual = vidaAtual;
        this._vidaMaxima = vidaMaxima;
    }

    atacar(oponente:Personagem): void {
        console.log(`${this._nome} tentou atacar ${oponente._nome}!`);
    }

    contraAtacar(oponente:Personagem): void {
        console.log(`${this._nome} tentou contra-atacar ${oponente._nome}!`);
    }

    aprimorarHabilidades(): void {
        console.log(`${this._nome} está tentando aprimorar suas habilidades!`);
    }

    regenerarVida(): void {
        console.log(`${this._nome} está tentando regenerar sua vida!`);
    }
}

    