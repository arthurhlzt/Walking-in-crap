export class Util {

    static gerarNumeroAleatoria(minimo: number, maximo: number): number {
        return minimo + Math.round(Math.random() * (maximo - minimo))
    }
}