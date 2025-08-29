function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.querySelector('div#res')
    if (fano.value.lenght == 0 || Number(fano.value) > ano ) {
      window.alert('Verifique os dados e tente novamente')  
    } else {
      var fsex = document.getElementById('radsex')
      var idade = ano - Number(fano.value)
      var genero = ''
    }
    res.innerHTML = `Detectamos ${genero} com ${idade} anos `
    var genero = ''
    var img = document.createElement('img')
    img.setAttribute('id','foto')
    if (fsex[0].checked) {
      genero = 'Homem'
      if(idade >= 0 && idade < 10){
          //Criança
          img.setAttribute('src', 'foto-criança.jpg')
      } else if (idade < 21) {
          //jovem
          img.setAttribute('src', 'fotojovem.jpg')
      } else if (idade < 50){
          //adulto
          img.setAttribute('src', 'fotoadulto.jpg')
      } else {
          //idoso
          img.setAttribute('src', 'fotoidoso.jpg')
      }
      
    } else if (fsex[1].checked) {
      genero = 'Mulher'
      if(idade >= 0 && idade < 10){
          //Criança
          img.setAttribute('src', 'foto-criança2.jpg')
      } else if (idade < 21) {
          //jovem
          img.setAttribute('src', 'foto-jovem.jpg')
      } else if (idade < 50) {
          //adulto
          img.setAttribute('src', 'foto-adulto.jpg')
      } else {
          //idoso
          img.setAttribute('src', 'fotoidosa.jpg')
      }
      
    }
    res.style.textAlign = 'center'
    res.innerHTML = `Detectamos ${genero} com ${idade} anos `
    res.appendChild(img)
  }
 

