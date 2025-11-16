// Mock Data
const mockData = {
    categories: [
        {
            name: "Ferramentas Elétricas",
            subcategories: ["Furadeiras", "Parafusadeiras", "Serras", "Lixadeiras", "Esmerilhadeiras", "Politrizes"]
        },
        {
            name: "Ferramentas Manuais",
            subcategories: ["Alicates", "Chaves", "Martelos", "Serrotes", "Trenas", "Níveis"]
        },
        {
            name: "Equipamentos de Medição",
            subcategories: ["Trenas Laser", "Níveis Digitais", "Multímetros", "Detectores", "Paquímetros"]
        },
        {
            name: "EPIs",
            subcategories: ["Capacetes", "Luvas", "Óculos", "Máscaras", "Botas", "Protetores"]
        },
        {
            name: "Materiais Elétricos",
            subcategories: ["Fios e Cabos", "Disjuntores", "Tomadas", "Interruptores", "Conduítes"]
        },
        { name: "Rodas e Peças", subcategories: ["Rodas de Liga Leve", "Rodas Esportivas", "Aros", "Peças de Suspensão"] },
        { name: "Pneus", subcategories: ["Pneus de Carro", "Pneus de SUV", "Pneus de Moto", "Pneus Off-Road"] },
        { name: "Stanley", subcategories: ["Copos Térmicos", "Garrafas Térmicas", "Canecas", "Growlers"] }
    ],
    products: [
        {
            id: 1,
            name: "Furadeira Bancada 13mm 250 Watts 4 Polos FB 13 18001300 Somar",
            brand: "Somar",
            price: 349.90,
            oldPrice: 499.90,
            discount: 30,
            rating: 4.8,
            reviews: 234,
            installments: "10x de R$ 34,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/195367-250-250/J9800_1.jpg",
            category: "Ferramentas Elétricas"
        },
        {
            id: 2,
            name: "Furadeira de Impacto 13mm Brush à Bateria 18V WS2419 Wesco",
            brand: "Wesco",
            price: 599.90,
            oldPrice: 899.90,
            discount: 33,
            rating: 4.9,
            reviews: 567,
            installments: "10x de R$ 59,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/194925-250-250/J9819_1.jpg",
            category: "Ferramentas Elétricas"
        },
        {
            id: 3,
            name: "Furadeira de Impacto 13mm 800 Watts WS3179 Wesco",
            brand: "Wesco",
            price: 449.90,
            oldPrice: 699.90,
            discount: 36,
            rating: 4.7,
            reviews: 189,
            installments: "10x de R$ 44,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/193507-250-250/P1849_1.jpg",
            category: "Ferramentas Elétricas"
        },
        {
            id: 4,
            name: "Kit Furadeira de Impacto 13mm 710 Watts HP1630 Makita e Maleta",
            brand: "Makita",
            price: 279.90,
            oldPrice: 399.90,
            discount: 30,
            rating: 4.6,
            reviews: 145,
            installments: "10x de R$ 27,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/186113-250-250/P1617_1.jpg",
            category: "Ferramentas Elétricas"
        },
        {
            id: 5,
            name: "Kit Furadeira de Impacto 13mm 760 Watts HP1640 Makita e Maleta",
            brand: "Makita",
            price: 229.90,
            oldPrice: 329.90,
            discount: 30,
            rating: 4.5,
            reviews: 98,
            installments: "10x de R$ 22,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/186103-250-250/P1616_1.jpg",
            category: "Ferramentas Elétricas"
        },
        {
            id: 6,
            name: "Furadeira de Alta Rotação 6.5mm M6501B Makita",
            brand: "Makita",
            price: 159.90,
            oldPrice: 249.90,
            discount: 36,
            rating: 4.8,
            reviews: 312,
            installments: "10x de R$ 15,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/182900-250-250/J8422_1.jpg",
            category: "Ferramentas Manuais"
        },
        {
            id: 7,
            name: "Furadeira de Impacto 500 Watts M0801KB Makita",
            brand: "Makita",
            price: 389.90,
            oldPrice: 599.90,
            discount: 35,
            rating: 4.9,
            reviews: 178,
            installments: "10x de R$ 38,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/182517-250-250/P1549_1.jpg",
            category: "Equipamentos de Medição"
        },
        {
            id: 8,
            name: "Furadeira de Impacto 500 Watts M0801B Makita",
            brand: "Makita",
            price: 549.90,
            oldPrice: 849.90,
            discount: 35,
            rating: 4.7,
            reviews: 134,
            installments: "10x de R$ 54,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/182508-250-250/P1548_1.jpg",
            category: "Equipamentos de Medição"
        },
        {
            id: 9,
            name: "Furadeira de Impacto 13mm HP1640KX1 e Kit de Brocas Makita",
            brand: "Makita",
            price: 39.90,
            oldPrice: 59.90,
            discount: 33,
            rating: 4.6,
            reviews: 42,
            installments: "3x de R$ 13,30",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/161641-250-250/P737_1.jpg",
            category: "Acessórios para Ferramentas"
        },
        {
            id: 10,
            name: "Furadeira de 10mm 450 Watts 6412 Makita",
            brand: "Makita",
            price: 499.90,
            oldPrice: 599.90,
            discount: 17,
            rating: 4.9,
            reviews: 210,
            installments: "10x de R$ 49,99",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/159496-250-250/P55_2.jpg",
            category: "Ferramentas a Bateria"
        },
        {
            id: 11,
            name: "Furadeira de Impacto 13mm 760 Watts HP1640 Makita",
            brand: "Makita",
            price: 79.90,
            oldPrice: 119.90,
            discount: 33,
            rating: 4.5,
            reviews: 64,
            installments: "2x de R$ 39,95",
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/158123-250-250/P228_1.jpg",
            category: "Acessórios para Ferramentas"
        },
        { 
            id: 12, 
            name: "Furadeira de Impacto 13mm 710 Watts e Maleta HP1630K Makita", 
            brand: "Makita", 
            price: 1899.90, 
            oldPrice: 2499.90, 
            discount: 24, 
            rating: 4.7, 
            reviews: 48, 
            installments: "10x de R$ 189,99", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/169594-250-250/HP1630K.jpg", 
            category: "Ferramentas Elétricas" 
        },
        { 
            id: 13, 
            name: "Furadeira de Impacto 13mm 720 Watts HP2050H Makita", 
            brand: "Makita", 
            price: 8999.00, 
            oldPrice: 10999.00, 
            discount: 18, 
            rating: 4.9, 
            reviews: 32, 
            installments: "10x de R$ 899,90", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/157822-250-250/P190_1.jpg", 
            category: "Equipamentos de Medição" 
        },
        { 
            id: 14, 
            name: "Furadeira de 10mm 450 Watts 6413 Makita", 
            brand: "Makita", 
            price: 1249.90, 
            oldPrice: 1599.90, 
            discount: 22, 
            rating: 4.6, 
            reviews: 27, 
            installments: "10x de R$ 124,99", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/159503-250-250/P56_1.jpg", 
            category: "Ferramentas a Bateria" 
        },
        { 
            id: 15, 
            name: "Furadeira de Impacto 13mm 710 Watts HP1630 Makita", 
            brand: "Makita", 
            price: 49.90, 
            oldPrice: 79.90, 
            discount: 37, 
            rating: 4.4, 
            reviews: 5, 
            installments: "2x de R$ 24,95", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/158103-250-250/P225_1.jpg", 
            category: "Acessórios para Ferramentas" 
        },
        { 
            id: 16, 
            name: "Furadeira de Impacto 13mm 760 Watts HP1640K Makita", 
            brand: "Makita", 
            price: 0, 
            oldPrice: 0, 
            discount:0, 
            rating:4.5, 
            reviews:0, 
            installments: "", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/166456-250-250/P505_1.jpg", 
            category: "Acessórios" 
        },
        { 
            id: 17, 
            name: "Furadeira de Mandril de Aperto Rápido 13mm 630 Watts DP4021 Makita", 
            brand: "Makita", 
            price: 0, 
            oldPrice: 0, 
            discount:0, 
            rating:4.5, 
            reviews:0, 
            installments: "", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/196416-250-250/P2030_1.jpg.jpg", 
            category: "Kits" 
        },
        { 
            id: 18, 
            name: "Furadeira 13mm 630 Watts DP4020 Makita", 
            brand: "Makita", 
            price: 0, 
            oldPrice: 0, 
            discount:0, 
            rating:4.5, 
            reviews:0, 
            installments: "", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/196401-250-250/P2029_1.jpg.jpg", 
            category: "Acessórios" 
        },
        { 
            id: 19, 
            name: "Furadeira Bancada 16mm 375 Watts 4 Polos FB 16 18001303 Somar 220 Volts", 
            brand: "Somar", 
            price: 0, 
            oldPrice: 0, 
            discount:0, 
            rating:4.5, 
            reviews:0, 
            installments: "", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/195372-250-250/J9802_1.jpg", 
            category: "Acessórios" 
        },
        { 
            id: 20, 
            name: "Furadeira de Impacto 13mm Brush à Bateria e 2 Baterias 18V WS2319K2 Wesco", 
            brand: "Wesco", 
            price: 0, 
            oldPrice:0, 
            discount:0, 
            rating:4.4, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/194933-250-250/J9818_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 21, 
            name: "Kit Furadeira de Impacto 500 Watts M0801B Makita e 5 Brocas e Maleta", 
            brand: "Makita", 
            price: 0, 
            oldPrice:0, 
            discount:0, 
            rating:4.4, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/196668-250-250/KIT2854_1.jpg.jpg", 
            category:"Equipamentos" 
        },
        { 
            id: 22, 
            name: "Kit Furadeira Angular DA332DZ Makita e Bateria 12V e Carregador DC10WD e Bolsa", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.3, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/191604-250-250/KIT2450_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 23, 
            name: "Furadeira de Bancada 16mm 500 Watts Razi 220 Volts", 
            brand: "Razi", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.2, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/190770-250-250/J9177_1.jpg", 
            category:"Kits" 
        },
        { 
            id: 24, 
            name: "Furadeira de Bancada 13mm 350 Watts Razi", 
            brand: "Razi", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.2, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/190762-250-250/J9175_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 25, 
            name: "Kit Furadeira de Impacto 13mm 710 Watts HP1630 Makita e 5 Brocas para Concreto", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.1, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/188911-250-250/kithp1630b2_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 26, 
            name: "Furadeira de Impacto 10mm 550 Watts 6662 Skil", 
            brand: "Skil", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/188617-250-250/J8998_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 27, 
            name: "Furadeira de Impacto 10mm 550 Watts 6662 Skil 110 Volts", 
            brand: "Skil", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/188596-250-250/J8998_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 28, 
            name: "Furadeira de Impacto 13mm 650 Watts e Maleta GSB 13 RE Bosch", 
            brand: "Bosch", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/188599-250-250/J8999_1.jpg", 
            category:"Equipamentos" 
        },
        { 
            id: 29, 
            name: "Combo de Ferramentas Furadeira M0801B e Esmerilhadeira M0901B MTK0003B Makita", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.6, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/188105-250-250/P1675_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 30, 
            name: "Furadeira Angular 10mm à Bateria (Não acompanha) 12V DA332DZ Makita", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.9, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/187625-250-250/J7566_1.jpg", 
            category:"Baterias" 
        },
        { 
            id: 31, 
            name: "Furadeira Angular 10mm à Bateria (Não acompanha) DA331DZ Makita", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.1, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/187621-250-250/J7455_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 32, 
            name: "Furadeira de Impacto 13mm 700 Watts com Maleta 6060 Skil", 
            brand: "Skil", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.6, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/187513-250-250/P1666_1.jpg", 
            category:"Ferramentas a Bateria" 
        },
        { 
            id: 33, 
            name: "Furadeira de Impacto 10mm 570 Watts 6600 Skil", 
            brand: "Skil", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.3, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/187478-250-250/P1664_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 34, 
            name: "Furadeira de Impacto 10mm RE 570 Watts 6604 Skil", 
            brand: "Skil", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.2, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/186226-250-250/P1645_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 35, 
            name: "Kit Furadeira de Impacto 650W 13mm GSB 13 RE com Maleta Bosch e 6 Brocas e Lápis", 
            brand: "Bosch", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/185916-250-250/P1643_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 36, 
            name: "Kit Furadeira de Impacto 710W e Maleta HP1630K Makita e 5 Brocas para Concreto", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.1, 
            reviews:0, 
            installments:"", 
            image: "https://casajnakao.vteximg.com.br/arquivos/ids/185885-250-250/P1638_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 37, 
            name: "Kit Furadeira de Impacto 13mm 760 Watts HP1640 Makita e 5 Brocas para Concreto", 
            brand: "Makita", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image:"https://casajnakao.vteximg.com.br/arquivos/ids/185612-250-250/P1615_1.jpg", 
            category:"Kits" 
        },
        { 
            id: 38, 
            name: "Kit Furadeira de Impacto à Bateria GSB 120-LI e Lanterna sem Fio Bosch", 
            brand: "Bosch", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.7, 
            reviews:0, 
            installments:"", 
            image:"https://casajnakao.vteximg.com.br/arquivos/ids/184738-250-250/KIT1964_1.jpg", 
            category:"Ferramentas" 
        },
        { 
            id: 39, 
            name: "Kit Furadeira de Impacto GSB 120-LI e 2 Baterias Bosch", 
            brand: "Bosch", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image:"https://casajnakao.vteximg.com.br/arquivos/ids/184733-250-250/KIT1962_1.jpg", 
            category:"Acessórios" 
        },
        { 
            id: 40, 
            name: "Kit Furadeira de Impacto à Bateria GSB 120-LI e Bolsa de Transporte Bosch", 
            brand: "Bosch", 
            price:0, 
            oldPrice:0, 
            discount:0, 
            rating:4.0, 
            reviews:0, 
            installments:"", 
            image:"https://casajnakao.vteximg.com.br/arquivos/ids/184735-250-250/KIT1963_1.jpg", 
            category:"Acessórios" 
        },
        { id: 41, name: "034781_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/156773-250-250/034781_1.jpg", category:"Acessórios" },
        { id: 42, name: "P479_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/184996-250-250/P479_1.jpg", category:"Acessórios" },
        { id: 43, name: "KIT1589_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/189586-250-250/KIT1589_1.jpg", category:"Kits" },
        { id: 44, name: "KIT2811_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/194716-250-250/KIT2811_1.jpg", category:"Kits" },
        { id: 45, name: "P43_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/192636-250-250/P43_1.jpg", category:"Acessórios" },
        { id: 46, name: "KIT2046_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/185335-250-250/KIT2046_1.jpg", category:"Kits" },
        { id: 47, name: "030975_1", brand: "Makita", price:0, oldPrice:0, discount:0, rating:4.5, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/167181-250-250/030975_1.jpg", category:"Acessórios" },
        { id: 48, name: "FP12X-1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/193905-250-250/FP12X-1.jpg", category:"Acessórios" },
        { id: 49, name: "694900_3", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.1, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/175697-250-250/694900_3.jpg", category:"Acessórios" },
        { id: 50, name: "kf35_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/175310-250-250/kf35_1.jpg", category:"Acessórios" },
        { id: 51, name: "J9697_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.3, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/194476-250-250/J9697_1.png", category:"Acessórios" },
        { id: 52, name: "P1473_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/187650-250-250/P1473_1.png", category:"Banners" },
        { id: 53, name: "Jogo de Chaves de Fenda e Phillips", brand: "Worker", price: 89.90, oldPrice: 119.90, category: "Ferramentas Manuais", image: "https://source.unsplash.com/400x400/?screwdriver-set" },
        { id: 54, name: "Compressor de Ar Pneumático 24L", brand: "AirPower", price: 699.90, oldPrice: 899.90, category: "Ferramentas Pneumáticas", image: "https://source.unsplash.com/400x400/?air-compressor" },
        { id: 55, name: "Macaco Hidráulico tipo Jacaré 2 Ton.", brand: "AutoLift", price: 349.90, oldPrice: 449.90, category: "Ferramentas Mecânicas", image: "https://source.unsplash.com/400x400/?hydraulic-jack" },
        { id: 56, name: "Enxada Larga com Cabo de Madeira", brand: "AgroForte", price: 59.90, oldPrice: 79.90, category: "Ferramentas Agrícolas", image: "https://source.unsplash.com/400x400/?hoe" },
        { id: 57, name: "Caixa de Ferramentas Sanfonada 5 Gavetas", brand: "ProBox", price: 289.90, oldPrice: 359.90, category: "Caixas de Ferramentas", image: "https://source.unsplash.com/400x400/?toolbox" },
        { id: 58, name: "Disco de Corte Diamantado Turbo 110mm", brand: "DiamondCut", price: 29.90, oldPrice: 49.90, category: "Acessórios e Consumíveis", image: "https://source.unsplash.com/400x400/?diamond-blade" },
        { id: 59, name: "Roda de Liga Leve Aro 17 Grafite Diamantada", brand: "RodiWheels", price: 2499.90, oldPrice: 2999.90, category: "Rodas e Peças", image: "https://source.unsplash.com/400x400/?alloy-wheel" },
        { id: 60, name: "Roda Esportiva Aro 20 Preta Fosca", brand: "SportLine", price: 3999.90, oldPrice: 4999.90, category: "Rodas e Peças", image: "https://source.unsplash.com/400x400/?sport-wheel" },
        { id: 61, name: "Pneu 205/55 R16 Performance", brand: "TireMax", price: 399.90, oldPrice: 499.90, category: "Pneus", image: "https://source.unsplash.com/400x400/?car-tire" },
        { id: 62, name: "Pneu de Moto 120/70 R17 Sport Touring", brand: "MotoTire", price: 289.90, oldPrice: 349.90, category: "Pneus", image: "https://source.unsplash.com/400x400/?motorcycle-tire" },
        { id: 63, name: "Pneu Off-Road 33x12.5 R15 Mud Terrain", brand: "OffTread", price: 899.90, oldPrice: 1199.90, category: "Pneus", image: "https://source.unsplash.com/400x400/?off-road-tire" },
        { id: 64, name: "Capacete de Segurança com Aba Frontal", brand: "SafeHead", price: 39.90, oldPrice: 59.90, category: "EPIs", image: "https://source.unsplash.com/400x400/?safety-helmet" },
        { id: 65, name: "Óculos de Proteção Amplo Incolor", brand: "VisionSafe", price: 19.90, oldPrice: 29.90, category: "EPIs", image: "https://source.unsplash.com/400x400/?safety-goggles" },
        { id: 66, name: "Luva de Segurança em Malha Pigmentada", brand: "GripPro", price: 9.90, oldPrice: 15.90, category: "EPIs", image: "https://source.unsplash.com/400x400/?safety-gloves" },
        { id: 67, name: "Bota de Segurança com Bico de Aço", brand: "SteelToe", price: 149.90, oldPrice: 199.90, category: "EPIs", image: "https://source.unsplash.com/400x400/?safety-boot" },
        { id: 68, name: "Copo Térmico Stanley Quencher 1.18L", brand: "Stanley", price: 299.90, oldPrice: 349.90, category: "Stanley", image: "https://source.unsplash.com/400x400/?stanley-quencher" },
        { id: 69, name: "Garrafa Térmica Stanley Classic 1L", brand: "Stanley", price: 279.90, oldPrice: 329.90, category: "Stanley", image: "https://source.unsplash.com/400x400/?stanley-thermos" },
        { id: 70, name: "Caneca Térmica de Cerveja Stanley 709ml", brand: "Stanley", price: 179.90, oldPrice: 219.90, category: "Stanley", image: "https://source.unsplash.com/400x400/?stanley-mug" },
        { id: 71, name: "Growler Térmico de Cerveja Stanley Classic 1.9L", brand: "Stanley", price: 399.90, oldPrice: 479.90, category: "Stanley", image: "https://source.unsplash.com/400x400/?stanley-growler" }
    ]
};

// add new products provided by user
mockData.products.push(
    { id: 12, name: "Serra Circular de Bancada 255mm 1.500 Watts MLT100 Makita 110 Volts", brand: "Makita", price: 1899.90, oldPrice: 2499.90, discount: 24, rating: 4.7, reviews: 48, installments: "10x de R$ 189,99", image: "https://casajnakao.vteximg.com.br/arquivos/ids/158608-250-250/P313_1.jpg", category: "Ferramentas Elétricas" },
    { id: 13, name: "Kit Gerador de Energia Portátil River 2 Pro e Painel Solar Portátil 160W EcoFlow 110 Volts", brand: "EcoFlow", price: 8999.00, oldPrice: 10999.00, discount: 18, rating: 4.9, reviews: 32, installments: "10x de R$ 899,90", image: "https://casajnakao.vteximg.com.br/arquivos/ids/196715-250-250/J10133_1.jpg.jpg", category: "Equipamentos de Medição" },
    { id: 14, name: "Serra Circular de Esquadria 190mm à Bateria (Não acompanha) 18V DLS714Z Makita", brand: "Makita", price: 1249.90, oldPrice: 1599.90, discount: 22, rating: 4.6, reviews: 27, installments: "10x de R$ 124,99", image: "https://casajnakao.vteximg.com.br/arquivos/ids/163425-250-250/034422_1.jpg", category: "Ferramentas a Bateria" },
    { id: 15, name: "Produto Adicional (imagem fornecida)", brand: "Marca", price: 49.90, oldPrice: 79.90, discount: 37, rating: 4.4, reviews: 5, installments: "2x de R$ 24,95", image: "https://casajnakao.vteximg.com.br/arquivos/ids/193556-250-250/021427_1.jpg", category: "Acessórios para Ferramentas" },
    { id: 16, name: "J9866_1", brand: "Marca", price: 0, oldPrice: 0, discount:0, rating:4.5, reviews:0, installments: "", image: "https://casajnakao.vteximg.com.br/arquivos/ids/195317-250-250/J9866_1.jpg", category: "Acessórios" },
    { id: 17, name: "KIT2909_1", brand: "Marca", price: 0, oldPrice: 0, discount:0, rating:4.5, reviews:0, installments: "", image: "https://casajnakao.vteximg.com.br/arquivos/ids/197076-250-250/KIT2909_1.jpg", category: "Kits" },
    { id: 18, name: "J9804_1", brand: "Marca", price: 0, oldPrice: 0, discount:0, rating:4.5, reviews:0, installments: "", image: "https://casajnakao.vteximg.com.br/arquivos/ids/194988-250-250/J9804_1.jpg", category: "Acessórios" },
    { id: 19, name: "J10258_2", brand: "Marca", price: 0, oldPrice: 0, discount:0, rating:4.5, reviews:0, installments: "", image: "https://casajnakao.vteximg.com.br/arquivos/ids/196961-250-250/J10258_2.jpg", category: "Acessórios" },
    { id: 20, name: "021427_1", brand: "Marca", price: 0, oldPrice:0, discount:0, rating:4.4, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/193556-250-250/021427_1.jpg", category:"Acessórios" },
    { id: 21, name: "J10133_1", brand: "Marca", price: 0, oldPrice:0, discount:0, rating:4.4, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/196715-250-250/J10133_1.jpg.jpg", category:"Equipamentos" },
    { id: 22, name: "28472_2", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.3, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/166140-250-250/28472_2.jpg", category:"Acessórios" },
    { id: 23, name: "P2048_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/196939-250-250/P2048_1.jpg", category:"Kits" },
    { id: 24, name: "J10018_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/196232-250-250/J10018_1.jpg.jpg", category:"Acessórios" },
    { id: 25, name: "J9869_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.1, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/195405-250-250/J9869_1.jpg", category:"Acessórios" },
    { id: 26, name: "P1663_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/187312-250-250/P1663_1.jpg", category:"Acessórios" },
    { id: 27, name: "J7478_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/187635-250-250/J7478_1.jpg", category:"Acessórios" },
    { id: 28, name: "J10151_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/196779-250-250/J10151_1.jpg.jpg", category:"Equipamentos" },
    { id: 29, name: "363100_1", brand: "Wolfcraft", price:0, oldPrice:0, discount:0, rating:4.6, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/164433-250-250/363100_1.jpg", category:"Acessórios" },
    { id: 30, name: "035650_1", brand: "Makita", price:0, oldPrice:0, discount:0, rating:4.9, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/163737-250-250/035650_1.jpg", category:"Baterias" },
    { id: 31, name: "24002_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.1, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/174761-250-250/24002_1.jpg", category:"Acessórios" },
    { id: 32, name: "034422_1", brand: "Makita", price:0, oldPrice:0, discount:0, rating:4.6, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/163425-250-250/034422_1.jpg", category:"Ferramentas a Bateria" },
    { id: 33, name: "J9485_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.3, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/193687-250-250/J9485_1.jpg", category:"Acessórios" },
    { id: 34, name: "J9819_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/194925-250-250/J9819_1.jpg", category:"Acessórios" },
    { id: 35, name: "24150_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/170261-250-250/24150_1.jpg", category:"Acessórios" },
    { id: 36, name: "J9934_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.1, reviews:0, installments:"", image: "https://casajnakao.vteximg.com.br/arquivos/ids/195643-250-250/J9934_1.jpg", category:"Acessórios" },
    { id: 37, name: "KIT2926_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/197750-250-250/KIT2926_1.jpg", category:"Kits" },
    { id: 38, name: "P313_1", brand: "Makita", price:0, oldPrice:0, discount:0, rating:4.7, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/158608-250-250/P313_1.jpg", category:"Ferramentas" },
    { id: 39, name: "27094_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/192110-250-250/27094_1.jpg", category:"Acessórios" },
    { id: 40, name: "28635_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/167781-250-250/28635_1.jpg", category:"Acessórios" },
    { id: 41, name: "034781_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/156773-250-250/034781_1.jpg", category:"Acessórios" },
    { id: 42, name: "P479_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/184996-250-250/P479_1.jpg", category:"Acessórios" },
    { id: 43, name: "KIT1589_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/189586-250-250/KIT1589_1.jpg", category:"Kits" },
    { id: 44, name: "KIT2811_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/194716-250-250/KIT2811_1.jpg", category:"Kits" },
    { id: 45, name: "P43_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/192636-250-250/P43_1.jpg", category:"Acessórios" },
    { id: 46, name: "KIT2046_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/185335-250-250/KIT2046_1.jpg", category:"Kits" },
    { id: 47, name: "030975_1", brand: "Makita", price:0, oldPrice:0, discount:0, rating:4.5, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/167181-250-250/030975_1.jpg", category:"Acessórios" },
    { id: 48, name: "FP12X-1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/193905-250-250/FP12X-1.jpg", category:"Acessórios" },
    { id: 49, name: "694900_3", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.1, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/175697-250-250/694900_3.jpg", category:"Acessórios" },
    { id: 50, name: "kf35_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.0, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/175310-250-250/kf35_1.jpg", category:"Acessórios" },
    { id: 51, name: "J9697_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.3, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/194476-250-250/J9697_1.png", category:"Acessórios" },
    { id: 52, name: "P1473_1", brand: "Marca", price:0, oldPrice:0, discount:0, rating:4.2, reviews:0, installments:"", image:"https://casajnakao.vteximg.com.br/arquivos/ids/187650-250-250/P1473_1.png", category:"Banners" }
);

// i18n Translations
const i18n = {
    'pt-BR': {
        nav_tracking: 'Rastreamento de Pedidos',
        nav_careers: 'Trabalhe Conosco',
        nav_help: 'Central de Ajuda',
        search_placeholder: 'O que você procura?',
        account: 'Minha Conta',
        cart: 'Carrinho',
        departments: 'DEPARTAMENTOS',
        cat_electrical: 'Ferramentas Elétricas',
        cat_battery: 'Ferramentas a Bateria',
        cat_accessories: 'Acessórios',
        promo: 'PROMOÇÕES',
        outlet: 'OUTLET',
        featured_products: 'Produtos em Destaque',
        see_all: 'Ver todas →',
    },
    'en': {
        nav_tracking: 'Order Tracking',
        nav_careers: 'Careers',
        nav_help: 'Help Center',
        search_placeholder: 'What are you looking for?',
        account: 'My Account',
        cart: 'Cart',
        departments: 'DEPARTMENTS',
        cat_electrical: 'Power Tools',
        cat_battery: 'Battery Tools',
        cat_accessories: 'Accessories',
        promo: 'PROMOTIONS',
        outlet: 'OUTLET',
        featured_products: 'Featured Products',
        see_all: 'See all →',
    },
    'es': {
        nav_tracking: 'Seguimiento de Pedidos',
        nav_careers: 'Trabaja con Nosotros',
        nav_help: 'Centro de Ayuda',
        search_placeholder: '¿Qué estás buscando?',
        account: 'Mi Cuenta',
        cart: 'Carrito',
        departments: 'DEPARTAMENTOS',
        cat_electrical: 'Herramientas Eléctricas',
        cat_battery: 'Herramientas a Batería',
        cat_accessories: 'Accesorios',
        promo: 'PROMOCIONES',
        outlet: 'OUTLET',
        featured_products: 'Productos Destacados',
        see_all: 'Ver todo →',
    },
    'fr': {
        nav_tracking: 'Suivi de commande',
        nav_careers: 'Carrières',
        nav_help: 'Centre d\'aide',
        search_placeholder: 'Que cherchez-vous?',
        account: 'Mon Compte',
        cart: 'Panier',
        departments: 'DÉPARTEMENTS',
        cat_electrical: 'Outils Électriques',
        cat_battery: 'Outils à Batterie',
        cat_accessories: 'Accessoires',
        promo: 'PROMOTIONS',
        outlet: 'OUTLET',
        featured_products: 'Produits en Vedette',
        see_all: 'Voir tout →',
    },
    'sv': {
        nav_tracking: 'Spåra beställning',
        nav_careers: 'Karriärer',
        nav_help: 'Hjälpcenter',
        search_placeholder: 'Vad letar du efter?',
        account: 'Mitt Konto',
        cart: 'Varukorg',
        departments: 'AVDELNINGAR',
        cat_electrical: 'Elverktyg',
        cat_battery: 'Batteriverktyg',
        cat_accessories: 'Tillbehör',
        promo: 'KAMPANJER',
        outlet: 'OUTLET',
        featured_products: 'Utvalda Produkter',
        see_all: 'Se alla →',
    },
    'da': {
        nav_tracking: 'Ordresporing',
        nav_careers: 'Karriere',
        nav_help: 'Hjælpecenter',
        search_placeholder: 'Hvad leder du efter?',
        account: 'Min Konto',
        cart: 'Indkøbskurv',
        departments: 'AFDELINGER',
        cat_electrical: 'Elværktøj',
        cat_battery: 'Batteriværktøj',
        cat_accessories: 'Tilbehør',
        promo: 'KAMPAGNER',
        outlet: 'OUTLET',
        featured_products: 'Fremhævede Produkter',
        see_all: 'Se alle →',
    }
};

// apply user's product image overrides
const imageOverrides = {
    "J9866_1": "https://casajnakao.vteximg.com.br/arquivos/ids/195317-250-250/J9866_1.jpg",
    "KIT2909_1": "https://casajnakao.vteximg.com.br/arquivos/ids/197076-250-250/KIT2909_1.jpg",
    "J9804_1": "https://casajnakao.vteximg.com.br/arquivos/ids/194988-250-250/J9804_1.jpg",
    "J10258_2": "https://casajnakao.vteximg.com.br/arquivos/ids/196961-250-250/J10258_2.jpg",
    "021427_1": "https://casajnakao.vteximg.com.br/arquivos/ids/193556-250-250/021427_1.jpg",
    "J10133_1": "https://casajnakao.vteximg.com.br/arquivos/ids/196715-250-250/J10133_1.jpg.jpg",
    "28472_2": "https://casajnakao.vteximg.com.br/arquivos/ids/166140-250-250/28472_2.jpg",
    "P2048_1": "https://casajnakao.vteximg.com.br/arquivos/ids/196939-250-250/P2048_1.jpg",
    "J10018_1": "https://casajnakao.vteximg.com.br/arquivos/ids/196232-250-250/J10018_1.jpg.jpg",
    "J9869_1": "https://casajnakao.vteximg.com.br/arquivos/ids/195405-250-250/J9869_1.jpg",
    "P1663_1": "https://casajnakao.vteximg.com.br/arquivos/ids/187312-250-250/P1663_1.jpg",
    "J7478_1": "https://casajnakao.vteximg.com.br/arquivos/ids/187635-250-250/J7478_1.jpg",
    "J10151_1": "https://casajnakao.vteximg.com.br/arquivos/ids/196779-250-250/J10151_1.jpg.jpg",
    "363100_1": "https://casajnakao.vteximg.com.br/arquivos/ids/164433-250-250/363100_1.jpg",
    "035650_1": "https://casajnakao.vteximg.com.br/arquivos/ids/163737-250-250/035650_1.jpg",
    "24002_1": "https://casajnakao.vteximg.com.br/arquivos/ids/174761-250-250/24002_1.jpg",
    "034422_1": "https://casajnakao.vteximg.com.br/arquivos/ids/163425-250-250/034422_1.jpg",
    "J9485_1": "https://casajnakao.vteximg.com.br/arquivos/ids/193687-250-250/J9485_1.jpg",
    "J9819_1": "https://casajnakao.vteximg.com.br/arquivos/ids/194925-250-250/J9819_1.jpg",
    "24150_1": "https://casajnakao.vteximg.com.br/arquivos/ids/170261-250-250/24150_1.jpg",
    "J9934_1": "https://casajnakao.vteximg.com.br/arquivos/ids/195643-250-250/J9934_1.jpg",
    "KIT2926_1": "https://casajnakao.vteximg.com.br/arquivos/ids/197750-250-250/KIT2926_1.jpg",
    "P313_1": "https://casajnakao.vteximg.com.br/arquivos/ids/158608-250-250/P313_1.jpg",
    "27094_1": "https://casajnakao.vteximg.com.br/arquivos/ids/192110-250-250/27094_1.jpg",
    "28635_1": "https://casajnakao.vteximg.com.br/arquivos/ids/167781-250-250/28635_1.jpg",
    "034781_1": "https://casajnakao.vteximg.com.br/arquivos/ids/156773-250-250/034781_1.jpg",
    "P479_1": "https://casajnakao.vteximg.com.br/arquivos/ids/184996-250-250/P479_1.jpg",
    "kit-torre-tomada": "https://casajnakao.vteximg.com.br/arquivos/ids/189586-250-250/KIT1589_1.jpg",
    "KIT2811_1": "https://casajnakao.vteximg.com.br/arquivos/ids/194716-250-250/KIT2811_1.jpg",
    "P43_1": "https://casajnakao.vteximg.com.br/arquivos/ids/192636-250-250/P43_1.jpg",
    "KIT2046_1": "https://casajnakao.vteximg.com.br/arquivos/ids/185335-250-250/KIT2046_1.jpg",
    "030975_1": "https://casajnakao.vteximg.com.br/arquivos/ids/167181-250-250/030975_1.jpg",
    "FP12X-1": "https://casajnakao.vteximg.com.br/arquivos/ids/193905-250-250/FP12X-1.jpg",
    "694900_3": "https://casajnakao.vteximg.com.br/arquivos/ids/175697-250-250/694900_3.jpg",
    "kf35_1": "https://casajnakao.vteximg.com.br/arquivos/ids/175310-250-250/kf35_1.jpg",
    "J9697_1": "https://casajnakao.vteximg.com.br/arquivos/ids/194476-250-250/J9697_1.png",
    "P1473_1": "https://casajnakao.vteximg.com.br/arquivos/ids/187650-250-250/P1473_1.png"
};

mockData.products.forEach(p => {
    if (imageOverrides[p.name]) p.image = imageOverrides[p.name];
});

// add tip icons mapping
const tipIcons = {
    "dica-01": "https://jnakao.vteximg.com.br/arquivos/tip_01.png",
    "dica-02": "https://jnakao.vteximg.com.br/arquivos/tip_02.png",
    "dica-03": "https://jnakao.vteximg.com.br/arquivos/tip_03.png",
    "dica-04": "https://jnakao.vteximg.com.br/arquivos/tip_04.png",
    "dica-05": "https://jnakao.vteximg.com.br/arquivos/tip_05.png"
};

// State Management
const state = {
    cart: JSON.parse(localStorage.getItem('cart')) || [],
    favorites: JSON.parse(localStorage.getItem('favorites')) || [],
    currentBanner: 0
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initHomeShop();
    initMegaMenu();
    initSearch();
    initProductShelves();
    initFloatingButtons();
    initNewsletterForm();
    initMobileNav();
    updateCartCount();
    updateFavoritesCount();
    initLangSwitcher();
    loadLanguage();
    
    // Initialize Swiper carousels
    initHeroSwiper();
    initProductSwipers();
});

// Mega Menu
function initMegaMenu() {
    const btn = document.getElementById('megaMenuBtn');
    const menu = document.getElementById('megaMenu');
    const content = document.getElementById('megaMenuContent');
    let isOpen = false;

    // Clear previous content to avoid duplicates when re-initializing
    content.innerHTML = '';

    // Build a left column of main categories + an expanded center with subcategories and a right promo column
    // Left column: list of main categories
    const leftCol = document.createElement('div');
    leftCol.className = 'mega-left';
    leftCol.innerHTML = '<nav class="mega-cats"></nav>';
    content.appendChild(leftCol);

    const centerCol = document.createElement('div');
    centerCol.className = 'mega-center';
    centerCol.innerHTML = '<div class="mega-subcols"></div>';
    content.appendChild(centerCol);

    const rightCol = document.createElement('div');
    rightCol.className = 'mega-right';
    rightCol.innerHTML = `
        <div class="promo">
            <img src="https://casajnakao.vteximg.com.br/arquivos/banner-menu.jpg?v=637001819749130000" alt="Promo" />
            <p style="margin-top:10px;font-weight:700;color:#0f172a;">Promoções e Lançamentos</p>
            <a href="categoria.html" style="display:inline-block;margin-top:8px;color:#0f4c81;font-weight:700;">Ver ofertas →</a>
        </div>
    `;
    content.appendChild(rightCol);

    const nav = leftCol.querySelector('.mega-cats');
    const subcols = centerCol.querySelector('.mega-subcols');

    // For each category create an entry in left nav and a corresponding subcolumn in the center
    mockData.categories.forEach((category, idx) => {
        // Left nav item
        const navItem = document.createElement('button');
        navItem.className = 'mega-nav-item';
        navItem.type = 'button';
        navItem.dataset.index = idx;
        navItem.innerHTML = `<span class="cat-title">${category.name}</span>`;
        nav.appendChild(navItem);

        // Center subcolumn (hidden by default except first)
        const subCol = document.createElement('div');
        subCol.className = 'mega-subcol';
        subCol.dataset.index = idx;
        subCol.innerHTML = `
            <h4 class="subcol-title">${category.name}</h4>
            <ul class="subcat-list">
                ${category.subcategories.map(s => `<li><a href="categoria.html?cat=${encodeURIComponent(s)}">${s}</a></li>`).join('')}
            </ul>
            <div class="subcol-banner" style="margin-top:12px;">
                <img src="https://casajnakao.vteximg.com.br/arquivos/navcategory_03.png?v=637955313151230000" alt="${category.name}" style="width:100%;height:auto;border-radius:8px;">
            </div>
        `;
        // hide all except first
        if (idx !== 0) subCol.style.display = 'none';
        subcols.appendChild(subCol);
    });

    // Wire nav item clicks to show corresponding subcolumn
    nav.querySelectorAll('.mega-nav-item').forEach(btnItem => {
        btnItem.addEventListener('click', (e) => {
            const index = btnItem.dataset.index;
            // highlight active
            nav.querySelectorAll('.mega-nav-item').forEach(n => n.classList.remove('active'));
            btnItem.classList.add('active');
            // show matching subcol
            subcols.querySelectorAll('.mega-subcol').forEach(sc => {
                sc.style.display = (sc.dataset.index === index) ? '' : 'none';
            });
            // ensure menu visible
            if (!isOpen) {
                isOpen = true;
                menu.classList.remove('hidden');
                menu.classList.add('show');
            }
        });
    });

    // Initially mark first nav item active
    const firstNav = nav.querySelector('.mega-nav-item');
    if (firstNav) firstNav.classList.add('active');

    // Toggle menu on DEPARTAMENTOS button click (accessible)
    btn.addEventListener('click', () => {
        isOpen = !isOpen;
        menu.classList.toggle('hidden', !isOpen);
        menu.classList.toggle('show', isOpen);
        // Move focus into menu for keyboard users when opened
        if (isOpen) {
            const firstLink = menu.querySelector('.mega-nav-item');
            if (firstLink) firstLink.focus();
        }
    });

    // Close on click outside or escape
    document.addEventListener('click', (e) => {
        if (isOpen && !menu.contains(e.target) && !btn.contains(e.target)) {
            isOpen = false;
            menu.classList.add('hidden');
            menu.classList.remove('show');
        }
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) {
            isOpen = false;
            menu.classList.add('hidden');
            menu.classList.remove('show');
            btn.focus();
        }
    });
}

// Search with Autocomplete
function initSearch() {
    const input = document.getElementById('searchInput');
    const autocomplete = document.getElementById('searchAutocomplete');
    let debounceTimer;
    
    input.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        const query = e.target.value.trim().toLowerCase();
        
        if (query.length < 2) {
            autocomplete.classList.add('hidden');
            return;
        }
        
        debounceTimer = setTimeout(() => {
            const results = mockData.products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.brand.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            ).slice(0, 5);
            
            if (results.length > 0) {
                autocomplete.innerHTML = results.map(product => `
                    <div class="search-result-item flex items-center gap-3" data-product-id="${product.id}">
                        <img src="${product.image}" alt="${product.name}" class="w-12 h-16 object-cover rounded">
                        <div class="flex-1">
                            <p class="text-sm font-medium text-gray-200">${product.name}</p>
                            <p class="text-xs text-gray-400">${product.brand}</p>
                            <p class="text-sm font-bold text-amber-500">R$ ${product.price.toFixed(2).replace('.', ',')}</p>
                        </div>
                    </div>
                `).join('');
                
                autocomplete.classList.remove('hidden');
                
                // Add click handlers
                autocomplete.querySelectorAll('.search-result-item').forEach(item => {
                    item.addEventListener('click', () => {
                        const productId = item.dataset.productId;
                        window.location.href = `produto.html?id=${productId}`;
                    });
                });
            } else {
                autocomplete.innerHTML = '<div class="p-4 text-center text-gray-400">Nenhum resultado encontrado</div>';
                autocomplete.classList.remove('hidden');
            }
        }, 300);
    });
    
    // Close on click outside
    document.addEventListener('click', (e) => {
        if (!input.contains(e.target) && !autocomplete.contains(e.target)) {
            autocomplete.classList.add('hidden');
        }
    });
}

// Product Shelves
function initProductShelves() {
    renderProductShelf('ofertasShelf', mockData.products.slice(0, 6));
    renderProductShelf('maisVendidosShelf', [...mockData.products].sort(() => Math.random() - 0.5).slice(0, 6));
    renderProductShelf('lancamentosShelf', [...mockData.products].reverse().slice(0, 6));
    
    // New shelves
    renderProductShelf('ferramentasShelf', mockData.products.filter(p => p.category.includes('Ferramenta')).slice(0, 8));
    renderProductShelf('rodasShelf', mockData.products.filter(p => p.category === 'Rodas e Peças').slice(0, 8));
    renderProductShelf('pneusShelf', mockData.products.filter(p => p.category === 'Pneus').slice(0, 8));
    renderProductShelf('epiShelf', mockData.products.filter(p => p.category === 'EPIs').slice(0, 8));
    renderProductShelf('stanleyShelf', mockData.products.filter(p => p.category === 'Stanley').slice(0, 8));
}

function renderProductShelf(containerId, products) {
    const container = document.getElementById(containerId);
    if (!container) return;
    
    // Use the unified product card markup for all shelves for consistent layout
    container.innerHTML = products.map(product => createProductCard(product)).join('');
    
    // Add event listeners
    container.querySelectorAll('.favorite-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(parseInt(btn.dataset.productId));
        });
    });
    
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(parseInt(btn.dataset.productId));
        });
    });
    
    // new buy button listeners
    container.querySelectorAll('.buy-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            addToCart(parseInt(btn.dataset.productId));
        });
    });
    
    container.querySelectorAll('.product-list-card').forEach(card => {
        card.addEventListener('click', () => {
            window.location.href = `produto.html?id=${card.dataset.productId}`;
        });
    });
}

