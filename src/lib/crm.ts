/**
 * Records a demo request as a lead in Zoho CRM (web form "Website Demo Request").
 * CRM then emails the visitor the booking link from the form's auto response.
 * The two keys below are public by design: Zoho puts them in the form's HTML.
 */
const URL_ = "https://crm.zoho.com/crm/WebToLeadForm";
const FORM = {
  xnQsjsdp: "ea569737d1a13ca318361884a4a31577f2e8079d2b8635193651fd5e84e1bee5",
  xmIwtLD: "f60536400add184a4dc402d63a2d53c3b4e97528aed00219af6bda257e82d32126ecd991055cfc3b7a6912dffaada265",
  actionType: "TGVhZHM=",
  returnURL: "null",
  aG9uZXlwb3Q: "", // Zoho's honeypot, must stay empty
};

export interface DemoLead {
  firstName: string;
  lastName: string;
  company: string;
  role?: string;
  email: string;
  phone?: string;
}

/** Never rejects: the team already has the request by email. */
export async function addDemoLead(lead: DemoLead): Promise<void> {
  const body = new URLSearchParams({
    ...FORM,
    "First Name": lead.firstName.trim().slice(0, 40),
    "Last Name": (lead.lastName.trim() || lead.firstName.trim()).slice(0, 80),
    Company: (lead.company.trim() || "Not given").slice(0, 200),
    Designation: (lead.role ?? "").trim().slice(0, 100),
    Email: lead.email.trim(),
    Phone: (lead.phone ?? "").trim().slice(0, 30),
  });
  try {
    // Zoho sends no CORS headers, so the response cannot be read.
    await fetch(URL_, { method: "POST", mode: "no-cors", keepalive: true, body });
  } catch (error) {
    console.error("Demo lead was not recorded", error);
  }
}
