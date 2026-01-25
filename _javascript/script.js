window.onload = () => {
  alert("hahaha")
    for (i = 0; i < 10; i++) {
        var arrayCard = [
            ['sweden', 'Sweden', 'Itapema-SC', 'Em Execução'],
            ['celine', 'Celine', 'Itapema-SC', 'Em Execução'],
            ['ristretto', 'Ristretto', 'Itapema-SC', 'Em Execução'],
            ['belissimo', 'Belíssimo', 'Itapema-SC', 'Finalizado'],
            ['la-dolce-vita', 'La Dolce Vita', 'Itapema-SC', 'Finalizado'],
            ['palais-royal', 'Palais Royal', 'Porto Belo-SC', 'Em Execução'],
            ['saint-louis', 'Saint Louis', 'Porto Belo-SC', 'Em Execução'],
            ['san-lorenzo', 'San Lorenzo', 'Itapema-SC', 'Finalizado'],
            ['jardim-europa', 'Jardim Europa', 'Porto Belo-SC', 'Finalizado']
        ]
        const cardElement = window.document.getElementById('element-card')
        const divCard = document.createElement('div')
        cardElement.appendChild(divCard).innerHTML = `<div class="mini-cards-port">
                      <div class="card border-0 shadow-sm" style="width: 18rem; border-radius: 12px; overflow: hidden;">
                        <a href="https://www.dallo.com.br/empreendimento/${arrayCard[i][0]}/" target="_blank"><img src="_img/${arrayCard[i][0]}.jpg" class="card-img-top" alt="Projeto 01${arrayCard[i][0]}"
                        style="height: 200px; object-fit: cover;"></a>
                         <div class="card-body">
                           <h5 class="card-title fw-bold mb-1" style="color: #2d3436;">Ed. ${arrayCard[i][1]}</h5>
                           <p class="card-text mb-2" style="font-size: 0.9rem; color: #636e72;">
                             <i class="bi bi-geo-alt text-primary me-1"></i> ${arrayCard[i][2]}
                           </p>
                           <div class="d-flex justify-content-between align-items-center mt-3">
                             <span class="text-secondary" style="font-size: 0.85rem;">Residencial</span>
                             <span class="badge"
                               style="background-color: #e3f9e5; color: #1f9d55; font-weight: 500; padding: 6px 10px;">
                               ${arrayCard[i][3]}
                             </span>
                           </div>
                        </div>
                      </div> `
    }
}