import { createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'

export const Route = createFileRoute('/')({
  component: CarListings,
})

const DEALERSHIP = {
  name: 'Auto Alpina Auctions',
  address: '22 2nd Avenue Springs Johannesburg',
  phones: ['011 219 7114', '087 510 4114'],
  salesman: 'Mthobisi Sihlezana',
  salesmanPhone: '063 273 0003',
  whatsappNumber: '27632730003',
}

function WhatsAppButton({ carName }: { carName: string }) {
  const message = encodeURIComponent(
    `Hi ${DEALERSHIP.salesman}, I'm interested in the ${carName} listed on Auto Alpina Auctions. Please send me more details.`
  )
  const href = `https://wa.me/${DEALERSHIP.whatsappNumber}?text=${message}`
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200 text-sm shadow-sm"
    >
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-5 h-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
      WhatsApp
    </a>
  )
}

function PriceTag({ price }: { price: number }) {
  return (
    <span className="text-2xl font-bold text-blue-700">
      R {price.toLocaleString('en-ZA')}
    </span>
  )
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block bg-gray-100 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full">
      {children}
    </span>
  )
}

function CarCard({ car }: { car: (typeof products)[0] }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
      <div className="relative">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-52 object-cover"
        />
        <div className="absolute top-3 left-3 bg-blue-700 text-white text-xs font-bold px-2.5 py-1 rounded-full">
          {car.year}
        </div>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h2 className="text-lg font-bold text-gray-900 mb-1">{car.name}</h2>
        <p className="text-gray-500 text-sm mb-3 leading-relaxed flex-1">
          {car.shortDescription}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          <Badge>{car.mileage}</Badge>
          <Badge>{car.transmission}</Badge>
          <Badge>{car.fuelType}</Badge>
        </div>
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-gray-100">
          <PriceTag price={car.price} />
          <WhatsAppButton carName={car.name} />
        </div>
      </div>
    </div>
  )
}

function DealershipInfo() {
  return (
    <div className="bg-blue-700 text-white rounded-2xl px-6 py-5 mb-10 shadow-lg">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">{DEALERSHIP.name}</h2>
          <p className="text-blue-200 text-sm mt-0.5">{DEALERSHIP.address}</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 text-sm">
          <div className="flex flex-col gap-0.5">
            <span className="text-blue-300 uppercase text-xs font-semibold tracking-wider">Dealership</span>
            {DEALERSHIP.phones.map((p) => (
              <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="hover:text-blue-200 font-medium">
                {p}
              </a>
            ))}
          </div>
          <div className="hidden sm:block w-px bg-blue-500" />
          <div className="flex flex-col gap-0.5">
            <span className="text-blue-300 uppercase text-xs font-semibold tracking-wider">Sales</span>
            <span className="font-semibold">{DEALERSHIP.salesman}</span>
            <a
              href={`tel:${DEALERSHIP.salesmanPhone.replace(/\s/g, '')}`}
              className="hover:text-blue-200 font-medium"
            >
              {DEALERSHIP.salesmanPhone}
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

function CarListings() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div>
            <span className="text-xl font-extrabold text-blue-700 tracking-tight">Auto Alpina Auctions</span>
            <span className="hidden sm:inline text-gray-400 text-sm ml-3">Springs, Johannesburg</span>
          </div>
          <a
            href={`https://wa.me/${DEALERSHIP.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            Chat with us
          </a>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero */}
        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">
            Quality Vehicles
          </h1>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Browse our handpicked selection of quality pre-owned vehicles. All cars are carefully inspected and ready to drive.
          </p>
        </div>

        {/* Dealership Info Banner */}
        <DealershipInfo />

        {/* Car Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-600">
            <div>
              <h3 className="font-bold text-gray-900 mb-2">{DEALERSHIP.name}</h3>
              <p>{DEALERSHIP.address}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Contact</h3>
              <p>Tel: {DEALERSHIP.phones[0]}</p>
              <p>Tel: {DEALERSHIP.phones[1]}</p>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-2">Your Salesman</h3>
              <p className="font-medium text-gray-800">{DEALERSHIP.salesman}</p>
              <p>{DEALERSHIP.salesmanPhone}</p>
              <a
                href={`https://wa.me/${DEALERSHIP.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-green-600 hover:text-green-700 font-medium mt-1"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                WhatsApp Us
              </a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-gray-100 text-center text-xs text-gray-400">
            &copy; {new Date().getFullYear()} {DEALERSHIP.name}. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}
