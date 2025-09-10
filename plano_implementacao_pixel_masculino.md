# 📋 Plano Detalhado de Implementação - Pixel do Facebook
## Site Masculino - Dr. Daniel Araújo
### Versão 1.0 - Data: 10/09/2025

---

## 📊 Resumo Executivo

### Contexto
O site masculino já possui rastreamento do Google Ads configurado. Precisamos adicionar o Pixel do Facebook mantendo toda funcionalidade existente e garantindo diferenciação adequada entre os sites masculino e feminino.

### Objetivo Principal
Implementar o Pixel do Facebook (ID: 1447623939683492) no site masculino para rastreamento de conversões de anúncios do Instagram/Facebook, mantendo compatibilidade com Google Ads existente.

### Dados Técnicos
- **ID do Pixel**: 1447623939683492 (mesmo do site feminino)
- **Arquivo a Modificar**: `/masculino/index.html`
- **Total de Botões a Atualizar**: 5 botões de WhatsApp
- **Eventos a Implementar**: PageView (automático) e Lead (cliques no WhatsApp)
- **ID de Conversão Google Ads Masculino**: AW-724909583/iJtnCOTph78DEI_81NkC

---

## 🎯 Diferenças em Relação ao Site Feminino

### Metadados Específicos do Masculino
```javascript
// Site Feminino usa:
content_name: 'WhatsApp - Agendamento de Consulta',
content_category: 'Consulta Médica',

// Site Masculino usará:
content_name: 'WhatsApp - Consulta Masculina',
content_category: 'Nutrologia Masculina',
```

### ID de Conversão Google Ads
- **Feminino**: AW-724909583/mtstCKG-1YkZEI_81NkC
- **Masculino**: AW-724909583/iJtnCOTph78DEI_81NkC (já configurado)

---

## 🔧 ALTERAÇÃO 1: Adicionar Código Base do Pixel

### 📍 Localização Exata
**Inserir entre as linhas 29 e 30** (logo após o fechamento do script do Google Ads)

### ❌ CÓDIGO ATUAL (linhas 28-30):
```html
        }
    </script>
    <meta charset="UTF-8">
```

### ✅ CÓDIGO NOVO (adicionar entre as linhas):
```html
        }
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

### 📝 Justificativa
- Usa o MESMO ID do pixel (1447623939683492) para manter unidade da conta
- Posicionado após Google Ads para organização lógica
- Inclui fallback noscript para usuários sem JavaScript
- Rastreia PageView automaticamente ao carregar

---

## 🔧 ALTERAÇÃO 2: Adicionar Função de Rastreamento Combinada

### 📍 Localização Exata
**Inserir entre as linhas 28 e 29** (após a função gtag_report_conversion)

### ❌ CÓDIGO ATUAL (linhas 27-29):
```html
            return false;
        }
    </script>
```

### ✅ CÓDIGO NOVO (adicionar entre as linhas):
```html
            return false;
        }
        
        // Função combinada para rastrear conversões no Google Ads e Facebook
        function rastrearConversaoWhatsApp(url) {
            // Rastrear no Facebook Pixel - ESPECÍFICO MASCULINO
            if (typeof fbq !== 'undefined') {
                fbq('track', 'Lead', {
                    content_name: 'WhatsApp - Consulta Masculina',
                    content_category: 'Nutrologia Masculina',
                    value: 0.00,
                    currency: 'BRL',
                    content_type: 'masculino',  // Identificador adicional
                    page_location: window.location.pathname  // Captura /masculino/
                });
            }
            
            // Manter rastreamento do Google Ads com ID masculino
            return gtag_report_conversion(url);
        }
    </script>
