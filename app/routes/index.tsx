import { useLoaderData } from '@remix-run/react';
import { getCollections } from '~/providers/collections/collections';
import { CollectionCard } from '~/components/collections/CollectionCard';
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
      {/* ================= HERO SECTION ================= */}
<section className="relative h-screen flex items-center justify-center text-center overflow-hidden">

  {/* Background Image */}
  <img
    src="/hero.jpeg"
    alt="Japam Spiritual Accessories"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70"></div>

  {/* Content */}
  <div className="relative z-10 text-white px-6 mt-24">
    <h1 className="text-5xl md:text-6xl font-light leading-tight">
      Sacred Accessories for
      <span className="block mt-3 text-[#C6A75E]">
        Mindful Living
      </span>
    </h1>

    <p className="mt-8 text-lg max-w-2xl mx-auto text-gray-200">
      Discover handcrafted Rudraksha malas, chakra bracelets,
      and meditation essentials designed for spiritual growth.
    </p>

    <button className="mt-10 px-10 py-4 bg-[#5B3A82] text-white rounded-full text-sm tracking-wide hover:opacity-90 transition duration-300">
      Explore Collection
    </button>
  </div>

</section>


      {/* ================= CATEGORY SECTION ================= */}
     {/* ================= SPIRITUAL CATEGORY GRID ================= */}
<section className="py-28 bg-[#F5F1EA] px-6">
  <h2 className="text-center text-4xl font-light tracking-wide mb-20 text-[#7A5C2E] font-[Playfair_Display]">
    Sacred Collections
  </h2>

  <div className="grid md:grid-cols-3 gap-16 max-w-6xl mx-auto">

    {/* Rudraksha */}
    <div className="group relative overflow-hidden rounded-3xl shadow-lg">
      <img
        src="/rudraksha.jpg"
        className="h-[420px] w-full object-cover group-hover:scale-105 transition duration-700"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-500"></div>
      <div className="absolute bottom-10 left-0 right-0 text-center">
        <h3 className="text-2xl tracking-wider font-light text-white font-[Cormorant_Garamond]">
          Rudraksha Malas
        </h3>
      </div>
    </div>

    {/* Chakra */}
    <div className="group relative overflow-hidden rounded-3xl shadow-lg">
      <img
        src="/chakra.jpg"
        className="h-[420px] w-full object-cover group-hover:scale-105 transition duration-700"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-500"></div>
      <div className="absolute bottom-10 left-0 right-0 text-center">
        <h3 className="text-2xl tracking-wider font-light text-white font-[Cormorant_Garamond]">
          Chakra Bracelets
        </h3>
      </div>
    </div>

    {/* Meditation */}
    <div className="group relative overflow-hidden rounded-3xl shadow-lg">
      <img
        src="/meditation.jpg"
        className="h-[420px] w-full object-cover group-hover:scale-105 transition duration-700"
      />
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition duration-500"></div>
      <div className="absolute bottom-10 left-0 right-0 text-center">
        <h3 className="text-2xl tracking-wider font-light text-white font-[Cormorant_Garamond]">
          Meditation Essentials
        </h3>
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