// Add createProductCard helper used by other modules
function createProductCard(product) {
    // if product.image missing, fallback to a free image search (Unsplash) using product keywords
    let imgSrc = product.image || `https://source.unsplash.com/400x400/?tool,${encodeURIComponent((product.name||'tool').split(' ')[0])}`;

    // simplified card markup: no prices or numeric values (per instruction)
    return `
    <div class="product-card" data-product-id="${product.id}">
      <div class="media"><img src="${imgSrc}" alt="${product.name}"></div>
      <div class="info">
        <h3 class="name">${product.name}</h3>
        <p class="description">${product.description || product.category || ''}</p>
        <div class="actions">
          <button class="btn consult consult-button" aria-label="Consultar valor">Consultar valor</button>
          <button class="btn cart cart-button" data-product-id="${product.id}" aria-label="Adicionar ao carrinho">Adicionar ao carrinho</button>
        </div>
      </div>
    </div>
    `;
}

// Cart Management
function addToCart(productId) {
    const product = mockData.products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = state.cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        state.cart.push({ ...product, quantity: 1 });
    }
    
    localStorage.setItem('cart', JSON.stringify(state.cart));
    updateCartCount();
    showToast('Produto adicionado ao carrinho!', 'success');
}

function updateCartCount() {
    const count = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cartCount');
    if (badge) {
        badge.textContent = count;
        badge.classList.toggle('hidden', count === 0);
    }
}

