import { Personagem } from "./Personagem";
import { Util } from "./Util";

export class Guerreiro extends Personagem {
    constructor(nome: string, forca: number, habilidadeMental: number, poderDeAtaque: number, esquiva: number, resistencia: number, vidaAtual: number, vidaMaxima: number) {
        super(nome + "Warrior", Util.gerarNumeroAleatoria(1, 1000), 0, 0, Util.gerarNumeroAleatoria(0, 50), Util.gerarNumeroAleatoria(0, 90), 0, Util.gerarNumeroAleatoria(1, 40000));

        this._poderDeAtaque = this._forca * 10;
        this._vidaAtual = this._vidaMaxima;
    }

    //precisei de ajuda para definir "as Guerreiro" no metodo atacar
    public atacar(oponente: Personagem): void {
        console.log(`${this._nome} atacou ${(oponente as Guerreiro)._nome}!`);
        const dano = this._poderDeAtaque - (oponente as Guerreiro)._resistencia;
        (oponente as Guerreiro)._vidaAtual -= dano;
        console.log(`O ataque causou ${dano} de dano!`);
        oponente.contraAtacar(this);
    }

    public contraAtacar(oponente: Personagem): void {
        console.log(`${this._nome} contra-atacou ${(oponente as Guerreiro)._nome}!`);
        const dano = (this._poderDeAtaque / 2) - (oponente as Guerreiro)._resistencia;
        (oponente as Guerreiro)._vidaAtual -= dano;
        console.log(`O contra-ataque causou ${dano} de dano!`);
    }

    public aprimorarHabilidades(): void {
        const maisForca = this._forca * 0.1;
        this._forca += maisForca;
        console.log(`${this._nome} aprimorou sua força em ${maisForca.toFixed(2)} pontos.`);
    }

    public regenerarVida(): void {
        const vidaRegenerada = this._vidaMaxima * 0.05;
        this._vidaAtual += vidaRegenerada;
        if (this._vidaAtual > this._vidaMaxima) {
            this._vidaAtual = this._vidaMaxima;
        }
    }

    private atualizarPoderDeAtaque(): void {
    this._poderDeAtaque = this._forca * 10;
    }
}