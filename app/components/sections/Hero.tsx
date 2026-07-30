import { Image } from '@shopify/hydrogen';
import {Link} from 'react-router';

export function Hero() {
  return (
    <section className="relative flex min-h-[90vh] w-full items-center justify-center overflow-hidden bg-[#faf9f6] py-20">
      {/* Texto rotado - Superior Izquierda */}
      <div
        className="absolute left-8 top-12 -rotate-180 select-none"
        style={{writingMode: 'vertical-rl'}}
      >
        <p className="flex items-center gap-3 text-xs tracking-widest text-gray-800">
          <span className="h-2 w-2 rounded-full bg-[#5C6B57]"></span>{' '}
          {/* Puntito verde */}
          <span className="font-bold uppercase">Live Now</span>
          <span className="font-serif lowercase text-gray-500">
            Olive & Thyme Focaccia
          </span>
        </p>
      </div>

      {/* Texto rotado - Inferior Derecha */}
      <div
        className="absolute bottom-12 right-8 -rotate-180 select-none"
        style={{writingMode: 'vertical-rl'}}
      >
        <p className="text-xs uppercase tracking-[0.2em] text-gray-500">
          Est. 2024 / Daily Batch
        </p>
      </div>

      {/* Contenedor Principal Grid */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-8 lg:grid-cols-12">
        {/* Columna Izquierda: Textos */}
        <div className="relative z-20 lg:col-span-5 lg:col-start-2">
          {/* Título Principal */}
          <h1 className="font-serif text-[6rem] leading-[0.85] tracking-tight text-[#2c2825] md:text-[8rem] lg:text-[9rem]">
            BASE
            <br />
            <span className="font-serif">&</span>
            <br />
            BLOOM
          </h1>

          {/* Subtítulo y CTA */}
          <div className="mt-8 max-w-[280px]">
            <p className="font-serif text-lg italic leading-snug text-[#4a4643]">
              The art of slow fermentation, distilled into crust and crumb.
            </p>
            <Link
              to="/collections/all"
              className="mt-8 inline-flex items-center border-b border-[#2c2825] pb-1 text-xs font-semibold uppercase tracking-widest text-[#2c2825] transition-colors hover:border-gray-400 hover:text-gray-600"
            >
              Reserve Yours <span className="ml-3 text-lg leading-none">→</span>
            </Link>
          </div>
        </div>

        <div className="relative h-[600px] w-full lg:col-span-6 lg:col-start-7">
          <div className="absolute left-10 top-0 z-0 h-[180px] w-[180px]">
            <Image
              data={{
                url: 'https://cdn.shopify.com/s/files/1/0995/8742/4563/files/bread.webp?v=1785456312',
                altText: 'Bread texture',
              }}
              sizes="(min-width: 45em) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute right-0 top-1/2 z-10 h-[500px] w-[85%] -translate-y-1/2 shadow-lg">
            <Image
              data={{
                url: 'https://cdn.shopify.com/s/files/1/0995/8742/4563/files/baker-with-bread.webp?v=1785456426',
                altText: 'Baker scoring bread',
              }}
              sizes="(min-width: 45em) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="absolute -left-12 bottom-0 z-30 h-[280px] w-[280px] border-[6px] border-[#faf9f6] shadow-xl">
            <Image
                data={{
                    url: 'https://cdn.shopify.com/s/files/1/0995/8742/4563/files/cake.webp?v=1785456313',
                    altText: 'Cake',
                }}
                sizes="(min-width: 45em) 50vw, 100vw"
                className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
