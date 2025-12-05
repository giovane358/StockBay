

function verificar(UIDProct) {

  if (UIDProct != " ") {
    firebase.auth().onAuthStateChanged((user) => {


      const prodView = document.querySelector("#prod-view");
      function lista(doc) {
        let li = document.createElement("li");
        let id = document.createElement("span");
        let nm = document.createElement("span");
        let qtd = document.createElement("span");
        let vl = document.createElement("span");
      
        li.setAttribute("data-id", doc.id);
        id.textContent = `ID [ ${doc.data().Id} ]`;
        nm.textContent = `Produto: ${doc.data().Nome}`;
        qtd.textContent = `Quantidade: ${doc.data().Quantidade}`;
        vl.textContent = `R$ ${doc.data().ValorVenda}`;

        li.appendChild(id);
        li.appendChild(nm);
        li.appendChild(qtd);
        li.appendChild(vl);

        prodView.appendChild(li);
      }
      db.collection("User").doc(user.uid).collection("Estoque").where("Id", "==", UIDProct).limit(1).get().then((snapshot) => {
        snapshot.docs.forEach(doc => {
          lista(doc);
        })
      });
      
      });
  } else {
    window.alert("Preencha o campo ID antes de verificar.");
  }
  }


 



