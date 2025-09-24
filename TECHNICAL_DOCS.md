# Documentação Técnica - Mapa de Crimes

## Visão Geral da Arquitetura

A aplicação segue uma arquitetura frontend simples baseada em HTML, CSS e JavaScript, utilizando a biblioteca Leaflet.js para a visualização do mapa. Os dados são carregados a partir de um arquivo JSON estático que contém as informações das ocorrências criminais.

```
[Cliente Web] <-- HTML/CSS/JS --> [Leaflet.js] <-- JSON --> [Dados de Ocorrências]
```

## Processamento de Dados

### Fluxo de Processamento

1. Os dados originais são fornecidos em formato Excel (.xlsx)
2. Um script Python processa o arquivo Excel e extrai as informações relevantes
3. Os dados são filtrados para remover entradas sem coordenadas geográficas
4. Os dados são convertidos para o formato JSON
5. O arquivo JSON é carregado pela aplicação web via JavaScript

### Script de Processamento (Python)

```python
import pandas as pd
import json

# Carregar dados
df = pd.read_excel('/caminho/para/RELATÓRIO.xlsx')

# Selecionar colunas relevantes
df_filtered = df[['Nº B.O.', 'DATA', 'H-MIN', 'NATUREZA', 'CONDUTA', 'HISTÓRICO', 
                 'LOGRADOURO', 'BAIRRO', 'MUNICÍPIO', 'TIPO VEÍCULO', 
                 'MARCA VEÍCULO', 'LATITUDE', 'LONGITUDE']].copy()

# Remover linhas com LATITUDE ou LONGITUDE nulas
df_filtered.dropna(subset=['LATITUDE', 'LONGITUDE'], inplace=True)

# Adicionar filtro para 'Nº B.O.' não nulo para contar apenas as ocorrências principais
df_filtered = df_filtered[df_filtered['Nº B.O.'].notna()]

# Converter LATITUDE e LONGITUDE para float, substituindo vírgulas por pontos
df_filtered['LATITUDE'] = df_filtered['LATITUDE'].astype(str).str.replace(',', '.').astype(float)
df_filtered['LONGITUDE'] = df_filtered['LONGITUDE'].astype(str).str.replace(',', '.').astype(float)

# Preencher valores NaN em outras colunas com string vazia
df_filtered = df_filtered.fillna('')

# Converter para formato JSON
data_json = df_filtered.to_dict(orient='records')

# Salvar o JSON em um arquivo
with open('crime_data.json', 'w', encoding='utf-8') as f:
    json.dump(data_json, f, ensure_ascii=False, indent=4)
```

## Componentes Frontend

### 1. HTML (index.html)

O arquivo HTML define a estrutura básica da página, incluindo:
- Container principal
- Cabeçalho com título e descrição
- Container do mapa
- Seção de estatísticas

### 2. CSS (style.css)

O CSS fornece estilos para:
- Layout responsivo
- Esquema de cores com gradiente
- Estilização do mapa e marcadores
- Cards de estatísticas com efeitos hover
- Tooltips personalizados

### 3. JavaScript (script.js)

O JavaScript implementa a lógica principal:
- Inicialização do mapa Leaflet
- Carregamento dos dados JSON
- Criação de marcadores personalizados
- Formatação de tooltips
- Cálculo de estatísticas
- Manipulação de eventos de interação

## Detalhes de Implementação

### Inicialização do Mapa

```javascript
// Inicializar o mapa
const map = L.map('map').setView([-23.5981, -46.4505], 12);

// Adicionar camada de tiles do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);
```

### Carregamento de Dados

```javascript
// Carregar dados do JSON
fetch('crime_data.json')
    .then(response => {
        if (!response.ok) {
            throw new Error(`Erro HTTP! Status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Dados carregados:', data.length, 'registros');
        
        // Processar cada crime...
    })
    .catch(error => {
        console.error('Erro ao carregar dados:', error);
    });
```

### Criação de Marcadores

```javascript
// Criar marcador
const marker = L.marker([lat, lng], {
    icon: createCustomIcon(crime.NATUREZA)
}).addTo(map);

// Adicionar tooltip
marker.bindTooltip(formatTooltip(crime), {
    permanent: false,
    direction: 'top',
    offset: [0, -10],
    className: 'custom-tooltip'
});
```

### Cálculo de Estatísticas

```javascript
// Atualizar estatísticas
document.getElementById('total-crimes').textContent = totalCrimes;
document.getElementById('crime-types').textContent = crimeTypes.size;
document.getElementById('municipalities').textContent = municipalities.size;
```

## Otimizações Implementadas

1. **Marcadores Personalizados**: Uso de `L.divIcon` para criar marcadores leves e personalizáveis
2. **Tooltips sob Demanda**: Os tooltips são exibidos apenas quando o usuário passa o mouse sobre os marcadores
3. **Tratamento de Erros**: Verificações para garantir que os dados são carregados corretamente
4. **Manipulação de Dados Ausentes**: Valores ausentes são substituídos por 'N/A' ou strings vazias
5. **Limitação de Texto**: O histórico é truncado para evitar tooltips muito grandes

## Considerações de Desempenho

- **Tamanho dos Dados**: O arquivo JSON atual é relativamente pequeno (68 registros), mas a solução pode ser escalada
- **Renderização de Marcadores**: Para grandes volumes de dados, considerar implementar clustering de marcadores
- **Carregamento Assíncrono**: Os dados são carregados assincronamente para não bloquear a interface
- **Manipulação do DOM**: Minimizada para evitar reflows e repaints desnecessários

## Compatibilidade de Navegadores

A aplicação foi testada e é compatível com:
- Google Chrome (versão 90+)
- Mozilla Firefox (versão 88+)
- Microsoft Edge (versão 90+)
- Safari (versão 14+)

## Dependências Externas

- **Leaflet.js**: v1.9.4 - Biblioteca para criação de mapas interativos
- **OpenStreetMap**: Fornecedor dos tiles do mapa

## Segurança

- **Validação de Dados**: Os dados são validados antes de serem utilizados
- **Sanitização de HTML**: O conteúdo dos tooltips é construído de forma segura para evitar XSS
- **Tratamento de Erros**: Erros são capturados e tratados adequadamente

## Testes

Para testar a aplicação:
1. Abra o arquivo `index.html` em um servidor web local
2. Verifique se o mapa é carregado corretamente
3. Confirme que os marcadores aparecem nas posições corretas
4. Teste a interação de hover sobre os marcadores
5. Verifique se as estatísticas são exibidas corretamente

## Problemas Conhecidos e Soluções

1. **Problema**: Marcadores não aparecem no mapa
   **Solução**: Verificar se as coordenadas estão no formato correto (float) e se o arquivo JSON está sendo carregado corretamente

2. **Problema**: Tooltips não exibem todas as informações
   **Solução**: Ajustar a função `formatTooltip()` para incluir os campos desejados

3. **Problema**: Mapa não centraliza corretamente
   **Solução**: Usar `map.fitBounds()` com o grupo de marcadores para ajustar o zoom automaticamente

## Extensibilidade

O código foi estruturado para facilitar extensões futuras:

1. **Novos Tipos de Crime**: Adicionar novas cores ao objeto `colors` na função `createCustomIcon()`
2. **Filtros**: Implementar funções de filtragem baseadas nos atributos dos crimes
3. **Visualizações Adicionais**: Adicionar novas visualizações como gráficos ou tabelas
4. **Integração com Backend**: Modificar a função de carregamento para buscar dados de uma API
