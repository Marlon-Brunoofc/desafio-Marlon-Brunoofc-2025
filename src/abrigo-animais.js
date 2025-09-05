class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex:   { especie: 'cão',    favoritos: ['RATO', 'BOLA'] },
      Mimi:  { especie: 'gato',   favoritos: ['BOLA', 'LASER'] },
      Fofo:  { especie: 'gato',   favoritos: ['BOLA', 'RATO', 'LASER'] },
      Zero:  { especie: 'gato',   favoritos: ['RATO', 'BOLA'] },
      Bola:  { especie: 'cão',    favoritos: ['CAIXA', 'NOVELO'] },
      Bebe:  { especie: 'cão',    favoritos: ['LASER', 'RATO', 'BOLA'] },
      Loco:  { especie: 'jabuti', favoritos: ['SKATE', 'RATO'] },
    };

    this.brinquedosValidos = new Set([
      'RATO','BOLA','NOVELO','LASER','CAIXA','SKATE'
    ]);
  }

  _parseLista(str) {
    if (typeof str !== 'string') return [];
    return str.split(',').map(s => s.trim()).filter(Boolean);
  }

  _temDuplicados(arr) {
    return new Set(arr).size !== arr.length;
  }

  _subsequencia(necessarios, lista) {
    let i = 0;
    for (const item of lista) {
      if (item === necessarios[i]) i++;
      if (i === necessarios.length) return true;
    }
    return false;
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = this._parseLista(brinquedosPessoa1);
    const pessoa2 = this._parseLista(brinquedosPessoa2);
    const ordem   = this._parseLista(ordemAnimais);

    // valida brinquedos
    const todos = [...pessoa1, ...pessoa2];
    const brinquedoInvalido =
      this._temDuplicados(pessoa1) ||
      this._temDuplicados(pessoa2) ||
      !todos.every(x => this.brinquedosValidos.has(x));
    if (brinquedoInvalido) {
      return { erro: 'Brinquedo inválido' };
    }

    // valida animais
    const animalInvalido =
      this._temDuplicados(ordem) || !ordem.every(a => this.animais[a]);
    if (animalInvalido) {
      return { erro: 'Animal inválido' };
    }

    // decisão de adoção
    const resultado = [];
    for (const nome of ordem) {
      const fav = this.animais[nome].favoritos;
      const p1 = this._subsequencia(fav, pessoa1);
      const p2 = this._subsequencia(fav, pessoa2);

      let destino = 'abrigo';
      if (p1 && !p2) destino = 'pessoa 1';
      else if (!p1 && p2) destino = 'pessoa 2';
      // se p1 && p2 OU !p1 && !p2 => fica "abrigo" (empate)

      resultado.push(`${nome} - ${destino}`);
    }

    // ordena alfabeticamente
    resultado.sort((a, b) => a.localeCompare(b, 'pt-BR'));

    return { lista: resultado };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
