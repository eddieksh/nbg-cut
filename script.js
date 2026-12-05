// Botões de compra: quando o link de pagamento do plano existe em
// window.NBG_CUT_PAGAMENTO (config.js), o botão aponta direto para o
// Mercado Pago e o aviso "a configurar" some. Sem link, avisa em vez
// de levar para um link inventado.
document.querySelectorAll('.btn-comprar').forEach(function (botao) {
  var plano = botao.getAttribute('data-plano');
  var links = window.NBG_CUT_PAGAMENTO || {};
  var url = links[plano];
  if (url) {
    botao.setAttribute('href', url);
    var aviso = botao.parentElement.querySelector('.aviso-pagamento');
    if (aviso) aviso.remove();
    return;
  }
  botao.addEventListener('click', function (evento) {
    evento.preventDefault();
    alert('Pagamento em breve: o link de compra do plano ' + plano + ' ainda está sendo configurado no Mercado Pago. Baixe o app grátis e aproveite o teste Pro de 7 dias.');
  });
});
