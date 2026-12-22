'use client'

import ItemGeneral from "@/components/item/ItemGeneral";

import usePartnership from "@/hooks/usePartnership";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()

  const {
    countActivePartnership,
    countTotalPartnership,
    getActivePartnership,
    getTotalPartnership,
    landingPagePartnershipList,
  } = usePartnership();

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
        {landingPagePartnershipList.map(item => (
          <ItemGeneral 
            key={item.id}
            title={item.title}
            desc={item.desc}
            action={goToPartnershipPage}
            actionLabel={item.actionLabel}
          />
        ))}
      </div>
    </>
  );
}
