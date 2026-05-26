// ═══════════════════════════════════════════
//  DATA
// ═══════════════════════════════════════════
const WHATSAPP = '5511992345678';

const COLORS = {
    'Preto': { hex: '#111111', label: 'Preto' },
    'Branco': { hex: '#F5F5F0', label: 'Branco' },
    'Cinza': { hex: '#888880', label: 'Cinza' },
    'Azul': { hex: '#2563EB', label: 'Azul' },
    'Vermelho': { hex: '#DC2626', label: 'Vermelho' },
    'Verde': { hex: '#16A34A', label: 'Verde' },
    'Bege': { hex: '#D4B896', label: 'Bege' },
    'Vinho': { hex: '#7F1D1D', label: 'Vinho' },
    'Caramelo': { hex: '#92400E', label: 'Caramelo' },
    'Jeans': { hex: '#3B5998', label: 'Jeans' },
    'Khaki': { hex: '#7D7040', label: 'Khaki' },
    'Rosa': { hex: '#EC4899', label: 'Rosa' },
    'Laranja': { hex: '#EA580C', label: 'Laranja' },
    'Dourado': { hex: '#C9A96E', label: 'Dourado' },
    'Marrom': { hex: '#78350F', label: 'Marrom' },
};

const SIZES_CLOTHES = ['P', 'M', 'G', 'GG'];
const SIZES_SHOES = ['37', '38', '39', '40', '41', '42', '43', '44'];

