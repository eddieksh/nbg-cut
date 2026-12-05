// Links de pagamento do Mercado Pago — A CONFIGURAR.
// Preencha com os init_point gerados pelo servidor de licenças
// (POST /admin/criar-cobranca) depois de ativar as credenciais de
// produção nas aplicações "NBG Cut" (Checkout Pro) e
// "NBG Cut Assinaturas" (Assinaturas). Não invente URLs aqui.
window.NBG_CUT_PAGAMENTO = {
  mensal: null,    // ex.: "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=..."
  anual: null,     // ex.: "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=..."
  vitalicio: null  // ex.: "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=..."
};
