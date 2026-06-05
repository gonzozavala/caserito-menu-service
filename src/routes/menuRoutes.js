import express from 'express';

import menuItems from '../data/menuData.js';

const router = express.Router();

router.get('/', (req, res) => {
  const { type, subType, ids } = req.query;

  let filteredItems = [...menuItems];

  if (type) {
    filteredItems = filteredItems.filter(item =>
      item.type.toLowerCase() === type.toLowerCase()
    );
  }

  if (subType) {
    filteredItems = filteredItems.filter(item =>
      item.subType && item.subType.toLowerCase() === subType.toLowerCase()
    );
  }

  if (ids) {
    const idList = ids.split(',').map(id => id.trim());
    filteredItems = filteredItems.filter(item =>
      idList.includes(item.id)
    );
  }

  const groupedByType = filteredItems.reduce((acc, item) => {
    if (!acc[item.type]) {
      acc[item.type] = [];
    }

    acc[item.type].push(item);
    return acc;
  }, {});

  res.json({
    success: true,
    version: "1.0",
    timestamp: new Date().toISOString(),
    totalItems: menuItems.length,
    filteredCount: filteredItems.length,
    filtersApplied: {
      type: type || null,
      subType: subType || null,
      ids: ids || null
    },
    data: {
      menu: filteredItems,
      groupedByType: groupedByType
    }
  });
});

export default router;
