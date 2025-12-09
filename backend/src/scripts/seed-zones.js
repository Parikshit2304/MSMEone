const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedDatabase() {
  await prisma.license.deleteMany();
  const licenseCount = await prisma.license.count();
  if (licenseCount === 0) {
    console.log('No licenses found. Seeding database...');

    const licenses = [
      {
        title: 'Udyam Registration',
        description: 'MSME registration certificate for small scale industries',
        status: 'Active',
        type: 'Registration',
        category: 'Mandatory',
        details: {
          'License Number': 'UDYAM-DL-06-0012345',
          'Issued': '2024-01-15',
          'Valid Until': 'Lifetime',
          'Authority': 'Ministry of MSME',
        },
      },
      {
        title: 'GST Registration',
        description: 'Goods and Services Tax registration',
        status: 'Active',
        type: 'Registration',
        category: 'Mandatory',
        details: {
          'License Number': '07ABCDE1234F1Z5',
          'Issued': '2023-01-20',
          'Valid Until': 'Annual Return Due',
          'Authority': 'GST Council',
          'Renewal Fee': '₹500',
        },
      },
      {
        title: 'GST Return',
        description: 'Monthly GST Return Filing (GSTR-3B)',
        status: 'Pending',
        type: 'Filing',
        category: 'Mandatory',
        details: {
          'Return Type': 'GSTR-3B',
          'Due Date': '20th of every month',
          'Authority': 'GST Council',
          'Required Documents': 'Sales Register, Purchase Register, GST Payments',
        },
      },
      {
        title: 'FSSAI License',
        description: 'Food Safety and Standards Authority license',
        status: 'Expiring',
        type: 'License',
        category: 'Industry Specific',
        details: {
          'License Number': '12345678901234',
          'Issued': '2022-09-15',
          'Valid Until': '2025-09-15',
          'Renewal Due': '2025-09-15',
          'Authority': 'Food Safety Authority',
          'Renewal Fee': '₹2,000',
        },
      },
      {
        title: 'DPCC Consent',
        description: 'Delhi Pollution Control Committee clearance',
        status: 'Active',
        type: 'Certificate',
        category: 'Mandatory',
        details: {
          'License Number': 'DPCC/CTE/2024/12345',
          'Issued': '2024-03-10',
          'Valid Until': '2029-03-09',
          'Authority': 'DPCC',
        },
      },
      {
        title: 'Fire NOC',
        description: 'Fire Safety No Objection Certificate',
        status: 'Pending',
        type: 'Certificate',
        category: 'Industry Specific',
        details: {
          'Application Number': 'FIRE/NOC/2024/56789',
          'Issued': '2024-06-01',
          'Valid Until': '2025-05-31',
          'Authority': 'Delhi Fire Service',
        },
      },
      {
        title: 'Factory License',
        description: 'Registration and License under the Factories Act',
        status: 'Active',
        type: 'License',
        category: 'Industry Specific',
        details: {
          'License Number': 'FACTORY/DELHI/2024/4321',
          'Issued': '2024-01-01',
          'Valid Until': '2025-12-31',
          'Authority': 'Labour Department, Govt. of Delhi',
          'Renewal Fee': '₹5,000',
        },
      },
    ];

    for (const license of licenses) {
      await prisma.license.create({ data: license });
    }

    console.log('✅ Database seeded successfully with licenses!');
  } else {
    console.log('Database already contains licenses. Skipping seed.');
  }
}

