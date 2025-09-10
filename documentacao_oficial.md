Especificações para eventos padrão do Pixel da Meta
Eventos são ações que as pessoas realizam no seu site. Os eventos padrão são predefinidos pela Meta para registrar conversões, otimizar para conversões e criar públicos. Segue abaixo uma lista de eventos padrão do Pixel da Meta. Para uma lista completa de eventos padrão e seus parâmetros, acesse nosso site Meta for Developers.

Eventos padrão
Ação no site	Descrição	Código do evento padrão
Adicionar informações de pagamento	A adição de informações de pagamento do cliente durante o processo de finalização da compra. Por exemplo, clicar em um botão para salvar as informações de cobrança.	fbq('track', 'AddPaymentInfo');
Adicionar ao carrinho	A adição de um item ao carrinho ou cesto de compras. Por exemplo, clicar em um botão de adicionar ao carrinho em um site.	fbq('track', 'AddToCart');
Adicionar à lista de desejos	A adição de itens à lista de desejos. Por exemplo, clicar em um botão de adicionar à lista de desejos em um site.	fbq('track', 'AddToWishlist');
Concluir registro	O envio de informações em troca de um serviço fornecido pela sua empresa. Por exemplo, cadastro para assinatura de email.	fbq('track', 'CompleteRegistration');
Entrar em contato	Contato entre um cliente e sua empresa por telefone, SMS, email, chat ou outros meios.	fbq('track', 'Contact');
Personalizar produto	A personalização de produtos por meio de uma ferramenta de configuração ou outro app de propriedade da sua empresa.	fbq('track', 'CustomizeProduct');
Doar	A doação de fundos para sua organização ou causa.	fbq('track', 'Donate');
Encontrar localização	Quando uma pessoa encontra uma de suas localizações na internet, com a intenção de visitar seu estabelecimento. Por exemplo, pesquisar um produto e encontrá-lo em uma de suas lojas locais.	fbq('track', 'FindLocation');
Iniciar finalização da compra	O início do processo de finalização da compra. Por exemplo, clicar no botão de finalizar a compra.	fbq('track', 'InitiateCheckout');
Lead	O envio de informações por parte do cliente, sabendo que poderá ser contatado posteriormente pela empresa. Por exemplo, enviar um formulário ou se cadastrar para uma avaliação.	fbq('track', 'Lead');
Comprar	A conclusão de uma compra, geralmente indicada pelo recebimento de uma confirmação de pedido, compra ou recibo da transação. Por exemplo, ser direcionado para uma página de agradecimento ou confirmação.	fbq('track', 'Purchase', {value: 0.00, currency: 'USD'});
Programar	A marcação de um horário para visitar uma de suas localizações.	fbq('track', 'Schedule');
Pesquisar	Uma pesquisa realizada em seu site, app ou outra propriedade. Por exemplo, pesquisas de produtos ou viagens.	fbq('track', 'Search');
Iniciar período de avaliação	O início da avaliação gratuita de um produto ou serviço que você oferece. Por exemplo, assinatura de avaliação.	fbq('track', 'StartTrial', {value: '0.00', currency: 'USD', predicted_ltv: '0.00'});
Enviar inscrição	O envio de uma solicitação para um produto, serviço ou programa que você oferece. Por exemplo, cartão de crédito, programa educacional ou emprego.	fbq('track', 'SubmitApplication');
Assinar	O início de uma assinatura paga referente a um produto ou serviço que você oferece.	fbq('track', 'Subscribe', {value: '0.00', currency: 'USD', predicted_ltv: '0.00'});
Visualizar conteúdo	Uma visita a uma página da web importante para você. Por exemplo, uma página de destino ou página de produto. A opção Visualizar conteúdo informa se alguém visitou o URL de determinada página da web, sem informar o que ela fez ou viu na página.	fbq('track', 'ViewContent');
Observação: o evento de visualização da Página é incluído como parte do código base do pixel. A visualização da página informa quando uma pessoa acessa uma página da web com o código base do pixel instalado.

Exemplo de um evento padrão
Veja um exemplo de como é o código do site com os eventos padrão instalados:

Diagram showing the implementation of a Meta Pixel standard event in website code.
O código original do site: cole o código do Pixel da Meta entre as tags <head> e </head> da sua página da web. Pode ser que já exista outro código entre as tags "head". Portanto, basta inserir o código do pixel abaixo delas e acima de </head>.
Seu código base do Pixel da Meta: o código do Pixel da Meta terá a mesma aparência do diagrama acima, exceto pela ID do pixel, que será diferente de 1234567890.
Seu código do evento padrão: no código do Pixel da Meta, acima da tag </script>, cole o código do evento padrão correto referente à sua página, como o código de Adicionar ao carrinho. Você precisará fazer isso em todas as páginas que deseja rastrear.
O importante é que cada página do site tenha todo o conteúdo incluído na seção 2 (código de base). No entanto, páginas diferentes terão trechos de código diferentes na seção 3 (código do evento padrão).

Saiba como instalar o Pixel da Meta.