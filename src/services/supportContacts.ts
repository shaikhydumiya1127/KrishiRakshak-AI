export interface OfficerContact {
  role: string;
  officerName: string;
  phone?: string;
  email?: string;
  office?: string;
  note?: string;
}

export interface RegionSupportData {
  key: string;
  regionName: string;
  sourceLabel: string;
  sourceUrl: string;
  sourceStatus?: string;
  extractedCandidates?: {
    phones?: string[];
    emails?: string[];
  };
  contacts: OfficerContact[];
}

export const REGION_SUPPORT_DATA: RegionSupportData[] = [
  {
    key: 'India-National',
    regionName: 'India - National',
    sourceLabel: 'Government of India Agriculture Portal',
    sourceUrl: 'https://agricoop.gov.in/en/contact-us',
    contacts: [
      {
        role: 'Agriculture Support Helpline',
        officerName: 'Kisan Call Center',
        phone: '1800-180-1551',
        note: 'National agriculture advisory helpline (official government service).'
      },
      {
        role: 'Regional Agriculture Officer',
        officerName: 'State Nodal Office (via Kisan Call Center)',
        phone: '1800-180-1551',
        note: 'Ask for region-specific Agriculture Officer routing.'
      },
      {
        role: 'Village Agriculture Officer',
        officerName: 'Local Agriculture Extension Office',
        note: 'Request nearest VAO/extension contact through the helpline or district office.'
      }
    ]
  },
  {
    key: 'Karnataka',
    regionName: 'Karnataka',
    sourceLabel: 'Department of Agriculture (KSDA), Govt of Karnataka',
    sourceUrl: 'https://raitamitra.karnataka.gov.in/english',
    sourceStatus: 'Verified web extract includes toll-free call center number.',
    extractedCandidates: {
      phones: ['1800-425-3553'],
      emails: ['pd.webportal@karnataka.gov.in']
    },
    contacts: [
      {
        role: 'Agriculture Officer Helpline',
        officerName: 'Raitha Call Center',
        phone: '1800-425-3553',
        note: 'Official toll-free number published in department news banner.'
      },
      {
        role: 'Regional Agriculture Officer',
        officerName: 'District Agriculture Office (via Govt Contact Manual)',
        office: 'Karnataka Government Directory',
        note: 'Use Karnataka Govt Contact Manual for district-level officer details.'
      },
      {
        role: 'Village Agriculture Officer',
        officerName: 'Raitha Samparka Kendra Officer',
        note: 'Nearest center details available through department portal.'
      }
    ]
  },
  {
    key: 'Maharashtra',
    regionName: 'Maharashtra',
    sourceLabel: 'Agriculture Department, Government of Maharashtra',
    sourceUrl: 'https://krishi.maharashtra.gov.in/ContactUs',
    sourceStatus: 'Verified web extract includes commissioner office contact details.',
    extractedCandidates: {
      emails: ['comm.agripune-mh@gov.in']
    },
    contacts: [
      {
        role: 'Agriculture Commissioner Office',
        officerName: 'Commissioner Office Contact Desk',
        phone: '020-26123648',
        email: 'comm.agripune-mh@gov.in',
        office: 'Agriculture Commissionerate, Pune'
      },
      {
        role: 'Regional Agriculture Officer',
        officerName: 'District Agriculture Superintendent Office',
        note: 'Request district officer mapping via commissionerate contact desk.'
      },
      {
        role: 'Village Agriculture Officer',
        officerName: 'Taluka Agriculture Assistant / VAO Desk',
        note: 'Use district office routing to identify village-level officer contact.'
      }
    ]
  },
  {
    key: 'Telangana',
    regionName: 'Telangana',
    sourceLabel: 'Department of Agriculture, Government of Telangana',
    sourceUrl: 'https://agri.telangana.gov.in/',
    sourceStatus: 'Portal extracted, but machine-readable phone/email not consistently available from crawl.',
    extractedCandidates: {
      phones: ['9999989999', '817133971']
    },
    contacts: [
      {
        role: 'Agriculture Support Helpline',
        officerName: 'Kisan Call Center (National Routing)',
        phone: '1800-180-1551',
        note: 'Use this toll-free line and request Telangana Agriculture Officer routing.'
      },
      {
        role: 'Regional Agriculture Officer',
        officerName: 'District Agriculture Office Contact Desk',
        office: 'Department of Agriculture, Telangana Portal',
        note: 'Open source link and use district contact/department links for latest local details.'
      },
      {
        role: 'Village Agriculture Officer',
        officerName: 'Mandal/Village Agriculture Extension Contact',
        note: 'Request village-level officer contact through district office or Kisan Call Center.'
      }
    ]
  },
  {
    key: 'Andhra-Pradesh',
    regionName: 'Andhra Pradesh',
    sourceLabel: 'Agriculture Department, Government of Andhra Pradesh',
    sourceUrl: 'https://agri.ap.gov.in/',
    sourceStatus: 'Official portal available; direct contact endpoint was not machine-extractable in crawl.',
    contacts: [
      {
        role: 'Agriculture Support Helpline',
        officerName: 'Kisan Call Center (National Routing)',
        phone: '1800-180-1551',
        note: 'Use toll-free helpline and ask for AP agriculture district contacts.'
      },
      {
        role: 'Regional Agriculture Officer',
        officerName: 'District Agriculture Officer Desk',
        office: 'AP Agriculture Department Portal',
        note: 'Refer to official portal contact pages for updated district-wise numbers.'
      },
      {
        role: 'Village Agriculture Officer',
        officerName: 'Village Agriculture Assistant / Extension Officer',
        note: 'Use district agriculture desk for local mandal/village officer mapping.'
      }
    ]
  },
  {
    key: 'Tamil-Nadu',
    regionName: 'Tamil Nadu',
    sourceLabel: 'Tamil Nadu Government Agriculture Department Portal',
    sourceUrl: 'https://www.tn.gov.in/',
    sourceStatus: 'Department contact-directory endpoints returned 404 during crawl; portal source retained for manual verification.',
    extractedCandidates: {
      phones: ['53564414', '19426176']
    },
    contacts: [
      {
        role: 'Agriculture Support Helpline',
        officerName: 'Kisan Call Center (National Routing)',
        phone: '1800-180-1551',
        note: 'Use toll-free support and request Tamil Nadu agriculture contact routing.'
      },
      {
        role: 'Regional Agriculture Officer',
        officerName: 'District Agriculture Joint Director / DAO Desk',
        office: 'TN Government Agriculture Portal',
        note: 'Please verify latest district contacts from official portal and district pages.'
      },
      {
        role: 'Village Agriculture Officer',
        officerName: 'Block / Village Agriculture Extension Officer',
        note: 'Obtain village-level contact via district office support channels.'
      }
    ]
  }
];