```

### 📝 Justificativa
- Mantém compatibilidade total com Google Ads existente
- Adiciona metadados específicos do site masculino
- Inclui `content_type` e `page_location` para garantir diferenciação
- Verificação de segurança previne erros se Pixel não carregar

---

## 🔧 ALTERAÇÃO 3: Atualizar TODOS os Botões de WhatsApp

### Total de Botões: 5 ocorrências confirmadas

### 🔄 BOTÃO 1 - Menu de Navegação (linha 439)

**❌ ATUAL:**
```html
<li><a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-nav">Agendar Consulta</a></li>
```

**✅ NOVO:**
```html
<li><a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-nav">Agendar Consulta</a></li>
```

---

### 🔄 BOTÃO 2 - Hero Section (linha 450)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">Agendar Consulta</a>
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">Agendar Consulta</a>
```

---

### 🔄 BOTÃO 3 - Após Seção de Problemas (linha 539)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">Agendar Consulta</a>
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-hero">Agendar Consulta</a>
```

---

### 🔄 BOTÃO 4 - Seção de Contato Principal (linha 631-632)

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

### 🔄 BOTÃO 5 - CTA Final Grande (linha 746)

**❌ ATUAL:**
```html
<a href="javascript:void(0)" onclick="return gtag_report_conversion('https://wa.me/5537984060914')" target="_blank" class="btn btn-whatsapp-large btn-primary">
```

**✅ NOVO:**
```html
<a href="javascript:void(0)" onclick="return rastrearConversaoWhatsApp('https://wa.me/5537984060914')" target="_blank" class="btn btn-whatsapp-large btn-primary">
```

---

### ⚠️ IMPORTANTE: Busca por Botão Adicional

Executar busca completa por `gtag_report_conversion` para garantir que não há um 6º botão em alguma seção. A contagem indica 6 ocorrências, mas só encontramos 5 botões + 1 definição de função.

```bash
grep -n "gtag_report_conversion" masculino/index.html
```

Se houver um 6º botão, atualizar também para `rastrearConversaoWhatsApp`.

---

## 🧪 Validação e Testes

### 1. Pré-Implementação
- [ ] Fazer backup do arquivo `masculino/index.html`
- [ ] Verificar que o site está funcionando corretamente
- [ ] Confirmar ID do Pixel: 1447623939683492

### 2. Durante Implementação
- [ ] Adicionar código base do Pixel (após linha 29)
- [ ] Adicionar função rastrearConversaoWhatsApp (após linha 28)
- [ ] Atualizar os 5 botões de WhatsApp
- [ ] Verificar se há 6º botão e atualizar se necessário
- [ ] Salvar arquivo

### 3. Pós-Implementação

#### A. Teste Local
1. Abrir `masculino/index.html` no navegador
2. Abrir Console (F12)
3. Verificar ausência de erros JavaScript
4. Clicar em um botão de WhatsApp
5. Verificar no console se não há erros

#### B. Teste com Facebook Pixel Helper
1. Instalar extensão [Facebook Pixel Helper](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)
2. Acessar o site masculino
3. Verificar:
   - [ ] Pixel detectado (ID: 1447623939683492)
   - [ ] Evento PageView disparando
   - [ ] Evento Lead ao clicar nos botões

#### C. Teste no Facebook Events Manager
1. Acessar [Gerenciador de Eventos](https://business.facebook.com/events_manager)
2. Selecionar pixel 1447623939683492
3. Usar "Test Events"
4. Navegar no site e verificar eventos chegando

#### D. Teste de Diferenciação
1. Abrir site feminino em uma aba
2. Abrir site masculino em outra aba
3. Clicar em botões de ambos
4. No Events Manager, verificar parâmetros diferentes:
   - Feminino: `content_category: 'Consulta Médica'`
   - Masculino: `content_category: 'Nutrologia Masculina'`

---

## 📊 Verificação de Diferenciação Entre Sites

### Como o Facebook Diferenciará

1. **URL de Origem**
   - Feminino: `https://nutrologodivinopolis.com.br/feminino/`
   - Masculino: `https://nutrologodivinopolis.com.br/masculino/`

2. **Metadados do Evento**
   ```javascript
   // Feminino
   content_name: 'WhatsApp - Agendamento de Consulta'
   content_category: 'Consulta Médica'
   
   // Masculino
   content_name: 'WhatsApp - Consulta Masculina'
   content_category: 'Nutrologia Masculina'
   content_type: 'masculino'
   ```

