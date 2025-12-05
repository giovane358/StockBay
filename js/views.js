firebase.auth().onAuthStateChanged((user) => {

    
    const prodList = document.querySelector("#prod-list");
    // criando elemento e mostrando lista do Produto
    function listaprod(doc) {
      let li = document.createElement("li");
      let dsc = document.createElement("span");
      let nm = document.createElement("span");
      let qtd = document.createElement("span");
      let id = document.createElement("span");
      let cross = document.createElement("div");
    
      li.setAttribute("data-id", doc.id);
      dsc.textContent = `Descrição do Produto: ${doc.data().Descricao}`;
      nm.textContent = `Nome do Produto: ${doc.data().Nome}`;
      id.textContent = `ID [ ${doc.data().Id} ]`;
      qtd.textContent = `Quantidade do Produto: ${doc.data().Quantidade}`;
      cross.textContent = "x";
    
      li.appendChild(id);
      li.appendChild(nm);
      li.appendChild(qtd);
      li.appendChild(dsc);
      li.appendChild(cross);
    
      //Inserindo as informações acima no id prodList
      prodList.appendChild(li);
    
      // apagar dados
      cross.addEventListener("click", (e) => {
        e.stopPropagation();
        let Id = e.target.parentElement.getAttribute("data-id");
        db.collection("User").doc(user.uid).collection("Estoque").doc(Id).delete();
        window.alert("Foi Apagado com sucesso!");
      })
    }
    db.collection("User").doc(user.uid).collection("Estoque").get().then((snapshot) => {
      snapshot.docs.forEach(doc => {
        listaprod(doc);
      })
    })

    const contlist = document.querySelector("#cont-list");
    function listacontato(doc) {
      let li = document.createElement("li");
      let nome = document.createElement("span");
      let email = document.createElement("span");
      let tel = document.createElement("span");
      let cross = document.createElement("div");
    
      li.setAttribute("data-id", doc.id);
      nome.textContent = doc.data().NomeFornc;
      email.textContent = `Email: ${doc.data().EmailFornc}`;
      tel.textContent = `Tel: ${doc.data().TelefoneFornc}`;
      cross.textContent = "x";
    
      li.appendChild(nome);
      li.appendChild(email);
      li.appendChild(tel);
      li.appendChild(cross);
    
      contlist.appendChild(li);
    
      // apagar dados
      cross.addEventListener("click", (e) => {
        e.stopPropagation();
        let id = e.target.parentElement.getAttribute("data-id");
        db.collection("User").doc(user.uid).collection("Contato").doc(id).delete();
        window.alert("Foi Apagado com sucesso!");
      })
    }
    db.collection("User").doc(user.uid).collection("Contato").orderBy("NomeFornc").get().then((snapshot) => {
      snapshot.docs.forEach(doc => {
        listacontato(doc);
      })
    })

    var data = new Date();

    var mes = data.getMonth();
    var ano4 = data.getFullYear();

    var mesNome = new Array("janeiro", "fevereiro", "março", "abril", "maio", "junho", "agosto", "outubro", "novembro", "dezembro");
    var mesatual = mes - 1;
    var Mes = mesNome[mesatual];
    const compList = document.querySelector("#comp-list");
    function listacompra(doc) {
      let li = document.createElement("li");
      let nm = document.createElement("span");
      let qtdC = document.createElement("span");
      let id = document.createElement("span");
      let vlV = document.createElement("span");
      let vlT = document.createElement("span");
      let dt = document.createElement("span");
      let cross = document.createElement("div");
    
    
      li.setAttribute("data-id", doc.id);
      dt.textContent = doc.data().Data;
      nm.textContent = `Nome do Produto ${doc.data().Nome}`;
      id.textContent = `ID [ ${doc.data().ID} ]`;
      qtdC.textContent = `Quantidade do Produto: ${doc.data().Quantidade_Comprada}`;
      vlV.textContent = `Valor de Venda: R$  ${doc.data().ValorVenda}`;
      vlT.textContent = `Total: R$ ${doc.data().ValorTotal}`;
      cross.textContent = "x";
    
      li.appendChild(id);
      li.appendChild(dt);
      li.appendChild(nm);
      li.appendChild(qtdC);
      li.appendChild(vlV);
      li.appendChild(vlT);
      li.appendChild(cross);
    
      compList.appendChild(li);
    
      cross.addEventListener("click", (e) => {
        e.stopPropagation();
        let id = e.target.parentElement.getAttribute("data-id");
        db.collection("User").doc(user.uid).collection("Historico").doc(id).delete();
        window.alert("Foi Apagado com sucesso!");
      })
    }
    db.collection("User").doc(user.uid).collection("Historico").doc(`${ano4}`).collection(`${Mes}`).orderBy("Data").get().then((snapshot) => {
      snapshot.docs.forEach(doc => {
        listacompra(doc);
      })
    });
    
 
    
})