// Favorites Management
function toggleFavorite(productId) {
    const index = state.favorites.indexOf(productId);
    if (index > -1) {
        state.favorites.splice(index, 1);
        showToast('Removido dos favoritos', 'info');
    } else {
        state.favorites.push(productId);
        showToast('Adicionado aos favoritos!', 'success');
    }
    
    localStorage.setItem('favorites', JSON.stringify(state.favorites));
    updateFavoritesCount();
    
    // Update UI
    document.querySelectorAll(`.favorite-btn[data-product-id="${productId}"]`).forEach(btn => {
        btn.classList.toggle('active');
        const svg = btn.querySelector('svg');
        svg.setAttribute('fill', btn.classList.contains('active') ? 'currentColor' : 'none');
    });
}

function updateFavoritesCount() {
    const count = state.favorites.length;
    const badge = document.getElementById('favoritesCount');
    if (badge) {
        badge.textContent = count;
        badge.classList.toggle('hidden', count === 0);
    }
}

// Floating Buttons
function initFloatingButtons() {
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTop.classList.remove('hidden');
        } else {
            backToTop.classList.add('hidden');
        }
    });
    
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Newsletter
function initNewsletterForm() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        showToast('Cadastro realizado com sucesso! Verifique seu e-mail.', 'success');
        form.reset();
    });
}