const CATALOG = [
    {
        id: 'cam', section: 'camisetas', label: 'Camisetas', anchor: 'camisetas',
        products: [
            {
                id: 'c1', name: 'Camiseta Essential', price: 149, colors: ['Preto', 'Branco', 'Cinza', 'Azul', 'Vermelho'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1622445275463-afa2ab738c34?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=600&q=80&auto=format&fit=crop',
                    'Vermelho': 'https://images.unsplash.com/photo-1554568218-0f1715e72254?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'c2', name: 'Camiseta Oversized', price: 179, colors: ['Preto', 'Bege', 'Verde', 'Vinho', 'Rosa'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?w=600&q=80&auto=format&fit=crop',
                    'Vinho': 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=600&q=80&auto=format&fit=crop',
                    'Rosa': 'https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'c3', name: 'Camiseta Polo', price: 199, colors: ['Preto', 'Branco', 'Azul', 'Verde', 'Caramelo'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1625910513267-5dce5bfbe3e2?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1559582798-678dfc71ccd8?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80&auto=format&fit=crop',
                    'Caramelo': 'https://images.unsplash.com/photo-1620012253295-c15cc3e65df4?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'c4', name: 'Camiseta Estampada', price: 159, colors: ['Preto', 'Branco', 'Cinza', 'Azul', 'Laranja'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1503341733017-1901578f9f1e?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&q=80&auto=format&fit=crop',
                    'Laranja': 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'c5', name: 'Camiseta Básica Premium', price: 129, colors: ['Preto', 'Branco', 'Cinza', 'Bege', 'Vinho'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1564584217132-2271feaeb3c5?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1570831739435-6601aa3fa4fb?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1516726817505-f5ed825624d8?w=600&q=80&auto=format&fit=crop',
                    'Vinho': 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
        ]
    },
    {
        id: 'mol', section: 'moletons', label: 'Moletons', anchor: 'moletons',
        products: [
            {
                id: 'm1', name: 'Moletom Canguru', price: 289, colors: ['Preto', 'Cinza', 'Azul', 'Verde', 'Bege'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1614495560640-f1e10b8cce23?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1572635148818-ef6fd45eb7fb?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1618354691438-25bc04584c23?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'm2', name: 'Moletom Aberto', price: 319, colors: ['Preto', 'Cinza', 'Vermelho', 'Azul', 'Vinho'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80&auto=format&fit=crop',
                    'Vermelho': 'https://images.unsplash.com/photo-1608228088998-57828365d486?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80&auto=format&fit=crop',
                    'Vinho': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'm3', name: 'Moletom Oversize', price: 349, colors: ['Preto', 'Branco', 'Cinza', 'Bege', 'Rosa'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1604644401890-0bd678c83788?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80&auto=format&fit=crop',
                    'Rosa': 'https://images.unsplash.com/photo-1485231183945-fffde7ae021a?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'm4', name: 'Moletom Slim', price: 269, colors: ['Preto', 'Azul', 'Verde', 'Vinho', 'Cinza'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1544441893-675973e31985?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80&auto=format&fit=crop',
                    'Vinho': 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'm5', name: 'Moletom Cropped', price: 259, colors: ['Preto', 'Branco', 'Rosa', 'Bege', 'Cinza'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1523381294911-8d3cead13475?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=600&q=80&auto=format&fit=crop',
                    'Rosa': 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1617952236317-0bd127407984?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
        ]
    },
    {
        id: 'cal', section: 'calcas', label: 'Calças', anchor: 'calcas',
        products: [
            {
                id: 'p1', name: 'Calça Jeans Slim', price: 259, colors: ['Jeans', 'Preto', 'Azul', 'Cinza', 'Branco'],
                imgs: {
                    'Jeans': 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600&q=80&auto=format&fit=crop',
                    'Preto': 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1475178626620-a4d074967452?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'p2', name: 'Calça Cargo', price: 299, colors: ['Preto', 'Khaki', 'Cinza', 'Caramelo', 'Verde'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1519680934-302c9b2d6b5a?w=600&q=80&auto=format&fit=crop',
                    'Khaki': 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1594938298603-c8148c4b8e5d?w=600&q=80&auto=format&fit=crop',
                    'Caramelo': 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1559582798-678dfc71ccd8?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'p3', name: 'Calça Moletom', price: 229, colors: ['Preto', 'Cinza', 'Azul', 'Verde', 'Bege'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1571945153237-4929e783af4a?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1611312449408-fcece27cdbb7?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1514995669114-6081e934b693?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'p4', name: 'Calça Social', price: 349, colors: ['Preto', 'Cinza', 'Azul', 'Bege', 'Marrom'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1580657018950-c7f7d6a6d990?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1594938374182-a57369d8d686?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1547311414-ef0e85c11bc6?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1503342394128-c104d54dba01?w=600&q=80&auto=format&fit=crop',
                    'Marrom': 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
            {
                id: 'p5', name: 'Bermuda Jeans', price: 199, colors: ['Jeans', 'Preto', 'Azul', 'Branco', 'Cinza'],
                imgs: {
                    'Jeans': 'https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=600&q=80&auto=format&fit=crop',
                    'Preto': 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1530631673369-bc20fdb32288?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_CLOTHES
            },
        ]
    },
    {
        id: 'ten', section: 'tenis', label: 'Tênis & Sapatos', anchor: 'tenis',
        products: [
            {
                id: 's1', name: 'Tênis Chunky', price: 449, colors: ['Preto', 'Branco', 'Cinza', 'Azul', 'Vermelho'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80&auto=format&fit=crop&sat=-100',
                    'Cinza': 'https://images.unsplash.com/photo-1491553895911-0055eca6402d?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&auto=format&fit=crop',
                    'Vermelho': 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_SHOES
            },
            {
                id: 's2', name: 'Tênis Slip-On', price: 319, colors: ['Preto', 'Branco', 'Bege', 'Cinza', 'Azul'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1582588678413-dbf45f4823e9?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_SHOES
            },
            {
                id: 's3', name: 'Coturno Couro', price: 599, colors: ['Preto', 'Marrom', 'Caramelo', 'Cinza', 'Bege'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80&auto=format&fit=crop',
                    'Marrom': 'https://images.unsplash.com/photo-1619086303291-0ef7699e4b31?w=600&q=80&auto=format&fit=crop',
                    'Caramelo': 'https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&q=80&auto=format&fit=crop',
                    'Cinza': 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=600&q=80&auto=format&fit=crop',
                    'Bege': 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_SHOES
            },
            {
                id: 's4', name: 'Sapato Oxford', price: 489, colors: ['Preto', 'Marrom', 'Caramelo', 'Branco', 'Dourado'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80&auto=format&fit=crop',
                    'Marrom': 'https://images.unsplash.com/photo-1573100925118-870b8efc799d?w=600&q=80&auto=format&fit=crop',
                    'Caramelo': 'https://images.unsplash.com/photo-1510771463146-e89e6e86560e?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80&auto=format&fit=crop',
                    'Dourado': 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_SHOES
            },
            {
                id: 's5', name: 'Tênis Running', price: 389, colors: ['Preto', 'Branco', 'Azul', 'Vermelho', 'Verde'],
                imgs: {
                    'Preto': 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=600&q=80&auto=format&fit=crop',
                    'Branco': 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80&auto=format&fit=crop',
                    'Azul': 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=600&q=80&auto=format&fit=crop',
                    'Vermelho': 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&q=80&auto=format&fit=crop',
                    'Verde': 'https://images.unsplash.com/photo-1539185441755-769473a23570?w=600&q=80&auto=format&fit=crop',
                }, sizes: SIZES_SHOES
            },
        ]
    }
];

// ═══════════════════════════════════════════
//  STATE
// ═══════════════════════════════════════════
let cart = [];
let modalProduct = null;
let modalColor = null;
let modalSize = null;

// ═══════════════════════════════════════════
//  MARQUEE
// ═══════════════════════════════════════════
const mqItems = ['Camisetas', 'Moletons', 'Calças', 'Tênis', 'Sapatos', 'Premium', '2025', 'Nova Coleção'];
const mqTrack = document.getElementById('mq');
const mqHtml = [...mqItems, ...mqItems, ...mqItems, ...mqItems].map(t => `<span class="marquee-item">${t} <span style="opacity:.4">✦</span></span>`).join('');
mqTrack.innerHTML = mqHtml + mqHtml;

// ═══════════════════════════════════════════
//  BUILD PRODUCT SECTIONS
// ═══════════════════════════════════════════
function buildShop() {
    const wrap = document.getElementById('shopContent');
    wrap.innerHTML = '';
    CATALOG.forEach((cat, ci) => {
        const sec = document.createElement('section');
        sec.id = cat.anchor;
        sec.style.background = ci % 2 === 0 ? 'var(--bg)' : 'var(--bg2)';

        const header = `
      <div class="sec-header">
        <div>
          <div class="sec-tag reveal">${cat.label}</div>
          <h2 class="sec-h2 reveal reveal-d1">${cat.label === 'Tênis & Sapatos' ? 'Tênis & <em>Sapatos</em>' : `${cat.label.slice(0, -1)} <em>Coleção</em>`}</h2>
        </div>
        <div class="sec-count reveal reveal-d2">${cat.products.length} produtos</div>
      </div>`;

        let grid = '<div class="products-section"><div class="products-grid">';
        cat.products.forEach((prod, pi) => {
            const firstColor = prod.colors[0];
            grid += buildCard(prod, firstColor, `reveal reveal-d${(pi % 3) + 1}`);
        });
        grid += '</div></div>';

        sec.innerHTML = header + grid;
        wrap.appendChild(sec);
    });

    attachCardEvents();
    initReveal();
}

function buildCard(prod, activeColor, revealClass = '') {
    const colorDots = prod.colors.map(c => `<div class="pcp${c === activeColor ? ' active' : ''}" style="background:${COLORS[c].hex}" data-color="${c}" title="${c}"></div>`).join('');
    const colorStrip = prod.colors.map(c => `<div class="cs-seg" style="background:${COLORS[c].hex};opacity:${c === activeColor ? 1 : 0.35}"></div>`).join('');

    // build all imgs (one visible, rest hidden)
    const imgs = prod.colors.map(c => `<img class="prod-img${c === activeColor ? ' visible' : ' hidden'}" data-color="${c}" src="${prod.imgs[c]}" alt="${prod.name} ${c}" loading="lazy">`).join('');

    const dots = prod.colors.map((c, i) => `<div class="swipe-dot${i === 0 ? ' active' : ''}" data-ci="${i}"></div>`).join('');

    return `
  <div class="product-card ${revealClass}" data-id="${prod.id}">
    <div class="prod-img-wrap" data-id="${prod.id}">
      ${imgs}
      <div class="swipe-hint">${dots}</div>
      <div class="color-strip">${colorStrip}</div>
      <div class="prod-actions">
        <button class="btn-cart quick-buy-btn" data-id="${prod.id}">Comprar</button>
      </div>
    </div>
    <div class="prod-info">
      <div class="prod-name">${prod.name}</div>
      <div class="prod-price">R$ ${prod.price.toFixed(2).replace('.', ',')}</div>
      <div class="prod-colors-preview">${colorDots}</div>
    </div>
  </div>`;
}

// ═══════════════════════════════════════════
//  CARD EVENTS (swipe + color dots + buy btn)
// ═══════════════════════════════════════════
function attachCardEvents() {
    // color dot on preview
    document.querySelectorAll('.pcp').forEach(dot => {
        dot.addEventListener('click', e => {
            e.stopPropagation();
            const color = dot.dataset.color;
            const card = dot.closest('.product-card');
            switchCardColor(card, color);
        });
    });

    // quick buy button
    document.querySelectorAll('.quick-buy-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.stopPropagation();
            const id = btn.dataset.id;
            openModal(id);
        });
    });

    // swipe on img wrap
    document.querySelectorAll('.prod-img-wrap').forEach(wrap => {
        let startX = 0, isDragging = false;
        const id = wrap.dataset.id;
        const prod = findProduct(id);
        if (!prod) return;

        const onStart = (x) => { startX = x; isDragging = false; };
        const onMove = (x) => { if (Math.abs(x - startX) > 6) isDragging = true; };
        const onEnd = (x) => {
            if (!isDragging) return;
            const diff = x - startX;
            if (Math.abs(diff) < 30) return;
            const card = wrap.closest('.product-card');
            const activeDot = card.querySelector('.pcp.active');
            const allDots = [...card.querySelectorAll('.pcp')];
            const idx = allDots.indexOf(activeDot);
            const next = diff < 0 ? (idx + 1) % prod.colors.length : (idx - 1 + prod.colors.length) % prod.colors.length;
            switchCardColor(card, prod.colors[next]);
        };

        wrap.addEventListener('mousedown', e => onStart(e.clientX));
        wrap.addEventListener('mousemove', e => onMove(e.clientX));
        wrap.addEventListener('mouseup', e => onEnd(e.clientX));
        wrap.addEventListener('touchstart', e => onStart(e.touches[0].clientX), { passive: true });
        wrap.addEventListener('touchmove', e => onMove(e.touches[0].clientX), { passive: true });
        wrap.addEventListener('touchend', e => onEnd(e.changedTouches[0].clientX));
    });
}

function switchCardColor(card, color) {
    const id = card.dataset.id;
    const prod = findProduct(id);
    if (!prod || !prod.colors.includes(color)) return;

    // imgs
    card.querySelectorAll('.prod-img').forEach(img => {
        const isTarget = img.dataset.color === color;
        img.classList.toggle('visible', isTarget);
        img.classList.toggle('hidden', !isTarget);
    });
    // dots
    card.querySelectorAll('.pcp').forEach(d => d.classList.toggle('active', d.dataset.color === color));
    // strip
    const segs = [...card.querySelectorAll('.cs-seg')];
    const ci = prod.colors.indexOf(color);
    segs.forEach((s, i) => { s.style.opacity = i === ci ? '1' : '0.35'; });
    // swipe dots
    card.querySelectorAll('.swipe-dot').forEach((d, i) => d.classList.toggle('active', i === ci));
}

// ═══════════════════════════════════════════
//  MODAL
// ═══════════════════════════════════════════
function openModal(prodId) {
    const prod = findProduct(prodId);
    if (!prod) return;
    modalProduct = prod;
    modalColor = prod.colors[0];
    modalSize = null;

    document.getElementById('modalName').textContent = prod.name;
    document.getElementById('modalPrice').textContent = `R$ ${prod.price.toFixed(2).replace('.', ',')}`;
    document.getElementById('modalImg').src = prod.imgs[modalColor];
    document.getElementById('colorLabel').textContent = COLORS[modalColor].label;
    document.getElementById('sizeLabel').textContent = '—';

    // colors
    const colWrap = document.getElementById('modalColors');
    colWrap.innerHTML = prod.colors.map(c =>
        `<div class="col-opt${c === modalColor ? ' selected' : ''}" style="background:${COLORS[c].hex};border-color:${c === modalColor ? 'var(--gold)' : 'transparent'}" data-color="${c}" title="${COLORS[c].label}"></div>`
    ).join('');
    colWrap.querySelectorAll('.col-opt').forEach(opt => {
        opt.addEventListener('click', () => {
            modalColor = opt.dataset.color;
            colWrap.querySelectorAll('.col-opt').forEach(o => { o.classList.remove('selected'); o.style.borderColor = 'transparent'; });
            opt.classList.add('selected'); opt.style.borderColor = 'var(--gold)';
            document.getElementById('colorLabel').textContent = COLORS[modalColor].label;
            // animate image swap
            const imgEl = document.getElementById('modalImg');
            imgEl.style.opacity = '0';
            setTimeout(() => { imgEl.src = modalProduct.imgs[modalColor]; imgEl.style.opacity = '1'; }, 220);
        });
    });
    // sizes
    const szWrap = document.getElementById('modalSizes');
    szWrap.innerHTML = prod.sizes.map(s =>
        `<button class="sz-opt" data-sz="${s}">${s}</button>`
    ).join('');
    szWrap.querySelectorAll('.sz-opt').forEach(btn => {
        btn.addEventListener('click', () => {
            modalSize = btn.dataset.sz;
            szWrap.querySelectorAll('.sz-opt').forEach(b => b.classList.remove('selected'));
            btn.classList.add('selected');
            document.getElementById('sizeLabel').textContent = modalSize;
        });
    });

    document.getElementById('modalImg').style.transition = 'opacity .22s';
    document.getElementById('modalOverlay').classList.add('show');
    document.getElementById('quickModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('show');
    document.getElementById('quickModal').classList.remove('show');
    document.body.style.overflow = '';
}

document.getElementById('modalOverlay').addEventListener('click', closeModal);
document.getElementById('modalClose').addEventListener('click', closeModal);

document.getElementById('modalAddBtn').addEventListener('click', () => {
    if (!modalProduct) return;
    if (!modalSize) { showToast('⚠️ Selecione um tamanho'); return; }
    addToCart(modalProduct, modalColor, modalSize);
    closeModal();
    openCart();
});

// ═══════════════════════════════════════════
//  CART
// ═══════════════════════════════════════════
function addToCart(prod, color, size) {
    const key = `${prod.id}_${color}_${size}`;
    const ex = cart.find(i => i.key === key);
    if (ex) { ex.qty++; } else {
        cart.push({ key, prod, color, size, qty: 1 });
    }
    renderCart();
    showToast(`✓ ${prod.name} adicionado ao carrinho`);
}

function removeFromCart(key) {
    cart = cart.filter(i => i.key !== key);
    renderCart();
}

function renderCart() {
    const count = cart.reduce((a, i) => a + i.qty, 0);
    document.getElementById('cartCount').textContent = count;

    const total = cart.reduce((a, i) => a + i.prod.price * i.qty, 0);
    const fmt = v => 'R$ ' + v.toFixed(2).replace('.', ',');
    document.getElementById('cartTotal').textContent = fmt(total);

    const wrap = document.getElementById('cartItems');
    if (cart.length === 0) {
        wrap.innerHTML = `<div class="cart-empty"><div>🛍️</div><p>Seu carrinho está vazio</p></div>`;
        return;
    }
    wrap.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img class="ci-img" src="${item.prod.imgs[item.color]}" alt="${item.prod.name}">
      <div class="ci-info">
        <div class="ci-name">${item.prod.name}</div>
        <div class="ci-meta">
          <span class="ci-color-dot" style="background:${COLORS[item.color].hex}"></span>${COLORS[item.color].label} · ${item.size}${item.qty > 1 ? ' · ×' + item.qty : ''}
        </div>
        <div class="ci-price">${'R$ ' + (item.prod.price * item.qty).toFixed(2).replace('.', ',')}</div>
      </div>
      <button class="ci-remove" data-key="${item.key}">×</button>
    </div>`).join('');

    wrap.querySelectorAll('.ci-remove').forEach(btn => {
        btn.addEventListener('click', () => removeFromCart(btn.dataset.key));
    });
}

function openCart() {
    document.getElementById('cartOverlay').classList.add('show');
    document.getElementById('cartDrawer').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    document.getElementById('cartOverlay').classList.remove('show');
    document.getElementById('cartDrawer').classList.remove('open');
    document.body.style.overflow = '';
}

document.getElementById('cartOpenBtn').addEventListener('click', openCart);
document.getElementById('cartOverlay').addEventListener('click', closeCart);
document.getElementById('cartCloseBtn').addEventListener('click', closeCart);
document.getElementById('clearCartBtn').addEventListener('click', () => { cart = []; renderCart(); });

// ═══════════════════════════════════════════
//  CHECKOUT
// ═══════════════════════════════════════════
document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) { showToast('Adicione produtos ao carrinho primeiro'); return; }
    openCheckout();
});

function openCheckout() {
    closeCart();
    const total = cart.reduce((a, i) => a + i.prod.price * i.qty, 0);
    document.getElementById('coTotal').textContent = 'R$ ' + total.toFixed(2).replace('.', ',');

    document.getElementById('coItems').innerHTML = cart.map(item => `
    <div class="co-item">
      <img class="co-item-img" src="${item.prod.imgs[item.color]}" alt="${item.prod.name}">
      <div class="co-item-info">
        <div class="co-item-name">${item.prod.name}${item.qty > 1 ? ' ×' + item.qty : ''}</div>
        <div class="co-item-meta">
          <span class="ci-color-dot" style="background:${COLORS[item.color].hex}"></span>${COLORS[item.color].label} · Tam. ${item.size}
        </div>
      </div>
      <div class="co-item-price">R$ ${(item.prod.price * item.qty).toFixed(2).replace('.', ',')}</div>
    </div>`).join('');

    document.getElementById('checkoutModal').classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('show');
    document.body.style.overflow = '';
}

document.getElementById('coClose').addEventListener('click', closeCheckout);
document.getElementById('checkoutModal').addEventListener('click', e => {
    if (e.target === document.getElementById('checkoutModal')) closeCheckout();
});

// phone mask
document.getElementById('coTel').addEventListener('input', function () {
    let v = this.value.replace(/\D/g, '').substring(0, 11);
    if (v.length > 2) v = '(' + v.slice(0, 2) + ') ' + v.slice(2);
    if (v.length > 10) v = v.slice(0, 10) + '-' + v.slice(10);
    this.value = v;
});

document.getElementById('sendWaBtn').addEventListener('click', () => {
    const nome = document.getElementById('coNome').value.trim();
    const tel = document.getElementById('coTel').value.trim();
    const end = document.getElementById('coEnd').value.trim();
    if (!nome || !tel || !end) { showToast('Preencha todos os campos'); return; }

    const total = cart.reduce((a, i) => a + i.prod.price * i.qty, 0);

    let msg = `🛍️ *Novo Pedido — NOIR*\n\n`;
    msg += `👤 *Nome:* ${nome}\n`;
    msg += `📱 *WhatsApp:* ${tel}\n`;
    msg += `📍 *Endereço:* ${end}\n\n`;
    msg += `─────────────────\n`;
    msg += `*PRODUTOS:*\n\n`;
    cart.forEach(item => {
        msg += `▪ *${item.prod.name}*${item.qty > 1 ? ' ×' + item.qty : ''}\n`;
        msg += `  Cor: ${COLORS[item.color].label} | Tam: ${item.size}\n`;
        msg += `  Valor: R$ ${(item.prod.price * item.qty).toFixed(2).replace('.', ',')}\n\n`;
    });
    msg += `─────────────────\n`;
    msg += `💰 *TOTAL: R$ ${total.toFixed(2).replace('.', ',')}*\n\n`;
    msg += `_Aguardo confirmação do pedido. Obrigado!_ 🙏`;

    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, '_blank');
    showToast('Pedido enviado pelo WhatsApp! ✓');
    closeCheckout();
    cart = [];
    renderCart();
});

// ═══════════════════════════════════════════
//  UTILS
// ═══════════════════════════════════════════
function findProduct(id) {
    for (const cat of CATALOG) for (const p of cat.products) if (p.id === id) return p;
    return null;
}

function showToast(msg, dur = 2800) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), dur);
}

function initReveal() {
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
    }, { threshold: .08, rootMargin: '0px 0px -30px 0px' });
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
}

// ─── NAV MOBILE ───
document.getElementById('menuBtn').addEventListener('click', () => document.getElementById('mobileMenu').classList.add('open'));
document.getElementById('mmClose').addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
document.querySelectorAll('.mm-link').forEach(l => l.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open')));

// ─── INIT ───
buildShop();
renderCart();