async function seedZones() {
  console.log('🏭 Seeding Smart Industrial Zones...');

  // Clear existing data
  await prisma.infraAsset.deleteMany();
  await prisma.trainingSession.deleteMany();
  await prisma.smartZone.deleteMany();
  await prisma.creditOffer.deleteMany();
  // Create Smart Zones
  const zones = await prisma.smartZone.createMany({
data : [
  {
    name: "Jhandewallan Flatted Factory",
    code: "JHW",
    description: "Industrial hub near Karol Bagh, known for small-scale factories and wholesale trade.",
    address: "Jhandewallan Flatted Factory, Karol Bagh, New Delhi - 110005",
    pinCodes: ["110005"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.205, 28.648], [77.215, 28.648], [77.215, 28.640], [77.205, 28.640], [77.205, 28.648]]]
    },
    centerLat: 28.6448,
    centerLng: 77.2097,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro nearby"
    },
    contactOfficer: "Rakesh Sharma",
    contactPhone: "011-11111111",
    contactEmail: "jhw.zone@delhi.gov.in"
  },
  {
    name: "Shahzada Bagh Industrial Area",
    code: "SHB",
    description: "Old industrial cluster with focus on small-scale manufacturing and trade.",
    address: "Shahzada Bagh Industrial Area, Inderlok, Delhi - 110035",
    pinCodes: ["110035"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.178, 28.678], [77.188, 28.678], [77.188, 28.670], [77.178, 28.670], [77.178, 28.678]]]
    },
    centerLat: 28.7041,
    centerLng: 77.1025,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Average",
      publicTransport: "Metro connectivity"
    },
    contactOfficer: "Anita Verma",
    contactPhone: "011-22222222",
    contactEmail: "shb.zone@delhi.gov.in"
  },
  {
    name: "Rajasthan Udyog Nagar G.T. K Road",
    code: "RUN",
    description: "Industrial estate along GT Karnal Road with mixed-use industries.",
    address: "Rajasthan Udyog Nagar, GT Karnal Road, Delhi - 110033",
    pinCodes: ["110033"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.222, 28.673], [77.232, 28.673], [77.232, 28.665], [77.222, 28.665], [77.222, 28.673]]]
    },
    centerLat: 28.6692,
    centerLng: 77.2265,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Developing",
      roadAccess: "Excellent",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Mukesh Gupta",
    contactPhone: "011-33333333",
    contactEmail: "run.zone@delhi.gov.in"
  },
  {
    name: "SMA Co-op. Industrial Estate G.T. K Road",
    code: "SMA",
    description: "Co-operative industrial estate on GT Karnal Road, hosting various small to medium enterprises.",
    address: "SMA Co-op. Industrial Estate, GT Karnal Road, Delhi - 110033",
    pinCodes: ["110033"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.210, 28.679], [77.220, 28.679], [77.220, 28.670], [77.210, 28.670], [77.210, 28.679]]]
    },
    centerLat: 28.6745,
    centerLng: 77.2156,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Sunil Kumar",
    contactPhone: "011-44444444",
    contactEmail: "sma.zone@delhi.gov.in"
  },
  {
    name: "SSI Industrial Area G.T.K road",
    code: "SSI",
    description: "A dedicated area for Small Scale Industries (SSI) located along the GT Karnal road.",
    address: "SSI Industrial Area, GT Karnal Road, Delhi - 110033",
    pinCodes: ["110033"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.213, 28.687], [77.223, 28.687], [77.223, 28.678], [77.213, 28.678], [77.213, 28.687]]]
    },
    centerLat: 28.6823,
    centerLng: 77.2187,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Priya Singh",
    contactPhone: "011-55555555",
    contactEmail: "ssi.zone@delhi.gov.in"
  },
  {
    name: "G.T. Karnal Road Industrial Area",
    code: "GTK",
    description: "A large and diverse industrial area stretching along the historic Grand Trunk (GT) Karnal Road.",
    address: "G.T. Karnal Road Industrial Area, Delhi - 110033",
    pinCodes: ["110033"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.210, 28.698], [77.220, 28.698], [77.220, 28.689], [77.210, 28.689], [77.210, 28.698]]]
    },
    centerLat: 28.6934,
    centerLng: 77.2145,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Excellent",
      publicTransport: "Bus and Metro"
    },
    contactOfficer: "Amit Patel",
    contactPhone: "011-66666666",
    contactEmail: "gtk.zone@delhi.gov.in"
  },
  {
    name: "Okhla Industrial Area Ph.I, II, III",
    code: "OKH",
    description: "One of Delhi's largest and most prominent industrial and commercial hubs, divided into three phases.",
    address: "Okhla Industrial Area, New Delhi - 110020",
    pinCodes: ["110020"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.275, 28.535], [77.285, 28.535], [77.285, 28.525], [77.275, 28.525], [77.275, 28.535]]]
    },
    centerLat: 28.5305,
    centerLng: 77.2800,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Excellent",
      publicTransport: "Metro connectivity"
    },
    contactOfficer: "Geeta Mehra",
    contactPhone: "011-77777777",
    contactEmail: "okh.zone@delhi.gov.in"
  },
  {
    name: "Mohan Co-op Industrial Area",
    code: "MOH",
    description: "A modern industrial estate on Mathura Road, known for corporate offices and high-tech industries.",
    address: "Mohan Co-op Industrial Area, Mathura Road, New Delhi - 110044",
    pinCodes: ["110044"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.296, 28.529], [77.306, 28.529], [77.306, 28.520], [77.296, 28.520], [77.296, 28.529]]]
    },
    centerLat: 28.5245,
    centerLng: 77.3012,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Excellent",
      sewerage: "Connected",
      roadAccess: "Excellent",
      publicTransport: "Metro nearby"
    },
    contactOfficer: "Vijay Kumar",
    contactPhone: "011-88888888",
    contactEmail: "moh.zone@delhi.gov.in"
  },
  {
    name: "Najafgarh Road Industrial Area",
    code: "NAJ",
    description: "Industrial belt along Najafgarh Road, housing a mix of manufacturing and service industries.",
    address: "Najafgarh Road Industrial Area, Delhi - 110015",
    pinCodes: ["110015"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.018, 28.620], [77.028, 28.620], [77.028, 28.611], [77.018, 28.611], [77.018, 28.620]]]
    },
    centerLat: 28.6156,
    centerLng: 77.0234,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Average",
      publicTransport: "Metro and Bus"
    },
    contactOfficer: "Deepak Jain",
    contactPhone: "011-99999999",
    contactEmail: "naj.zone@delhi.gov.in"
  },
  {
    name: "DLF Kirti Nagar Industrial Area",
    code: "KIR",
    description: "Famous for its furniture market, this area also has light manufacturing and industrial units.",
    address: "DLF Industrial Area, Kirti Nagar, New Delhi - 110015",
    pinCodes: ["110015"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.140, 28.656], [77.150, 28.656], [77.150, 28.647], [77.140, 28.647], [77.140, 28.656]]]
    },
    centerLat: 28.6512,
    centerLng: 77.1456,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro connectivity"
    },
    contactOfficer: "Sanjay Arora",
    contactPhone: "011-10101010",
    contactEmail: "kir.zone@delhi.gov.in"
  },
  {
    name: "Tilak Nagar Industrial Area",
    code: "TIL",
    description: "A smaller industrial cluster in West Delhi with a variety of small-scale workshops and factories.",
    address: "Tilak Nagar Industrial Area, New Delhi - 110018",
    pinCodes: ["110018"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.088, 28.647], [77.098, 28.647], [77.098, 28.638], [77.088, 28.638], [77.088, 28.647]]]
    },
    centerLat: 28.6423,
    centerLng: 77.0934,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Average",
      publicTransport: "Metro nearby"
    },
    contactOfficer: "Meena Kumari",
    contactPhone: "011-12121212",
    contactEmail: "til.zone@delhi.gov.in"
  },
  {
    name: "Anand Parbat Industrial Area",
    code: "ANA",
    description: "One of the oldest industrial areas in Delhi, located on a hilly ridge.",
    address: "Anand Parbat Industrial Area, New Delhi - 110005",
    pinCodes: ["110005"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.157, 28.658], [77.167, 28.658], [77.167, 28.649], [77.157, 28.649], [77.157, 28.658]]]
    },
    centerLat: 28.6534,
    centerLng: 77.1623,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Upgrading",
      roadAccess: "Average",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Harish Rawat",
    contactPhone: "011-13131313",
    contactEmail: "ana.zone@delhi.gov.in"
  },
  {
    name: "Mayapuri Ph. I II",
    code: "MAY",
    description: "Large industrial area in West Delhi known for heavy industries, scrap market, and automobile services.",
    address: "Mayapuri Industrial Area, New Delhi - 110064",
    pinCodes: ["110064"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.118, 28.649], [77.128, 28.649], [77.128, 28.640], [77.118, 28.640], [77.118, 28.649]]]
    },
    centerLat: 28.6445,
    centerLng: 77.1234,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro and Bus"
    },
    contactOfficer: "Rajesh Prasad",
    contactPhone: "011-14141414",
    contactEmail: "may.zone@delhi.gov.in"
  },
  {
    name: "Naraina Industrial Area Ph-I II",
    code: "NAR",
    description: "A well-planned industrial area with a mix of industries including electronics, printing, and manufacturing.",
    address: "Naraina Industrial Area, New Delhi - 110028",
    pinCodes: ["110028"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.129, 28.628], [77.139, 28.628], [77.139, 28.619], [77.129, 28.619], [77.129, 28.628]]]
    },
    centerLat: 28.6234,
    centerLng: 77.1345,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Excellent",
      sewerage: "Connected",
      roadAccess: "Excellent",
      publicTransport: "Metro connectivity"
    },
    contactOfficer: "Sunita Devi",
    contactPhone: "011-15151515",
    contactEmail: "nar.zone@delhi.gov.in"
  },
  {
    name: "Udyog Nagar Rohtak Road",
    code: "UDY",
    description: "Industrial zone located on Rohtak Road, primarily housing manufacturing units for plastics and footwear.",
    address: "Udyog Nagar, Rohtak Road, Delhi - 110041",
    pinCodes: ["110041"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.079, 28.680], [77.089, 28.680], [77.089, 28.671], [77.079, 28.671], [77.079, 28.680]]]
    },
    centerLat: 28.6756,
    centerLng: 77.0845,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro nearby"
    },
    contactOfficer: "Manoj Tiwari",
    contactPhone: "011-16161616",
    contactEmail: "udy.zone@delhi.gov.in"
  },
  {
    name: "Wazirpur Industrial Area",
    code: "WAZ",
    description: "Known for steel and utensil manufacturing, this is a major industrial hub in North Delhi.",
    address: "Wazirpur Industrial Area, Delhi - 110052",
    pinCodes: ["110052"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.158, 28.706], [77.168, 28.706], [77.168, 28.697], [77.158, 28.697], [77.158, 28.706]]]
    },
    centerLat: 28.7012,
    centerLng: 77.1634,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro and Bus"
    },
    contactOfficer: "Anjali Mehta",
    contactPhone: "011-17171717",
    contactEmail: "waz.zone@delhi.gov.in"
  },
  {
    name: "Lawrence Road Industrial Area",
    code: "LAW",
    description: "A well-established industrial area with a focus on food processing, chemicals, and engineering goods.",
    address: "Lawrence Road Industrial Area, Delhi - 110035",
    pinCodes: ["110035"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.177, 28.698], [77.187, 28.698], [77.187, 28.689], [77.177, 28.689], [77.177, 28.698]]]
    },
    centerLat: 28.6934,
    centerLng: 77.1823,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro connectivity"
    },
    contactOfficer: "Vikram Singh",
    contactPhone: "011-18181818",
    contactEmail: "law.zone@delhi.gov.in"
  },
  {
    name: "Mangolpuri Industrial Area Ph.I II",
    code: "MAN",
    description: "Large industrial area in North West Delhi, comprising a wide range of industries in two phases.",
    address: "Mangolpuri Industrial Area, Delhi - 110083",
    pinCodes: ["110083"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.058, 28.687], [77.068, 28.687], [77.068, 28.678], [77.058, 28.678], [77.058, 28.687]]]
    },
    centerLat: 28.6823,
    centerLng: 77.0634,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Developing",
      roadAccess: "Average",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Kavita Choudhary",
    contactPhone: "011-19191919",
    contactEmail: "man.zone@delhi.gov.in"
  },
  {
    name: "North of G.T. Road Shahdara Jhilmil Industrial Area",
    code: "JHI",
    description: "An industrial cluster in East Delhi, known for its diverse small and medium-scale manufacturing units.",
    address: "Jhilmil Industrial Area, Shahdara, Delhi - 110095",
    pinCodes: ["110095"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.288, 28.676], [77.298, 28.676], [77.298, 28.667], [77.288, 28.667], [77.288, 28.676]]]
    },
    centerLat: 28.6712,
    centerLng: 77.2934,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Good",
      publicTransport: "Metro and Bus"
    },
    contactOfficer: "Alok Nath",
    contactPhone: "011-20202020",
    contactEmail: "jhi.zone@delhi.gov.in"
  },
  {
    name: "Friends Colony Industrial Area Shahdara",
    code: "FRI",
    description: "A compact industrial area in Shahdara with a mix of commercial and industrial establishments.",
    address: "Friends Colony Industrial Area, Shahdara, Delhi - 110095",
    pinCodes: ["110095"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.277, 28.668], [77.287, 28.668], [77.287, 28.659], [77.277, 28.659], [77.277, 28.668]]]
    },
    centerLat: 28.6634,
    centerLng: 77.2823,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Average",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Pooja Khanna",
    contactPhone: "011-21212121",
    contactEmail: "fri.zone@delhi.gov.in"
  },
  {
    name: "Patparganj Industrial Area",
    code: "PAT",
    description: "A well-planned modern industrial area in East Delhi, home to many printing presses and corporate offices.",
    address: "Patparganj Industrial Area, Delhi - 110092",
    pinCodes: ["110092"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.307, 28.649], [77.317, 28.649], [77.317, 28.640], [77.307, 28.640], [77.307, 28.649]]]
    },
    centerLat: 28.6445,
    centerLng: 77.3123,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Excellent",
      sewerage: "Connected",
      roadAccess: "Excellent",
      publicTransport: "Metro connectivity"
    },
    contactOfficer: "Ashok Varma",
    contactPhone: "011-23232323",
    contactEmail: "pat.zone@delhi.gov.in"
  },
  {
    name: "Narela Industrial Estate",
    code: "NAE",
    description: "A large, developing industrial estate in North Delhi, planned to de-congest older industrial areas.",
    address: "Narela Industrial Estate, Delhi - 110040",
    pinCodes: ["110040"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.090, 28.820], [77.100, 28.820], [77.100, 28.811], [77.090, 28.811], [77.090, 28.820]]]
    },
    centerLat: 28.8155,
    centerLng: 77.0950,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Developing",
      sewerage: "Developing",
      roadAccess: "Good",
      publicTransport: "Bus and Rail"
    },
    contactOfficer: "Ravi Shankar",
    contactPhone: "011-24242424",
    contactEmail: "nae.zone@delhi.gov.in"
  },
  {
    name: "Bawana Industrial Estate",
    code: "BAW",
    description: "One of Asia's largest industrial areas, established to relocate polluting industries from residential areas.",
    address: "Bawana Industrial Estate, Delhi - 110039",
    pinCodes: ["110039"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.050, 28.780], [77.060, 28.780], [77.060, 28.771], [77.050, 28.771], [77.050, 28.780]]]
    },
    centerLat: 28.7755,
    centerLng: 77.0550,
    facilities: {
      powerSupply: "24x7",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Excellent",
      publicTransport: "Bus connectivity"
    },
    contactOfficer: "Usha Mishra",
    contactPhone: "011-25252525",
    contactEmail: "baw.zone@delhi.gov.in"
  },
  {
    name: "Samaipur-Badli Industrial Area",
    code: "SAM",
    description: "Industrial area in North West Delhi with a mix of small to medium scale manufacturing units.",
    address: "Samaipur-Badli Industrial Area, Delhi - 110042",
    pinCodes: ["110042"],
    gisCoordinates: {
      type: "Polygon",
      coordinates: [[[77.140, 28.728], [77.150, 28.728], [77.150, 28.719], [77.140, 28.719], [77.140, 28.728]]]
    },
    centerLat: 28.7234,
    centerLng: 77.1456,
    facilities: {
      powerSupply: "Regulated",
      waterSupply: "Adequate",
      sewerage: "Connected",
      roadAccess: "Average",
      publicTransport: "Metro and Bus"
    },
    contactOfficer: "Girish Pandey",
    contactPhone: "011-26262626",
    contactEmail: "sam.zone@delhi.gov.in"
  },
]
  });

  console.log('✅ Created 24 Smart Industrial Zones');

  // Create Infrastructure Assets
