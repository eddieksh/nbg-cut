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
    alert('Pagamento em breve: o link de compra deste plano ainda está sendo configurado. Baixe o app grátis e aproveite o teste Pro de 7 dias.');
  });
});

// vídeo de 20 s do aviso do Windows (config.js: videoWindows = URL de um .mp4)
(function () {
  var url = (window.NBG_CUT_PAGAMENTO || {}).videoWindows, alvo = document.getElementById('video-windows');
  if (!url || !alvo) return;
  var v = document.createElement('video'); v.src = url; v.controls = true; v.muted = true; v.playsInline = true; v.loop = true; v.preload = 'metadata';
  v.poster = url.replace(/\.mp4$/, '.jpg'); v.setAttribute('aria-label', 'Vídeo: como abrir o NBG Cut no Windows');
  v.style.cssText = 'width:100%;max-width:880px;display:block;margin:18px auto 0;border-radius:14px;box-shadow:0 20px 50px rgba(0,0,0,.45)';
  // toca sozinho (sem som) quando aparece na tela, pausa quando sai
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) v.play().catch(function () {}); else v.pause(); }); }, { threshold: .5 }).observe(v);
  alvo.appendChild(v);
})();
