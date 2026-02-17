import { useLoaderData } from '@remix-run/react';
import { getCollections } from '~/providers/collections/collections';
import { CollectionCard } from '~/components/collections/CollectionCard';
import { CategoryCard } from '~/components/categories/CategoryCard';
import type { LoaderFunctionArgs } from '@remix-run/node';


export async function loader({ request }: LoaderFunctionArgs) {

  const collections = await getCollections(request, { take: 20 });
  return { collections };
}

export default function Index() {
  const { collections } = useLoaderData<typeof loader>();

  return (
    <main className="bg-[#F8F5F2]">

      {/* ================= HERO SECTION ================= */}
<section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden mt-16">

  {/* Background Image */}
  <img
    src="/hero.jpeg"
    alt="Japam Spiritual Accessories"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>

  {/* Content */}
  <div className="relative z-10 text-white px-6 text-center max-w-5xl mx-auto">
    <h1 className="text-6xl md:text-8xl font-extralight leading-tight mb-8 tracking-wide">
      Sacred Accessories for
      <span className="block mt-3 text-[#C6A75E] font-light">
        Mindful Living
      </span>
    </h1>

    <p className="text-xl md:text-2xl max-w-3xl mx-auto text-gray-100 mb-12 leading-relaxed font-light">
      Discover handcrafted Rudraksha malas, chakra bracelets,
      and meditation essentials designed for spiritual growth.
    </p>

    <button className="px-16 py-5 bg-[#5B3A82] text-white rounded-full text-base tracking-widest hover:bg-[#4A2F6B] transition-all duration-500 shadow-2xl hover:shadow-3xl transform hover:scale-105">
      EXPLORE COLLECTION
    </button>
  </div>

  {/* Limited Offer - Left Bottom Corner */}
  <div className="absolute bottom-8 left-8 z-20">
    <div className="inline-flex items-center bg-gradient-to-r from-[#C6A75E] to-[#B8964E] px-8 py-3 rounded-full shadow-xl border border-white/20 cursor-pointer transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:from-[#B8964E] hover:to-[#C6A75E] group">
      <span className="text-white text-xl mr-3 group-hover:rotate-12 transition-transform duration-300">✨</span>
      <div className="text-left">
        <div className="text-white text-base font-light tracking-wider">LIMITED TIME</div>
        <div className="text-white text-lg font-bold">20% OFF</div>
      </div>
      <div className="ml-4 pl-4 border-l border-white/30">
        <div className="text-white text-xs font-light">ALL ITEMS</div>
        <div className="text-white text-xs font-light opacity-0 group-hover:opacity-100 transition-opacity duration-300">CODE: trilok-15</div>
      </div>
    </div>
  </div>

</section>


      {/* ================= CATEGORY SECTION ================= */}
      <section
        aria-labelledby="category-heading"
        className="pt-24 sm:pt-32 xl:max-w-7xl xl:mx-auto xl:px-8"
      >
        <div className="px-4 sm:px-6 lg:px-8 xl:px-0">
          <h2
            id="category-heading"
            className="text-2xl font-light tracking-tight text-gray-900"
          >
            Shop by Category
          </h2>
        </div>

        <div className="mt-4 flow-root">
          <div className="-my-2">
            <div className="box-content py-2 px-2 relative overflow-x-auto xl:overflow-visible">
              <div className="grid justify-items-center grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 gap-x-8 sm:px-6 lg:px-8 xl:relative xl:px-0 xl:space-x-0 xl:gap-x-8">
                {[
                  { name: 'Electronics', slug: 'electronics', imageUrl: '/electronics.jpg?v=3' },
                  { name: 'Computers', slug: 'computers', imageUrl: '/computers.jpg?v=3' },
                  { name: 'Furniture', slug: 'furniture', imageUrl: '/furniture.jpg?v=3' },
                  { name: 'Equipment', slug: 'equipment', imageUrl: '/equipment.jpg?v=3' },
                  { name: 'Camera & Photo', slug: 'camera-photo', imageUrl: '/camera-photo.jpg' },
                  { name: 'Home & Garden', slug: 'home-garden', imageUrl: '/home-garden.jpg?v=3' },
                  { name: 'Plants', slug: 'plants', imageUrl: '/plants.jpg' },
                  { name: 'Footwear', slug: 'footwear', imageUrl: '/Footwear.jpg' },
                  { name: 'Sports & Outdoor', slug: 'sports-outdoor', imageUrl: '/space-outdoor.jpg' }
                ].map((category) => (
                  <CategoryCard
                    key={category.slug}
                    name={category.name}
                    slug={category.slug}
                    imageUrl={category.imageUrl}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 px-4 sm:hidden">
          <a
            href="/collections"
            className="block text-sm font-semibold text-primary-600 hover:text-primary-500"
          >
            Browse categories
            <span aria-hidden="true"> &rarr;</span>
          </a>
        </div>
      </section>

      {/* ================= SACRED HIGHLIGHTS ================= */}
<section className="py-28 bg-[#F3EFE9]">
  <div className="max-w-7xl mx-auto px-6">

    {/* Section Heading */}
    <div className="text-center mb-20">
      <p className="text-sm tracking-[0.4em] text-[#B89B5E] uppercase mb-4 font-light">
        Explore
      </p>

      <h2 className="text-6xl tracking-wide text-[#8B6B3E]" style={{ fontFamily: 'Playfair Display, serif' }}>
        Sacred Highlights
      </h2>

      <div className="w-24 h-[1px] bg-[#C6A75E] mx-auto mt-8"></div>
    </div>

    {/* Products Grid */}
    <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">

      {/* Product 1 */}
      <div className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src="/rudraksha.jpg"
            alt="Sacred Rudraksha Mala"
            className="w-full h-[320px] object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-full text-xs font-semibold tracking-wide">
            -30%
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 text-sm">
              ★★★★★
            </div>
            <span className="text-gray-500 text-xs ml-2">(24)</span>
          </div>
          
          <h3 className="text-xl text-gray-900 mb-3 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Sacred Rudraksha Mala
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gray-400 line-through text-sm font-light">$89.99</span>
              <span className="text-[#8B6B3E] text-2xl font-thin ml-3">$62.99</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product 2 */}
      <div className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src="/chakra.jpg"
            alt="Chakra Balance Bracelet"
            className="w-full h-[320px] object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-full text-xs font-semibold tracking-wide">
            -25%
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 text-sm">
              ★★★★☆
            </div>
            <span className="text-gray-500 text-xs ml-2">(18)</span>
          </div>
          
          <h3 className="text-xl text-gray-900 mb-3 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Chakra Balance Bracelet
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gray-400 line-through text-sm font-light">$79.99</span>
              <span className="text-[#8B6B3E] text-2xl font-thin ml-3">$59.99</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product 3 */}
      <div className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src="/meditation.jpg"
            alt="Meditation Cushion Set"
            className="w-full h-[320px] object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-full text-xs font-semibold tracking-wide">
            -20%
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 text-sm">
              ★★★★★
            </div>
            <span className="text-gray-500 text-xs ml-2">(31)</span>
          </div>
          
          <h3 className="text-xl text-gray-900 mb-3 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Meditation Cushion Set
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gray-400 line-through text-sm font-light">$119.99</span>
              <span className="text-[#8B6B3E] text-2xl font-thin ml-3">$95.99</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product 4 */}
      <div className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src="/Footwear.jpg"
            alt="Prayer Beads Deluxe"
            className="w-full h-[320px] object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-full text-xs font-semibold tracking-wide">
            -15%
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 text-sm">
              ★★★★☆
            </div>
            <span className="text-gray-500 text-xs ml-2">(12)</span>
          </div>
          
          <h3 className="text-xl text-gray-900 mb-3 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Prayer Beads Deluxe
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gray-400 line-through text-sm font-light">$69.99</span>
              <span className="text-[#8B6B3E] text-2xl font-thin ml-3">$59.49</span>
            </div>
          </div>
        </div>
      </div>

      {/* Product 5 */}
      <div className="group cursor-pointer bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden">
        <div className="relative overflow-hidden">
          <img
            src="/home-garden.jpg"
            alt="Energy Stones Collection"
            className="w-full h-[320px] object-cover transition duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-2 rounded-full text-xs font-semibold tracking-wide">
            -35%
          </div>
        </div>
        
        <div className="p-6">
          <div className="flex items-center mb-3">
            <div className="flex text-yellow-400 text-sm">
              ★★★★★
            </div>
            <span className="text-gray-500 text-xs ml-2">(27)</span>
          </div>
          
          <h3 className="text-xl text-gray-900 mb-3 tracking-wide" style={{ fontFamily: 'Playfair Display, serif' }}>
            Energy Stones Collection
          </h3>
          
          <div className="flex items-center justify-between">
            <div>
              <span className="text-gray-400 line-through text-sm font-light">$99.99</span>
              <span className="text-[#8B6B3E] text-2xl font-thin ml-3">$64.99</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================= SPIRITUAL JOURNEY ================= */}
<section className="py-28 bg-[#F8F5F2]">
  <div className="max-w-7xl mx-auto px-6">

    {/* Section Heading */}
    <div className="text-center mb-20">
      <p className="text-sm tracking-[0.3em] text-[#B89B5E] uppercase mb-4">
        Discover
      </p>

      <h2 className="text-5xl font-light text-[#8B6B3E]">
        Spiritual Journey
      </h2>

      <div className="w-20 h-[1px] bg-[#C6A75E] mx-auto mt-6"></div>
    </div>

    {/* Journey Image */}
    <div className="relative max-w-6xl mx-auto">
      <div className="rounded-3xl overflow-hidden shadow-2xl">
        <img
          src="/spiritual.jpg"
          alt="Spiritual Journey"
          className="w-full h-[400px] md:h-[500px] object-cover"
        />
      </div>
      
      {/* Overlay Content */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent rounded-3xl">
        <div className="absolute bottom-8 left-8 right-8 text-white">
          <h3 className="text-3xl font-light mb-4">
            Begin Your Spiritual Transformation
          </h3>
          <p className="text-lg text-gray-200 mb-6 max-w-2xl">
            Explore our curated collection of sacred tools designed to support your meditation practice and spiritual growth.
          </p>
          <button className="px-8 py-3 bg-[#C6A75E] text-white rounded-full font-light tracking-wide hover:bg-[#B8964E] transition-all duration-300">
            Start Your Journey
          </button>
        </div>
      </div>
    </div>

  </div>
</section>


      {/* ================= BRAND STORY ================= */}
     {/* ================= BRAND STORY ================= */}
<section className="py-28 px-6 bg-[#F4EFEA]">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

    {/* Left Image */}
<div className="relative overflow-hidden rounded-3xl shadow-xl group">
  <img
    src="/body-mind-soul.jpg"
    alt="Body Mind Soul Philosophy"
    className="object-cover w-full h-[480px] transition-transform duration-700 ease-in-out group-hover:scale-105"
  />
</div>


    {/* Right Content */}
    <div>
      <h2 className="text-4xl md:text-5xl font-light leading-tight text-[#7C5A2B]">
        Rooted in Stillness.
      </h2>

      <h3 className="text-4xl md:text-5xl font-light mt-2 mb-8">
        Crafted with Intention.
      </h3>

      <div className="w-16 h-[1px] bg-[#C6A75E] mb-8"></div>

      <p className="text-gray-700 leading-relaxed mb-6 text-lg">
        Japam reconnects modern living with ancient wisdom. Every mala,
        bracelet, and sacred accessory is thoughtfully created to support
        meditation, clarity, and spiritual alignment.
      </p>

      <p className="text-gray-700 leading-relaxed mb-10 text-lg">
        We believe spiritual practice should feel authentic, elegant,
        and deeply personal — never commercial, always meaningful.
      </p>

      <button className="px-8 py-3 border border-[#7C5A2B] rounded-full text-[#7C5A2B] hover:bg-[#7C5A2B] hover:text-white transition-all duration-300">
        Discover Our Story
      </button>
    </div>

  </div>
</section>

      {/* ================= SHOP BY PURPOSE SECTION ================= */}
<section className="py-28 bg-[#F8F5F2] px-6">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-center text-4xl font-light tracking-wide mb-12 text-[#7A5C2E] font-[Playfair_Display]">
      Shop By Purpose
    </h2>

    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
      
      {/* Wealth */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">💰</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Wealth</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Health */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">❤️</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Health</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Love */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">♾️</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Love</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Luck */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">🍀</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Luck</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Protection */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">🛡️</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Protection</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Peace */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">☮️</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Peace</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Courage */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">✊</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Courage</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

      {/* Balance */}
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-[#7A5C2E] to-[#5B3A82] flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-105">
          <div className="text-white text-2xl sm:text-3xl">⚖️</div>
        </div>
        <div className="flex items-center mt-3">
          <span className="text-[#7A5C2E] text-xs sm:text-sm font-light tracking-wide">Balance</span>
          <div className="ml-2 w-4 h-4 rounded-full bg-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white text-xs">→</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>

      {/* ================= WHY CHOOSE JAPAM ================= */}
      {/* ================= WHY CHOOSE JAPAM ================= */}
<section className="py-28 bg-[#F3EEE8]">
  <div className="max-w-6xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-light text-[#8C6A3B] mb-6 tracking-wide">
      Why Choose Japam
    </h2>

    <p className="text-gray-600 max-w-2xl mx-auto mb-20 leading-relaxed">
      More than accessories — Japam pieces are sacred companions 
      crafted to elevate your spiritual journey.
    </p>

    <div className="grid md:grid-cols-3 gap-12">

      {/* Card 1 */}
      <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition duration-500">
        <div className="text-[#8C6A3B] text-2xl mb-6">01</div>
        <h3 className="text-xl font-light mb-4">Authentic Craftsmanship</h3>
        <p className="text-gray-500 leading-relaxed">
          Every mala and bracelet is carefully handcrafted 
          using genuine, ethically sourced materials.
        </p>
      </div>

      {/* Card 2 */}
      <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition duration-500">
        <div className="text-[#8C6A3B] text-2xl mb-6">02</div>
        <h3 className="text-xl font-light mb-4">Mindful Design</h3>
        <p className="text-gray-500 leading-relaxed">
          Designed with intention to support meditation, 
          clarity, and emotional balance.
        </p>
      </div>

      {/* Card 3 */}
      <div className="bg-white p-10 rounded-3xl shadow-md hover:shadow-xl transition duration-500">
        <div className="text-[#8C6A3B] text-2xl mb-6">03</div>
        <h3 className="text-xl font-light mb-4">Spiritual Luxury</h3>
        <p className="text-gray-500 leading-relaxed">
          A refined aesthetic that blends tradition 
          with modern elegance.
        </p>
      </div>

    </div>
  </div>
</section>


      {/* ================= NEWSLETTER ================= */}
      {/* ================= NEWSLETTER SECTION ================= */}
<section className="py-32 bg-[#F6F1EA]">
  <div className="max-w-4xl mx-auto px-6 text-center">

    <h2 className="text-4xl font-light text-[#8C6A3B] mb-6 tracking-wide">
      Join the Japam Community
    </h2>

    <p className="text-gray-600 mb-14 max-w-2xl mx-auto leading-relaxed">
      Receive spiritual insights, mindful living inspiration,
      and early access to new sacred collections.
    </p>

    <div className="flex flex-col md:flex-row items-center justify-center gap-6">

      <input
        type="email"
        placeholder="Enter your email address"
        className="w-full md:w-96 px-6 py-4 rounded-full 
                   bg-white border border-[#E5DCD2] 
                   focus:outline-none focus:ring-2 focus:ring-[#C6A75E]
                   text-gray-700 shadow-sm"
      />

      <button className="px-10 py-4 rounded-full 
                         bg-[#C6A75E] text-white
                         hover:bg-[#b8964e] 
                         transition duration-300 shadow-md">
        Subscribe
      </button>

    </div>

  </div>
</section>

    </main>
  );
}
