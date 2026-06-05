const menuItems = [
  // ==================== EMPANADAS CLÁSICAS ====================
  {
    "id": "emp_clasica_001",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Mendocina",
    "ingredients": ["carne picada", "cebolla", "aceitunas", "huevo"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_002",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Carne Dulce",
    "ingredients": ["carne picada", "cebolla", "huevo", "pasas de uva"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_003",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Picante",
    "ingredients": ["carne picada", "tomate", "cebolla", "huevo", "putaparió", "pimientos"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_004",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Pollo",
    "ingredients": ["pollo", "verdeo", "cebolla", "salsa blanca"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_005",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Pollo con Mostaza",
    "ingredients": ["pollo", "mostaza", "cebolla", "miel"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_006",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Humita",
    "ingredients": ["choclo", "pimientos", "cebolla", "mozzarella", "salsa blanca"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_007",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Jamón y Muzza",
    "ingredients": ["jamón", "mozzarella"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_008",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Espinaca",
    "ingredients": ["espinaca", "cebolla", "mozzarella", "salsa blanca"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_009",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Panceta",
    "ingredients": ["panceta ahumada", "jamón cocido", "verdeo", "mozzarella"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_010",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Roquefort",
    "ingredients": ["roquefort", "apio", "mozzarella"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_011",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Ratatouille",
    "ingredients": ["berenjenas", "zucchini", "pimientos", "mozzarella"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_012",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Cebolla y Queso",
    "ingredients": ["cebolla", "mozzarella"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_013",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Salame y Queso",
    "ingredients": ["salame", "parmesano", "morrón asado", "aceitunas negras", "mozzarella"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_clasica_014",
    "type": "EMPANADA",
    "subType": "Clasica",
    "isSpecial": false,
    "name": "Mediterránea",
    "ingredients": ["tomates secos", "albahaca", "mozzarella", "aceitunas negras"],
    "price": 2000,
    "img": "/images/empanada-default.jpg"
  },
  // ==================== EMPANADAS PREMIUM ====================
  {
    "id": "emp_premium_001",
    "type": "EMPANADA",
    "subType": "Premium",
    "isSpecial": false,
    "name": "Salteña",
    "ingredients": ["carne cortada a cuchillo", "cebolla", "papa", "huevo", "pimientos", "verdeo"],
    "price": 2500,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_premium_002",
    "type": "EMPANADA",
    "subType": "Premium",
    "isSpecial": false,
    "name": "Criolla",
    "ingredients": ["carne cortada a cuchillo", "cebolla", "huevo", "verdeo", "pimientos", "aceitunas"],
    "price": 2500,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_premium_003",
    "type": "EMPANADA",
    "subType": "Premium",
    "isSpecial": false,
    "name": "Matambre",
    "ingredients": ["matambre", "cebolla", "verdeo", "huevos"],
    "price": 2500,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_premium_004",
    "type": "EMPANADA",
    "subType": "Premium",
    "isSpecial": false,
    "name": "Bondiola BBQ",
    "ingredients": ["bondiola braseada", "cebolla morada", "barbacoa"],
    "price": 2500,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_premium_005",
    "type": "EMPANADA",
    "subType": "Premium",
    "isSpecial": false,
    "name": "Tapa de asado",
    "ingredients": ["tapa de asado braseada", "cebolla"],
    "price": 2500,
    "img": "/images/empanada-default.jpg"
  },
  {
    "id": "emp_premium_006",
    "type": "EMPANADA",
    "subType": "Premium",
    "isSpecial": false,
    "name": "Vacío de ternera",
    "ingredients": ["vacío", "ajo y perejil asado", "provolone"],
    "price": 2500,
    "img": "/images/empanada-default.jpg"
  },
  // ==================== PIZZAS 4 PORCIONES ====================
  {
    "id": "pizza_4p_001",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Mozzarella",
    "ingredients": ["mozzarella", "orégano", "aceitunas"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_002",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Napolitana",
    "ingredients": ["mozzarella", "tomate", "orégano", "ajo", "aceitunas"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_003",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "4 quesos",
    "ingredients": ["mozzarella", "sardo", "roquefort", "provolone", "aceitunas negras"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_004",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Fugazzeta",
    "ingredients": ["mozzarella", "cebolla", "orégano", "aceitunas"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_005",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Margarita",
    "ingredients": ["mozzarella", "albahaca", "tomates cherry", "sardo", "aceitunas negras"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_006",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Especial",
    "ingredients": ["mozzarella", "jamón", "morrón", "orégano", "aceitunas"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_007",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Rúcula",
    "ingredients": ["mozzarella", "rúcula", "tomates cherry", "sardo", "aceitunas negras"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_008",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Panceta",
    "ingredients": ["mozzarella", "panceta ahumada", "verdeo", "aceitunas negras"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_4p_009",
    "type": "PIZZA",
    "subType": "4P",
    "isSpecial": false,
    "name": "Salame",
    "ingredients": ["mozzarella", "salame", "morrón", "huevo", "aceitunas negras"],
    "price": 10000,
    "img": "/images/pizza-default.jpg"
  },
  // ==================== PIZZAS 8 PORCIONES ====================
  {
    "id": "pizza_8p_001",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Mozzarella",
    "ingredients": ["mozzarella", "orégano", "aceitunas"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_002",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Napolitana",
    "ingredients": ["mozzarella", "tomate", "orégano", "ajo", "aceitunas"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_003",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "4 quesos",
    "ingredients": ["mozzarella", "sardo", "roquefort", "provolone", "aceitunas negras"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_004",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Fugazzeta",
    "ingredients": ["mozzarella", "cebolla", "orégano", "aceitunas"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_005",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Margarita",
    "ingredients": ["mozzarella", "albahaca", "tomates cherry", "sardo", "aceitunas negras"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_006",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Especial",
    "ingredients": ["mozzarella", "jamón", "morrón", "orégano", "aceitunas"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_007",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Rúcula",
    "ingredients": ["mozzarella", "rúcula", "tomates cherry", "sardo", "aceitunas negras"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_008",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Panceta",
    "ingredients": ["mozzarella", "panceta ahumada", "verdeo", "aceitunas negras"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  {
    "id": "pizza_8p_009",
    "type": "PIZZA",
    "subType": "8P",
    "isSpecial": false,
    "name": "Salame",
    "ingredients": ["mozzarella", "salame", "morrón", "huevo", "aceitunas negras"],
    "price": 17000,
    "img": "/images/pizza-default.jpg"
  },
  // ==================== BEBIDAS ====================
  {
    "id": "drink_001",
    "type": "DRINK",
    "subType": "Soda",
    "isSpecial": false,
    "name": "Coca-Cola 250 ml",
    "ingredients": null,
    "price": 1500,
    "img": "/images/drink-default.jpg"
  }
];

export default menuItems;
