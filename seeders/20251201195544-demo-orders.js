'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();

    // 1) Inserir usuário demo
    await queryInterface.bulkInsert(
      'Users',
      [
        {
          email: 'demo@demo.com',
          passwordHash: 'hash_fake',
          createdAt: now,
          updatedAt: now
        }
      ],
      {}
    );

    // 2) Buscar o usuário que acabamos de inserir
    const [users] = await queryInterface.sequelize.query(
      "SELECT id FROM `Users` WHERE email = 'demo@demo.com' LIMIT 1;"
    );
    const userId = users[0].id;

    // 3) Inserir pedido
    await queryInterface.bulkInsert(
      'Orders',
      [
        {
          value: 100.0,
          creationDate: now,
          userId,
          createdAt: now,
          updatedAt: now
        }
      ],
      {}
    );

    // 4) Buscar o pedido criado
    const [orders] = await queryInterface.sequelize.query(
      `SELECT id FROM \`Orders\` WHERE userId = ${userId} LIMIT 1;`
    );
    const orderId = orders[0].id;

    // 5) Inserir itens
    await queryInterface.bulkInsert(
      'Items',
      [
        {
          orderId,
          productId: 1,
          quantity: 2,
          price: 20.0,
          createdAt: now,
          updatedAt: now
        },
        {
          orderId,
          productId: 2,
          quantity: 3,
          price: 20.0,
          createdAt: now,
          updatedAt: now
        }
      ],
      {}
    );
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Items', null, {});
    await queryInterface.bulkDelete('Orders', null, {});
    await queryInterface.bulkDelete('Users', { email: 'demo@demo.com' }, {});
  }
};
