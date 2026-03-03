import { API_SERVER } from './config.js';
function updateLineWidth() {
  const titleHeroText = document.querySelector('.title-hero-text');
  const lineHero = document.getElementById('pics-line');

  if (!titleHeroText || !lineHero) return;

  const textHeroWidth = titleHeroText.offsetWidth;
  lineHero.style.width = textHeroWidth + 'px';
}
window.addEventListener('load', updateLineWidth);
window.addEventListener('resize', updateLineWidth);

console.log(111)
let getCryptoPrice = async () => {
    try {
        let res = await fetch(`${API_SERVER}/crypto/crypto-coins`);
        let { cryptoCoins } = await res.json();
        console.log(cryptoCoins)
        const container = document.getElementById('crypto-container');
        container.innerHTML = '';
        const track = document.createElement('div');
        track.className = 'ticker-track';
        cryptoCoins.forEach(coin => {
            const isPositive = parseFloat(coin.change) >= 0;
            const trendClass = isPositive ? 'up' : 'down';
            
            const coinElement = document.createElement('div');
            coinElement.className = 'crypto-item';
            coinElement.innerHTML = `
                <img src="./assets/crypto-coin-pics/${coin.symbol.toLowerCase()}.webp" alt="${coin.name}" class="coin-icon" onerror="this.style.display='none'">
                <div class="coin-details">
                    <div class="name-row">
                        <span class="coin-name">${coin.name}</span>
                        <span class="coin-symbol-badge">${coin.symbol}</span>
                    </div>
                </div>
                <div class="price-details">
                    <span class="price">$${parseFloat(coin.priceUsd).toLocaleString()}</span>
                    <span class="change ${trendClass}">${isPositive ? '+' : ''}${coin.change}%</span>
                </div>
            `;
            track.appendChild(coinElement);
        });
        container.appendChild(track);
        const clone = track.cloneNode(true);
        container.appendChild(clone);
        const duration = track.offsetWidth / 20; // 50px в секунду
        container.style.setProperty('--speed', `${duration}s`);
    } catch (error) {
        console.error("Ошибка при загрузке данных:", error);
    }
}

getCryptoPrice();



