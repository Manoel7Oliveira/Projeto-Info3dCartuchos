import { ContactSection } from "./_components/contact-section";
import { Hero } from "./_components/hero";
import { RentalSection } from "./_components/rental-section";
import { RepairSection } from "./_components/repair-section";
import { SalesSection } from "./_components/sales-section";
import { ServicesSection } from "./_components/services-section";
import { getRentalPrinters } from "./_data-access/get-rental-printers";
import { getRepairInfo } from "./_data-access/get-repair-info";

export default async function HomePage() {
  const [printers, repairInfo] = await Promise.all([getRentalPrinters(), getRepairInfo()]);

  return (
    <>
      <Hero />
      <ServicesSection />
      <RentalSection printers={printers} />
      <RepairSection brands={repairInfo.brands} problems={repairInfo.problems} />
      <SalesSection />
      <ContactSection />
    </>
  );
}