// ===================================================================================
// NOTE: This data assumes you have already created the zones and have a `zoneIdMap`
// where keys are zone names (e.g., "Jhandewallan Flatted Factory") and values are 
// their actual database IDs.
// ===================================================================================

const allZones = await prisma.smartZone.findMany();

// 2. Create the map
const zoneIdMap = {};
allZones.forEach(zone => {
  // You can map by name or code, whichever is more convenient
  zoneIdMap[zone.name] = zone.id; 
});
// 3. Prepare Infrastructure Assets data with REAL zone IDs
const infraAssetsData = [
  // Jhandewallan Flatted Factory
  {
    name: "JHW Shared Printing Press",
    type: 'machine',
    description: "High-speed offset printing press for commercial use.",
    capacity: "10,000 sheets/hour",
    hourlyRate: 800,
    availability: { schedule: 'mon-sat', hours: '9-18' },
    specifications: { model: "Heidelberg Speedmaster", color: "4-color" },
    images: ['https://images.pexels.com/photos/101865/pexels-photo-101865.jpeg'],
    zoneId: zoneIdMap["Jhandewallan Flatted Factory"]
  },
  {
    name: "JHW Co-working Office Space",
    type: 'office',
    description: "Fully furnished co-working desks with high-speed internet.",
    capacity: "20 desks",
    dailyRate: 500,
    availability: { schedule: 'mon-fri', hours: '9-19' },
    specifications: { internet: "100 Mbps fiber", amenities: ["pantry", "meeting room"] },
    images: ['https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg'],
    zoneId: zoneIdMap["Jhandewallan Flatted Factory"]
  },

  // Shahzada Bagh Industrial Area
  {
    name: "SHB Plastic Moulding Machine",
    type: 'machine',
    description: "Injection moulding machine for small plastic components.",
    capacity: "500 units/hour",
    hourlyRate: 1200,
    availability: { schedule: 'mon-sat', hours: '24x7' },
    specifications: { tonnage: "80T", material: "PVC, PP, ABS" },
    images: ['https://images.pexels.com/photos/6957085/pexels-photo-6957085.jpeg'],
    zoneId: zoneIdMap["Shahzada Bagh Industrial Area"]
  },

  // Rajasthan Udyog Nagar G.T. K Road
  {
    name: "RUN Metal Fabrication Unit",
    type: 'machine',
    description: "Complete metal fabrication setup with cutting and welding.",
    capacity: "N/A",
    hourlyRate: 1500,
    availability: { schedule: 'mon-sat', hours: '8-20' },
    specifications: { equipment: ["MIG welding", "plasma cutter", "sheet bender"] },
    images: ['https://images.pexels.com/photos/843226/pexels-photo-843226.jpeg'],
    zoneId: zoneIdMap["Rajasthan Udyog Nagar G.T. K Road"]
  },

  // SMA Co-op. Industrial Estate G.T. K Road
  {
    name: "SMA Electronics Testing Lab",
    type: 'lab',
    description: "NABL accredited lab for testing electronic components.",
    capacity: "30 tests/day",
    hourlyRate: 2000,
    availability: { schedule: 'mon-fri', hours: '10-17' },
    specifications: { tests: ["oscilloscope", "spectrum analyzer", "EMC testing"] },
    images: ['https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg'],
    zoneId: zoneIdMap["SMA Co-op. Industrial Estate G.T. K Road"]
  },

  // SSI Industrial Area G.T.K road
  {
    name: "SSI Laser Cutting Machine",
    type: 'machine',
    description: "Precision laser cutting for acrylic, wood, and light metals.",
    capacity: "N/A",
    hourlyRate: 1800,
    availability: { schedule: 'mon-sat', hours: '9-18' },
    specifications: { power: "100W CO2 Laser", bed_size: "4x8 ft" },
    images: ['https://images.pexels.com/photos/8346062/pexels-photo-8346062.jpeg'],
    zoneId: zoneIdMap["SSI Industrial Area G.T.K road"]
  },

  // Okhla Industrial Area Ph.I, II, III
  {
    name: "OKH Garment Stitching Unit",
    type: 'machine',
    description: "A set of 20 Juki industrial sewing machines for garment manufacturing.",
    capacity: "500 pieces/day",
    dailyRate: 8000,
    availability: { schedule: 'mon-sat', hours: '9-19' },
    specifications: { machines: "20 x Juki DDL-8700", type: "single needle lockstitch" },
    images: ['https://images.pexels.com/photos/6625914/pexels-photo-6625914.jpeg'],
    zoneId: zoneIdMap["Okhla Industrial Area Ph.I, II, III"]
  },

  // Mohan Co-op Industrial Area
  {
    name: "MOH 3D Printing Facility",
    type: 'machine',
    description: "High-resolution SLA and FDM 3D printers for rapid prototyping.",
    capacity: "5 prints/day",
    hourlyRate: 3000,
    availability: { schedule: 'mon-fri', hours: '10-18' },
    specifications: { technology: ["SLA", "FDM"], resolution: "up to 50 microns" },
    images: ['https://images.pexels.com/photos/8386643/pexels-photo-8386643.jpeg'],
    zoneId: zoneIdMap["Mohan Co-op Industrial Area"]
  },

  // DLF Kirti Nagar Industrial Area
  {
    name: "KIR Woodworking CNC Router",
    type: 'machine',
    description: "3-axis CNC router for intricate wood carving and cutting.",
    capacity: "N/A",
    hourlyRate: 1500,
    availability: { schedule: 'mon-sun', hours: '9-18' },
    specifications: { axes: 3, bed_size: "8x4 ft", spindle: "3 HP" },
    images: ['https://images.pexels.com/photos/1297611/pexels-photo-1297611.jpeg'],
    zoneId: zoneIdMap["DLF Kirti Nagar Industrial Area"]
  },

  // Wazirpur Industrial Area
  {
    name: "WAZ Steel Sheet Rolling Mill",
    type: 'machine',
    description: "Cold rolling mill for reducing thickness of stainless steel sheets.",
    capacity: "10 tons/day",
    hourlyRate: 3500,
    availability: { schedule: 'mon-sat', hours: '24x7', maintenance: 'sun' },
    specifications: { type: "cold rolling", material: "stainless steel", max_width: "1m" },
    images: ['https://images.pexels.com/photos/1321943/pexels-photo-1321943.jpeg'],
    zoneId: zoneIdMap["Wazirpur Industrial Area"]
  },
  
  // Patparganj Industrial Area
  {
    name: "PAT Large Format Digital Printer",
    type: 'machine',
    description: "Eco-solvent printer for high-quality banners, vinyls, and flex.",
    capacity: "1000 sq ft/day",
    hourlyRate: 2500,
    availability: { schedule: 'mon-sat', hours: '10-19' },
    specifications: { type: "eco-solvent", width: "10 ft", resolution: "1440 dpi" },
    images: ['https://images.pexels.com/photos/101865/pexels-photo-101865.jpeg'],
    zoneId: zoneIdMap["Patparganj Industrial Area"]
  },

  // Bawana Industrial Estate
  {
    name: "BAW Effluent Treatment Plant (ETP)",
    type: 'utility',
    description: "Common Effluent Treatment Plant for industrial wastewater.",
    capacity: "1 MLD (Million Liters per Day)",
    monthlyRate: 15000,
    availability: { schedule: 'mon-sun', hours: '24x7' },
    specifications: { technology: "MBBR", compliance: "DPCC norms" },
    images: ['https://images.pexels.com/photos/4165242/pexels-photo-4165242.jpeg'],
    zoneId: zoneIdMap["Bawana Industrial Estate"]
  },
];


