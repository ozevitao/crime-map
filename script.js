// Inicializar o mapa
const map = L.map('map').setView([-23.5981, -46.4505], 12);

// Adicionar camada de tiles do OpenStreetMap
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors'
}).addTo(map);

// Variáveis para estatísticas
let totalCrimes = 0;
let crimeTypes = new Set();
let municipalities = new Set();
let markers = []; // Array para armazenar todos os marcadores

// Função para criar ícone personalizado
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

// Função para formatar tooltip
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
        
        if (!data || data.length === 0) {
            console.error('Nenhum dado encontrado no arquivo JSON');
            return;
        }
        
        // Processar cada crime
        data.forEach(crime => {
            if (crime.LATITUDE && crime.LONGITUDE) {
                // Verificar se as coordenadas são válidas
                const lat = parseFloat(crime.LATITUDE);
                const lng = parseFloat(crime.LONGITUDE);
                
                if (isNaN(lat) || isNaN(lng)) {
                    console.error('Coordenadas inválidas:', crime);
                    return;
                }
                
                totalCrimes++;
                
                // Adicionar aos conjuntos para estatísticas
                if (crime.NATUREZA) crimeTypes.add(crime.NATUREZA);
                if (crime.MUNICÍPIO) municipalities.add(crime.MUNICÍPIO);
                
                // Criar marcador
                const marker = L.marker([lat, lng], {
                    icon: createCustomIcon(crime.NATUREZA)
                }).addTo(map);
                
                // Adicionar ao array de marcadores
                markers.push(marker);
                
                // Adicionar tooltip que aparece ao passar o mouse
                marker.bindTooltip(formatTooltip(crime), {
                    permanent: false,
                    direction: 'top',
                    offset: [0, -10],
                    className: 'custom-tooltip'
                });
                
                // Adicionar evento de hover para melhor interação
                marker.on('mouseover', function(e) {
                    this.openTooltip();
                });
                
                marker.on('mouseout', function(e) {
                    this.closeTooltip();
                });
            }
        });
        
        // Atualizar estatísticas
        document.getElementById('total-crimes').textContent = totalCrimes;
        document.getElementById('crime-types').textContent = crimeTypes.size;
        document.getElementById('municipalities').textContent = municipalities.size;
        
        // Ajustar o zoom do mapa para mostrar todos os pontos
        if (markers.length > 0) {
            const group = L.featureGroup(markers);
            map.fitBounds(group.getBounds().pad(0.1));
            console.log('Zoom ajustado para mostrar todos os marcadores');
        } else {
            console.error('Nenhum marcador foi adicionado ao mapa');
        }
        
        console.log('Mapa carregado com', totalCrimes, 'crimes');
    })
    .catch(error => {
        console.error('Erro ao carregar dados:', error);
        alert('Erro ao carregar os dados do mapa. Verifique o console para mais detalhes.');
    });

// Adicionar controles de zoom personalizados
map.zoomControl.setPosition('topright');

// Adicionar escala
L.control.scale({
    position: 'bottomleft',
    metric: true,
    imperial: false
}).addTo(map);
