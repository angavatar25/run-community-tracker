
'use client'

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet
} from "@/components/ui/field";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import usePartnership from "@/hooks/usePartnership";

const ContactChannel = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" }
];

const PartnershipStatus = [
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "negotiating", label: "Negotiating" },
  { value: "closed", label: "Closed" },
  { value: "confirmed", label: "Confirmed" },
  { value: "rejected", label: "Rejected" },
];

const PartnershipDetailView = () => {
  const router = useRouter();

  const { id } = useParams<{ id: string }>();

  const { partnershipDetail, getPartershipDetail, updatePartnershipData } = usePartnership();

  const [formData, setFormData] = useState({
    brandName: "",
    contactChannel: "email",
    collaborationType: "",
    status: "new",
    contactName: "",
    notes: "",
    messages: "",
  });

  // Fetch partnership detail
  useEffect(() => {
    getPartershipDetail(id);
  }, [id]);

  useEffect(() => {
    if (!partnershipDetail) return;

    setFormData({
      brandName: partnershipDetail.brandName ?? "",
      contactChannel: partnershipDetail.contactChannel ?? "email",
      collaborationType: partnershipDetail.collaborationType ?? "",
      status: partnershipDetail.status ?? "new",
      contactName: partnershipDetail.contactName ?? "",
      notes: partnershipDetail.notes ?? "",
      messages: partnershipDetail.messages ?? "",
    });
  }, [partnershipDetail]);

  // Generic input handler
  const handleChange = (
    field: keyof typeof formData,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  try {
    const res = await updatePartnershipData(id, {
      brandName: formData.brandName,
      ownerName: formData.contactName,
      contactChannel: formData.contactChannel,
      collaborationType: formData.collaborationType,
      status: formData.status,
      notes: formData.notes,
      messages: formData.messages,
      contactName: formData.contactName,
    });

    toast.add({
      type: "success",
      description: res.message,
      priority: "high",
    });

    router.push('/partnership');
  } catch (error) {
    toast.add({
      type: "error",
      description: "The partnership could not be updated.",
      priority: "high",
    })
  }
};

  if (!partnershipDetail) return null;

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <FieldGroup>
          <FieldSet>
            <FieldLegend>Partnership Detail</FieldLegend>
            <FieldDescription>
              Manage your partnership information.
            </FieldDescription>

            <FieldGroup className="grid grid-cols-2 gap-4">

              {/* Brand Name */}
              <Field>
                <FieldLabel htmlFor="brand-name">
                  Brand Name
                </FieldLabel>
                <Input
                  id="brand-name"
                  placeholder="Enter brand name"
                  required
                  value={formData.brandName}
                  onChange={(e) =>
                    handleChange("brandName", e.target.value)
                  }
                />
              </Field>

              {/* Contact Channel */}
              <Field>
                <FieldLabel htmlFor="contact-channel">
                  Contact Channel
                </FieldLabel>
                <Select
                  value={formData.contactChannel}
                  onValueChange={(value) =>
                    handleChange("contactChannel", value)
                  }
                >
                  <SelectTrigger id="contact-channel">
                    <SelectValue placeholder="Select channel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {ContactChannel.map((channel) => (
                        <SelectItem
                          key={channel.value}
                          value={channel.value}
                        >
                          {channel.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              {/* Collaboration Type */}
              <Field>
                <FieldLabel htmlFor="collaboration-type">
                  Collaboration Type
                </FieldLabel>
                <Input
                  id="collaboration-type"
                  placeholder="Enter collaboration type"
                  value={formData.collaborationType}
                  onChange={(e) =>
                    handleChange("collaborationType", e.target.value)
                  }
                />
              </Field>

              {/* Status */}
              <Field>
                <FieldLabel htmlFor="partnership-status">
                  Status
                </FieldLabel>
                <Select
                  value={formData.status}
                  onValueChange={(value) =>
                    handleChange("status", value)
                  }
                >
                  <SelectTrigger id="partnership-status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      {PartnershipStatus.map((status) => (
                        <SelectItem
                          key={status.value}
                          value={status.value}
                        >
                          {status.label}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              {/* Owner Name */}
              <Field>
                <FieldLabel htmlFor="owner-name">
                  Owner Name
                </FieldLabel>
                <Input
                  id="owner-name"
                  placeholder="Enter owner name"
                  value={formData.contactName}
                  onChange={(e) =>
                    handleChange("contactName", e.target.value)
                  }
                />
              </Field>

              {/* Notes */}
              <Field>
                <FieldLabel htmlFor="internal-notes">
                  Notes
                </FieldLabel>
                <Textarea
                  id="internal-notes"
                  placeholder="Add internal notes"
                  className="resize-none"
                  value={formData.notes}
                  onChange={(e) =>
                    handleChange("notes", e.target.value)
                  }
                />
              </Field>

              {/* Messages */}
              <Field>
                <FieldLabel htmlFor="message-optional">
                  Message (Optional)
                </FieldLabel>
                <Textarea
                  id="message-optional"
                  placeholder="Add any message"
                  className="resize-none"
                  value={formData.messages}
                  onChange={(e) =>
                    handleChange("messages", e.target.value)
                  }
                />
              </Field>

            </FieldGroup>
          </FieldSet>

          <Field orientation="horizontal">
            <Button
              onClick={() => window.history.back()}
              variant="outline"
              type="button"
            >
              Back
            </Button>

            <Button type="submit">
              Save Changes
            </Button>
          </Field>
        </FieldGroup>
      </form>
    </div>
  );
};

export default PartnershipDetailView;
