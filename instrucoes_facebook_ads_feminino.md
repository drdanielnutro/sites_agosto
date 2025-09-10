
	
Daniel De Andrade Araujo enviou a você instruções para instalação do pixel do Facebook em seu site. Sua organização está usando o pixel do Facebook para rastrear a atividade do site e veicular anúncios baseados nessa atividade.

Você deve instalar dois tipos de trechos de código em seu site. Isso inclui o código de base do pixel em cada página do seu site e o código do evento em páginas específicas.

1
Identificação do pixel do Facebook
A identificação do pixel é um número único atribuído ao seu pixel do Facebook. Você pode usar esse número no seu código base do pixel.

Identificação do pixel: 1447623939683492
2
Instalar código base do pixel
O código base do pixel acompanha a atividade no site, fornecendo uma linha de base para medir eventos específicos. Copie o código base abaixo e cole entre as tags de cabeçalho em cada página do seu site:

<!-- Facebook Pixel Code -->
<script>
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window,document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1447623939683492'); 
fbq('track', 'PageView');
</script>
<noscript>
<img height="1" width="1" 
src="https://www.facebook.com/tr?id=1447623939683492&ev=PageView
&noscript=1"/>
</noscript>
<!-- End Facebook Pixel Code -->
Você também pode ativar a correspondência de dados para que a informação do seu pixel seja usada para combinar as ações do site com as pessoas do Facebook. Isso ajuda a aumentar a efetividade dos relatórios de conversão, direcionamento e otimização de anúncio. Saiba mais.

3
Instalar código de evento
O código de evento permite que a sua organização rastreie ações específicas que acontecem e as aproveite na publicidade. Você deve instalar o código de evento em páginas específicas de seu site onde ocorrerão as ações.

Você pode usar os nove eventos padrão que o Facebook predefine para rastrear e otimizar anúncios para conversões. Para medir e otimizar para ações mais granulares, você pode adicionar parâmetros a seus eventos usando opções de instalação recomendadas ou avançadas para suas tags de evento. Você também pode criar eventos personalizados para ações importantes para seu negócio que você define. Existem três configurações de implementação: básica, recomendada e avançada.

Obter código de evento para conversões
4
Verificar status de pixel
Acesse o Gerenciador de Anúncios do Facebook e selecione Pixels no menu superior. Se o status for Ativo, seu pixel foi instalado corretamente. Pode levar até 20 minutos para que o status do seu pixel seja alterado após a instalação.

Se o status de seu pixel é Nenhuma atividade ainda, seu pixel não está funcionando. Baixe o Auxiliar de Pixel para saber mais informações ou obtenha orientação sobre como instalar seu pixel.