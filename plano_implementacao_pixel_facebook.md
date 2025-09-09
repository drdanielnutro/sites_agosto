# 📋 Plano Detalhado de Implementação - Pixel do Facebook
## Site Feminino - Dr. Daniel Araújo

---

## 📊 Resumo Executivo

### Objetivo
Implementar o Pixel do Facebook no site feminino do Dr. Daniel Araújo para rastreamento de conversões de anúncios do Instagram/Facebook.

### Dados do Pixel
- **ID do Pixel**: 1447623939683492
- **Eventos a Implementar**: PageView (automático) e Lead (cliques no WhatsApp)
- **Arquivo a Modificar**: `/site_feminino_novo/index.html`

---

## 🔧 Modificações Detalhadas

### 1️⃣ ADIÇÃO DO CÓDIGO BASE DO PIXEL

#### 📍 Localização
Adicionar logo após o fechamento do script do Google Ads (linha 27)

#### ❌ CÓDIGO ATUAL (linhas 27-28):
```html
    </script>
    <meta charset="UTF-8">
```

#### ✅ CÓDIGO NOVO (inserir entre as linhas 27 e 28):
```html
    </script>
    
    <!-- Meta Pixel Code -->
    <script>
    !function(f,b,e,v,n,t,s)
    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '1447623939683492');
    fbq('track', 'PageView');
    </script>
    <noscript><img height="1" width="1" style="display:none"
    src="https://www.facebook.com/tr?id=1447623939683492&ev=PageView&noscript=1"
    /></noscript>
    <!-- End Meta Pixel Code -->
    
    <meta charset="UTF-8">
```

#### 📝 JUSTIFICATIVA:
- Posicionado após o Google Ads para manter organização
- Antes das meta tags para garantir carregamento prioritário
- Inclui tag `<noscript>` para usuários sem JavaScript
- Rastreia automaticamente o evento PageView

---

### 2️⃣ CRIAÇÃO DA FUNÇÃO DE RASTREAMENTO COMBINADA

#### 📍 Localização
Adicionar após a função `gtag_report_conversion` (linha 26)

#### ❌ CÓDIGO ATUAL (linhas 26-27):
```html
        }
    </script>
```

#### ✅ CÓDIGO NOVO (inserir entre as linhas 26 e 27):
```html
        }
        
        // Função combinada para rastrear conversões no Google Ads e Facebook
        function rastrearConversaoWhatsApp(url) {
            // Rastrear no Facebook Pixel
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: 'WhatsApp - Agendamento de Consulta',
                    content_category: 'Consulta Médica',
                    value: 0.00,
                    currency: 'BRL'
                });
            }
            
            // Manter rastreamento do Google Ads
            return gtag_report_conversion(url);
        }
    </script>
```

#### 📝 JUSTIFICATIVA:
- Mantém compatibilidade com Google Ads existente
- Adiciona rastreamento do Facebook sem quebrar funcionalidade
- Verificação de segurança para evitar erros se o Pixel não carregar
- Adiciona metadados úteis para otimização de campanhas

---

### 3️⃣ ATUALIZAÇÃO DOS BOTÕES DE WHATSAPP

Existem **7 botões de WhatsApp** que precisam ser atualizados:

#### 🔄 BOTÃO 1 - Menu de Navegação (linha 430)

**❌ ATUAL:**
```html
<li><a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-nav">Agendar Consulta</a></li>
```

**✅ NOVO:**
```html
<li><a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-nav">Agendar Consulta</a></li>
```

---

#### 🔄 BOTÃO 2 - Hero Section (linha 442)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">AGENDAR CONSULTA</a>
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">AGENDAR CONSULTA</a>
```

---

#### 🔄 BOTÃO 3 - Após Problemas (linha 556)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">Agendar Consulta</a>
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">Agendar Consulta</a>
```

---

#### 🔄 BOTÃO 4 - Seção de Contato Principal (linha 680-681)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-whatsapp">
    <i class="fab fa-whatsapp"></i> 37 98406-0914
</a>
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-whatsapp">
    <i class="fab fa-whatsapp"></i> 37 98406-0914