// 5. Prepare Training Sessions data with REAL zone IDs
const trainingSessionsData = [
  // Jhandewallan Flatted Factory
  {
    title: 'Advanced Printing Techniques',
    description: 'Learn about modern offset and digital printing techniques for commercial production.',
    type: 'technical',
    mode: 'physical',
    startDate: new Date('2025-10-05T10:00:00Z'),
    endDate: new Date('2025-10-05T16:00:00Z'),
    venue: 'JHW Training Hall',
    maxParticipants: 25,
    fee: 1000,
    instructor: 'Mr. Rakesh Kumar',
    materials: { slides: 'printing-techniques.pdf', handbook: 'color-management-guide.pdf' },
    zoneId: zoneIdMap["Jhandewallan Flatted Factory"]
  },

  // Shahzada Bagh Industrial Area
  {
    title: 'Plastic Waste Management & Recycling',
    description: 'A workshop on compliance with Plastic Waste Management Rules, 2016 and recycling technologies.',
    type: 'compliance',
    mode: 'physical',
    startDate: new Date('2025-10-08T10:00:00Z'),
    endDate: new Date('2025-10-08T15:00:00Z'),
    venue: 'SHB Community Hall',
    maxParticipants: 40,
    fee: 500,
    instructor: 'Dr. Alok Verma',
    materials: { presentation: 'pwm-rules-2016.pdf' },
    zoneId: zoneIdMap["Shahzada Bagh Industrial Area"]
  },

  // SMA Co-op. Industrial Estate G.T. K Road
  {
    title: 'Basics of PCB Design and Testing',
    description: 'A hands-on workshop covering schematic design, layout, and testing of printed circuit boards.',
    type: 'technical',
    mode: 'hybrid',
    startDate: new Date('2025-10-15T10:00:00Z'),
    endDate: new Date('2025-10-16T17:00:00Z'),
    venue: 'SMA Tech Center',
    maxParticipants: 20,
    fee: 2500,
    instructor: 'Prof. Gita Kumari',
    materials: { software: 'KiCad link', tutorial: 'pcb-design-guide.pdf' },
    zoneId: zoneIdMap["SMA Co-op. Industrial Estate G.T. K Road"]
  },

  // Okhla Industrial Area Ph.I, II, III
  {
    title: 'Export Documentation for Garments',
    description: 'A comprehensive guide on documentation required for exporting ready-made garments to EU and US markets.',
    type: 'export',
    mode: 'physical',
    startDate: new Date('2025-10-22T09:30:00Z'),
    endDate: new Date('2025-10-22T17:00:00Z'),
    venue: 'Okhla Export Promotion Council',
    maxParticipants: 50,
    fee: 1200,
    instructor: 'Mrs. Anjali Mehta',
    materials: { checklist: 'export-docs-checklist.pdf', samples: 'sample-shipping-bill.pdf' },
    zoneId: zoneIdMap["Okhla Industrial Area Ph.I, II, III"]
  },

  // DLF Kirti Nagar Industrial Area
  {
    title: 'Modern Woodworking & Finishing',
    description: 'Workshop covering modern joinery techniques, use of CNC routers, and advanced wood finishing processes.',
    type: 'technical',
    mode: 'physical',
    startDate: new Date('2025-10-25T09:00:00Z'),
    endDate: new Date('2025-10-26T17:00:00Z'),
    venue: 'Kirti Nagar Furniture Association Hall',
    maxParticipants: 25,
    fee: 1500,
    instructor: 'Mr. Sanjay Arora',
    materials: { handbook: 'woodworking-techniques.pdf' },
    zoneId: zoneIdMap["DLF Kirti Nagar Industrial Area"]
  },

  // Wazirpur Industrial Area
  {
    title: 'Improving Efficiency in Steel Mills',
    description: 'A seminar on lean manufacturing principles and energy efficiency measures for small to medium steel rolling mills.',
    type: 'business',
    mode: 'physical',
    startDate: new Date('2025-12-05T10:00:00Z'),
    endDate: new Date('2025-12-05T16:00:00Z'),
    venue: 'Wazirpur Steel Association Hall',
    maxParticipants: 40,
    fee: 1000,
    instructor: 'Mr. Harish Singhal',
    materials: { presentation: 'lean-for-steel.pdf' },
    zoneId: zoneIdMap["Wazirpur Industrial Area"]
  },
  
  // Bawana Industrial Estate
  {
    title: 'Advanced Factory Automation',
    description: 'A 3-day intensive course on implementing PLC and SCADA systems for factory automation.',
    type: 'technical',
    mode: 'hybrid',
    startDate: new Date('2026-01-20T10:00:00Z'),
    endDate: new Date('2026-01-22T17:00:00Z'),
    venue: 'Bawana Skill Development Center',
    maxParticipants: 25,
    fee: 5000,
    instructor: 'Siemens Certified Trainer',
    materials: { manual: 'plc-programming-manual.pdf', software: 'simulation-software-link' },
    zoneId: zoneIdMap["Bawana Industrial Estate"]
  },
];
  console.log('🎓 Creating training sessions...');

  // Create Credit Offers
  await prisma.creditOffer.createMany({
    data: [
      {
        lenderName: 'State Bank of India',
        lenderType: 'bank',
        productName: 'SBI SME Loan',
        minAmount: 100000,
        maxAmount: 10000000,
        interestRate: 9.5,
        processingFee: 5000,
        tenure: '12-84 months',
        collateral: 'required',
        eligibility: {
          minTurnover: 1000000,
          minCreditScore: 650,
          businessAge: 2
        },
        documents: ['Financial statements', 'ITR', 'Bank statements', 'Collateral documents'],
        features: ['Quick processing', 'Flexible repayment', 'Competitive rates'],
        applicationUrl: 'https://sbi.co.in/sme-loans'
      },
      {
        lenderName: 'LendingKart',
        lenderType: 'fintech',
        productName: 'Business Loan',
        minAmount: 50000,
        maxAmount: 2000000,
        interestRate: 12.0,
        processingFee: 2500,
        tenure: '6-36 months',
        collateral: 'not_required',
        eligibility: {
          minTurnover: 500000,
          minCreditScore: 600,
          businessAge: 1
        },
        documents: ['Bank statements', 'GST returns', 'ITR'],
        features: ['No collateral', 'Quick approval', 'Digital process'],
        applicationUrl: 'https://lendingkart.com'
      },
      {
        lenderName: 'MUDRA Scheme',
        lenderType: 'government',
        productName: 'Pradhan Mantri MUDRA Yojana',
        minAmount: 10000,
        maxAmount: 1000000,
        interestRate: 8.5,
        processingFee: 0,
        tenure: '12-60 months',
        collateral: 'not_required',
        eligibility: {
          businessType: 'micro',
          sector: 'non-farm'
        },
        documents: ['Aadhaar', 'PAN', 'Business plan', 'Bank statements'],
        features: ['Government subsidy', 'No processing fee', 'Easy approval'],
        applicationUrl: 'https://mudra.org.in'
      }
    ]
  });

  console.log('💳 Created 3 credit offers');

  console.log('✅ Smart Zone ecosystem seeded successfully!');
}

seedZones()
  .catch((e) => {
    console.error('❌ Zone seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
seedDatabase()
  .catch((e) => {
    console.error('❌ Zone seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });