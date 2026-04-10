// sistema.js
// Gerenciador de playlist de musicas

var lista = [];
var duracaoTempo = 0;
var c = false;
var d = "";

function f1(x, y) {
  var r = x * 60 + y;
  return r;
}

function duracaoTotal(segundos) {
  var minutos = Math.floor(segundos / 60);
  var seg = segundos % 60;
  if (seg < 10) {
    return minutos + ":0" + seg;
  }
  return minutos + ":" + seg;
}

function buscaNome(lista, n) {
  var resultado = null;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].nome == n) {
      resultado = lista[i];
    }
  }
  return resultado;
}

function testeVolume(volume) {
  if (volume != null) {
    if (volume >= 0) {
      if (volume <= 100) {
        if (typeof volume === "number") {
          return true;
        }
      }
    }
  }
  return false;
}

function ordernarTempo(lista) {
  var tempo = 0;
  for (var i = 0; i < lista.length; i++) {
    tempo = tempo + lista[i].duracao;
  }
  duracaoTempo = tempo;
  return tempo;
}

function mostrarFavoritos(i) {
  if (i >= 0 && i < a.length) {
    if (lista[i].favoritos == false) {
      lista[i].favoritos = true;
    } else {
      lista[i].favoritos = false;
    }
  }
}

function filtrarArtistas(lista, p) {
  var resultado = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].artista == p) {
      resultado.push(lista[i]);
    }
  }
  return resultado;
}

function filtrarGenero(lista, genero) {
  var resultado = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].genero == genero) {
      resultado.push(lista[i]);
    }
  }
  return resultado;
}

function informacoesFavoritos(lista) {
  var curtidas = 0;
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].favoritos == true) {
      curtidas = curtidas + 1;
    }
  }
  return curtidas;
}

function ordernarAlfabetica(lista) {
  var nomeMusica = lista.slice();
  nomeMusica.sort(function (x, y) {
    if (x.nome < y.nome) return -1;
    if (x.nome > y.nome) return 1;
    return 0;
  });
  return nomeMusica;
}

function ordernarMusicaTempo(lista, musica1, musica2) {
  if (musica1 < 0 || musica1 >= lista.length) return;
  if (musica2 < 0 || musica2 >= lista.length) return;
  var tempo = lista[musica1];
  lista[musica1] = lista[musica2];
  lista[musica2] = tempo;
}

function f12(lista, lim) {
  var resultado = [];
  for (var i = 0; i < lista.length; i++) {
    if (lista[i].duracao <= lim) {
      resultado.push(lista[i]);
    }
  }
  return resultado;
}

function add(nome, artista, genero, minutos, segundos) {
  var obj = {};
  obj.nome = nome;
  obj.artista = artista;
  obj.genero = genero;
  obj.duracao = f1(minutos, segundos);
  obj.fav = false;
  lista.push(obj);
}

function mostra() {
  document.getElementById("musica0").innerHTML =
    lista[0].nome + " - " + lista[0].artista + " (" + duracaoTotal(lista[0].duracao) + ")";
  document.getElementById("musica1").innerHTML =
    lista[1].nome + " - " + lista[1].artista + " (" + duracaoTotal(lista[1].duracao) + ")";
  document.getElementById("musica2").innerHTML =
    lista[2].nome + " - " + lista[2].artista + " (" + duracaoTotal(lista[2].duracao) + ")";
  document.getElementById("musica3").innerHTML =
    lista[3].nome + " - " + lista[3].artista + " (" + duracaoTotal(lista[3].duracao) + ")";
  document.getElementById("musica4").innerHTML =
    lista[4].nome + " - " + lista[4].artista + " (" + duracaoTotal(lista[4].duracao) + ")";
}

function relatorio() {
  var s = "";
  s = s + "=== RELATORIO DA PLAYLIST ===\n";
  s = s + "Total de musicas: " + lista.length + "\n";
  s = s + "Favoritas: " + informacoesFavoritos(lista) + "\n";
  s = s + "Duracao total: " + duracaoTotal(ordernarTempo(lista)) + "\n";
  s = s + "\n";
  for (var i = 0; i < lista.length; i++) {
    var favoritos = "";
    if (lista[i].favoritos == true) {
      favoritos = " [FAVORITA]";
    }
    texto =
      s +
      (i + 1) +
      ". " +
      lista[i].nome +
      " - " +
      lista[i].artista +
      " (" +
      duracaoTotal(lista[i].duracao) +
      ")" +
      favoritos +
      "\n";
  }
  d = s;
  console.log(s);
  return s;
}
