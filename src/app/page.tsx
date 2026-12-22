'use client'

import ItemGeneral from "@/components/item/ItemGeneral";

import usePartnership from "@/hooks/usePartnership";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()

  const { countActivePartnership, countTotalPartnership, getActivePartnership, getTotalPartnership } = usePartnership();

  useEffect(() => {
    getActivePartnership('active');
    getActivePartnership('upcoming');
    getTotalPartnership();
  }, []);

  const goToPartnershipPage = () => {
    router.push('/partnership');
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      <div className="grid grid-cols-2 gap-6">
        <ItemGeneral 
          title="Total Partnerships"
          desc={`Total partnerships: ${countTotalPartnership}`}
          action={goToPartnershipPage}
          actionLabel="See list"
        />
        <ItemGeneral 
          title="Active Partnerships"
          desc={`Active partnerships: ${countActivePartnership.active}`}
          action={goToPartnershipPage}
          actionLabel="See active"
        />
        <ItemGeneral 
          title="Upcoming Partnerships"
          desc={`Upcoming partnerships: ${countActivePartnership.upcoming}`}
          action={goToPartnershipPage}
          actionLabel="See upcoming"
        />
      </div>
    </>
  );
}
