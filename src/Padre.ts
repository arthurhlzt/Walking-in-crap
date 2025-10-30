import { Personagem } from "./Personagem";
import { Util } from "./Util";

export class Padre extends Personagem {
    constructor(nome: string, forca: number, habilidadeMental: number, poderDeAtaque: number, esquiva: number, resistencia: number, vidaAtual: number, vidaMaxima: number) {
        super(nome + "Priest", 0, 0, 0, 0, 0, 0, Util.gerarNumeroAleatoria(1, 8000));

        this._vidaAtual = this._vidaMaxima;
    }

    //novamente ajuda para definir "as Padre" no metodo atacar
    public atacar(oponente: Personagem): void {
        console.log(`${this._nome} tentou converter ${(oponente as any).nome}`);
        if (Util.gerarNumeroAleatoria(1, 100) <= 40) {
            super.atacar(oponente);
            console.log(`${this._nome} converteu ${(oponente as any).nome}!`);
            (oponente as any)._vidaAtual = 0;
        } else {
            console.log(`${this._nome} falhou em converter ${(oponente as any).nome}`);
        }
        oponente.contraAtacar(this);
    }

    public contraAtacar(oponente: Personagem): void {
        console.log(`${this._nome} contra-atacou ${(oponente as any).nome}!`);
        const dano = (this._poderDeAtaque / 2) - (oponente as any)._resistencia;
        (oponente as any)._vidaAtual -= dano;
        console.log(`O contra-ataque causou ${dano} de dano!`);
    }

    public aprimorarHabilidades(): void {
        throw new Error("Este personagem não pode executar esta ação.");
    }

    public regenerarVida(): void {
        const vidaRegenerada = this._vidaMaxima * 0.1;
        this._vidaAtual += vidaRegenerada;
        if (this._vidaAtual > this._vidaMaxima) {
            this._vidaAtual = this._vidaMaxima;
        }
    }
}