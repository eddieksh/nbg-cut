// Links de pagamento do Mercado Pago — ATIVOS.
// Gerados pelo servidor de licenças (POST /admin/criar-cobranca)
// depois de ativar as credenciais de produção nas aplicações
// "NBG Cut" (Checkout Pro) e "NBG Cut Assinaturas" (Assinaturas).
// Mensal/anual: link de adesão ao plano (preapproval_plan).
// Vitalício: init_point do Checkout Pro (pref_id).
window.NBG_CUT_PAGAMENTO = {
  mensal: "https://www.mercadopago.com.br/subscriptions/checkout?preapproval_plan_id=13d6d22f9f8c4584b47725690eda4ad5",
  anual: "https://www.mercadopago.com.br/subscriptions/checkout?preapproval_plan_id=b7975256bb36439689ae22aec4edef06",
  vitalicio: "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=113753316-963c600e-a43f-41bc-aca6-7f77dcf77b26",
  // Vitalício Fundador na Kiwify: cole aqui o link do checkout do produto (Kiwify → produto → Links)
  fundador: "https://pay.kiwify.com.br/YBCSiAs",
  // vídeo de 20 s "Como abrir no Windows" (.mp4 publicado no GitHub ou outro link direto)
  videoWindows: "midia/nbg-cut-como-abrir-windows.mp4"
};
