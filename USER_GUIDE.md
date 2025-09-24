# Guia do Usuário - Mapa de Crimes

## Introdução

Bem-vindo ao Mapa de Crimes! Esta aplicação web interativa permite visualizar a distribuição geográfica de ocorrências criminais em uma região específica. Este guia irá ajudá-lo a navegar e utilizar todas as funcionalidades disponíveis na aplicação.

## Iniciando

Para acessar a aplicação, abra o arquivo `index.html` em qualquer navegador web moderno. A página será carregada automaticamente e exibirá o mapa com os pontos de ocorrências criminais.

## Interface do Usuário

A interface da aplicação é composta por três seções principais:

1. **Cabeçalho**: Contém o título da aplicação e uma breve descrição.
2. **Mapa Interativo**: Exibe os pontos de ocorrências criminais em um mapa geográfico.
3. **Painel de Estatísticas**: Mostra informações resumidas sobre as ocorrências.

![Interface do Usuário](interface_screenshot.png)

## Navegando pelo Mapa

### Controles Básicos

- **Zoom**: Use os botões `+` e `-` no canto superior direito do mapa ou a roda do mouse para aumentar ou diminuir o zoom.
- **Arrastar**: Clique e arraste o mapa para navegar para diferentes áreas.
- **Escala**: Uma escala é exibida no canto inferior esquerdo do mapa para referência de distância.

### Interagindo com os Marcadores

Cada ponto no mapa representa uma ocorrência criminal. Os marcadores são coloridos de acordo com o tipo de crime:

- **Vermelho**: Roubos (crimes com uso de violência ou grave ameaça)
- **Azul**: Furtos (crimes sem uso de violência)

Para ver detalhes sobre uma ocorrência específica:

1. Passe o mouse sobre qualquer marcador no mapa.
2. Um tooltip será exibido com informações detalhadas sobre a ocorrência.
3. O tooltip contém:
   - Número do B.O.
   - Data e horário
   - Natureza do crime
   - Conduta
   - Local e bairro
   - Município
   - Informações sobre o veículo (quando aplicável)
   - Resumo do histórico da ocorrência

## Entendendo as Estatísticas

Na parte inferior da página, você encontrará um painel com três estatísticas principais:

1. **Total de Ocorrências**: O número total de ocorrências criminais registradas no mapa.
2. **Tipos de Crime**: O número de diferentes tipos de crime presentes nos dados (por exemplo, furto, roubo).
3. **Municípios**: O número de municípios onde as ocorrências foram registradas.

## Dicas de Uso

### Identificando Padrões

- **Concentração Geográfica**: Observe áreas com maior densidade de marcadores para identificar regiões com maior incidência de crimes.
- **Distribuição por Tipo**: Compare a distribuição de marcadores vermelhos (roubos) e azuis (furtos) para entender o perfil criminal de cada região.
- **Detalhes das Ocorrências**: Analise os detalhes nos tooltips para identificar padrões em horários, tipos de veículos ou modus operandi.

### Navegação Eficiente

- **Zoom Estratégico**: Ajuste o nível de zoom para obter uma visão geral ou detalhada conforme necessário.
- **Foco em Áreas**: Dê zoom em áreas específicas para analisar clusters de ocorrências.
- **Comparação de Regiões**: Navegue entre diferentes regiões para comparar os padrões criminais.

## Perguntas Frequentes

### O mapa não está carregando os marcadores. O que fazer?

Verifique se o arquivo `crime_data.json` está presente no mesmo diretório que o arquivo `index.html`. Se o problema persistir, tente limpar o cache do navegador e recarregar a página.

### Como posso filtrar os dados por tipo de crime ou data?

A versão atual não possui filtros implementados. Esta funcionalidade está planejada para versões futuras da aplicação.

### É possível exportar os dados visualizados?

Atualmente, a aplicação não oferece funcionalidade de exportação. Você pode acessar os dados brutos no arquivo `crime_data.json`.

### O mapa está lento. Como melhorar o desempenho?

Se você estiver experimentando lentidão, tente:
- Reduzir o zoom para visualizar menos marcadores simultaneamente
- Utilizar um navegador mais recente
- Fechar outras abas e aplicações que possam estar consumindo recursos do sistema

## Requisitos Técnicos

Para uma experiência ideal, recomendamos:

- Navegador web atualizado (Chrome, Firefox, Edge ou Safari em suas versões mais recentes)
- Conexão à internet para carregamento dos tiles do mapa (OpenStreetMap)
- Resolução de tela mínima de 1024x768 pixels

## Suporte

Para suporte técnico ou dúvidas sobre a aplicação, entre em contato através do e-mail: [suporte@exemplo.com](mailto:suporte@exemplo.com)

## Próximas Atualizações

Estamos trabalhando para implementar novas funcionalidades, incluindo:

- Filtros por tipo de crime, data e bairro
- Agrupamento de marcadores em áreas densas
- Visualização de mapa de calor
- Gráficos estatísticos
- Exportação de dados

Fique atento às próximas atualizações!
