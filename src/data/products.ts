export interface Product {
  id: number
  name: string
  image: string
  description: string
  shortDescription: string
  price: number
  year: number
  mileage: string
  transmission: string
  fuelType: string
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'BMW 3 Series 320i',
    image: '/placeholder.png',
    description:
      'This immaculate BMW 320i offers a perfect blend of luxury, performance, and practicality. Featuring a turbocharged inline-4 engine with 135kW of power, leather seats, and the latest iDrive infotainment system. Full service history, single owner, accident-free.',
    shortDescription: 'Luxury sedan with full service history. Single owner, accident-free.',
    price: 289000,
    year: 2021,
    mileage: '45,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
  },
  {
    id: 2,
    name: 'Toyota Fortuner 2.8 GD-6',
    image: '/placeholder.png',
    description:
      'The Toyota Fortuner 2.8 GD-6 is South Africa\'s favourite SUV for good reason. This 4x4-capable powerhouse comes with a 150kW turbodiesel engine, 7 seats, and a towing capacity of 3,500kg. Perfect for family adventures and daily commuting.',
    shortDescription: 'South Africa\'s favourite 7-seater SUV. 4x4 capable, ready for any terrain.',
    price: 649000,
    year: 2022,
    mileage: '38,000 km',
    transmission: 'Automatic',
    fuelType: 'Diesel',
  },
  {
    id: 3,
    name: 'Volkswagen Polo 1.0 TSI Comfortline',
    image: '/placeholder.png',
    description:
      'A modern, fuel-efficient hatchback that punches well above its weight. The Polo 1.0 TSI features a 70kW turbocharged engine delivering excellent fuel economy, Apple CarPlay/Android Auto, and a refined ride. Low running costs make this a fantastic daily driver.',
    shortDescription: 'Fuel-efficient modern hatchback with Apple CarPlay. Perfect city car.',
    price: 219000,
    year: 2020,
    mileage: '62,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
  },
  {
    id: 4,
    name: 'Ford Ranger 2.2 XLS Double Cab',
    image: '/placeholder.png',
    description:
      'Built tough for South African conditions, the Ford Ranger XLS is a workhorse with comfort. Powered by a 2.2L TDCi diesel engine producing 118kW, this bakkie offers a generous payload, spacious cabin, and modern infotainment. Ideal for work and weekend adventures.',
    shortDescription: 'Tough and reliable bakkie. Ideal for work and weekend adventures.',
    price: 389000,
    year: 2021,
    mileage: '55,000 km',
    transmission: 'Manual',
    fuelType: 'Diesel',
  },
  {
    id: 5,
    name: 'Mercedes-Benz C200 AMG Line',
    image: '/placeholder.png',
    description:
      'Experience the pinnacle of executive motoring with this Mercedes-Benz C200 AMG Line. Featuring a 135kW turbocharged engine, AMG styling package, panoramic sunroof, Burmester sound system, and advanced driver assistance systems. A truly premium daily drive.',
    shortDescription: 'Executive luxury with AMG styling and panoramic sunroof. Stunning in black.',
    price: 549000,
    year: 2020,
    mileage: '48,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
  },
  {
    id: 6,
    name: 'Hyundai Tucson 2.0 Executive',
    image: '/placeholder.png',
    description:
      'The Hyundai Tucson Executive is a feature-packed crossover SUV offering remarkable value. Equipped with a 2.0L Nu engine, leather seats, heated front seats, 8-inch touchscreen, and a rearview camera. Backed by Hyundai\'s 5-year/100,000km warranty service plan.',
    shortDescription: 'Feature-packed crossover with leather seats. Outstanding value for money.',
    price: 329000,
    year: 2022,
    mileage: '29,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
  },
  {
    id: 7,
    name: 'Suzuki Swift Sport 1.4T',
    image: '/placeholder.png',
    description:
      'The Suzuki Swift Sport is a hot hatch that delivers serious driving thrills without breaking the bank. The 1.4T Boosterjet engine pumps out 103kW and 230Nm of torque, wrapped in a sharp Sport bodykit with larger brakes and sports-tuned suspension.',
    shortDescription: 'Thrilling hot hatch with sport-tuned suspension. Fun meets affordability.',
    price: 279000,
    year: 2021,
    mileage: '33,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
  },
  {
    id: 8,
    name: 'Toyota Hilux 2.8 GD-6 Legend',
    image: '/placeholder.png',
    description:
      'The legendary Toyota Hilux Legend is the ultimate bakkie for those who demand the best. With a 150kW/500Nm turbodiesel engine, 4x4 capability, leather seats, nudge bar, and a canopy, this Hilux is equipped for every challenge South Africa throws at you.',
    shortDescription: 'South Africa\'s most legendary bakkie. Fully loaded with 4x4 capability.',
    price: 729000,
    year: 2022,
    mileage: '41,000 km',
    transmission: 'Automatic',
    fuelType: 'Diesel',
  },
  {
    id: 9,
    name: 'Audi A3 1.4 TFSI Sedan',
    image: '/placeholder.png',
    description:
      'Understated yet sophisticated, the Audi A3 TFSI Sedan delivers German engineering excellence in a compact package. The 110kW turbocharged engine is mated to a smooth S tronic dual-clutch gearbox. Virtual cockpit, MMI infotainment, and Audi\'s signature build quality round out this package.',
    shortDescription: 'Sophisticated German engineering. Virtual cockpit and S tronic gearbox.',
    price: 369000,
    year: 2020,
    mileage: '57,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
  },
  {
    id: 10,
    name: 'Nissan NP300 Hardbody 2.4i',
    image: '/placeholder.png',
    description:
      'A classic workhorse that has stood the test of time, the Nissan Hardbody 2.4i is known for its near-indestructible reliability and ease of maintenance. This single cab is perfect for contractors and farmers who need a dependable tool that gets the job done every time.',
    shortDescription: 'Indestructible reliability. Perfect for contractors and hard working owners.',
    price: 189000,
    year: 2019,
    mileage: '78,000 km',
    transmission: 'Manual',
    fuelType: 'Petrol',
  },
  {
    id: 11,
    name: 'Kia Sportage 2.0 EX',
    image: '/placeholder.png',
    description:
      'Combining bold design with practical comfort, the Kia Sportage 2.0 EX is a compelling family SUV. It offers a spacious cabin, panoramic sunroof, heated and ventilated front seats, and Kia\'s industry-leading 7-year/200,000km warranty. A smart, stylish choice for the whole family.',
    shortDescription: 'Bold family SUV with panoramic sunroof. Kia\'s famous 7-year warranty.',
    price: 359000,
    year: 2021,
    mileage: '44,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
  },
  {
    id: 12,
    name: 'Honda CR-V 1.5T Executive AWD',
    image: '/placeholder.png',
    description:
      'The Honda CR-V 1.5T Executive AWD is the thinking person\'s SUV. Its 1.5L VTEC Turbo engine produces 140kW while delivering impressive fuel efficiency. All-wheel drive, Honda Sensing safety suite, leather interior, and a class-leading boot space make this a no-brainer for growing families.',
    shortDescription: 'Smart AWD SUV with Honda Sensing safety. Class-leading space and efficiency.',
    price: 489000,
    year: 2021,
    mileage: '36,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
  },
]

export default products
