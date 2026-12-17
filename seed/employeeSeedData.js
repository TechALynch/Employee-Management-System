const db = require('../db');
const { Employee } = require('../models/index');

// db.on('error', console.error.bind(console, 'MongoDB connection error:'));

const main = async () => {
    // Create an Employee instance
    const employee1 = new Employee({
        firstName: 'Anthony',
        lastName: 'Johnston',
        tel: '617-555-0111',
        email: 'user11@example.com',
        address: '108 Oak Street',
        position: 'Lead Security Officer',
        locationPreference: '535 Tremont Street',
        availability: false,
        hourlyPayRate: 25.0,
    });

    // Save the Employee instance to the database
    await employee1.save();

     const employee2 = new Employee({
        firstName: 'John',
        lastName: 'Smith',
        tel: '403-555-0112',
        email: 'user12@example.com',
        address: '123 Elm Street',
        position: 'Security Officer',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 20.0,
    });

    await employee2.save();

    const employee3 = new Employee({
        firstName: 'Emily',
        lastName: 'Johnson',
        tel: '406-555-0113',
        email: 'user13@example.com',
        address: '456 Oak Avenue',
        position: 'Security Supervisor',
        locationPreference: '535 Tremont Street',
        availability: false,
        hourlyPayRate: 22.0,
    });

    await employee3.save();

    const employee4 = new Employee({
        firstName: 'Michael',
        lastName: 'Davis',
        tel: '582-555-0114',
        email: 'user14@example.com',
        address: '789 Maple Lane',
        position: 'Security Guard',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 18.0,
    });

    await employee4.save();

    const employee5 = new Employee({
        firstName: 'Sarah',
        lastName: 'Anderson',
        tel: '617-555-0115',
        email: 'user15@example.com',
        address: '234 Oak Road',
        position: 'Security Officer',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 21.5,
    });

    await employee5.save();

    const employee6 = new Employee({
        firstName: 'William',
        lastName: 'Brown',
        tel: '617-555-0116',
        email: 'user16@example.com',
        address: '111 Pine Road',
        position: 'Security Supervisor',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 24.0,
    });

    await employee6.save();

    const employee7 = new Employee({
        firstName: 'Robert',
        lastName: 'Wilson',
        tel: '291-555-0117',
        email: 'user17@example.com',
        address: '321 Oak Street',
        position: 'Security Guard',
        locationPreference: '535 Tremont Street',
        availability: false,
        hourlyPayRate: 20.5,
    });

    await employee7.save();

    const employee8 = new Employee({
        firstName: 'Jennifer',
        lastName: 'Lee',
        tel: '508-555-0118',
        email: 'user18@example.com',
        address: '987 Elm Lane',
        position: 'Senior Security Officer',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 23.0,
    });

    await employee8.save();

    const employee9 = new Employee({
        firstName: 'Samuel',
        lastName: 'Garcia',
        tel: '617-555-0119',
        email: 'user19@example.com',
        address: '654 Pine Road',
        position: 'Security Officer',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 19.0,
    });

    await employee9.save();

    const employee10 = new Employee({
        firstName: 'Megan',
        lastName: 'Harris',
        tel: '617-555-0120',
        email: 'user20@example.com',
        address: '456 Cedar Street',
        position: 'Security Supervisor',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 25.0,
    });

    await employee10.save();

    const employee11 = new Employee({
        firstName: 'David',
        lastName: 'Martin',
        tel: '617-555-0121',
        email: 'user21@example.com',
        address: '876 Oak Road',
        position: 'Lead Security Officer',
        locationPreference: '535 Tremont Street',
        availability: false,
        hourlyPayRate: 27.0,
    });

    await employee11.save();

    const employee12 = new Employee({
        firstName: 'Sophia',
        lastName: 'Jackson',
        tel: '617-555-0122',
        email: 'user22@example.com',
        address: '567 Elm Avenue',
        position: 'Security Officer',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 20.0,
    });

    await employee12.save();

    const employee13 = new Employee({
        firstName: 'Liam',
        lastName: 'Moore',
        tel: '617-555-0123',
        email: 'user23@example.com',
        address: '777 Pine Road',
        position: 'Security Supervisor',
        locationPreference: '535 Tremont Street',
        availability: true,
        hourlyPayRate: 24.5,
    });

    await employee13.save();

    const employee14 = new Employee({
        firstName: 'Olivia',
        lastName: 'Thomas',
        tel: '617-555-0124',
        email: 'user24@example.com',
        address: '654 Oak Lane',
        position: 'Security Guard',
        locationPreference: '123 Main Street',
        availability: false,
        hourlyPayRate: 21.0,
    });

    await employee14.save();

    const employee15 = new Employee({
        firstName: 'Noah',
        lastName: 'Hernandez',
        tel: '617-555-0125',
        email: 'user25@example.com',
        address: '111 Maple Road',
        position: 'Security Officer',
        locationPreference: '123 Main Street',
        availability: true,
        hourlyPayRate: 22.0,
    });

    await employee15.save();

    const employee16 = new Employee({
        firstName: 'Emma',
        lastName: 'White',
        tel: '617-555-0126',
        email: 'user26@example.com',
        address: '123 Pine Street',
        position: 'Senior Security Officer',
        locationPreference: '123 Main Street',
        availability: false,
        hourlyPayRate: 26.0,
    });

    await employee16.save();

    const employee17 = new Employee({
        firstName: 'Ella',
        lastName: 'Wilson',
        tel: '617-555-0127',
        email: 'user27@example.com',
        address: '456 Cedar Avenue',
        position: 'Security Officer',
        locationPreference: '123 Main Street',
        availability: true,
        hourlyPayRate: 20.0,
    });

    await employee17.save();

    const employee18 = new Employee({
        firstName: 'James',
        lastName: 'Roberts',
        tel: '617-555-0128',
        email: 'user28@example.com',
        address: '789 Pine Lane',
        position: 'Lead Security Officer',
        locationPreference: '123 Main Street',
        availability: true,
        hourlyPayRate: 25.0,
    });

    await employee18.save();

    const employee19 = new Employee({
        firstName: 'Ava',
        lastName: 'Davis',
        tel: '123-555-0129',
        email: 'user29@example.com',
        address: '234 Maple Street',
        position: 'Security Supervisor',
        locationPreference: '123 Main Street',
        availability: false,
        hourlyPayRate: 22.0,
    });

    await employee19.save();

    const employee20 = new Employee({
        firstName: 'Daniel',
        lastName: 'Clark',
        tel: '234-555-0130',
        email: 'user30@example.com',
        address: '555 Elm Lane',
        position: 'Security Guard',
        locationPreference: '123 Main Street',
        availability: true,
        hourlyPayRate: 19.5,
    });

    await employee20.save();

    const employee21 = new Employee({
        firstName: 'Grace',
        lastName: 'Smith',
        tel: '345-555-0131',
        email: 'user31@example.com',
        address: '123 Pine Street',
        position: 'Senior Security Officer',
        locationPreference: '123 Main Street',
        availability: true,
        hourlyPayRate: 26.0,
    });
    await employee21.save();
    
    const employee22 = new Employee({
        firstName: 'Liam',
        lastName: 'Roberts',
        tel: '456-555-0132',
        email: 'user32@example.com',
        address: '987 Cedar Road',
        position: 'Security Officer',
        locationPreference: '789 Pine Road',
        availability: true,
        hourlyPayRate: 20.0,
    });
    await employee22.save();
    
    const employee23 = new Employee({
        firstName: 'Mia',
        lastName: 'Johnson',
        tel: '567-555-0133',
        email: 'user33@example.com',
        address: '654 Maple Lane',
        position: 'Security Supervisor',
        locationPreference: '789 Pine Road',
        availability: false,
        hourlyPayRate: 23.0,
    });
    await employee23.save();
    
    const employee24 = new Employee({
        firstName: 'Oliver',
        lastName: 'Davis',
        tel: '678-555-0134',
        email: 'user34@example.com',
        address: '333 Elm Street',
        position: 'Security Guard',
        locationPreference: '789 Pine Road',
        availability: true,
        hourlyPayRate: 21.5,
    });
    await employee24.save();
    
    const employee25 = new Employee({
        firstName: 'Emma',
        lastName: 'Wilson',
        tel: '789-555-0135',
        email: 'user35@example.com',
        address: '111 Cedar Lane',
        position: 'Lead Security Officer',
        locationPreference: '789 Pine Road',
        availability: false,
        hourlyPayRate: 27.0,
    });
    await employee25.save();
    
    const employee26 = new Employee({
        firstName: 'Noah',
        lastName: 'Brown',
        tel: '890-555-0136',
        email: 'user36@example.com',
        address: '876 Elm Avenue',
        position: 'Security Officer',
        locationPreference: '789 Pine Road',
        availability: true,
        hourlyPayRate: 20.0,
    });
    await employee26.save();
    
    const employee27 = new Employee({
        firstName: 'Sophia',
        lastName: 'Johnson',
        tel: '987-555-0137',
        email: 'user37@example.com',
        address: '777 Pine Road',
        position: 'Security Supervisor',
        locationPreference: '789 Pine Road',
        availability: true,
        hourlyPayRate: 24.5,
    });
    await employee27.save();
    
    const employee28 = new Employee({
        firstName: 'Liam',
        lastName: 'Roberts',
        tel: '876-555-0138',
        email: 'user38@example.com',
        address: '654 Oak Lane',
        position: 'Security Guard',
        locationPreference: '456 Cedar Avenue',
        availability: false,
        hourlyPayRate: 21.0,
    });
    await employee28.save();
    
    const employee29 = new Employee({
        firstName: 'Olivia',
        lastName: 'Thomas',
        tel: '765-555-0139',
        email: 'user39@example.com',
        address: '111 Maple Road',
        position: 'Security Officer',
        locationPreference: '456 Cedar Avenue',
        availability: true,
        hourlyPayRate: 22.0,
    });
    await employee29.save();
    
    const employee30 = new Employee({
        firstName: 'Noah',
        lastName: 'Hernandez',
        tel: '654-555-0140',
        email: 'user40@example.com',
        address: '123 Pine Street',
        position: 'Senior Security Officer',
        locationPreference: '456 Cedar Avenue',
        availability: false,
        hourlyPayRate: 26.0,
    });

    await employee30.save();

    const employee31 = new Employee({
        firstName: 'Isabella',
        lastName: 'Lopez',
        tel: '234-555-0141',
        email: 'user41@example.com',
        address: '456 Pine Avenue',
        position: 'Security Guard',
        locationPreference: '456 Cedar Avenue',
        availability: true,
        hourlyPayRate: 19.0,
    });
    await employee31.save();
    
    const employee32 = new Employee({
        firstName: 'Henry',
        lastName: 'Garcia',
        tel: '425-555-0142',
        email: 'user42@example.com',
        address: '789 Elm Street',
        position: 'Security Supervisor',
        locationPreference: '555 Elm Lane',
        availability: true,
        hourlyPayRate: 24.0,
    });
    await employee32.save();
    
    const employee33 = new Employee({
        firstName: 'Aria',
        lastName: 'Martinez',
        tel: '312-555-0143',
        email: 'user43@example.com',
        address: '333 Cedar Lane',
        position: 'Security Officer',
        locationPreference: '555 Elm Lane',
        availability: false,
        hourlyPayRate: 22.5,
    });
    await employee33.save();
    
    const employee34 = new Employee({
        firstName: 'Jack',
        lastName: 'Johnson',
        tel: '818-555-0144',
        email: 'user44@example.com',
        address: '777 Pine Street',
        position: 'Security Guard',
        locationPreference: '555 Elm Road',
        availability: true,
        hourlyPayRate: 20.5,
    });
    await employee34.save();
    
    const employee35 = new Employee({
        firstName: 'Evelyn',
        lastName: 'Thompson',
        tel: '202-555-0145',
        email: 'user45@example.com',
        address: '234 Elm Avenue',
        position: 'Lead Security Officer',
        locationPreference: '222 Oak Road',
        availability: false,
        hourlyPayRate: 28.0,
    });
    await employee35.save();
    
    const employee36 = new Employee({
        firstName: 'Oliver',
        lastName: 'Smith',
        tel: '303-555-0146',
        email: 'user46@example.com',
        address: '876 Cedar Street',
        position: 'Security Guard',
        locationPreference: '222 Oak Road',
        availability: true,
        hourlyPayRate: 21.0,
    });
    await employee36.save();
    
    const employee37 = new Employee({
        firstName: 'Ella',
        lastName: 'Anderson',
        tel: '415-555-0147',
        email: 'user47@example.com',
        address: '111 Oak Road',
        position: 'Security Officer',
        locationPreference: '222 Oak Road',
        availability: true,
        hourlyPayRate: 19.5,
    });
    await employee37.save();
    
    const employee38 = new Employee({
        firstName: 'William',
        lastName: 'Davis',
        tel: '512-555-0148',
        email: 'user48@example.com',
        address: '789 Elm Lane',
        position: 'Security Supervisor',
        locationPreference: '222 Oak Road',
        availability: false,
        hourlyPayRate: 23.0,
    });
    await employee38.save();
    
    const employee39 = new Employee({
        firstName: 'Mia',
        lastName: 'Moore',
        tel: '617-555-0149',
        email: 'user49@example.com',
        address: '456 Pine Lane',
        position: 'Lead Security Officer',
        locationPreference: '222 Oak Road',
        availability: true,
        hourlyPayRate: 27.0,
    });
    await employee39.save();
    
    const employee40 = new Employee({
        firstName: 'James',
        lastName: 'Roberts',
        tel: '305-555-0150',
        email: 'user50@example.com',
        address: '123 Elm Avenue',
        position: 'Security Officer',
        locationPreference: '333 Pine Street',
        availability: true,
        hourlyPayRate: 20.0,
    });
    await employee40.save();
    
    const employee41 = new Employee({
        firstName: 'Charlotte',
        lastName: 'Brown',
        tel: '408-555-0151',
        email: 'user51@example.com',
        address: '777 Oak Street',
        position: 'Security Guard',
        locationPreference: '333 Pine Street',
        availability: true,
        hourlyPayRate: 22.0,
    });
    await employee41.save();
    
    const employee42 = new Employee({
        firstName: 'Henry',
        lastName: 'Williams',
        tel: '213-555-0152',
        email: 'user52@example.com',
        address: '555 Elm Lane',
        position: 'Security Supervisor',
        locationPreference: '333 Pine Street',
        availability: false,
        hourlyPayRate: 24.0,
    });
    await employee42.save();
    
    const employee43 = new Employee({
        firstName: 'Aria',
        lastName: 'Lopez',
        tel: '404-555-0153',
        email: 'user53@example.com',
        address: '456 Pine Avenue',
        position: 'Security Officer',
        locationPreference: '777 Cedar Lane',
        availability: true,
        hourlyPayRate: 19.0,
    });
    await employee43.save();
    
    const employee44 = new Employee({
        firstName: 'Liam',
        lastName: 'Garcia',
        tel: '510-555-0154',
        email: 'user54@example.com',
        address: '789 Elm Street',
        position: 'Lead Security Officer',
        locationPreference: '777 Cedar Lane',
        availability: true,
        hourlyPayRate: 25.0,
    });
    await employee44.save();
    
    const employee45 = new Employee({
        firstName: 'Sophia',
        lastName: 'Martinez',
        tel: '786-555-0155',
        email: 'user55@example.com',
        address: '333 Cedar Lane',
        position: 'Security Guard',
        locationPreference: '777 Cedar Lane',
        availability: false,
        hourlyPayRate: 22.5,
    });
    await employee45.save();
    
    const employee46 = new Employee({
        firstName: 'Lucas',
        lastName: 'Johnson',
        tel: '702-555-0156',
        email: 'user56@example.com',
        address: '777 Pine Street',
        position: 'Security Officer',
        locationPreference: '777 Cedar Lane',
        availability: true,
        hourlyPayRate: 20.5,
    });
    await employee46.save();
    
    const employee47 = new Employee({
        firstName: 'Olivia',
        lastName: 'Thompson',
        tel: '305-555-0157',
        email: 'user57@example.com',
        address: '234 Elm Avenue',
        position: 'Lead Security Officer',
        locationPreference: '888 Elm Street',
        availability: false,
        hourlyPayRate: 28.0,
    });
    await employee47.save();
    
    const employee48 = new Employee({
        firstName: 'Elijah',
        lastName: 'Smith',
        tel: '212-555-0158',
        email: 'user58@example.com',
        address: '876 Cedar Street',
        position: 'Security Guard',
        locationPreference: '888 Elm Street',
        availability: true,
        hourlyPayRate: 21.0,
    });
    await employee48.save();
    
    const employee49 = new Employee({
        firstName: 'Ava',
        lastName: 'Davis',
        tel: '972-555-0159',
        email: 'user59@example.com',
        address: '111 Oak Road',
        position: 'Security Officer',
        locationPreference: '888 Elm Street',
        availability: true,
        hourlyPayRate: 19.5,
    });
    await employee49.save();
    
    const employee50 = new Employee({
        firstName: 'William',
        lastName: 'Moore',
        tel: '213-555-0160',
        email: 'user60@example.com',
        address: '789 Elm Lane',
        position: 'Security Supervisor',
        locationPreference: '999 Pine Lane',
        availability: false,
        hourlyPayRate: 23.0,
    });
    
    await employee50.save();    

};

const run = async () => {
    await main();
    db.close();
};

run();
