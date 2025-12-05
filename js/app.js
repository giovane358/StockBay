
// Cod.Pagina entrar
$("#btn-login").click(function () {
  var email = $("#txtEmail").val();
  var senha = $("#txtSenha").val();

  if (email != "" && senha != "") {
    var result = firebase.auth().signInWithEmailAndPassword(email, senha).catch(function (error) {
      var errorCode = error.code;
      var errorMessage = error.message;

      console.log(errorCode);
      console.log(errorMessage);

      window.alert("Mensagem: " + errorMessage);
    });
  } else {
    $('.alert').alert()

    window.alert("Por favor preencha todos os campos.");
  }
});

// Cod.Pagina registrar
function registrar(Email, Senha, cSenha) {

  if (Email != "" && Senha != "" && cSenha != "") {

    if (Senha == cSenha) {

      firebase.auth().createUserWithEmailAndPassword(Email, Senha).then(auth => {

        firebase.firestore().collection("User").doc(auth.user.uid).collection("Aut").doc(auth.user.uid).add({

          Email: Email,
          Empresa: " ",
          Telefone: " ",
          id: auth.user.uid

        })

        windows.alert("Cadastrado com sucesso!");

      }).catch(error => {
        console.log(error.message);
      })

    } else {
      window.alert("A senha não está correta.");
    }
  } else {
    window.alert("Por favor preencha todos os campos.");
  }
};

// Cod.Pagina esqueceuSenha
$("#btn-resetSenha").click(function () {
  var auth = firebase.auth();
  var email = $("#txtEmail").val();

  if (email != "") {
    auth.sendPasswordResetEmail(email).then(function () {
      window.alert("O email foi enviado, por favor verifique a sua caixa de mensagem");


    }).catch(function () {
      var errorCode = error.code;
      var errorMessage = error.message;

      console.log(errorCode);
      console.log(errorMessage);

      window.alert("Mensagem: " + errorMessage);
    });
  }
  else {
    window.alert("Por favor digite o email.");
  }
});
$("#btn-logout").click(function () {
  firebase.auth().signOut();
});
// Cod.Pagina Home

//Adicionando o produto ao Firebase
function produto(idProduto, nmProduto, qtdProduto, dtCompra, vlVenda, vlCusto, descProduto) {
  const uid = document.getElementById("uidInput").value;

  if (idProduto != "", nmProduto != "", qtdProduto != "", dtCompra != "", vlVenda != "", vlCusto != "", descProduto != "") {

    db.collection("User").doc(uid).collection("Estoque").doc(idProduto).set({
      Id: idProduto,
      Nome: nmProduto,
      Quantidade: qtdProduto,
      DataCompra: dtCompra,
      ValorCusto: vlCusto,
      ValorVenda: vlVenda,
      Descricao: descProduto
    })
      .then(function () {
        window.alert("Produto adicionado com sucesso!");
      })
      .catch(function (error) {
        window.alert("Mensagem: " + error);
      });

  }
  else {
    window.alert("Por favor preencher todos os campos");
  }
}

//Adicionanod o contato ao Firebase
function contato(nmcontato, tel, email) {
  const uid = document.getElementById("uidInput").value;

  if (nmcontato != "", tel != "", email != "") {

    db.collection("User").doc(uid).collection("Contato").add({
      NomeFornc: nmcontato,
      TelefoneFornc: tel,
      EmailFornc: email
    })

    window.alert("Contato adicionado com sucesso!");


  }
  else {
    window.alert("Por favor preencher todos os campos");
  }
}

function compra(UIDProct, QTDProducts) {
  const uid = document.getElementById("uidInput").value;

  if (UIDProct != "", QTDProducts != "") {

    firebase.firestore().collection("User").doc(uid).collection("Estoque").doc(UIDProct).get().then(function (doc) {

      if (doc.exists) {

        const dados = doc.data()
        const nome = dados.Nome;
        const qtd = dados.Quantidade;
        const vl = dados.ValorVenda;


        var data = new Date();

        var dia = data.getDate();
        var mes = data.getMonth();
        var ano4 = data.getFullYear();

        var mesNome = new Array("janeiro", "fevereiro", "março", "abril", "maio", "junho", "agosto", "outubro", "novembro", "dezembro");
        var mesatual = mes - 1;
        var mesAno = mesNome[mesatual] + "|" + ano4;
        var soMes = mesNome[mesatual];

        var dataAtual = dia + '/' + (mes - 1) + '/' + ano4;

        if (qtd >= QTDProducts) {

          const resultqtd = qtd - QTDProducts;
          const resultvl = QTDProducts * vl;

          firebase.firestore().collection("User").doc(uid).collection("Estoque").doc(UIDProct).update({

            Quantidade: resultqtd

          })

          firebase.firestore().collection("User").doc(uid).collection("Historico").doc(`${ano4}`).collection(`${soMes}`).doc(UIDProct).set({

            ID: UIDProct,
            Nome: nome,
            Data: dataAtual,
            ValorVenda: vl,
            Quantidade_Comprada: QTDProducts,
            ValorTotal: resultvl

          })
          window.alert("Venda do produto realizada com sucesso!");

          //verificando se o o total etá de acordo com o mês e o ano se não será criado um documento com o mês e o ano
          firebase.firestore().collection("User").doc(uid).collection("Total").doc(mesAno).get().then(function (doc) {


            if (doc.exists) {
              const dados = doc.data()
              const total = dados.Total;

              const cTotal = parseFloat(total);
              const contaT = cTotal + resultvl;


              firebase.firestore().collection("User").doc(uid).collection("Total").doc(mesAno).update({

                Total: `${contaT}`

              })
              
            } else {

              firebase.firestore().collection("User").doc(uid).collection("Total").doc(mesAno).set({

                Total: `${resultvl}`
              })
            }
          });

        } else {
          firebase.firestore().collection("User").doc(uid).collection("Estoque").doc(UIDProct).delete();
          window.alert(`Produto será retirado por falta em estoque ${nome}`);
         
        }

      } else {
        console.log("Produto não encontrado!.");
      }
    });
  } else {
    window.alert("Por favor preencher todos os campos");
  }
}
function limpar() {
  window.location.reload()
}
function salvar(nmEmpresa, Tel, image) {
  const uid = document.getElementById("uidInput").value;

  if (nmEmpresa != " ", Tel != " ") {

    firebase.firestore().collection("User").doc(uid).collection("Aut").doc(uid).update({

      Empresa: nmEmpresa,
      Telefone: Tel,

    })
  } else {
    alert("Campo vazio");
  }

}