// Toast Notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: '✓',
        error: '✕',
        info: 'ⓘ'
    };
    
    toast.innerHTML = `
        <span class="text-2xl">${icons[type]}</span>
        <p class="text-sm font-medium text-gray-200">${message}</p>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Language Switcher Logic
function initLangSwitcher() {
    const langBtn = document.getElementById('langBtn');
    const langDropdown = document.getElementById('langDropdown');
    const mobileLangBtn = document.getElementById('mobile-lang-btn');

    if (!langBtn || !langDropdown) return;

    function toggleDropdown(e) {
        e.stopPropagation();
        langDropdown.classList.toggle('show');
    }

    langBtn.addEventListener('click', toggleDropdown);
    if(mobileLangBtn) mobileLangBtn.addEventListener('click', () => {
        // In mobile, we just show the language options inside the menu
        const langSection = document.getElementById('mobile-lang-section');
        if (langSection.childElementCount <= 1) { // Only populate once
            const links = langDropdown.innerHTML;
            langSection.insertAdjacentHTML('beforeend', links);
            langSection.querySelectorAll('a[data-lang]').forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    setLanguage(link.dataset.lang);
                    // Close menu after selection
                    document.body.classList.remove('menu-open');
                });
            });
        }
    });

    document.addEventListener('click', () => {
        langDropdown.classList.remove('show');
    });

    langDropdown.addEventListener('click', (e) => e.stopPropagation());

    langDropdown.querySelectorAll('a[data-lang]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const lang = link.dataset.lang;
            setLanguage(lang);
            langDropdown.classList.remove('show');
        });
    });
}

function setLanguage(lang) {
    if (!i18n[lang]) lang = 'pt-BR'; // Fallback
    localStorage.setItem('vibeToolsLang', lang);
    applyTranslations(lang);
    
    const currentLangEl = document.getElementById('currentLang');
    if (currentLangEl) {
        currentLangEl.textContent = lang.split('-')[0].toUpperCase();
    }
}

function applyTranslations(lang) {
    const translations = i18n[lang];
    if (!translations) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        if (translations[key]) {
            el.innerHTML = translations[key];
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        if (translations[key]) {
            el.placeholder = translations[key];
        }
    });
}

function loadLanguage() {
    const savedLang = localStorage.getItem('vibeToolsLang') || 'pt-BR';
    setLanguage(savedLang);
}

// Mobile Navigation Logic
function initMobileNav() {
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const overlay = document.getElementById('mobile-menu-overlay');
    const body = document.body;

    if (!hamburgerBtn || !closeMenuBtn || !overlay) return;

    const openMenu = () => body.classList.add('menu-open');
    const closeMenu = () => body.classList.remove('menu-open');

    hamburgerBtn.addEventListener('click', openMenu);
    closeMenuBtn.addEventListener('click', closeMenu);
    overlay.addEventListener('click', closeMenu);
}

// Swiper Initialization
function initHeroSwiper() {
    new Swiper('.heroSwiper', {
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
}

function initProductSwipers() {
    document.querySelectorAll('.productsSwiper').forEach(swiper => {
        // show 2 cards per row specifically for 'Ofertas do Dia' shelf
        const isOfertas = swiper.querySelector('#ofertasShelf') !== null;
        new Swiper(swiper, {
            slidesPerView: isOfertas ? 1.2 : 1.2,
            spaceBetween: 16,
            navigation: {
                nextEl: swiper.querySelector('.swiper-button-next'),
                prevEl: swiper.querySelector('.swiper-button-prev'),
            },
            breakpoints: isOfertas ? {
                640: { slidesPerView: 2, spaceBetween: 20 }, // <= tablets and up show 2
                768: { slidesPerView: 2, spaceBetween: 24 },
                1024: { slidesPerView: 2, spaceBetween: 24 } // desktop still 2 per row
            } : {
                640: { slidesPerView: 2, spaceBetween: 20 },
                768: { slidesPerView: 3, spaceBetween: 24 },
                1024: { slidesPerView: 4, spaceBetween: 24 },
            },
        });
    });
}

// Add small shop render + filter wiring (appended near initProductShelves or after DOMContentLoaded handlers)
function initHomeShop() {
    const shopContainer = document.getElementById('shopProducts');
    if (!shopContainer) return;

    let shown = 0;
    const perPage = 12;
    let currentList = [...mockData.products];

    function renderChunk(reset = false) {
        if (reset) { shown = 0; shopContainer.innerHTML = ''; }
        const chunk = currentList.slice(shown, shown + perPage);
        chunk.forEach(p => shopContainer.innerHTML += createProductCard(p));
        shown += chunk.length;
        attachShopButtons();
    }

    function attachShopButtons() {
        // buy/add buttons
        shopContainer.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.removeEventListener('click', shopAddListener);
            btn.addEventListener('click', shopAddListener);
        });
        shopContainer.querySelectorAll('.product-list-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // avoid clicks on buttons
                if (e.target.closest('button')) return;
                window.location.href = `produto.html?id=${card.dataset.productId}`;
            });
        });
    }

    function shopAddListener(e) {
        e.preventDefault();
        e.stopPropagation();
        const id = parseInt(this.dataset.productId);
        addToCart(id);
    }

    // Filters
    document.getElementById('applyShopFilters').addEventListener('click', () => {
        const filters = { price: [], brand: [], rating: [] };
        document.querySelectorAll('.filter-checkbox:checked').forEach(ch => {
            filters[ch.dataset.filter].push(ch.dataset.value);
        });
        const q = document.getElementById('shopSearch').value.trim().toLowerCase();
        currentList = mockData.products.filter(product => {
            if (q && !(product.name.toLowerCase().includes(q) || (product.brand||'').toLowerCase().includes(q))) return false;
            if (filters.price.length) {
                const inPrice = filters.price.some(range => {
                    const [min,max] = range.split('-').map(Number);
                    return product.price >= min && product.price <= max;
                });
                if (!inPrice) return false;
            }
            if (filters.brand.length && !filters.brand.includes(product.brand)) return false;
            if (filters.rating.length) {
                const minR = Math.min(...filters.rating.map(Number));
                if (product.rating < minR) return false;
            }
            return true;
        });
        renderChunk(true);
        showToast(`${currentList.length} produtos encontrados`, 'info');
    });

    document.getElementById('shopSearch').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            document.getElementById('applyShopFilters').click();
        }
    });

    document.getElementById('loadMoreShop').addEventListener('click', () => renderChunk());

    // initial load
    renderChunk(true);
}

// Export for use in other pages
window.vibeTools = {
    mockData,
    state,
    addToCart,
    toggleFavorite,
    showToast,
    createProductCard,
    tipIcons
};