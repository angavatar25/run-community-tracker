import { createClient } from "@/lib/supabase/client"
import { useState } from "react";
import { Partnership } from "@/types/partnership";
import { generateResponse } from "@/helper/gemini";

const usePartnership = () => {
  const supabase = createClient();

  const [countActivePartnership, setCountActivePartnership] = useState<{active: number, upcoming: number}>({
    active: 0,
    upcoming: 0,
  });
  const [countTotalPartnership, setCountTotalPartnership] = useState<number>(0);

  const [partnershipList, setPartnershipList] = useState<Partnership[]>([]);
  const [partnershipDetail, setPartnershipDetail] = useState<Partnership | null>(null);

  const [geminiResponse, setGeminiResponse] = useState<string | null>(null);

  const [loadSuggestions, setLoadSuggestions] = useState<boolean>(false);

  const landingPagePartnershipList = [
    {
      id: "1",
      title: 'Total Partnerships',
      desc: `Total partnerships: ${countTotalPartnership}`,
      actionLabel: "See list"
    },
    {
      id: "2",
      title: 'Active Partnerships',
      desc: `Active partnerships: ${countActivePartnership.active}`,
      actionLabel: "See active"
    },
    {
      id: "3",
      title: 'Upcoming Partnerships',
      desc: `Upcoming partnerships: ${countActivePartnership.upcoming}`,
      actionLabel: "See upcoming"
    }
  ];

  const getPartnershipList = async () => {
    const { data, error } = await supabase.from("partnership").select("*");
    
    if (error) {
      throw error;
    }

    const remapped = data?.map(item => ({
      ...item,
      brandName: item.brand_name,
      contactName: item.contact_name,
      contactChannel: item.contact_channel,
      status: item.status,
    }));

    setPartnershipList(remapped);

    return remapped;
  };

  const getSuggestionsRes = async (payload) => {
    setLoadSuggestions(true);

    await generateResponse(partnershipList, payload)
    .then(res => {

      // const text =
      //   res.candidates?.[0]?.content?.parts
      //     ?.map((part: { text?: string }) => part.text ?? "")
      //     .join("") ?? "";
  
      setGeminiResponse(res.text);
    })
    .finally(() => {
      setLoadSuggestions(false);
    });
  };

  const getActivePartnership = async (type: 'active' | 'upcoming') => {
    let query = supabase
      .from('partnership')
      .select('*', { count: 'exact' }); // no head: true, so rows are returned

    if (type === 'active') {
      query = query.not('status', 'in', '(closed,rejected)');
    } else {
      query = query.in('status', ['new']); // .in() does accept an array
    }

    const { data, error, count } = await query;

    if (error) throw error;

    setCountActivePartnership(prev => ({
      ...prev,
      [type]: count ?? 0,
    }));

    return (data ?? []).map(item => ({
      ...item, // already includes status
      brandName: item.brand_name,
      contactName: item.contact_name,
      contactChannel: item.contact_channel,
    }));
  };

  const getTotalPartnership = async () => {
    const { data, error, count } = await supabase.from('partnership')
      .select('*', { count: 'exact', head: true });

    if (error) {
      throw error;
    }

    setCountTotalPartnership(count ?? 0);

    return count ?? 0;
  };

  const getPartershipDetail = async (id: string) => {
    const { data, error } = await supabase.from("partnership").select("*").eq("id", id).single();

    if (error) {
      throw error;
    }

    const remapped = {
      ...data,
      brandName: data.brand_name,
      contactName: data.contact_name,
      contactChannel: data.contact_channel,
      collaborationType: data.collaboration_type,
      status: data.status,
    };

    setPartnershipDetail(remapped);
    return remapped;
  };

  const insertPartnershipData = async (data: Partial<Partnership>) => {
    const { error } = await supabase.from("partnership").insert({
      brand_name: data.brandName,
      owner_name: data.ownerName,
      contact_channel: data.contactChannel,
      collaboration_type: data.collaborationType,
      status: data.status,
      notes: data.notes,
      messages: data.messages,
      contact_name: "test",
    });

    if (error) {
      throw error;
    }
  }


  const updatePartnershipData = async (
    id: string,
    payload: Partial<Partnership>
  ) => {
    const { data, error } = await supabase
      .from("partnership")
      .update({
        brand_name: payload.brandName,
        owner_name: payload.ownerName,
        contact_channel: payload.contactChannel,
        collaboration_type: payload.collaborationType,
        status: payload.status,
        notes: payload.notes,
        messages: payload.messages,
        contact_name: payload.contactName,
      })
      .eq("id", id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    return {
      success: true,
      message: "Partnership updated successfully!",
      data,
    };
  };


  return {
    getPartnershipList,
    partnershipList,
    getPartershipDetail,
    partnershipDetail,
    insertPartnershipData,
    updatePartnershipData,
    getSuggestionsRes,
    geminiResponse,
    loadSuggestions,
    getActivePartnership,
    countActivePartnership,
    getTotalPartnership,
    countTotalPartnership,
    landingPagePartnershipList,
  };
};

export default usePartnership;