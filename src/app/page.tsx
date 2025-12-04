import MainHeader from '@/components/MainHeader'
import Dashboard from '@/components/Dashboard'
import OurApproach from '@/components/OurApproach'
import Work from '@/components/Work'
import PartnersList from '@/components/PartnersList'
import Contact from '@/components/Contact'
import Calendly from '@/components/Calendly'

export default function Home() {
  return (
    <>
      <MainHeader />
      <Dashboard />
      <OurApproach />
      <Work />
      <PartnersList />
      <Calendly />
      <Contact />
    </>
  )
}
