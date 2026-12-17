const db = require('../db');
const { Client } = require('../models/index');

// db.on('error', console.error.bind(console, 'MongoDB connection error:'));

const main = async () => {

    // Create a Client instance
    const client1 = new Client({
        establishmentName: 'Cyclorama',
        firstName: 'John',
        lastName: 'Doe',
        tel: '839-555-0101',
        email: 'user01@example.com',
        contractAddress: '535 Tremont Street',
        contractTotal: 50000,
    });

    // Save the Client instance to the database
    await client1.save();

    const client2 = new Client({
        establishmentName: 'Security Solutions Inc.',
        firstName: 'Jane',
        lastName: 'Smith',
        tel: '617-555-0102',
        email: 'user02@example.com',
        contractAddress: '123 Main Street',
        contractTotal: 75000,
    });

    await client2.save();

    const client3 = new Client({
        establishmentName: 'Safe Haven Mall',
        firstName: 'Robert',
        lastName: 'Johnson',
        tel: '372-555-0103',
        email: 'user03@example.com',
        contractAddress: '789 Pine Road',
        contractTotal: 60000,
    });

    await client3.save();

    const client4 = new Client({
        establishmentName: 'City Park Apartments',
        firstName: 'Maria',
        lastName: 'Garcia',
        tel: '617-555-0104',
        email: 'user04@example.com',
        contractAddress: '456 Cedar Avenue',
        contractTotal: 35000,
    });

    await client4.save();

    const client5 = new Client({
        establishmentName: 'TechHub Inc.',
        firstName: 'Michael',
        lastName: 'Davis',
        tel: '283-555-0105',
        email: 'user05@example.com',
        contractAddress: '555 Elm Lane',
        contractTotal: 80000,
    });

    await client5.save();

    const client6 = new Client({
        establishmentName: 'Sunset Mall',
        firstName: 'Sophia',
        lastName: 'Johnson',
        tel: '283-555-0106',
        email: 'user06@example.com',
        contractAddress: '222 Oak Road',
        contractTotal: 60000,
    });

    await client6.save();

    const client7 = new Client({
        establishmentName: 'ABC Corporation',
        firstName: 'Daniel',
        lastName: 'Williams',
        tel: '384-555-0107',
        email: 'user07@example.com',
        contractAddress: '333 Pine Street',
        contractTotal: 45000,
    });

    await client7.save();

    const client8 = new Client({
        establishmentName: 'XYZ Enterprises',
        firstName: 'Melissa',
        lastName: 'Brown',
        tel: '382-555-0108',
        email: 'user08@example.com',
        contractAddress: '777 Cedar Lane',
        contractTotal: 60000,
    });

    await client8.save();

    const client9 = new Client({
        establishmentName: 'Sunrise Hospital',
        firstName: 'David',
        lastName: 'Taylor',
        tel: '123-555-0109',
        email: 'user09@example.com',
        contractAddress: '888 Elm Street',
        contractTotal: 70000,
    });

    await client9.save();

    const client10 = new Client({
        establishmentName: 'Riverfront Apartments',
        firstName: 'Emily',
        lastName: 'Miller',
        tel: '984-555-0110',
        email: 'user10@example.com',
        contractAddress: '999 Pine Lane',
        contractTotal: 55000,
    });

    await client10.save();
};

const run = async () => {
    await main();
    db.close();
};

run();