</a>
```

---

#### 🔄 BOTÃO 5 - CTA Final (linha 837-838)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-whatsapp" style="padding: 1rem 1.5rem; font-size: 1rem; max-width: 250px;">
    <i class="fab fa-whatsapp"></i> Agendar Consulta
</a>
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-whatsapp" style="padding: 1rem 1.5rem; font-size: 1rem; max-width: 250px;">
    <i class="fab fa-whatsapp"></i> Agendar Consulta
</a>
```

---

#### 🔄 BOTÕES 6 e 7 - Verificação Adicional

**Nota**: Pode haver outros 2 botões em seções que não aparecem na busca inicial. Fazer uma busca completa por `gtag_report_conversion` e substituir todas as ocorrências.

#### 📝 JUSTIFICATIVA PARA TODOS OS BOTÕES:
- Mantém toda a funcionalidade existente
- Adiciona rastreamento do Facebook sem quebrar Google Ads
- Usa a mesma estrutura de onclick para consistência
- Preserva todos os estilos e classes CSS

---

## 🧪 Testes Pós-Implementação

### 1. Instalação da Extensão
- Instalar [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc) no Chrome

### 2. Verificações Necessárias
- [ ] Pixel detectado na página (deve mostrar ID: 1447623939683492)
- [ ] Evento PageView disparando ao carregar a página
- [ ] Evento Lead disparando ao clicar em qualquer botão WhatsApp
- [ ] Google Ads ainda funcionando (verificar no console)
- [ ] Nenhum erro JavaScript no console

### 3. Validação no Facebook
1. Acessar [Gerenciador de Eventos do Facebook](https://business.facebook.com/events_manager)
2. Selecionar o pixel 1447623939683492
3. Verificar aba "Visão geral" para eventos recebidos
4. Usar "Testar eventos" para validação em tempo real

---

## ⚠️ Considerações Importantes

### Privacidade e LGPD
- O site não coleta dados pessoais via formulário
- O Pixel coleta apenas dados comportamentais anônimos
- Considerar adicionar aviso de cookies/política de privacidade no futuro

### Performance
- O Pixel adiciona ~30KB ao carregamento
- Carregamento assíncrono não bloqueia renderização
- Impacto mínimo na performance geral

### Manutenção
- Verificar funcionamento mensalmente
- Atualizar eventos se houver mudanças no site
- Monitorar taxa de conversão no Facebook Ads Manager

---

## 📈 Próximos Passos (Opcionais)

### Fase 2 - Otimizações Futuras
1. **Correspondência Avançada**: Adicionar hashing de email/telefone se houver formulário
2. **Eventos Adicionais**: 
   - ViewContent para seções específicas
   - TimeOnPage para engajamento
3. **Conversão de Valor**: Adicionar valor monetário estimado aos leads
4. **Custom Conversions**: Criar conversões personalizadas no Facebook

### Fase 3 - Expansão
1. Implementar no site masculino
2. Criar eventos diferentes para cada variante
3. A/B testing com diferentes eventos

---

## 🚀 Checklist de Implementação

- [ ] Backup do arquivo `index.html` atual
- [ ] Adicionar código base do Pixel
- [ ] Adicionar função `rastrearConversaoWhatsApp`
- [ ] Atualizar todos os 7 botões de WhatsApp
- [ ] Testar com Facebook Pixel Helper
- [ ] Verificar no Gerenciador de Eventos
- [ ] Confirmar que Google Ads continua funcionando
- [ ] Documentar data de implementação

---

## 📞 Suporte

### Recursos Úteis
- [Documentação Oficial do Pixel](https://developers.facebook.com/docs/meta-pixel)
- [Guia de Solução de Problemas](https://www.facebook.com/business/help/953481824733144)
- [Facebook Pixel Helper](https://developers.facebook.com/docs/meta-pixel/support/pixel-helper)

### Contato Meta Business
- Suporte via Business Manager
- Chat disponível em horário comercial

---

**Data de Criação**: 09/09/2025  
**Versão**: 1.0  
**Autor**: Claude (Assistente IA)