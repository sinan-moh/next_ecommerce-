import type { GetStaticProps } from 'next'
import Head from 'next/head'
import Categories from '@/src/components/Home/Categories/Categories'
import Hero from '@/src/components/Home/Hero/Home'
import TrustBar from '@/src/components/Home/Trushbar/Trushbar'
import Products from '@/src/components/Home/Products/Products'
import Promo from '@/src/components/Home/Promo/Promo'
import HowItWorks from '@/src/components/Home/Howitworks/Howitworks'
import AboutSnippet from '@/src/components/Home/Aboutsnippet/AboutSnippet'
import Testimonials from '@/src/components/Home/Testimonials/Testimonials'
import InstagramFeed from '@/src/components/Home/Instagramfeed/Instagramfeed'
import Newsletter from '@/src/components/Home/Newsletter/NewSletter'
import BestSellers from '@/src/components/Home/Bestsellers/Bestsellers'

export const getStaticProps: GetStaticProps = async () => {
  // Pages Router concept: data fetching happens here, not inside the component
  return {
    props: {},
    revalidate: 60, // ISR - regenerates page every 60 seconds
  }
}

export default function Home() {
  return (
    <>
      <Head>
        <title>Nextecomers | Home</title>
        <meta name="description" content="Shop the best products at Nextecomers" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div>
        <Hero />
        <TrustBar />
        <Categories />
        <Products />
        <Promo />
        <HowItWorks />
        <AboutSnippet />
        <Testimonials />
        <BestSellers />
        <InstagramFeed />
        <Newsletter />
      </div>
    </>
  )
}