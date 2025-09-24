# Mapa de Crimes - Relatório de Ocorrências

## Descrição do Projeto

Este projeto consiste em uma aplicação web interativa que exibe um mapa de ocorrências criminais baseado em dados de boletins de ocorrência. A aplicação permite visualizar a distribuição geográfica das ocorrências, com informações detalhadas sobre cada caso ao passar o mouse sobre os pontos no mapa.

## Funcionalidades

- **Mapa Interativo**: Visualização geográfica das ocorrências criminais
- **Marcadores Coloridos**: Diferenciação visual por tipo de crime (roubo, furto)
- **Tooltips Informativos**: Detalhes completos de cada ocorrência ao passar o mouse
- **Estatísticas**: Resumo do total de ocorrências, tipos de crime e municípios
- **Design Responsivo**: Interface adaptável a diferentes tamanhos de tela

## Estrutura do Projeto

```
crime-map-web/
├── index.html          # Estrutura HTML da página
├── style.css           # Estilos CSS da aplicação
├── script.js           # Lógica JavaScript para o mapa interativo
├── debug.js            # Script auxiliar para depuração
├── crime_data.json     # Dados das ocorrências criminais
└── README.md           # Esta documentação
```

## Tecnologias Utilizadas

- **HTML5**: Estrutura da página
- **CSS3**: Estilização e layout responsivo
- **JavaScript**: Lógica de interação e manipulação de dados
- **Leaflet.js**: Biblioteca para criação do mapa interativo
- **OpenStreetMap**: Fornecimento dos tiles do mapa

## Dados

Os dados utilizados nesta aplicação são provenientes de um arquivo Excel contendo registros de boletins de ocorrência. O arquivo original foi processado para extrair as informações relevantes e convertido para o formato JSON para uso na aplicação web.

### Estrutura dos Dados

Cada registro no arquivo JSON contém as seguintes informações:

- **Nº B.O.**: Número do boletim de ocorrência
- **DATA**: Data da ocorrência
- **H-MIN**: Horário da ocorrência
- **NATUREZA**: Tipo de crime (ROUBO, FURTO)
- **CONDUTA**: Descrição da conduta criminal
- **HISTÓRICO**: Detalhamento da ocorrência
- **LOGRADOURO**: Endereço da ocorrência
- **BAIRRO**: Bairro onde ocorreu o crime
- **MUNICÍPIO**: Município da ocorrência
- **TIPO VEÍCULO**: Tipo do veículo envolvido
- **MARCA VEÍCULO**: Marca do veículo envolvido
- **LATITUDE**: Coordenada geográfica (latitude)
- **LONGITUDE**: Coordenada geográfica (longitude)

## Como Usar

1. Abra o arquivo `index.html` em um navegador web
2. O mapa será carregado automaticamente com os pontos de ocorrências
3. Navegue pelo mapa usando os controles de zoom ou o mouse
4. Passe o mouse sobre os pontos para ver detalhes de cada ocorrência
5. Observe as estatísticas na parte inferior da página

## Personalização

### Alterando a Aparência dos Marcadores

Os marcadores são personalizados no arquivo `script.js` através da função `createCustomIcon()`. Você pode modificar as cores, tamanhos e estilos dos marcadores editando esta função.

```javascript
function createCustomIcon(crimeType) {
    const colors = {
        'FURTO': '#e74c3c',
        'ROUBO': '#c0392b',
        'LESÃO CORPORAL': '#f39c12',
        'DANO': '#3498db',
        'AMEAÇA': '#9b59b6',
        'default': '#e74c3c'
    };
    
    const color = colors[crimeType] || colors['default'];
    
    return L.divIcon({
        className: 'crime-marker',
        html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white; box-shadow: 0 3px 10px rgba(0,0,0,0.3);"></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
    });
}
```

### Modificando o Conteúdo dos Tooltips

O conteúdo dos tooltips é definido na função `formatTooltip()`. Você pode personalizar as informações exibidas editando esta função.

```javascript
function formatTooltip(crime) {
    return `
        <div style="line-height: 1.5;">
            <strong>B.O. ${crime['Nº B.O.'] || 'N/A'}</strong><br>
            <strong>Data:</strong> ${crime['DATA'] || 'N/A'}<br>
            <strong>Horário:</strong> ${crime['H-MIN'] || 'N/A'}<br>
            <strong>Natureza:</strong> ${crime['NATUREZA'] || 'N/A'}<br>
            <strong>Conduta:</strong> ${crime['CONDUTA'] || 'N/A'}<br>
            <strong>Local:</strong> ${crime['LOGRADOURO'] || 'N/A'}<br>
            <strong>Bairro:</strong> ${crime['BAIRRO'] || 'N/A'}<br>
            <strong>Município:</strong> ${crime['MUNICÍPIO'] || 'N/A'}<br>
            ${crime['TIPO VEÍCULO'] ? `<strong>Veículo:</strong> ${crime['TIPO VEÍCULO']} ${crime['MARCA VEÍCULO']}<br>` : ''}
            ${crime['HISTÓRICO'] ? `<strong>Histórico:</strong> ${crime['HISTÓRICO'].substring(0, 100)}${crime['HISTÓRICO'].length > 100 ? '...' : ''}` : ''}
        </div>
    `;
}
```

## Limitações e Melhorias Futuras

- **Filtros**: Implementar filtros por tipo de crime, data ou bairro
- **Agrupamento**: Adicionar agrupamento de marcadores para melhor visualização em áreas densas
- **Análise Temporal**: Incluir gráficos de evolução temporal das ocorrências
- **Heatmap**: Implementar visualização de mapa de calor para identificar áreas de maior incidência
- **Exportação**: Permitir exportação dos dados filtrados em diferentes formatos

## Créditos

- Dados: Boletins de ocorrência fornecidos
- Mapa: OpenStreetMap e Leaflet.js
- Desenvolvimento: [Seu Nome/Equipe]

## Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.
