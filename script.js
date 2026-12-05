// Botões de compra: se o link de pagamento ainda não foi configurado,
// avisa em vez de levar para um link inventado.
document.querySelectorAll('.btn-comprar').forEach(function (botao) {
  botao.addEventListener('click', function (evento) {
    var plano = botao.getAttribute('data-plano');
    var links = window.NBG_CUT_PAGAMENTO || {};
    var url = links[plano];
    if (!url) {
      evento.preventDefault();
      alert('Pagamento em breve: o link de compra do plano ' + plano + ' ainda está sendo configurado no Mercado Pago. Baixe o app grátis e aproveite o teste Pro de 7 dias.');
    }
  });
});
