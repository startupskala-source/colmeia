// Só este arquivo precisa ser editado.
window.COLMEIA = {
  checkout: '',      // link da página de pagamento. Ex.: 'https://...'
  preco: 29.90,      // preço do Colmeia, com ponto no lugar da vírgula
  mensalidade: 0,    // mensalidade de um multilogin por assinatura, para comparar. Use um valor real. Ex.: 99
  pixel: '',         // número do Pixel da Meta. Vazio: não carrega nada
  medidor: '',       // endereço do medidor da VSL. Copie no SkalaData, na tela VSL. Vazio: não mede
  responsavel: '',   // seu nome ou o da empresa, com CPF ou CNPJ. Aparece no rodapé
  email: '',         // e-mail de contato. Aparece no rodapé
  // Depoimentos de quem usou de verdade e autorizou aparecer. Vazio: a parte fica escondida.
  // Copie a linha de exemplo, tire as duas barras do começo e preencha. A foto é opcional.
  depoimentos: [
    // { nome: 'Nome e sobrenome', negocio: 'Negócio da pessoa', texto: 'O que ela escreveu', foto: '' },
  ]
};