3. **Campanhas no Facebook Ads**
   - Criar campanhas separadas apontando para URLs diferentes
   - O Facebook rastreará automaticamente por fbclid

---

## ⚠️ Pontos Críticos de Atenção

### 1. NÃO ALTERAR
- ❌ Não mudar o ID do Pixel (deve ser 1447623939683492)
- ❌ Não remover a função gtag_report_conversion original
- ❌ Não alterar o ID de conversão do Google Ads masculino

### 2. VERIFICAR SEMPRE
- ✅ Que todos os 5-6 botões foram atualizados
- ✅ Que o Google Ads continua funcionando
- ✅ Que não há erros no console

### 3. DIFERENÇAS DO FEMININO
- O site feminino usa ID de conversão Google diferente
- Os metadados do Facebook devem ser específicos do masculino
- A estrutura HTML pode ter pequenas diferenças

---

## 📈 Métricas de Sucesso

### Imediato (1 hora após implementação)
- [ ] Pixel aparece no Facebook Pixel Helper
- [ ] Eventos chegam no Events Manager
- [ ] Sem erros JavaScript no console
- [ ] Google Ads continua rastreando

### Curto Prazo (24 horas)
- [ ] Eventos separados para masculino visíveis
- [ ] Dados de PageView acumulando
- [ ] Leads sendo registrados com metadados corretos

### Médio Prazo (7 dias)
- [ ] Campanhas do Facebook otimizando com dados
- [ ] Relatórios mostrando diferenciação masculino/feminino
- [ ] ROI mensurável das campanhas

---

## 🚀 Checklist Final de Implementação

### Antes de Começar
- [ ] Backup do arquivo original salvo
- [ ] Ambiente de teste preparado
- [ ] Facebook Pixel Helper instalado

### Durante a Implementação
- [ ] Código do Pixel adicionado (linha ~30)
- [ ] Função rastrearConversaoWhatsApp adicionada (linha ~28)
- [ ] Botão 1 atualizado (linha 439)
- [ ] Botão 2 atualizado (linha 450)
- [ ] Botão 3 atualizado (linha 539)
- [ ] Botão 4 atualizado (linha 631)
- [ ] Botão 5 atualizado (linha 746)
- [ ] Verificação do possível 6º botão

### Após a Implementação
- [ ] Teste local executado
- [ ] Pixel Helper mostra pixel ativo
- [ ] Events Manager recebe eventos
- [ ] Google Ads continua funcionando
- [ ] Arquivo commitado no Git
- [ ] Deploy para produção

---

## 📞 Suporte e Troubleshooting

### Problemas Comuns

1. **Pixel não aparece no Helper**
   - Verificar bloqueador de anúncios
   - Confirmar que o código foi salvo
   - Limpar cache do navegador

2. **Eventos não chegam no Facebook**
   - Verificar ID do pixel
   - Confirmar que fbq está definido
   - Testar em modo anônimo

3. **Google Ads parou de funcionar**
   - Verificar que gtag_report_conversion ainda existe
   - Confirmar que return está presente na função

4. **Botão não rastreia**
   - Verificar se foi atualizado para rastrearConversaoWhatsApp
   - Confirmar sintaxe do onclick

### Recursos Úteis
- [Documentação Pixel Facebook](https://developers.facebook.com/docs/meta-pixel)
- [Facebook Events Manager](https://business.facebook.com/events_manager)
- [Pixel Helper Extension](https://chrome.google.com/webstore/detail/facebook-pixel-helper/fdgfkebogiimcoedlicjlajpkdmockpc)

---

## 📝 Notas de Versão

### Versão 1.0 - 10/09/2025
- Plano inicial criado
- Baseado na implementação bem-sucedida do site feminino
- Adaptado para especificidades do site masculino
- Incluindo diferenciação por metadados

---

**Preparado por**: Claude Assistant  
**Revisado por**: [Seu nome]  
**Status**: Pronto para Implementação