/* AUTO-GENERATED dataset — do not hand-edit. */
export type Profile = "youth" | "adult" | "senior";

export type Lang = "en" | "hi" | "bn" | "te" | "mr" | "ta" | "ur" | "gu" | "kn" | "or" | "ml" | "pa" | "as" | "mai" | "sat" | "kok" | "sd" | "ne" | "ks" | "sa" | "doi" | "mni" | "brx";

export const LANGUAGES: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
  { value: "bn", label: "বাংলা" },
  { value: "te", label: "తెలుగు" },
  { value: "mr", label: "मराठी" },
  { value: "ta", label: "தமிழ்" },
  { value: "ur", label: "اردو" },
  { value: "gu", label: "ગુજરાતી" },
  { value: "kn", label: "ಕನ್ನಡ" },
  { value: "or", label: "ଓଡ଼ିଆ" },
  { value: "ml", label: "മലയാളം" },
  { value: "pa", label: "ਪੰਜਾਬੀ" },
  { value: "as", label: "অসমীয়া" },
  { value: "mai", label: "मैथिली" },
  { value: "sat", label: "ᱥᱟᱱᱛᱟᱲᱤ" },
  { value: "kok", label: "कोंकणी" },
  { value: "sd", label: "سنڌي" },
  { value: "ne", label: "नेपाली" },
  { value: "ks", label: "कॉशुर" },
  { value: "sa", label: "संस्कृतम्" },
  { value: "doi", label: "डोगरी" },
  { value: "mni", label: "মৈতৈলোন্" },
  { value: "brx", label: "बड़ो" },
];

export const SPEECH_LANG: Record<Lang, string> = {"en": "en-IN", "hi": "hi-IN", "bn": "bn-IN", "te": "te-IN", "mr": "mr-IN", "ta": "ta-IN", "ur": "ur-IN", "gu": "gu-IN", "kn": "kn-IN", "or": "or-IN", "ml": "ml-IN", "pa": "pa-IN", "as": "as-IN", "mai": "mai-IN", "sat": "sat-IN", "kok": "kok-IN", "sd": "sd-IN", "ne": "ne-NP", "ks": "ks-IN", "sa": "sa-IN", "doi": "doi-IN", "mni": "mni-IN", "brx": "brx-IN"};

export const PROFILES: { id: Profile; title: string; subtitle: string; emoji: string }[] = [
  { id: "youth", title: "Youth & Students", subtitle: "Ages 15 – 25", emoji: "🎓" },
  { id: "adult", title: "Working Adults", subtitle: "Ages 26 – 60", emoji: "💼" },
  { id: "senior", title: "Senior Citizens", subtitle: "Ages 60+", emoji: "🌿" },
];

export type Problem = {
  id: string;
  title: string;
  blurb: string;
  rights: string[];
  authority: string;
  steps: string[];
};

export const PROBLEMS: Record<Profile, Problem[]> = {
  "youth": [
    {
      "id": "rti-exam-answer-sheet",
      "title": "RTI for University Answer Sheet",
      "blurb": "Request a certified copy of your evaluated university exam answer sheet to check for marking errors.",
      "rights": [
        "Right to Information Act Section 6 allows you to request copies of public records.",
        "Supreme Court (CBSE vs Aditya Bandopadhyay) ruled students have access to their answer scripts.",
        "Access to information is a fundamental right under Article 19 of the Constitution.",
        "You can file a First Appeal if the university refuses to provide the papers."
      ],
      "authority": "Public Information Officer (PIO) of University",
      "steps": [
        "Submit the generated RTI application with the required fee to the university PIO.",
        "Wait for 30 days for a response from the university authorities.",
        "File a First Appeal if no response is received or information is denied."
      ]
    },
    {
      "id": "cyberbullying-stalking-report",
      "title": "Cyberbullying and Stalking Report",
      "blurb": "Report online harassment, stalking, or bullying to ensure digital safety and legal action.",
      "rights": [
        "IT Act Section 66E protects your privacy against online harassment and voyeurism.",
        "BNS Section 78 (formerly IPC 354D) makes digital stalking a punishable criminal offense.",
        "The Cyber Crime Portal allows anonymous reporting of online harassment incidents.",
        "Intermediary Guidelines require platforms to remove non-consensual content within 24 hours."
      ],
      "authority": "National Cyber Crime Reporting Portal / Local Police",
      "steps": [
        "Save screenshots and links of the bullying content as digital evidence.",
        "File an online complaint on the official National Cyber Crime Reporting Portal.",
        "Visit the local cyber cell or police station with the generated complaint letter."
      ]
    },
    {
      "id": "delayed-scholarship-grievance",
      "title": "Delayed Scholarship Disbursal",
      "blurb": "Address delays in getting your sanctioned scholarship funds from government or private bodies.",
      "rights": [
        "National Scholarship Portal (NSP) has a built-in grievance redressal mechanism for students.",
        "Right to Service acts in various states mandate timely delivery of financial benefits.",
        "CPGRAMS portal allows filing a direct complaint to central ministries regarding delays.",
        "Administrative law principles require authorities to act fairly and without undue delay."
      ],
      "authority": "NSP Helpdesk / Ministry of Minority Affairs / Social Justice",
      "steps": [
        "Check your application status on the NSP or state scholarship portal for updates.",
        "Submit the formal grievance letter to the scholarship nodal officer or department.",
        "Escalate the matter via CPGRAMS if the delay persists beyond reasonable time."
      ]
    },
    {
      "id": "cbse-marksheet-correction",
      "title": "CBSE Marksheet Name/DOB Correction",
      "blurb": "Apply for corrections in name or date of birth on your CBSE board certificates.",
      "rights": [
        "CBSE Examination Bye-laws allow corrections within specific timeframes after result declaration.",
        "Courts have ruled that errors in personal details on certificates must be corrected.",
        "The Parivartan portal or official school submission is the legal route for changes.",
        "Article 21 includes the right to a correct identity in official academic records."
      ],
      "authority": "CBSE Regional Office / School Principal",
      "steps": [
        "Submit the application form and relevant proof to your school principal for forwarding.",
        "Pay the prescribed fee for the correction through the CBSE online portal.",
        "Follow up with the CBSE Regional Office using your application tracking number."
      ]
    },
    {
      "id": "landlord-deposit-refund",
      "title": "Landlord Rent Deposit Refund",
      "blurb": "Recover your security deposit when a landlord refuses to refund it after moving out.",
      "rights": [
        "Model Tenancy Act mandates refund of security deposit after deducting valid arrears.",
        "State Rent Control Acts protect tenants from arbitrary withholding of deposit money.",
        "Indian Contract Act enforces the terms of the signed rental agreement.",
        "Consumer Courts may entertain cases if the rental is for commercial or specific services."
      ],
      "authority": "Rent Authority / Sub-Divisional Magistrate",
      "steps": [
        "Send a formal legal notice to the landlord demanding the refund.",
        "File a petition before the Rent Authority or local Civil Court.",
        "Seek mediation through the local police if the landlord refuses to communicate."
      ]
    },
    {
      "id": "unpaid-internship-stipend",
      "title": "Unpaid Internship Stipend Recovery",
      "blurb": "Claim your promised internship stipend if the company fails to pay after completion.",
      "rights": [
        "Indian Contract Act makes the offer letter/agreement legally binding on the employer.",
        "AICTE Internship Policy requires companies to honor agreed-upon financial terms.",
        "Payment of Wages Act principles protect workers against unauthorized withholding of pay.",
        "The SAMADHAN portal handles industrial disputes and grievances related to unpaid dues."
      ],
      "authority": "Labor Commissioner / District Labor Office",
      "steps": [
        "Send a formal demand letter to the company's HR and Managing Director.",
        "Lodge a complaint on the Ministry of Labour's PENCIL or SAMADHAN portal.",
        "Approach the District Labor Office for mediation or legal intervention if needed."
      ]
    },
    {
      "id": "fresh-student-passport",
      "title": "Fresh Student Passport Application",
      "blurb": "Apply for a new passport as a student including required address proof and verification.",
      "rights": [
        "Passports Act 1967 provides the legal framework for every citizen to obtain a passport.",
        "Ministry of External Affairs allows bonafide student certificates as valid residence proof.",
        "The right to travel abroad is part of personal liberty under Article 21.",
        "Tatkaal scheme ensures fast-tracked processing for urgent student travel needs."
      ],
      "authority": "Passport Seva Kendra (PSK) / RPO",
      "steps": [
        "Register and fill the online application on the official Passport Seva website.",
        "Schedule an appointment and carry original documents including a bonafide student certificate.",
        "Complete the police verification process at your current place of residence."
      ]
    },
    {
      "id": "edtech-course-refund",
      "title": "Ed-Tech Course Refund Denial",
      "blurb": "Get your money back from online education platforms if they fail to deliver services.",
      "rights": [
        "Consumer Protection Act 2019 protects students from unfair trade practices by ed-techs.",
        "UGC Notifications mandate refund rules for higher education and related online services.",
        "E-Commerce Rules 2020 require clear disclosure of refund and cancellation policies.",
        "The National Consumer Helpline (NCH) provides a platform for speedy grievance redressal."
      ],
      "authority": "Consumer Court / National Consumer Helpline",
      "steps": [
        "Submit a written complaint to the ed-tech company's grievance officer.",
        "Register a complaint on the National Consumer Helpline or UMANG app.",
        "File a formal case in the District Consumer Forum if no refund is issued."
      ]
    },
    {
      "id": "caste-certificate-issuance",
      "title": "SC/ST/OBC/EWS Certificate",
      "blurb": "Apply for social category certificates to avail reservations and schemes in education.",
      "rights": [
        "Articles 15 and 16 provide for reservations based on caste and economic status.",
        "The Caste Certificate Act regulates the issuance and verification of these documents.",
        "State Revenue Department rules define the criteria for issuing EWS and OBC certificates.",
        "Right to Service Acts ensure these certificates are issued within 15-30 days."
      ],
      "authority": "Tehsildar / Revenue Department Office",
      "steps": [
        "Apply through the State E-District portal with all required identity and lineage proofs.",
        "Visit the Tehsildar office for physical verification of original documents if required.",
        "Download the digitally signed certificate once the application is approved by authorities."
      ]
    },
    {
      "id": "anti-ragging-ugc-complaint",
      "title": "Anti-Ragging Complaint",
      "blurb": "Report ragging or harassment in colleges to the national regulator for immediate action.",
      "rights": [
        "UGC Regulations on Curbing the Menace of Ragging make ragging a punishable offense.",
        "The Supreme Court (Raghavan Committee) mandated zero tolerance for ragging in campuses.",
        "BNS Sections relating to assault and criminal intimidation apply to ragging incidents.",
        "Institutions are legally required to have an active Anti-Ragging Committee and Squad."
      ],
      "authority": "UGC Anti-Ragging Helpline / College Principal",
      "steps": [
        "Call the 24x7 National Anti-Ragging Helpline to register an immediate complaint.",
        "Submit a written complaint to the college Anti-Ragging Committee or Principal.",
        "File an FIR at the local police station if the incident involves violence."
      ]
    },
    {
      "id": "domicile-certificate-application",
      "title": "State Domicile Certificate",
      "blurb": "Obtain proof of residence in a state to qualify for local admissions and jobs.",
      "rights": [
        "Domicile rules define eligibility for state-specific quotas in educational institutions.",
        "Revenue Department guidelines mandate the issuance of certificates based on stay duration.",
        "State Right to Service Acts provide a timeline for the processing of domicile applications.",
        "Digital India initiatives allow for online application and tracking of domicile status."
      ],
      "authority": "Sub-Divisional Magistrate (SDM) / Tehsildar",
      "steps": [
        "File an application on the State E-District portal with address and age proof.",
        "Submit an affidavit confirming your residence duration as per state requirements.",
        "Collect the issued certificate from the portal or the local Revenue Office."
      ]
    },
    {
      "id": "education-loan-grievance",
      "title": "Education Loan Grievance",
      "blurb": "Resolve issues regarding education loan disbursement, interest rates, or subsidy claims.",
      "rights": [
        "RBI Master Circular on Loans ensures fair treatment of student borrowers by banks.",
        "Vidya Lakshmi Portal provides a centralized system for scholarship and loan grievances.",
        "Central Sector Interest Subsidy (CSIS) scheme provides interest waivers for eligible students.",
        "Banking Ombudsman Scheme allows students to complain against unethical banking practices."
      ],
      "authority": "Banking Ombudsman / Bank Branch Manager",
      "steps": [
        "Submit a written complaint to the Bank’s Branch Manager or Nodal Officer.",
        "Wait 30 days for a response before escalating the matter further.",
        "File a complaint on the RBI CMS portal if the bank fails to resolve it."
      ]
    },
    {
      "id": "social-media-impersonation",
      "title": "Social Media Impersonation Takedown",
      "blurb": "Report a fake profile using your name and photos to have it removed quickly.",
      "rights": [
        "IT Act Section 66D punishes cheating by personation using computer resources.",
        "Information Technology Rules 2021 mandate platforms to remove impersonating profiles.",
        "The Right to Privacy under Article 21 protects your likeness from unauthorized use.",
        "Copyright Law allows takedowns if your personal photos are used without permission."
      ],
      "authority": "Digital Platform Grievance Officer / Cyber Police",
      "steps": [
        "Report the profile directly on the social media platform using 'Impersonation' tools.",
        "Send a formal notice to the platform's Resident Grievance Officer in India.",
        "File a report on the National Cyber Crime Portal if the fake account persists."
      ]
    },
    {
      "id": "voter-id-correction-nvsp",
      "title": "Voter ID Correction on NVSP",
      "blurb": "Correct mistakes in your electoral roll entry or Voter ID card online.",
      "rights": [
        "Representation of the People Act allows for the correction of electoral entries.",
        "Election Commission of India (ECI) provides Form 8 for updating personal details.",
        "Voting is a constitutional right and an accurate Voter ID is essential evidence.",
        "National Voters' Service Portal (NVSP) is the legal digital gateway for all corrections."
      ],
      "authority": "Electoral Registration Officer (ERO)",
      "steps": [
        "Log in to the NVSP portal or Voter Helpline App and select Form 8.",
        "Upload the required supporting documents like Aadhaar or birth certificate for proof.",
        "Track your application status and verify the correction in the next electoral roll."
      ]
    },
    {
      "id": "student-travel-pass-denial",
      "title": "Student Bus or Train Pass Denial",
      "blurb": "Address the wrongful denial of discounted travel passes for students by transport authorities.",
      "rights": [
        "State Transport Undertakings have specific policies for concessional student bus passes.",
        "Indian Railways provides travel concessions for students going to hometowns or exams.",
        "Right to Education includes affordable access to transport for attending school or college.",
        "Public Service Guarantee Acts cover the timely issuance of bus and train passes."
      ],
      "authority": "Regional Transport Office (RTO) / Railway Station Master",
      "steps": [
        "Submit a bonafide certificate from your college to the transport office.",
        "Lodge a complaint with the Depot Manager or Station Master for pass denial.",
        "Escalate to the State Transport Department's online grievance portal if unresolved."
      ]
    },
    {
      "id": "defective-ecommerce-delivery",
      "title": "Defective E-commerce Delivery",
      "blurb": "Get a refund or replacement for products that arrived damaged or different from ordered.",
      "rights": [
        "Consumer Protection Act 2019 grants the right to quality products and services.",
        "E-Commerce Rules require sellers to take back defective or late-delivered goods.",
        "The right to a refund is protected if the item is not as described.",
        "Consumer Courts can award compensation for mental agony caused by defective delivery."
      ],
      "authority": "National Consumer Helpline / District Forum",
      "steps": [
        "Record an unboxing video as evidence of the defective or wrong product.",
        "Raise a return or replacement request via the app's 'Help' or 'Orders' section.",
        "Contact the National Consumer Helpline if the seller refuses a valid refund."
      ]
    },
    {
      "id": "income-certificate-fee-waiver",
      "title": "Income Certificate for Fee Waiver",
      "blurb": "Apply for an Income Certificate to prove eligibility for college fee concessions.",
      "rights": [
        "Right to Education (RTE) facilitates fee waivers for students from low-income backgrounds.",
        "State Government schemes rely on Income Certificates for disbursing educational subsidies.",
        "The Revenue Department is legally responsible for verifying and issuing income proof.",
        "Applicants have a right to a reasoned rejection if their application is turned down."
      ],
      "authority": "Tehsildar / District Revenue Office",
      "steps": [
        "Apply online via the State E-District portal with salary slips or affidavits.",
        "Cooperate with the local revenue staff or Patwari during the field verification.",
        "Download the verified Income Certificate for submission to your college office."
      ]
    },
    {
      "id": "arbitrary-college-fines",
      "title": "Appeal Against Arbitrary College Fines",
      "blurb": "Challenge unfair or excessive fines imposed by your college for minor or non-existent issues.",
      "rights": [
        "Natural Justice principles require a fair hearing before any penalty is imposed.",
        "UGC Guidelines prohibit 'capitation fees' or excessive arbitrary fines in institutions.",
        "College handbooks/prospectus must clearly define the rules and corresponding penalties.",
        "Article 14 protects students against arbitrary and unreasonable actions by state-funded bodies."
      ],
      "authority": "College Grievance Redressal Committee / University Registrar",
      "steps": [
        "Request a written explanation of the fine citing the specific rule violated.",
        "Submit a formal appeal to the College Grievance Redressal Committee (CGRC).",
        "Escalate the matter to the University Vice-Chancellor or Ombudsman if necessary."
      ]
    },
    {
      "id": "lost-degree-certificate-duplicate",
      "title": "Duplicate Degree for Lost Certificate",
      "blurb": "Apply for a duplicate degree or marksheet if your original was lost or stolen.",
      "rights": [
        "University Statutes provide for the issuance of duplicate degrees in case of loss.",
        "The Police helpdesk is obligated to register a Lost Property Report or FIR.",
        "Every student has a right to access their own academic records permanently.",
        "The National Academic Depository (NAD) permits digital access to verified certificates."
      ],
      "authority": "Local Police Station / University Controller of Exams",
      "steps": [
        "File a Lost Property Report or FIR at the local police station immediately.",
        "Publish a small notice in a local daily newspaper regarding the lost certificate.",
        "Apply to the university with the FIR copy, newspaper cutting, and fee."
      ]
    },
    {
      "id": "fake-placement-consultancy-fraud",
      "title": "Fake Placement Consultancy Fraud",
      "blurb": "Report agencies that charge money for fake job promises or interview calls.",
      "rights": [
        "BNS Section 318 (formerly IPC 420) covers cheating and dishonest inducement for money.",
        "Emigration Act prevents unauthorized recruitment agencies from operating without a license.",
        "Consumer Protection Act protects you from 'deficiency in service' by consultancies.",
        "The Ministry of External Affairs maintains a list of registered recruitment agents."
      ],
      "authority": "Local Police (Crime Branch) / Consumer Court",
      "steps": [
        "Collect all receipts, emails, and advertisements used by the fake agency.",
        "File a formal complaint for cheating at the nearest police station.",
        "Register an online grievance on the National Consumer Helpline for a refund."
      ]
    },
    {
      "id": "udid-for-scribes-exams",
      "title": "UDID and Scribe for Exams",
      "blurb": "Secure a Disability ID card and permission for a scribe during competitive exams.",
      "rights": [
        "Rights of Persons with Disabilities (RPwD) Act 2016 mandates exam accommodations.",
        "Ministry of Social Justice guidelines ensure the right to use a scribe for candidates.",
        "UDID card serves as a single document of identity and disability for all benefits.",
        "UGC and NTA guidelines allow extra time and scribe assistance for eligible students."
      ],
      "authority": "Chief Medical Officer (CMO) / Swavlamban Portal",
      "steps": [
        "Register on the Swavlamban Portal and request a medical assessment for disability.",
        "Apply to the exam board (like NTA or UPSC) well before the exam date.",
        "Carry your original UDID card and scribe permission letter to the exam center."
      ]
    },
    {
      "id": "self-kyc-student-bank-account",
      "title": "Student Bank Account Opening",
      "blurb": "Open a zero-balance or student bank account using self-attested KYC documents.",
      "rights": [
        "RBI KYC Master Directions allow 'Small Accounts' with relaxed documentation for students.",
        "BSBDA (Basic Savings Bank Deposit Account) rules mandate zero-balance facilities for youth.",
        "PMLA Rules accept Aadhaar and college ID as valid documents for account opening.",
        "Banks cannot refuse to open accounts for students without a valid legal reason."
      ],
      "authority": "Bank Branch Manager / RBI Ombudsman",
      "steps": [
        "Visit the bank with your Aadhaar card and a bonafide student certificate.",
        "Request for a BSBDA or 'Small Account' if you don't have all documents.",
        "Escalate to the Zonal Manager if the branch refuses to open the account."
      ]
    },
    {
      "id": "frozen-upi-digital-wallet",
      "title": "Unfreeze UPI or Digital Wallet",
      "blurb": "Resolve issues when your UPI account or wallet is blocked without clear reasons.",
      "rights": [
        "RBI Fair Practices Code requires banks to inform customers before freezing accounts.",
        "The Banking Ombudsman oversees complaints regarding blocked digital payment services.",
        "NPCI guidelines regulate UPI transactions and user grievance redressal across apps.",
        "IT Act allows account freezing only under specific legal orders or suspicious patterns."
      ],
      "authority": "Bank Grievance Cell / Cyber Cell (if blocked by police)",
      "steps": [
        "Contact your bank's customer care to find the reason for the freeze.",
        "Submit a written explanation and KYC documents to the bank branch manager.",
        "Approach the Cyber Police if the account was frozen due to a dispute."
      ]
    },
    {
      "id": "coaching-institute-refund",
      "title": "Coaching Institute Closure Refund",
      "blurb": "Get your fees back if a coaching center shuts down or cancels classes.",
      "rights": [
        "Consumer Protection Act 2019 classifies coaching institutes as service providers.",
        "CCPA Guidelines on Coaching Centers 2024 prohibit misleading ads and non-refund of fees.",
        "Indian Contract Act makes the fee-for-service agreement legally enforceable for students.",
        "Courts have frequently ruled that students must get pro-rata refunds for unused services."
      ],
      "authority": "District Consumer Forum / Education Department",
      "steps": [
        "Send a formal notice demanding a refund to the institute's proprietor by email.",
        "File a complaint with the National Consumer Helpline (NCH) for quick mediation.",
        "Initiate a case in the District Consumer Disputes Redressal Commission for recovery."
      ]
    },
    {
      "id": "learners-driving-license",
      "title": "Learner's Driving License Online",
      "blurb": "Apply for an initial learner's license to start practicing vehicle driving in India.",
      "rights": [
        "Motor Vehicles Act Section 8 governs the issuance of learner’s licenses in India.",
        "Sarathi Parivahan portal allows contactless, Aadhaar-based applications in many states.",
        "Central Motor Vehicle Rules define the age and medical fitness criteria for applicants.",
        "Citizens have the right to transparent and faceless delivery of RTO services."
      ],
      "authority": "Regional Transport Office (RTO) / Parivahan Portal",
      "steps": [
        "Fill the online application on the Sarathi Parivahan website for your state.",
        "Pass the online road safety tutorial and the computer-based test for learners.",
        "Download the digitally signed Learner's License once you clear the online test."
      ]
    },
    {
      "id": "freelance-client-non-payment",
      "title": "Freelance Client Non-Payment",
      "blurb": "Your client or employer is refusing to pay for completed freelance work or project milestones.",
      "rights": [
        "Section 73 of the Indian Contract Act allows recovery of damages for breach of contract.",
        "The MSME Development Act provides a recovery mechanism if you are registered as a micro-enterprise.",
        "Legal notice for recovery can be sent under the Code of Civil Procedure.",
        "Online complaints can be filed on the Ministry of Corporate Affairs portal for registered companies."
      ],
      "authority": "MSME Samadhaan / Civil Court",
      "steps": [
        "Send a formal demand notice via email and registered post with work proof.",
        "File a complaint on the MSME Samadhaan portal if you have an Udyam registration.",
        "Approach a Small Claims Court or District Legal Services Authority for mediation."
      ]
    },
    {
      "id": "rte-quota-school-denial",
      "title": "RTE 25% Quota Admission Denial",
      "blurb": "A private school denies admission despite the student qualifying under the 25% free seats quota.",
      "rights": [
        "Right to Education Act Section 12(1)(c) mandates 25% reservation for weaker sections.",
        "Schools cannot charge any tuition fees from students admitted under this specific quota.",
        "The State Commission for Protection of Child Rights monitors any RTE violations.",
        "Entry-level admission denial can be challenged through the District Education Officer."
      ],
      "authority": "District Education Officer (DEO)",
      "steps": [
        "Submit a written complaint to the District Education Officer with the application number.",
        "File an online grievance on the State's RTE portal or NCPCR website.",
        "Contact the local Child Rights Commission if the school continues to block admission."
      ]
    },
    {
      "id": "public-library-card-denial",
      "title": "Public Library Card Denial",
      "blurb": "A government-funded public library is unfairly refusing to issue a membership card to you.",
      "rights": [
        "State Public Library Acts generally mandate universal access to all local residents.",
        "Article 14 of the Constitution ensures equal access to public resources and institutions.",
        "Right to Information Act can be used to ask for membership criteria and reasons.",
        "Citizen’s Charters of State Library Departments outline the timeline for issuing cards."
      ],
      "authority": "District Library Officer",
      "steps": [
        "Request a written reason for the denial from the Librarian-in-Charge.",
        "Submit a formal appeal to the District Library Officer or State Library Director.",
        "File an RTI to verify the official membership policy and eligible criteria."
      ]
    },
    {
      "id": "library-fine-dispute",
      "title": "Library Fine Dispute",
      "blurb": "You are being charged excessive or incorrect late fees by a public or college library.",
      "rights": [
        "Library rules must be clearly displayed as per the internal University or Department statutes.",
        "Principles of Natural Justice require you to be heard before a penalty is imposed.",
        "University Administrative Handbooks usually cap the maximum fine and penalty amount.",
        "University Grievance Redressal Committees handle disputes regarding unfair monetary penalties."
      ],
      "authority": "Chief Librarian / Proctor",
      "steps": [
        "Submit a written explanation for the delay supported by medical or valid proof.",
        "Request a waiver or reduction through the Library Committee or Department Head.",
        "Appeal to the University Proctor if the library blocks access to exams over fines."
      ]
    },
    {
      "id": "college-mid-term-transfer-noc",
      "title": "College Mid-term Transfer NOC",
      "blurb": "Your current college is refusing to issue a No Objection Certificate for a mid-term transfer.",
      "rights": [
        "UGC Guidelines state that colleges cannot withhold original documents or NOCs unfairly.",
        "Article 19(1)(g) supports the right to choose your preferred educational institution.",
        "Consumer Protection Act protects students against deficient services or unfair institutional practices.",
        "State University Acts provide the framework for student migrations and inter-college transfers."
      ],
      "authority": "University Registrar",
      "steps": [
        "Submit a formal transfer request with valid reasons and destination college proof.",
        "Register a complaint on the UGC's e-Samadhran portal if the NOC is denied.",
        "Approach the University Registrar to intervene in the college's refusal process."
      ]
    },
    {
      "id": "itr-for-student-stipends",
      "title": "ITR for Student Stipends",
      "blurb": "Understanding if your scholarship or internship stipend is taxable and how to file returns.",
      "rights": [
        "Section 10(16) of the Income Tax Act exempts scholarships granted to meet education costs.",
        "Stipends for professional training like medical internships are generally considered taxable income.",
        "Standard deduction and basic exemption limits apply to students earning taxable stipends.",
        "TDS deducted by companies can be claimed as a refund by filing an ITR."
      ],
      "authority": "Income Tax Department",
      "steps": [
        "Check Form 26AS to see if TDS has been deducted from your stipend.",
        "File ITR-1 or ITR-4 on the Income Tax e-filing portal before the deadline.",
        "Keep scholarship letters or internship contracts ready to prove the nature of payment."
      ]
    },
    {
      "id": "apprenticeship-compliance",
      "title": "Apprenticeship Compliance",
      "blurb": "An employer is not following the legal requirements or stipend rules for apprentices.",
      "rights": [
        "The Apprentices Act, 1961 mandates minimum stipend rates based on qualification.",
        "Apprentices are entitled to safe working conditions and regulated working hours.",
        "The apprenticeship contract must be registered on the National Apprenticeship Training Scheme (NATS).",
        "Section 13 of the Act specifies the limit on work hours and overtime rules."
      ],
      "authority": "Apprenticeship Adviser / NATS",
      "steps": [
        "Verify your contract details on the NATS or NAPS portal.",
        "Send a written grievance to the organization's HR citing the Apprentices Act.",
        "Report non-compliance to the Regional Central Apprenticeship Adviser for your zone."
      ]
    },
    {
      "id": "copyright-student-artwork",
      "title": "Copyright for Student Artwork",
      "blurb": "Someone has stolen or used your creative work without permission or credit.",
      "rights": [
        "Copyright Act, 1957 grants automatic protection to original artistic and literary works.",
        "Section 57 grants 'Moral Rights' to be credited as the creator of the work.",
        "The Digital Millennium Copyright Act (DMCA) procedures help remove stolen content from websites.",
        "Infringement can lead to civil lawsuits for damages and permanent injunctions."
      ],
      "authority": "Copyright Office / Cyber Cell",
      "steps": [
        "Send a formal Cease and Desist notice to the person using your work.",
        "File a DMCA takedown notice with social media platforms where the work is posted.",
        "Register your work online at the Indian Copyright Office portal for stronger legal backing."
      ]
    },
    {
      "id": "provisional-graduation-certificate",
      "title": "Provisional Graduation Certificate",
      "blurb": "The university is delaying the issuance of your provisional degree or certificate.",
      "rights": [
        "UGC Regulations mandate timely issuance of degrees and certificates after results.",
        "Right to Information Act allows you to ask about the status of your certificate.",
        "Citizen's Charter of the university specifies the maximum days for document issuance.",
        "Consumer Protection Act considers unreasonable delay in issuing certificates as deficiency in service."
      ],
      "authority": "Controller of Examinations",
      "steps": [
        "Apply through the official university portal and pay the prescribed fee.",
        "Submit a written reminder to the Controller of Examinations with proof of application.",
        "File an RTI if the document is not issued within the specified timeline."
      ]
    },
    {
      "id": "stolen-study-material-report",
      "title": "Stolen Study Material",
      "blurb": "Your laptop, books, or notes have been stolen from a library or campus.",
      "rights": [
        "Section 378/303 of BNS (earlier IPC 379) covers theft of personal movable property.",
        "University security is responsible for maintaining a safe environment as per UGC guidelines.",
        "Filing an FIR is mandatory for claiming insurance on stolen electronic devices.",
        "Zero FIR allows you to report theft at any police station regardless of location."
      ],
      "authority": "Local Police Station",
      "steps": [
        "Inform the campus security immediately and check for any CCTV footage.",
        "File an FIR or e-FIR at the local police station to get a receipt.",
        "Submit a copy of the FIR to the college to request library or lab replacements."
      ]
    },
    {
      "id": "delayed-university-results",
      "title": "Delayed University Results",
      "blurb": "The university has not declared results on time, affecting your future admissions or jobs.",
      "rights": [
        "UGC guidelines recommend declaring results within 30 to 45 days of exams.",
        "State University Acts empower the Chancellor to intervene in cases of administrative delay.",
        "The Right to Information Act can be used to inquire about the delay reasons.",
        "High Courts have previously ruled that result delays violate a student's right to education."
      ],
      "authority": "University Vice-Chancellor",
      "steps": [
        "Submit a collective representation through the Student Union to the Vice-Chancellor.",
        "File a grievance on the UGC e-Samadhran portal regarding the result delay.",
        "Ask for an interim marksheet or 'To Whom It May Concern' letter for admissions."
      ]
    },
    {
      "id": "international-exam-fee-overcharge",
      "title": "International Exam Overcharge",
      "blurb": "An exam center or agent is charging more than the official global fee.",
      "rights": [
        "Consumer Protection Act protects against 'hidden charges' and overcharging above the MRP.",
        "Contract Law requires adherence to the prices advertised on the official exam website.",
        "RBI guidelines regulate the convenience fees charged for foreign currency payments.",
        "The official exam body (like IDP, British Council, or ETS) has its own refund policy."
      ],
      "authority": "Consumer Forum / National Consumer Helpline",
      "steps": [
        "Download the official fee structure from the exam's global website as proof.",
        "Send a formal complaint to the official regional head of the testing organization.",
        "File a grievance on the National Consumer Helpline if the overcharge is not refunded."
      ]
    },
    {
      "id": "private-hostel-cancellation-fee",
      "title": "Private Hostel Cancellation",
      "blurb": "A private hostel is refusing to refund your security deposit or charging unfair fees.",
      "rights": [
        "The Indian Contract Act governs the refund terms mentioned in your rent agreement.",
        "Consumer Protection Act prohibits 'Unfair Contract Terms' that are one-sided or exploitative.",
        "The Model Tenancy Act (where adopted) regulates the maximum security deposit amount.",
        "Local Police or Rent Controller can intervene in cases of illegal forfeiture of money."
      ],
      "authority": "District Consumer Forum",
      "steps": [
        "Review your signed agreement for specific clauses regarding notice period and refunds.",
        "Send a formal legal notice to the hostel owner demanding the refund.",
        "File a complaint on the INGRAM portal (National Consumer Helpline) for mediation."
      ]
    },
    {
      "id": "college-app-privacy-violation",
      "title": "College App Privacy Violation",
      "blurb": "A college-mandated app is accessing personal data or photos without your consent.",
      "rights": [
        "Digital Personal Data Protection Act (DPDP) 2023 mandates consent for data processing.",
        "The Information Technology Act protects against unauthorized access to personal data.",
        "Right to Privacy is a Fundamental Right under Article 21 of the Constitution.",
        "UGC Guidelines on 'Cyber Security' require institutions to protect student data privacy."
      ],
      "authority": "Data Protection Board / CERT-In",
      "steps": [
        "Check the app's permission settings and take screenshots of unnecessary data access.",
        "Submit a written objection to the Principal and the college's IT Department.",
        "Report the privacy violation to the National Cyber Crime Reporting Portal."
      ]
    },
    {
      "id": "exam-accommodations-for-injury",
      "title": "Exam Accommodations",
      "blurb": "You need a scribe or extra time for exams due to a temporary injury.",
      "rights": [
        "Rights of Persons with Disabilities Act (RPWD) 2016 covers temporary and permanent disabilities.",
        "UGC and School Board guidelines allow for scribes or compensatory time for injuries.",
        "Government circulars specify the right to a ground-floor exam room for mobility issues.",
        "Medical certificates from a Government Medical Officer are legally valid for seeking help."
      ],
      "authority": "Chief Superintendent of Exams",
      "steps": [
        "Obtain a detailed medical certificate from a Government Hospital explaining the limitation.",
        "Apply to the Controller of Examinations at least one week before the exam.",
        "Carry the approval letter and medical certificate to the exam hall for verification."
      ]
    },
    {
      "id": "wrong-transcript-grades",
      "title": "Wrong Transcript Grades",
      "blurb": "Your official university transcript shows incorrect marks or missing subjects.",
      "rights": [
        "University Statutes provide a procedure for 'Rectification of Results' and grade corrections.",
        "Right to Information Act allows you to view your evaluated answer sheets.",
        "Administrative Law requires government-funded colleges to maintain accurate academic records.",
        "The Consumer Protection Act covers clerical errors in educational documentation as service deficiency."
      ],
      "authority": "Registrar (Evaluation)",
      "steps": [
        "Compare the transcript with your original marksheets and highlight the discrepancies.",
        "Apply for 'Rectification of Error' at the University's Examination Branch with proof.",
        "File an RTI to get a certified copy of the result register if denied."
      ]
    },
    {
      "id": "international-driving-permit",
      "title": "International Driving Permit",
      "blurb": "You need an International Driving Permit (IDP) to drive legally while studying abroad.",
      "rights": [
        "The Motor Vehicles Act, 1988 governs the issuance of IDPs through RTOs.",
        "India is a signatory to the 1949 Geneva Convention on Road Traffic.",
        "The MoRTH notification allows online application for IDP through the Parivahan portal.",
        "IDPs can now be issued for those whose permanent license is in a different state."
      ],
      "authority": "Regional Transport Office (RTO)",
      "steps": [
        "Apply online via the Parivahan Sarathi portal and upload your visa and ticket.",
        "Visit the RTO for biometric verification with your original Indian Driving License.",
        "Pay the prescribed fee of ₹1,000 and collect the permit within the timeline."
      ]
    },
    {
      "id": "cyber-cafe-overcharging",
      "title": "Cyber Cafe Overcharging",
      "blurb": "A cafe is charging significantly more than the official government rates for exams.",
      "rights": [
        "Legal Metrology Act prohibits charging above the MRP for any packaged digital services.",
        "The Consumer Protection Act guards against unfair trade practices and price gouging.",
        "State Governments often notify fixed rates for Public Service Center (CSC) activities.",
        "Common Service Centre (CSC) guidelines mandate displaying a fixed rate chart."
      ],
      "authority": "District Magistrate / CSC Manager",
      "steps": [
        "Ask the cafe for a printed receipt that itemizes each service and charge.",
        "Compare the rates with the official CSC or government portal service fees.",
        "Report the overcharging to the District e-Governance Society or the local SDM."
      ]
    },
    {
      "id": "hostel-room-non-allocation",
      "title": "Hostel Room Non-Allocation",
      "blurb": "The college hasn't assigned you a room despite you paying the hostel fees.",
      "rights": [
        "Indian Contract Act mandates the fulfillment of services once payment is accepted.",
        "UGC (Grievance Redressal) Regulations cover issues related to admission and campus facilities.",
        "The Consumer Protection Act applies if the institution is private and fails service.",
        "Article 14 ensures that hostel allotment follows a transparent and non-arbitrary merit list."
      ],
      "authority": "Chief Warden / Dean of Students",
      "steps": [
        "Submit the fee payment receipt to the Warden and ask for room details.",
        "Write a formal complaint to the Dean if the room is still non-allocated.",
        "File a grievance on the university's online portal or the UGC e-Samadhran website."
      ]
    },
    {
      "id": "migration-certificate",
      "title": "Migration Certificate",
      "blurb": "Getting your migration certificate from your previous board or university for new admissions.",
      "rights": [
        "University Statutes mandate the issuance of Migration Certificates for students leaving the institution.",
        "UGC Guidelines prohibit holding onto migration certificates once the student has graduated.",
        "Right to Information Act can track the status of a delayed migration application.",
        "Online portals like DigiLocker now host digital versions of migration certificates for many boards."
      ],
      "authority": "Board/University Registrar",
      "steps": [
        "Apply through the official University or Board website and pay the required fee.",
        "Ensure all 'No Dues' clearances are completed at your previous institution first.",
        "Download a digital copy from DigiLocker while waiting for the physical certificate."
      ]
    },
    {
      "id": "arbitrary-hostel-entry-rules",
      "title": "Hostel Entry-Hour Rules",
      "blurb": "Challenging discriminatory or extremely restrictive hostel curfew hours for students.",
      "rights": [
        "Article 21 of the Constitution includes the right to liberty and freedom of movement.",
        "UGC 'Saksham' Report recommends against regressive and discriminatory curfew rules for women.",
        "Principles of Natural Justice require rules to be reasonable and not arbitrary.",
        "The Kerala High Court has ruled that hostel curfews cannot be used to imprison students."
      ],
      "authority": "University Proctor / High Court",
      "steps": [
        "Submit a representation to the hostel committee asking for more reasonable hours.",
        "Cite UGC's 'Saksham' recommendations in your petition to the university administration.",
        "Organize a student body meeting to propose a revised, safer, and fairer policy."
      ]
    },
    {
      "id": "leaked-exam-paper-report",
      "title": "Leaked Exam Paper Report",
      "blurb": "You have evidence that an exam paper was leaked before the scheduled time.",
      "rights": [
        "The Public Examinations (Prevention of Unfair Means) Act, 2024 penalizes paper leaks.",
        "Whistleblower Protection principles protect the identity of students who report institutional fraud.",
        "University Ordinances mandate the cancellation and rescheduling of compromised examinations.",
        "Section 420/406 of BNS (earlier IPC) covers cheating and criminal breach of trust."
      ],
      "authority": "Police / Exam Board Chairman",
      "steps": [
        "Collect and preserve evidence of the leak, like dated screenshots or photos.",
        "Contact the Exam Board's confidential helpline or the local police cyber cell.",
        "Send an anonymous tip to the University's Controller of Examinations immediately."
      ]
    },
    {
      "id": "student-credit-card-denial",
      "title": "Student Credit Card Denial",
      "blurb": "Your application for a government-sponsored Student Credit Card was unfairly rejected.",
      "rights": [
        "State-specific Student Credit Card Schemes (like West Bengal/Bihar) have defined eligibility criteria.",
        "RBI Fair Lending Practice Guidelines require banks to explain the reasons for rejection.",
        "The Right to Information Act applies to the processing of government-backed loan schemes.",
        "Articles 14 and 15 prevent discrimination in the disbursement of government benefit schemes."
      ],
      "authority": "Higher Education Department / Bank Manager",
      "steps": [
        "Check the rejection reason on the official state Student Credit Card portal.",
        "Submit a plea for review to the Nodal Officer of the Education Department.",
        "Approach the Banking Ombudsman if the bank rejects you without valid legal grounds."
      ]
    },
    {
      "id": "digilocker-setup",
      "title": "DigiLocker Setup",
      "blurb": "Setting up your digital locker to store and share government-issued academic documents.",
      "rights": [
        "The IT Act, 2000 grants legal parity to digital documents with physical ones.",
        "Rule 9A of the IT Rules, 2016 mandates acceptance of DigiLocker documents by authorities.",
        "The National Academic Depository (NAD) stores all degrees and marksheets for easy access.",
        "Aadhaar-based authentication is the legal standard for verifying digital identities in India."
      ],
      "authority": "Ministry of Electronics & IT",
      "steps": [
        "Download the DigiLocker app and sign up using your Aadhaar-linked mobile number.",
        "Search for your Board or University under the 'Education' section to pull documents.",
        "Show the issued digital documents to any authority asking for original physical copies."
      ]
    },
    {
      "id": "spam-sms-from-colleges",
      "title": "Spam SMS from Colleges",
      "blurb": "Receiving unwanted promotional messages and calls from private colleges or coaching hubs.",
      "rights": [
        "TRAI’s TCCCPR Regulations, 2018 prohibit sending unsolicited commercial communications.",
        "The Digital Personal Data Protection Act requires companies to stop using your data on request.",
        "Consumer Protection Act classifies constant unsolicited calls as a form of harassment.",
        "The 'Do Not Disturb' (DND) registry is a legal tool to block telemarketers."
      ],
      "authority": "TRAI / Telecom Provider",
      "steps": [
        "Register your number on the DND registry by texting 'START 0' to 1909.",
        "Report the specific spam SMS through your telecom operator’s app or by texting 1909.",
        "File a complaint on the TRAI DND 2.0 app with the sender's header details."
      ]
    },
    {
      "id": "aadhaar-spelling-correction",
      "title": "Aadhaar Spelling Correction",
      "blurb": "Incorrect spelling on your Aadhaar card can cause issues with identity verification and official registrations.",
      "rights": [
        "Right to correction under Section 31 of the Aadhaar Act, 2016.",
        "Entitlement to update demographic information via UIDAI portal or centers.",
        "Access to the UIDAI Grievance Redressal mechanism for update delays.",
        "Correction of minor spelling errors is permitted with valid identity proofs."
      ],
      "authority": "UIDAI / Aadhaar Seva Kendra",
      "steps": [
        "Book an appointment online via the official UIDAI website.",
        "Visit the Aadhaar Seva Kendra with original valid identity proof.",
        "Track the update request status using the URN provided."
      ]
    },
    {
      "id": "jee-neet-roll-correction",
      "title": "JEE/NEET Roll Number Correction",
      "blurb": "Errors in your entrance exam roll number can lead to disqualification or result withholding.",
      "rights": [
        "Right to correction during the NTA application correction window.",
        "Information rights under the NTA Information Bulletin protocols.",
        "NTA helpline support for technical discrepancies in admit cards.",
        "Fair opportunity to appear for exams without clerical errors."
      ],
      "authority": "National Testing Agency (NTA)",
      "steps": [
        "Email the NTA helpdesk immediately with your application details.",
        "Upload correct documents during the official correction window period.",
        "Raise a ticket on the NTA Query Redressal System portal."
      ]
    },
    {
      "id": "duplicate-exam-fee-deduction",
      "title": "Duplicate Entrance Exam Fee Refund",
      "blurb": "Technical glitches often lead to multiple fee deductions for a single entrance exam application.",
      "rights": [
        "Right to refund for failed transactions under RBI digital guidelines.",
        "Consumer protection against unfair trade practices under CPA 2019.",
        "NTA policy guarantees refund for duplicate payments after reconciliation.",
        "Right to receive transaction receipts for all digital payments."
      ],
      "authority": "NTA / Respective Bank Manager",
      "steps": [
        "Contact your bank to raise a transaction dispute or chargeback.",
        "Send a refund request to the exam conducting body's helpdesk.",
        "Monitor your bank statement for the credit within fifteen days."
      ]
    },
    {
      "id": "sports-quota-non-allocation",
      "title": "Sports Quota Non-Allocation",
      "blurb": "Eligible athletes may be denied admissions if the sports quota is not properly applied.",
      "rights": [
        "Right to admission under state-specific sports quota reservation policies.",
        "National Sports Policy guidelines for student-athlete recruitment in colleges.",
        "Right to fair evaluation of sports certificates by selection committees.",
        "Right to appeal against administrative errors in merit list preparation."
      ],
      "authority": "College Principal / University Sports Council",
      "steps": [
        "Submit a formal representation with all verified sports merit certificates.",
        "Check the published sports merit list for specific evaluation scores.",
        "Approach the University Sports Director if the grievance remains ignored."
      ]
    },
    {
      "id": "college-dress-code-grievance",
      "title": "College Dress Code Grievance",
      "blurb": "Restrictions on attire can sometimes infringe upon personal liberty or be applied unfairly.",
      "rights": [
        "Right to personal liberty under Article 21 of the Constitution.",
        "UGC guidelines regarding student rights and campus life dignity.",
        "Protection against arbitrary or discriminatory enforcement of institutional rules.",
        "Right to express grievances through the Student Redressal Committee."
      ],
      "authority": "Internal Grievance Redressal Committee (IGRC)",
      "steps": [
        "Submit a written complaint to the Student Welfare Officer.",
        "Request a meeting with the Grievance Redressal Committee members.",
        "Escalate to the University Registrar if the policy is unconstitutional."
      ]
    },
    {
      "id": "state-girl-child-scholarship",
      "title": "State Girl-Child Scholarship Claim",
      "blurb": "Eligible female students may face delays or denial in receiving government education scholarships.",
      "rights": [
        "Right to financial aid under state-specific girl child schemes.",
        "Direct Benefit Transfer (DBT) norms ensure funds reach beneficiaries directly.",
        "Right to transparency in scholarship eligibility and selection criteria.",
        "Access to the National Scholarship Portal for application tracking."
      ],
      "authority": "State Social Welfare Department",
      "steps": [
        "Verify your eligibility and application status on the NSP portal.",
        "Submit a written enquiry to the District Social Welfare Officer.",
        "Lodge a grievance on the State's CM Helpline portal."
      ]
    },
    {
      "id": "student-data-sold-coaching",
      "title": "Student Data Privacy Breach",
      "blurb": "Private information being sold to coaching centers without consent is a violation of privacy.",
      "rights": [
        "Fundamental Right to Privacy under Article 21 of the Constitution.",
        "Information Technology Act, 2000, Section 43A regarding data protection.",
        "Consumer rights against unsolicited commercial communications under TRAI regulations.",
        "Digital Personal Data Protection Act safeguards against unauthorized data sharing."
      ],
      "authority": "Cyber Cell / Data Protection Officer",
      "steps": [
        "File a complaint with the National Cyber Crime portal.",
        "Send a legal notice to the institution for data leakage.",
        "Report the coaching center to TRAI for unsolicited marketing calls."
      ]
    },
    {
      "id": "unhygienic-college-mess",
      "title": "Unhygienic College Mess Complaint",
      "blurb": "Poor food quality and unhygienic conditions in college hostels pose severe health risks.",
      "rights": [
        "Right to safe food under the FSSAI Act, 2006.",
        "UGC (Grievance Redressal) Regulations for basic campus facilities.",
        "Right to health and sanitation under Article 21 of the Constitution.",
        "Mandatory FSSAI licensing requirements for all educational institution canteens."
      ],
      "authority": "Food Safety Officer / FSSAI",
      "steps": [
        "Document the unhygienic conditions with photographs or video evidence.",
        "Lodge a formal complaint on the FSSAI Food Safety Connect.",
        "Submit a collective petition to the College Hostel Warden."
      ]
    },
    {
      "id": "medical-leave-semester-exams",
      "title": "Medical Leave for Semester Exams",
      "blurb": "Students missing exams due to genuine illness often need official leave approval.",
      "rights": [
        "University statutes usually provide for 'Re-examination' on medical grounds.",
        "UGC guidelines regarding attendance relaxation for certified medical emergencies.",
        "Right to fair academic assessment despite temporary health setbacks.",
        "Requirement for colleges to accept valid Government Medical Officer certificates."
      ],
      "authority": "Controller of Examinations / Dean",
      "steps": [
        "Email the department head immediately with a scanned medical certificate.",
        "Submit the physical medical fitness certificate once you recover.",
        "Apply for a makeup exam as per university academic regulations."
      ]
    },
    {
      "id": "bus-pass-renewal",
      "title": "Student Bus Pass Renewal",
      "blurb": "Delays in renewing student bus passes can lead to high daily travel costs.",
      "rights": [
        "Right to subsidized travel for students under State Transport Acts.",
        "Entitlement to timely service delivery under State Citizen Charters.",
        "Non-discrimination against students in public transport utility services.",
        "Right to digital application and renewal facilities where available."
      ],
      "authority": "State Road Transport Corporation (SRTC)",
      "steps": [
        "Apply for renewal online or at the designated transport depot.",
        "Keep the payment receipt as temporary proof of travel eligibility.",
        "Lodge a complaint if the pass is not issued timely."
      ]
    },
    {
      "id": "non-functional-lab-pcs",
      "title": "Non-functional College Lab PCs",
      "blurb": "Broken computers in college labs hinder practical learning and project completion.",
      "rights": [
        "Right to adequate educational infrastructure under UGC norms.",
        "Consumer right to services paid for via laboratory fees.",
        "Right to quality technical education as per AICTE standards.",
        "Fair access to institutional resources for all enrolled students."
      ],
      "authority": "Head of Department / Lab In-charge",
      "steps": [
        "Record the PC IDs that are currently not working.",
        "Submit a written request for maintenance to the Department Head.",
        "Discuss the issue in the next Student-Faculty Committee meeting."
      ]
    },
    {
      "id": "excluded-from-placement-drive",
      "title": "Unfair Placement Drive Exclusion",
      "blurb": "Students meeting criteria must not be arbitrarily excluded from campus recruitment drives.",
      "rights": [
        "Right to equal opportunity in employment and training assistance.",
        "Institutional placement policy guidelines must be followed transparently.",
        "Protection against arbitrary discrimination by placement cells or coordinators.",
        "Right to clear communication regarding recruitment eligibility criteria."
      ],
      "authority": "Training and Placement Officer (TPO)",
      "steps": [
        "Check your eligibility against the company's specific job description.",
        "Email the Placement Officer requesting reasons for your exclusion.",
        "Escalate to the Dean of Students if criteria were changed."
      ]
    },
    {
      "id": "parent-name-mismatch-correction",
      "title": "Parent Name Mismatch Correction",
      "blurb": "Inconsistencies in parents' names on certificates can cause legal and migration hurdles.",
      "rights": [
        "Right to accurate personal records under CBSE/State Board bye-laws.",
        "Provisions for name correction via gazette notification or affidavits.",
        "Administrative right to rectify clerical errors in educational records.",
        "Right to seek a fresh certificate with updated correct details."
      ],
      "authority": "School Principal / Education Board",
      "steps": [
        "Obtain an affidavit from a First Class Magistrate regarding names.",
        "Apply to the school with the affidavit and supporting documents.",
        "Forward the attested school application to the respective Board office."
      ]
    },
    {
      "id": "rti-on-college-affiliation",
      "title": "RTI on College Affiliation",
      "blurb": "Verifying if a college is officially affiliated prevents students from obtaining invalid degrees.",
      "rights": [
        "Right to Information under RTI Act, 2005, for public institutions.",
        "UGC (Affiliation of Colleges by Universities) Regulations compliance.",
        "Right to know the accreditation status of educational courses.",
        "Public disclosure mandates for universities regarding affiliated colleges."
      ],
      "authority": "Public Information Officer (PIO) / University",
      "steps": [
        "Draft a specific RTI query regarding the college's affiliation status.",
        "Pay the nominal RTI fee via online portal or IPO.",
        "File an appeal if the information is not provided within."
      ]
    },
    {
      "id": "school-withholding-leaving-cert",
      "title": "Withholding School Leaving Certificate",
      "blurb": "Schools cannot legally withhold certificates to force fee payments or other demands.",
      "rights": [
        "Right to Education principles prohibit withholding essential student documents.",
        "Right to pursue further education without administrative obstruction.",
        "State Education Acts typically forbid holding certificates for fee arrears.",
        "Protection against coercive practices by private school managements."
      ],
      "authority": "District Education Officer (DEO)",
      "steps": [
        "Submit a written request for the SLC citing your purpose.",
        "Remind the school of the DEO's circulars against withholding documents.",
        "File a formal complaint with the District Education Office."
      ]
    },
    {
      "id": "employer-holding-intern-docs",
      "title": "Employer Holding Intern Documents",
      "blurb": "Employers are not permitted to keep original personal documents of interns.",
      "rights": [
        "Right to possess personal identification documents under General Law.",
        "Internship guidelines prohibit the retention of original academic certificates.",
        "Protection against bonded labor practices under the Constitution of India.",
        "Indian Penal Code Section 403 regarding dishonest misappropriation of property."
      ],
      "authority": "Labour Commissioner / Local Police",
      "steps": [
        "Send a formal email requesting the immediate return of documents.",
        "Issue a legal notice through a lawyer for document recovery.",
        "Lodge a police complaint for illegal retention of personal property."
      ]
    },
    {
      "id": "stolen-phone-imei-complaint",
      "title": "Stolen Phone IMEI Complaint",
      "blurb": "Registering a stolen phone via IMEI is crucial for blocking and tracking.",
      "rights": [
        "Right to file an FIR under Section 154 of the CrPC.",
        "Access to the CEIR portal for blocking stolen mobile handsets.",
        "Consumer right to protect digital identity and personal data.",
        "Entitlement to a copy of the police complaint for insurance."
      ],
      "authority": "Local Police Station / CEIR Portal",
      "steps": [
        "Report the theft at the nearest police station immediately.",
        "Block the IMEI on the Central Equipment Identity Register portal.",
        "Inform your service provider to deactivate the SIM card."
      ]
    },
    {
      "id": "thesis-submission-extension",
      "title": "Thesis Submission Extension Request",
      "blurb": "Students may need more time for thesis submission due to research delays.",
      "rights": [
        "University Ordinances usually allow for extensions with supervisor approval.",
        "UGC Minimum Standards for M.Phil./Ph.D. allow flexible timelines in hardships.",
        "Right to administrative review of extension requests for genuine reasons.",
        "Entitlement to continue research under a registered guide's supervision."
      ],
      "authority": "Research Advisory Committee / Dean",
      "steps": [
        "Discuss the delay reasons with your research supervisor first.",
        "Draft a formal extension application with a revised timeline.",
        "Submit the application through the Departmental Research Committee."
      ]
    },
    {
      "id": "faulty-biometric-attendance",
      "title": "Faulty Biometric Attendance Error",
      "blurb": "Technical errors in biometric systems can lead to unfair shortage of attendance.",
      "rights": [
        "Right to accurate recording of attendance as per college records.",
        "Institutional responsibility to maintain functional technical infrastructure.",
        "Right to appeal against attendance marking errors before exams.",
        "Fairness in academic assessment regardless of technical glitches."
      ],
      "authority": "Attendance In-charge / College Principal",
      "steps": [
        "Inform the class teacher immediately when the device fails.",
        "Check your attendance portal regularly for any data discrepancies.",
        "Provide manual sign-in sheets as secondary proof if available."
      ]
    },
    {
      "id": "duplicate-driving-license",
      "title": "Duplicate Driving License Application",
      "blurb": "If you lose your driving license, you must apply for a duplicate.",
      "rights": [
        "Right to obtain a duplicate license under the Motor Vehicles Act.",
        "Access to the Sarathi Parivahan portal for online license services.",
        "Entitlement to a temporary permit while the duplicate is processed.",
        "Standardized fees for duplicate issuance across all RTAs."
      ],
      "authority": "Regional Transport Office (RTO)",
      "steps": [
        "File a police report (LDR) for the lost license.",
        "Apply online on the Sarathi Parivahan portal with the LDR.",
        "Visit the RTO for document verification if required."
      ]
    },
    {
      "id": "hidden-train-ticket-charges",
      "title": "Hidden Student Train Charges",
      "blurb": "Unauthorized convenience charges on student concession tickets are illegal.",
      "rights": [
        "Right to concessions as per the Railway Commercial Manual.",
        "Consumer protection against hidden costs under the CPA 2019.",
        "National Consumer Helpline (NCH) support for transport overcharging.",
        "Right to a transparent breakdown of all travel fares."
      ],
      "authority": "IRCTC / Railway Station Master",
      "steps": [
        "Check the IRCTC fare breakdown for 'Convenience Fee' details.",
        "Lodge a grievance on the RailMadad portal or app.",
        "Report unauthorized travel agents to the Railway Protection Force."
      ]
    },
    {
      "id": "no-drinking-water-govt-schools",
      "title": "No Drinking Water in School",
      "blurb": "Lack of clean drinking water in schools violates basic student health rights.",
      "rights": [
        "Right to safe drinking water under the Right to Education Act.",
        "Mandatory infrastructure norms for schools established by the RTE.",
        "Right to health and life under Article 21 of the Constitution.",
        "UGC/State norms requiring functional water purifiers in educational units."
      ],
      "authority": "School Management Committee / DEO",
      "steps": [
        "Raise the issue in the School Management Committee meeting.",
        "Write a letter to the Block Education Officer (BEO).",
        "Lodge a complaint on the state education grievance portal."
      ]
    },
    {
      "id": "pirated-textbook-bookstore",
      "title": "Pirated Textbook Sales Complaint",
      "blurb": "Selling pirated textbooks is illegal and harms authors and original publishers.",
      "rights": [
        "Copyright Act, 1957, prohibits unauthorized reproduction of literary works.",
        "Right to seek civil and criminal remedies against piracy.",
        "Consumer right to receive genuine and quality products.",
        "Protection of intellectual property rights under Indian law."
      ],
      "authority": "Copyright Enforcement Cell / Police",
      "steps": [
        "Identify the bookstore and keep the purchase receipt handy.",
        "Inform the original publisher about the pirated copies found.",
        "File a complaint with the local police under Copyright laws."
      ]
    },
    {
      "id": "duplicate-pan-at-18",
      "title": "Duplicate PAN Application at 18",
      "blurb": "Students turning 18 may need to update or replace their minor PAN card.",
      "rights": [
        "Right to update PAN details under the Income Tax Act, 1961.",
        "Entitlement to a full-signature PAN card upon reaching majority.",
        "IT Department protocols for changing 'Minor' status to 'Major'.",
        "Right to hold a single unique Permanent Account Number."
      ],
      "authority": "Income Tax Department / NSDL PAN",
      "steps": [
        "Apply for 'Changes or Correction' via NSDL or UTIITSL website.",
        "Upload a new photograph and signature for the updated card.",
        "Submit the physical application if required for document verification."
      ]
    },
    {
      "id": "laptop-warranty-denial",
      "title": "Laptop Warranty Denial Dispute",
      "blurb": "Companies cannot unfairly deny warranty repairs for laptops within the coverage period.",
      "rights": [
        "Right to redressal under the Consumer Protection Act, 2019.",
        "Implied warranty of merchantability for electronic goods.",
        "Protection against 'deceptive warranty' practices by manufacturers.",
        "Right to repair services as per the manufacturer's terms."
      ],
      "authority": "Consumer Court / National Consumer Helpline",
      "steps": [
        "Check your warranty card for specific coverage and exclusions.",
        "Lodge a formal complaint on the National Consumer Helpline.",
        "Send a legal notice if the service center remains unresponsive."
      ]
    },
    {
      "id": "exam-centre-ventilation",
      "title": "Exam Centre Lack of Basic Ventilation",
      "blurb": "The examination hall lacks proper ventilation or cooling, causing health risks and discomfort to students during exams.",
      "rights": [
        "Right to safe environment under NTA guidelines",
        "Article 21 guarantees life with basic dignity",
        "UGC safety norms for educational infrastructure",
        "Consumer Protection Act for deficiency in service"
      ],
      "authority": "National Testing Agency (NTA) / Exam Controller",
      "steps": [
        "Report the physical condition immediately to the Invigilator",
        "Submit a written complaint to the Center Superintendent",
        "Email the official exam conducting body with photos"
      ]
    },
    {
      "id": "rti-exam-cutoffs",
      "title": "RTI Query for Exam Cutoff Marks",
      "blurb": "Seeking detailed breakdown of qualifying marks and official cutoff data for transparent admission or evaluation processes.",
      "rights": [
        "Section 3 of RTI Act 2005 right to information",
        "Supreme Court ruling on transparency in exams",
        "Public Authority must reply within thirty days",
        "First Appeal under Section 19(1) for delays"
      ],
      "authority": "Public Information Officer (PIO) of the Institution",
      "steps": [
        "File the RTI application via the online portal",
        "Pay the nominal ten rupee fee for processing",
        "Track the application status for a response timeline"
      ]
    },
    {
      "id": "mid-year-fee-hike",
      "title": "Dispute Against Mid-Year Fee Hike",
      "blurb": "Resisting an unexpected increase in college fees after the academic session has already begun.",
      "rights": [
        "UGC guidelines against arbitrary fee hikes",
        "Contractual obligation based on the original prospectus",
        "Right to fair pricing under Consumer protection",
        "State-specific Private School/College Fee Regulation Acts"
      ],
      "authority": "State Fee Regulatory Committee",
      "steps": [
        "Organize a collective representation with fellow students",
        "Send a formal protest letter to the Principal",
        "Escalate to the University Registrar if unresolved"
      ]
    },
    {
      "id": "reevaluation-fee-waiver",
      "title": "Waiver of Exam Re-evaluation Fees",
      "blurb": "Requesting a waiver or reduction of high re-evaluation fees for students from economically weaker backgrounds.",
      "rights": [
        "UGC Student Grievance Redressal Regulations 2023",
        "Right to affordable education for EWS students",
        "Institutional discretion for merit-cum-means waivers",
        "Article 14 ensuring equitable access to justice"
      ],
      "authority": "Controller of Examinations / Dean",
      "steps": [
        "Prepare your latest Income Certificate as proof",
        "Submit a formal request citing financial hardship",
        "Meet the Student Welfare Officer for recommendation"
      ]
    },
    {
      "id": "bus-skipping-stops",
      "title": "Bus Drivers Skipping Student Stops",
      "blurb": "Public or private buses intentionally not stopping for students, resulting in delays and academic loss.",
      "rights": [
        "Motor Vehicles Act Section 177 for rule breach",
        "State Transport Undertaking service quality norms",
        "Right to access public transport without discrimination",
        "Consumer right to use services paid for"
      ],
      "authority": "Regional Transport Office (RTO) / STU Manager",
      "steps": [
        "Note the bus plate number and route timing",
        "File a complaint on the State Transport portal",
        "Tweet the grievance to the State Transport Minister"
      ]
    },
    {
      "id": "freelance-tax-refund",
      "title": "Freelance Tax Refund Declaration",
      "blurb": "Declaring income and claiming tax refunds for TDS deducted from freelance or internship stipends.",
      "rights": [
        "Income Tax Act Section 139 for filing",
        "Section 194J regarding TDS on professional services",
        "Right to claim refund under Section 237",
        "Income tax exemption limit for individuals"
      ],
      "authority": "Income Tax Department / e-Filing Portal",
      "steps": [
        "Download Form 26AS to verify TDS deductions",
        "File your ITR-3 or ITR-4 on the portal",
        "Verify the return via Aadhaar OTP for processing"
      ]
    },
    {
      "id": "marital-status-update",
      "title": "Update Marital Status in Records",
      "blurb": "Requesting college authorities to update your legal marital status and name change where applicable.",
      "rights": [
        "Right to privacy and personal identity",
        "UGC guidelines on student record maintenance",
        "Personal Law provisions regarding name change",
        "Article 21 right to lead a dignified life"
      ],
      "authority": "College Registrar / Student Section",
      "steps": [
        "Obtain a certified Marriage Certificate or Affidavit",
        "Fill the official record correction form",
        "Submit copies of the Government Gazette if required"
      ]
    },
    {
      "id": "exam-centre-flood",
      "title": "Exam Centre Change for Floods",
      "blurb": "Seeking an urgent change of exam location or date due to floods and natural disasters.",
      "rights": [
        "Disaster Management Act 2005 safety provisions",
        "Humanitarian grounds for rescheduling under University norms",
        "Right to life and safety during calamities",
        "Force Majeure clauses in educational contracts"
      ],
      "authority": "Exam Controller / District Magistrate",
      "steps": [
        "Collect local news reports or disaster notices",
        "Email the Board or University with location proof",
        "Call the institutional emergency helpline immediately"
      ]
    },
    {
      "id": "hacked-email-extortion",
      "title": "Hacked Email and Cyber Extortion",
      "blurb": "Legal action against hackers who have compromised your email and are demanding money or favors.",
      "rights": [
        "Information Technology Act Section 66 and 66C",
        "IPC Section 384 for criminal extortion",
        "Right to cyber protection and data privacy",
        "BNS Section 308 for extortion via electronic means"
      ],
      "authority": "Cyber Crime Cell / www.cybercrime.gov.in",
      "steps": [
        "Save screenshots of extortion messages and logs",
        "Report the incident on the national cyber portal",
        "Inform your bank and change all passwords"
      ]
    },
    {
      "id": "unauthorised-vas-activation",
      "title": "Unauthorised VAS Activation by Carrier",
      "blurb": "Contesting Value Added Services activated by mobile operators without prior consent or knowledge.",
      "rights": [
        "TRAI regulations on explicit consent for VAS",
        "Telecom Consumers Protection Regulations 2012",
        "Consumer Protection Act against unfair trade",
        "Right to refund for unauthorized billing"
      ],
      "authority": "Telecom Regulatory Authority (TRAI) / Appellate Authority",
      "steps": [
        "Deactivate the service via SMS to 155223",
        "Register a complaint with the service provider",
        "Escalate to the Telecom Ombudsman if not refunded"
      ]
    },
    {
      "id": "fake-scholarship-phishing",
      "title": "Fake Scholarship Portal Phishing",
      "blurb": "Reporting fraudulent websites that trick students into sharing personal data for fake scholarship offers.",
      "rights": [
        "IT Act Section 66D for personation fraud",
        "Consumer awareness rights against online scams",
        "National Scholarship Portal (NSP) authenticity guidelines",
        "Right to digital safety and data protection"
      ],
      "authority": "Cyber Crime Police / NSP Helpdesk",
      "steps": [
        "Document the URL and screenshots of the site",
        "Report the link to the National Cyber portal",
        "Alert your college to warn fellow students"
      ]
    },
    {
      "id": "gym-cancellation-disability",
      "title": "Gym Fee Waiver for Medical Reasons",
      "blurb": "Requesting a membership cancellation and refund due to a newly developed medical condition or disability.",
      "rights": [
        "Consumer Protection Act Section 2(47) unfair terms",
        "Rights of Persons with Disabilities Act 2016",
        "Contract Law principles of frustration of contract",
        "Right to ethical business practices"
      ],
      "authority": "Gym Management / District Consumer Forum",
      "steps": [
        "Obtain a medical certificate stating your condition",
        "Submit a written request for membership termination",
        "Keep a copy of the original gym agreement"
      ]
    },
    {
      "id": "ed-tech-app-locked",
      "title": "Ed-Tech App Locked Mid-Course",
      "blurb": "Dispute with an educational platform that has unfairly restricted access to a paid course.",
      "rights": [
        "Consumer Protection Act deficiency in service",
        "E-Commerce Rules 2020 for digital service providers",
        "Right to fulfill contractual academic obligations",
        "Protection against unfair trade practices"
      ],
      "authority": "Consumer Commission / E-Daakhil",
      "steps": [
        "Record proof of payment and account lockout",
        "Contact support via email for written evidence",
        "File a grievance on the National Consumer Helpline"
      ]
    },
    {
      "id": "police-character-certificate",
      "title": "Police Character Certificate Request",
      "blurb": "Applying for a background verification certificate required for internships, jobs, or higher studies abroad.",
      "rights": [
        "State Police Citizens Charter for timely service",
        "Right to obtain a verification report fairly",
        "Standard Operating Procedure for Police Clearance",
        "Transparency in administrative verification processes"
      ],
      "authority": "Local Police Station / SP Office",
      "steps": [
        "Apply through the official State Police website",
        "Visit the station with ID and address proof",
        "Collect the signed certificate after physical verification"
      ]
    },
    {
      "id": "forced-uniform-vendor",
      "title": "Forced Uniform Vendor Dispute",
      "blurb": "Challenging schools or colleges that force students to buy uniforms from one specific expensive vendor.",
      "rights": [
        "Competition Act 2002 against tied-in sales",
        "CBSE/UGC circulars prohibiting vendor monopolies",
        "Consumer right to choose in the open market",
        "State Education Department anti-profiteering norms"
      ],
      "authority": "Chief Education Officer / School Board",
      "steps": [
        "Check the school's official board affiliation rules",
        "Submit a collective complaint to the Principal",
        "Report to the Competition Commission of India"
      ]
    },
    {
      "id": "unpaid-festival-volunteer",
      "title": "Unpaid Student Volunteer Dispute",
      "blurb": "Seeking promised compensation or certificates for volunteering work at a commercial festival or event.",
      "rights": [
        "Indian Contract Act for verbal or written deals",
        "Labour principles against exploitative free labor",
        "Right to fair recognition of work done",
        "Consumer Protection if marketed as professional internship"
      ],
      "authority": "Labour Commissioner / Event Organizers",
      "steps": [
        "Gather evidence of work like emails or ID cards",
        "Send a demand letter for the pending certificate",
        "Post the grievance on official social media handles"
      ]
    },
    {
      "id": "broken-hostel-infrastructure",
      "title": "Broken Hostel Infrastructure Complaint",
      "blurb": "Reporting unsafe or non-functional facilities such as toilets, fans, or lifts in student housing.",
      "rights": [
        "UGC Minimum Standards for Student Accomodation",
        "Right to safe and habitable living conditions",
        "Consumer rights for students paying hostel fees",
        "State Public Works Department safety standards"
      ],
      "authority": "Hostel Warden / University Estate Officer",
      "steps": [
        "Take photos and videos of the broken facility",
        "File a written complaint in the hostel register",
        "Escalate to the Dean if no repairs occur"
      ]
    },
    {
      "id": "wrong-photo-admit-card",
      "title": "Correcting Photo on Admit Card",
      "blurb": "Urgent correction of a mismatched or incorrect photograph on an official exam admit card.",
      "rights": [
        "Right to accurate identity in public records",
        "Standard Operating Procedures for exam hall entry",
        "Article 14 right to fair participation in exams",
        "Duty of Care of the examining body"
      ],
      "authority": "Controller of Examinations / Helpdesk",
      "steps": [
        "Email the exam board with the correct photo",
        "Carry valid government ID to the exam hall",
        "Get the local center head to attest correction"
      ]
    },
    {
      "id": "itemised-fee-breakdown",
      "title": "Request for Itemised Fee Breakdown",
      "blurb": "Demanding a detailed list of what various 'miscellaneous' charges in your college bill cover.",
      "rights": [
        "UGC Notification on Fee Disclosure 2016",
        "Right to know under Consumer Protection Act",
        "State-specific transparency rules for private colleges",
        "Right to challenge hidden or capitation fees"
      ],
      "authority": "College Accounts Office / UGC",
      "steps": [
        "Request the itemised bill in writing first",
        "Compare charges against the sanctioned fee structure",
        "Appeal to the University Fee Committee if refused"
      ]
    },
    {
      "id": "streaming-discount-denial",
      "title": "Streaming Platform Student Discount Denial",
      "blurb": "Resolving issues where valid student IDs are rejected for educational or subscription discounts.",
      "rights": [
        "Consumer Protection Act against unfair trade",
        "Right to advertised offers for eligible persons",
        "Terms of Service agreement of the platform",
        "E-commerce rules regarding promotional transparency"
      ],
      "authority": "Customer Support / Consumer Helpline",
      "steps": [
        "Verify your ID through the third-party portal",
        "Submit a scan of your official college ID",
        "Contact support with proof of full-time enrollment"
      ]
    },
    {
      "id": "unauthorised-background-check",
      "title": "Unauthorised Social Background Check",
      "blurb": "Contesting companies or colleges that conduct invasive personal background checks without your consent.",
      "rights": [
        "Right to Privacy under Article 21",
        "IT Rules 2011 on Sensitive Personal Data",
        "Digital Personal Data Protection Act 2023",
        "Supreme Court judgment in Justice Puttaswamy case"
      ],
      "authority": "Data Protection Officer / Cyber Cell",
      "steps": [
        "Ask the entity for their data collection policy",
        "Send a notice to stop processing personal data",
        "Report the privacy breach to the IT Ministry"
      ]
    },
    {
      "id": "duplicate-migration-certificate",
      "title": "Application for Duplicate Migration Certificate",
      "blurb": "Applying for a replacement migration certificate in case the original document was lost or damaged.",
      "rights": [
        "Right to personal academic records and documents",
        "University procedures for document re-issuance",
        "Citizens' right to administrative services",
        "Public Records Act regarding institutional documents"
      ],
      "authority": "University Registrar / Document Section",
      "steps": [
        "File a Lost Document report with the police",
        "Publish a small notice in a local newspaper",
        "Apply to the University with the requisite fee"
      ]
    },
    {
      "id": "canteen-mrp-overcharging",
      "title": "Canteen Charges Above MRP",
      "blurb": "Legal action against college canteens that sell packaged water or snacks above the Maximum Retail Price.",
      "rights": [
        "Legal Metrology Act 2009 Section 36",
        "Consumer Protection Act unfair trade practices",
        "Right to pay no more than printed MRP",
        "Packaged Commodities Rules 2011"
      ],
      "authority": "Legal Metrology Department / Consumer Court",
      "steps": [
        "Keep the bill showing the higher price charged",
        "Take a photo of the MRP on the product",
        "Call the national consumer helpline number 1915"
      ]
    },
    {
      "id": "student-startup-registration",
      "title": "Registration for Student-Led Startup",
      "blurb": "Legal steps for a student founder to register their business and avail government benefits.",
      "rights": [
        "Startup India initiative benefits for youth",
        "Companies Act 2013 for One Person Company",
        "Right to equal opportunity in entrepreneurship",
        "MSME Development Act for small business support"
      ],
      "authority": "Ministry of Corporate Affairs / DPIIT",
      "steps": [
        "Apply for a Digital Signature Certificate (DSC)",
        "Register the company on the MCA portal",
        "Apply for DPIIT recognition for tax exemptions"
      ]
    },
    {
      "id": "fake-rental-listing",
      "title": "Fake Rental Listing Fraud",
      "blurb": "Dealing with scams where online rental listings for hostels or flats take deposits for non-existent properties.",
      "rights": [
        "IPC Section 420 for cheating and dishonestly",
        "IT Act Section 66D for online fraud",
        "Right to refund of advances paid unfairly",
        "Consumer rights regarding platform verification"
      ],
      "authority": "Police Station / Cyber Crime Portal",
      "steps": [
        "Gather payment receipts and chat screenshots",
        "File a police complaint for financial fraud",
        "Report the fake listing to the website admin"
      ]
    }
  ],
  "adult": [
    {
      "id": "unpaid-salary-samadhan",
      "title": "Recover Unpaid Salary via SAMADHAN",
      "blurb": "File a claim to recover unpaid wages or dues from your employer using the government's online portal.",
      "rights": [
        "Payment of Wages Act ensures the right to receive timely salary payments.",
        "Industrial Disputes Act protects workers against arbitrary withholding of earned wages.",
        "SAMADHAN portal provides a structured mechanism for online dispute resolution.",
        "Section 33C allows recovery of money due from an employer via labor courts."
      ],
      "authority": "Labour Commissioner / SAMADHAN",
      "steps": [
        "Upload the generated legal notice and salary slips to the SAMADHAN portal.",
        "Attend the conciliation meeting if summoned by the Labour Officer.",
        "Keep a copy of the case ID for tracking the recovery status online."
      ]
    },
    {
      "id": "anonymous-dv-act-help",
      "title": "Domestic Violence Help and Protection",
      "blurb": "Seek legal protection and residence rights against domestic abuse through simplified legal channels.",
      "rights": [
        "Protection of Women from Domestic Violence Act covers physical and mental abuse.",
        "Section 18 allows the court to pass protection orders against the abuser.",
        "Section 19 guarantees the right to reside in the shared household.",
        "Free legal aid is available via NALSA for victims of domestic violence."
      ],
      "authority": "Protection Officer / Local Magistrate",
      "steps": [
        "Submit the Domestic Incident Report to the nearest Protection Officer or NGO.",
        "Contact the 181 helpline if immediate police intervention or shelter is required.",
        "File an application before the Magistrate for urgent interim protection orders."
      ]
    },
    {
      "id": "wrongful-termination-notice",
      "title": "Fight Wrongful Job Termination",
      "blurb": "Challenge an illegal firing or termination that happened without the required notice or valid reason.",
      "rights": [
        "Industrial Disputes Act mandates notice periods or pay in lieu of notice.",
        "State Shops and Establishments Acts regulate fair termination procedures for private employees.",
        "Article 14 protects against arbitrary actions by government or state-linked employers.",
        "Employees have the right to a fair hearing before being dismissed for misconduct."
      ],
      "authority": "Labour Department / Civil Court",
      "steps": [
        "Send the generated formal legal notice to the HR department via registered post.",
        "File a complaint with the local Labour Commissioner if the company doesn't respond.",
        "Apply for unemployment benefits or gratuity if eligible under the law."
      ]
    },
    {
      "id": "epfigms-pf-deposit",
      "title": "Resolve Non-Deposited PF Issues",
      "blurb": "Request the PF department to recover your Provident Fund if your employer failed to deposit it.",
      "rights": [
        "EPF Act makes it mandatory for employers to deposit deducted PF sums.",
        "Section 7A allows the PF Commissioner to inquire into non-payment by employers.",
        "EPFiGMS portal offers a dedicated system for lodging provident fund grievances.",
        "Employees can check their ECR and passbook to verify monthly contributions."
      ],
      "authority": "PRO / EPF Regional Commissioner",
      "steps": [
        "Register a grievance on the EPFiGMS website using your UAN details.",
        "Attach your salary slips showing PF deductions as evidence of the default.",
        "Follow up with the Regional PF Office if the status remains pending."
      ]
    },
    {
      "id": "ration-card-member-addition",
      "title": "Add Family to Ration Card",
      "blurb": "Update your Ration Card to include your spouse or child for government food benefits.",
      "rights": [
        "National Food Security Act guarantees subsidized food grains to eligible households.",
        "State Food Portals allow online modification of family member details.",
        "Citizens have the right to correct family records under the PDS system.",
        "The Right to Service Act ensures timely processing of ration card applications."
      ],
      "authority": "District Supply Office / Jan Seva Kendra",
      "steps": [
        "Submit the birth or marriage certificate along with the printed application form.",
        "Ensure the mobile number is linked to Aadhaar for OTP verification.",
        "Collect the acknowledgment receipt to track the card update status."
      ]
    },
    {
      "id": "maternity-benefit-denial",
      "title": "Maternity Benefit Claim Action",
      "blurb": "Legally demand your right to paid maternity leave or medical bonus from your employer.",
      "rights": [
        "Maternity Benefit Act provides for 26 weeks of paid leave for women.",
        "Section 12 prohibits dismissal or discharge of a woman during maternity leave.",
        "The Act applies to factories, mines, and shops with 10 or more employees.",
        "Creche facilities are mandatory for establishments with over 50 employees."
      ],
      "authority": "Labour Inspector / Maternity Benefit Authority",
      "steps": [
        "Serve the generated notice of pregnancy and leave request to your employer.",
        "File an official complaint with the Labour Inspector if benefits are refused.",
        "Demand the medical bonus if the employer provides no pre-natal care."
      ]
    },
    {
      "id": "cpgrams-civic-complaints",
      "title": "Report Local Civic Problems",
      "blurb": "Lodge complaints about roads, water, or sanitation issues through the central government portal.",
      "rights": [
        "CPGRAMS is a centralized portal for grievances related to any central authority.",
        "Citizens have the right to basic public amenities under the Constitution.",
        "Municipal Acts mandate the local body to maintain public roads and drains.",
        "The Right to Service Act sets timelines for fixing public infrastructure issues."
      ],
      "authority": "Municipal Corporation / CPGRAMS",
      "steps": [
        "Capture photos of the civic issue and upload them to CPGRAMS.",
        "Note the grievance registration number for future follow-ups and appeals.",
        "Escalate to the higher Nodal Officer if the problem isn't resolved."
      ]
    },
    {
      "id": "icc-workplace-harassment",
      "title": "Workplace Sexual Harassment Complaint",
      "blurb": "Formally report sexual harassment to your company's Internal Committee for a fair inquiry.",
      "rights": [
        "PoSH Act requires firms with 10+ staff to have an Internal Committee.",
        "The inquiry must be completed within 90 days of the formal complaint.",
        "Victims have the right to seek transfer or leave during the inquiry.",
        "Identity of the victim and witnesses must be kept strictly confidential."
      ],
      "authority": "Internal Committee / Local Committee",
      "steps": [
        "Submit six copies of the written complaint to the Internal Committee (IC).",
        "Provide names and details of witnesses or any supporting physical evidence.",
        "Sought interim relief like a change in reporting manager if necessary."
      ]
    },
    {
      "id": "edaakhil-consumer-defects",
      "title": "Resolve Product or Service Defects",
      "blurb": "File a consumer case online for faulty goods, real estate delays, or poor service.",
      "rights": [
        "Consumer Protection Act 2019 allows online filing through the e-Daakhil portal.",
        "Consumers have the right to be protected against unfair trade practices.",
        "Right to seek redressal against defective goods and deficient professional services.",
        "Section 35 allows citizens to file complaints without hiring a lawyer."
      ],
      "authority": "Consumer Commission / e-Daakhil",
      "steps": [
        "Register an account on e-Daakhil and upload the legal notice and bills.",
        "Pay the nominal court fee online based on the value of the claim.",
        "Attend the online or physical hearings as scheduled by the Commission."
      ]
    },
    {
      "id": "electricity-bill-dispute",
      "title": "Contest Wrong Electricity Bills",
      "blurb": "Resolve issues related to abnormally high or incorrect electricity bills with the utility provider.",
      "rights": [
        "Electricity Act 2003 grants consumers the right to accurate meter readings.",
        "Standard of Performance regulations mandate timely resolution of billing errors.",
        "The Consumer Grievance Redressal Forum (CGRF) acts as a dedicated dispute body.",
        "Utility companies cannot disconnect supply if the disputed amount is deposited."
      ],
      "authority": "Electricity Ombudsman / CGRF",
      "steps": [
        "Submit a written objection to the Assistant Engineer at the local office.",
        "Apply for a meter test if you suspect the hardware is faulty.",
        "Escalate the matter to the CGRF if the departmental response is unsatisfactory."
      ]
    },
    {
      "id": "marriage-certificate-no-agent",
      "title": "Get Marriage Certificate Directly",
      "blurb": "Apply for your marriage certificate through government portals without paying middlemen or agents.",
      "rights": [
        "Compulsory Registration of Marriages is mandated by the Supreme Court.",
        "Special Marriage Act or Hindu Marriage Act governs the registration process.",
        "Citizens have the right to book appointment slots via state portals.",
        "Standard fees are fixed by the government and displayable on notice boards."
      ],
      "authority": "Sub-Registrar of Marriages",
      "steps": [
        "Fill the online application form and book a physical verification slot.",
        "Visit the office with your spouse, witnesses, and original ID documents.",
        "Download the digitally signed certificate from the portal after official approval."
      ]
    },
    {
      "id": "pm-kisan-subsidy",
      "title": "Claim PM-Kisan Agri-Subsidy",
      "blurb": "Register to receive financial support for farmers directly into your bank account.",
      "rights": [
        "PM-Kisan Scheme provides ₹6,000 yearly to land-holding farmer families.",
        "Direct Benefit Transfer (DBT) ensures money reaches the Aadhaar-linked account.",
        "Farmers have the right to correct Aadhaar seeding issues on the portal.",
        "The scheme covers all landholding farmer families across the country."
      ],
      "authority": "Agriculture Officer / PM-Kisan Portal",
      "steps": [
        "Check your eligibility and register on the PM-Kisan Farmer Corner online.",
        "Ensure your bank account is linked with your Aadhaar and mobile.",
        "Contact the District Nodal Officer if installments are pending or stopped."
      ]
    },
    {
      "id": "pm-svanidhi-vendor-id",
      "title": "Street Vendor Certificate and Loan",
      "blurb": "Apply for a vendor ID card and working capital loans for your street business.",
      "rights": [
        "Street Vendors Act protects vendors from arbitrary eviction and harassment.",
        "PM SVANidhi scheme provides collateral-free loans to urban street vendors.",
        "Vendors have the right to a Certificate of Vending from the ULB.",
        "Town Vending Committees must conduct surveys before relocating any street vendors."
      ],
      "authority": "Urban Local Body (ULB) / Municipality",
      "steps": [
        "Apply for the Letter of Recommendation (LoR) via the SVANidhi portal.",
        "Submit your Aadhaar and proof of vending to the local municipality.",
        "Apply for the micro-credit loan through a linked bank or portal."
      ]
    },
    {
      "id": "insurance-ombudsman-appeal",
      "title": "Appeal Insurance Claim Rejection",
      "blurb": "Challenge the unfair rejection of your life, health, or motor insurance claims.",
      "rights": [
        "Insurance Ombudsman Rules allow free filing against private or public insurers.",
        "The Ombudsman's award is binding on the insurance company.",
        "Right to receive a clear explanation for any claim repudiation or delay.",
        "Complaints can be filed for disputes up to ₹30 lakhs."
      ],
      "authority": "Insurance Ombudsman",
      "steps": [
        "Send a formal complaint to the insurance company's internal Grievance Officer.",
        "Wait 30 days; if no response, file an appeal with the Ombudsman.",
        "Submit the P-II and P-III forms with all policy related documents."
      ]
    },
    {
      "id": "eshram-card-registration",
      "title": "Register for e-Shram Benefits",
      "blurb": "Get an unorganised worker ID card to access social security and insurance benefits.",
      "rights": [
        "Social Security Act 2008 covers workers in the unorganised sector.",
        "e-Shram card provides accidental insurance coverage under PMSBY.",
        "Registered workers get priority access during national emergencies or pandemics.",
        "The portal tracks migrant workers to ensure portable social security benefits."
      ],
      "authority": "Ministry of Labour / CSC",
      "steps": [
        "Self-register on the e-Shram portal using your Aadhaar-linked mobile number.",
        "Enter your occupation details and bank account for direct benefit transfers.",
        "Download and print the UAN card for future legal and social claims."
      ]
    },
    {
      "id": "rti-panchayat-funds",
      "title": "RTI on Panchayat Spending",
      "blurb": "Ask for official records of how money was spent on local village projects.",
      "rights": [
        "Right to Information Act allows citizens to inspect public works and records.",
        "Section 6 permits any person to request information in writing or electronically.",
        "Information must be provided within 30 days of the application receipt.",
        "Panchayats are 'Public Authorities' and must disclose their financial audit reports."
      ],
      "authority": "Public Information Officer (Panchayat)",
      "steps": [
        "Draft a specific RTI query asking for vouchers, bills, and muster rolls.",
        "Pay the ₹10 application fee via postal order or online gateway.",
        "File a First Appeal if the information is denied or is false."
      ]
    },
    {
      "id": "illegal-eviction-response",
      "title": "Stop Illegal Tenant Eviction",
      "blurb": "Protect yourself if a landlord tries to force you out without following law.",
      "rights": [
        "Rent Control Acts prevent eviction without a valid court order or reason.",
        "Landlords cannot cut off essential services like water or electricity.",
        "Tenants must be given a written notice period as per the agreement.",
        "The Model Tenancy Act provides a framework for fair dispute resolution."
      ],
      "authority": "Rent Controller / Local Police",
      "steps": [
        "Show your valid rent agreement to the police if services are cut.",
        "Reply to the eviction notice through a lawyer or a formal letter.",
        "File a petition for restoration of possession if forcibly moved out."
      ]
    },
    {
      "id": "late-birth-death-records",
      "title": "Delayed Birth or Death Entry",
      "blurb": "Register a birth or death that was not recorded within the 21-day limit.",
      "rights": [
        "Registration of Births and Deaths Act allows late registration with a fee.",
        "Section 13 mandates a Magistrate’s order for delays exceeding one year.",
        "Citizens have the right to a certificate as proof of legal identity.",
        "Hospitals are required to provide a discharge summary as evidence for registration."
      ],
      "authority": "Registrar (Birth & Death) / Magistrate",
      "steps": [
        "Obtain a Non-Availability Certificate (NAC) from the local municipal office.",
        "File an affidavit before a Magistrate to get a late-entry order.",
        "Submit the order and NAC to the Registrar to issue the certificate."
      ]
    },
    {
      "id": "upi-phishing-fraud",
      "title": "Report UPI and Online Fraud",
      "blurb": "Take immediate action to block accounts and recover money lost to online scams.",
      "rights": [
        "RBI Zero Liability policy protects customers if fraud is reported quickly.",
        "Information Technology Act provides for compensation in case of data breaches.",
        "Citizens can report cybercrimes anonymously on the National Cyber Crime portal.",
        "Banks must reverse unauthorized transactions if informed within three working days."
      ],
      "authority": "Cyber Police / National Cyber Crime Portal",
      "steps": [
        "Call the 1930 national helpline immediately to freeze the stolen funds.",
        "File a formal complaint on cybercrime.gov.in with transaction screenshots.",
        "Submit a copy of the FIR to your bank's home branch."
      ]
    },
    {
      "id": "microloan-harassment-rbi",
      "title": "Stop Harassment by Loan Apps",
      "blurb": "Report abusive recovery agents and digital lending apps to the RBI Ombudsman.",
      "rights": [
        "RBI Fair Practices Code prohibits use of force or harassment for recovery.",
        "Lenders cannot contact your friends or family for your personal loan.",
        "Recovery agents can only call between 8:00 AM and 7:00 PM.",
        "RBI Integrated Ombudsman Scheme covers complaints against all regulated NBFCs."
      ],
      "authority": "RBI Ombudsman / Sachet Portal",
      "steps": [
        "Record the harassing calls or save abusive messages as evidence.",
        "Lodge a complaint on the RBI CMS portal against the lender.",
        "Inform the local police if you face threats or privacy leaks."
      ]
    },
    {
      "id": "property-tax-correction",
      "title": "Correct Property Tax Records",
      "blurb": "Fix errors in your property tax bill, name, or area measurements online.",
      "rights": [
        "Municipal Acts allow for the rectification of clerical errors in tax books.",
        "Citizens have the right to challenge incorrect tax assessments via appeals.",
        "Property owners can apply for mutations to update ownership names.",
        "The Right to Service Act covers the timeframe for tax record updates."
      ],
      "authority": "Municipal Revenue Officer",
      "steps": [
        "Apply for a 'Mutation' or 'Correction' on your city's municipal portal.",
        "Upload your sale deed or latest survey map as supporting evidence.",
        "Pay the processing fee and track the inspection by the revenue inspector."
      ]
    },
    {
      "id": "gazette-name-change",
      "title": "Official Name Change Gazette",
      "blurb": "Complete the legal process to change your name in all official government IDs.",
      "rights": [
        "The Department of Publication handles Gazette notifications for name changes.",
        "A Gazette notification is the ultimate legal proof for name correction.",
        "Central Government Gazette is valid across all Indian states and departments.",
        "Individuals have the right to change names for marriage, religion, or choice."
      ],
      "authority": "Controller of Publications",
      "steps": [
        "Prepare a name-change affidavit on a non-judicial stamp paper.",
        "Publish a small advertisement in one local and one English newspaper.",
        "Send the application, fee receipt, and CD to the Gazette office."
      ]
    },
    {
      "id": "municipal-trade-license",
      "title": "Apply for Business Trade License",
      "blurb": "Get the required municipal permit to legally operate a shop or small business.",
      "rights": [
        "Municipal Corporations mandate trade licenses to ensure public health and safety.",
        "Ease of doing business reforms allow for online license renewals.",
        "Licenses must be issued within a stipulated time under State Service Acts.",
        "The license proves that the business complies with local zoning laws."
      ],
      "authority": "Municipal Health/License Department",
      "steps": [
        "Submit your business address proof and ID to the municipal portal.",
        "Pay the calculated license fee based on the nature of your trade.",
        "Display the issued license prominently at your place of business."
      ]
    },
    {
      "id": "ayushman-bharat-eligibility",
      "title": "Check Ayushman Bharat Benefits",
      "blurb": "Find out if you qualify for ₹5 lakh free health insurance per year.",
      "rights": [
        "PM-JAY provides 5 lakh rupees health cover per family per year.",
        "Eligibility is based on SECC 2011 data and specific worker categories.",
        "Beneficiaries get cashless treatment at all empanelled public and private hospitals.",
        "No limit on family size, age, or gender for the scheme coverage."
      ],
      "authority": "National Health Authority / NHA",
      "steps": [
        "Check your name using your mobile number on the 'Am I Eligible' portal.",
        "Visit a nearby PM-JAY Kendra or hospital to get your Golden Card.",
        "Carry your Aadhaar card for biometric verification during the process."
      ]
    },
    {
      "id": "industrial-accident-notification",
      "title": "Report Industrial Accident",
      "blurb": "Notify authorities about a workplace accident to ensure medical aid and compensation.",
      "rights": [
        "Factories Act mandates immediate reporting of fatal or serious accidents.",
        "Workmen’s Compensation Act ensures payment for injuries during employment.",
        "The employer is liable to provide medical aid and report the incident.",
        "ESI members are entitled to specialized treatment and disability benefits."
      ],
      "authority": "Factory Inspector / ESI Corporation",
      "steps": [
        "Ensure the accident is recorded in the company’s Accident Register immediately.",
        "Submit Form 16 to the ESI branch if you are an insured person.",
        "File a claim with the Labour Commissioner if the employer denies liability."
      ]
    },
    {
      "id": "pollution-dumping-complaint",
      "title": "Pollution Board complaint on dumping",
      "blurb": "Report illegal waste dumping in your locality to the authorities for immediate removal and action.",
      "rights": [
        "Right to a clean environment under Article 21 of the Constitution.",
        "Solid Waste Management Rules 2016 mandate proper waste disposal.",
        "Section 15 of Environment Protection Act imposes penalties for dumping.",
        "File complaints via the CPCB SAMEER app for faster resolution."
      ],
      "authority": "State Pollution Control Board",
      "steps": [
        "Take time-stamped photos of the dumped waste and location.",
        "Submit the formal complaint letter to the regional SPCB office.",
        "Obtain an acknowledgment receipt for tracking the cleanup status."
      ]
    },
    {
      "id": "bhulekh-land-mutation",
      "title": "Bhulekh land record mutation",
      "blurb": "Update the land revenue records to reflect the transfer of property ownership in your name.",
      "rights": [
        "Right to updated revenue records under State Land Revenue Acts.",
        "Mutation is required to establish ownership for tax purposes.",
        "Access land records online via the state Bhulekh portal.",
        "Section 34 of the Land Revenue Act governs record updates."
      ],
      "authority": "Tehsildar / Revenue Department",
      "steps": [
        "Gather the registered sale deed and previous tax receipts.",
        "Apply online or at the Tehsil office with necessary documents.",
        "Follow up after the mandatory 30-day public notice period ends."
      ]
    },
    {
      "id": "cara-adoption-filings",
      "title": "CARA adoption filings",
      "blurb": "Complete the legal paperwork required to adopt a child through the central regulatory body.",
      "rights": [
        "Right to adopt under Juvenile Justice Act 2015 and HAMA.",
        "CARA guidelines ensure a transparent and legal adoption process.",
        "Prospective parents have the right to child study reports.",
        "Adoption Regulations 2022 mandate time-bound processing by authorities."
      ],
      "authority": "Central Adoption Resource Authority",
      "steps": [
        "Register as prospective parents on the CARINGS online portal.",
        "Upload mandatory documents like income proof and medical fitness.",
        "Coordinate with the District Child Protection Unit for home study."
      ]
    },
    {
      "id": "duplicate-fastag-deduction",
      "title": "Duplicate FASTag toll deduction",
      "blurb": "Claim a refund if your FASTag account was debited multiple times for a single crossing.",
      "rights": [
        "Right to refund for technical errors under NHAI guidelines.",
        "NHAI circulars mandate resolution of twin-deduction within 15 days.",
        "Right to raise disputes via the 1033 National Highway helpline.",
        "Consumer Protection Act protects against unfair trade practices."
      ],
      "authority": "NHAI / Issuing Bank",
      "steps": [
        "Check your FASTag statement and note the transaction IDs.",
        "Call the 1033 helpline or file a dispute with the bank.",
        "Email the toll plaza manager with proof of double deduction."
      ]
    },
    {
      "id": "capitation-fee-deo-complaint",
      "title": "Capitation fee complaint to DEO",
      "blurb": "Report schools demanding illegal extra fees or donations beyond the prescribed fee structure.",
      "rights": [
        "Right to Education Act prohibits charging any capitation fee.",
        "Schools can be fined ten times the fee charged.",
        "Section 13 of the RTE Act forbids screening procedures too.",
        "State School Fee Regulation Acts limit arbitrary fee hikes."
      ],
      "authority": "District Education Officer",
      "steps": [
        "Collect receipts or evidence of the illegal fee demand.",
        "Submit a written complaint to the District Education Officer.",
        "Escrow the matter to the State Education Department if ignored."
      ]
    },
    {
      "id": "transport-permit-renewal",
      "title": "Transport permit renewal",
      "blurb": "Renew your commercial vehicle permit to continue operating legally on public roads.",
      "rights": [
        "Right to renew permits under Motor Vehicles Act 1988.",
        "Section 81 provides the procedure for permit renewal applications.",
        "Parivahan portal facilitates online renewal for transport vehicles.",
        "Authorities must provide reasons for any permit renewal rejection."
      ],
      "authority": "Regional Transport Office (RTO)",
      "steps": [
        "Ensure vehicle fitness certificate and insurance are currently valid.",
        "Apply through the Vahan portal and pay renewal fees.",
        "Visit the RTO for physical verification of original documents."
      ]
    },
    {
      "id": "migrant-welfare-registration",
      "title": "Inter-state migrant welfare registration",
      "blurb": "Register to access government social security benefits and legal protection for migrant workers.",
      "rights": [
        "Inter-State Migrant Workmen Act 1979 ensures basic labor rights.",
        "Right to equal wages and displacement allowance under law.",
        "Registration on e-Shram portal provides nationwide social security access.",
        "Access to PDS rations via One Nation One Ration Card."
      ],
      "authority": "Labour Department / e-Shram",
      "steps": [
        "Register on the e-Shram portal using your Aadhaar number.",
        "Link your bank account for direct benefit transfers.",
        "Obtain your Universal Account Number card for welfare access."
      ]
    },
    {
      "id": "legal-heir-certificate-denial",
      "title": "Legal heir certificate denial",
      "blurb": "Challenge the wrongful rejection of your application for a legal heir certificate.",
      "rights": [
        "Right to claim inheritance under personal succession laws.",
        "State Revenue manuals outline the procedure for issuance.",
        "Legal heir certificates are mandatory for settling deceased claims.",
        "Right to appeal to the Sub-Collector against a Tehsildar's denial."
      ],
      "authority": "Revenue Divisional Officer",
      "steps": [
        "Submit a written request for the formal rejection memo.",
        "File an appeal with the higher revenue authority or court.",
        "Provide a registered family tree affidavit as supporting evidence."
      ]
    },
    {
      "id": "factory-drinking-water-lack",
      "title": "No drinking water in factory",
      "blurb": "Ensure the employer provides clean and adequate drinking water for all workers.",
      "rights": [
        "Section 18 of Factories Act 1948 mandates wholesome water.",
        "Water points must be clearly marked in local languages.",
        "Points must be situated away from washrooms and drains.",
        "Right to safe working conditions under Occupational Safety Code."
      ],
      "authority": "Inspector of Factories",
      "steps": [
        "Raise the issue formally with the factory welfare officer.",
        "Submit a complaint to the District Inspector of Factories.",
        "Request a site inspection to verify the lack of water."
      ]
    },
    {
      "id": "cooperative-society-tenant-block",
      "title": "Cooperative society blocking tenant",
      "blurb": "Address illegal restrictions by housing societies preventing owners from renting to specific tenants.",
      "rights": [
        "Right to enjoy property under Article 300A of Constitution.",
        "Society bylaws cannot override fundamental rights or state laws.",
        "State Cooperative Societies Act limits interference in flat rentals.",
        "Registrar circulars often prohibit discriminatory 'bachelor' or 'non-veg' bans."
      ],
      "authority": "Registrar of Cooperative Societies",
      "steps": [
        "Request a written explanation from the society management committee.",
        "Send a legal notice citing relevant state cooperative department circulars.",
        "File a formal complaint with the Deputy Registrar of Societies."
      ]
    },
    {
      "id": "pf-passbook-correction",
      "title": "PF passbook multi-employer correction",
      "blurb": "Fix errors in your Provident Fund records involving multiple past and present employers.",
      "rights": [
        "Right to accurate PF accounting under EPF Scheme 1952.",
        "UAN allows consolidation of multiple member IDs online.",
        "Right to file Joint Declaration for correcting basic details.",
        "EPFiGMS portal allows formal tracking of correction grievances."
      ],
      "authority": "EPFO Regional Office",
      "steps": [
        "Download the Joint Declaration form from the EPFO website.",
        "Get the form signed by your current or previous employer.",
        "Upload the form and supporting ID to the UAN portal."
      ]
    },
    {
      "id": "udyam-msme-registration",
      "title": "Udyam MSME registration",
      "blurb": "Register your small business to avail government subsidies, loans, and protection against late payments.",
      "rights": [
        "MSME Development Act 2006 provides legal status to units.",
        "Right to interest on delayed payments under Section 15.",
        "Access to priority sector lending and collateral-free bank loans.",
        "Exemption from earnest money deposits in government tenders."
      ],
      "authority": "Ministry of Micro, Small & Medium Enterprises",
      "steps": [
        "Log onto the official Udyam Registration portal with Aadhaar.",
        "Enter your business details, bank info, and investment data.",
        "Download the instant e-certificate after successful online verification."
      ]
    },
    {
      "id": "bank-auction-no-notice",
      "title": "Bank auctioning asset without notice",
      "blurb": "Stop a bank from selling your property if they failed to follow mandatory notice procedures.",
      "rights": [
        "SARFAESI Act 2002 mandates a 60-day demand notice.",
        "Section 13(4) requires a further 30-day public auction notice.",
        "Right to challenge irregular auctions at the Debt Recovery Tribunal.",
        "Borrowers have the right to redeem property before the sale."
      ],
      "authority": "Debt Recovery Tribunal (DRT)",
      "steps": [
        "Verify if a formal demand notice was ever served/received.",
        "File a Stay Application at the local Debt Recovery Tribunal.",
        "Submit a representation to the Bank's Nodal Officer immediately."
      ]
    },
    {
      "id": "rti-land-survey-pending",
      "title": "RTI on pending land survey",
      "blurb": "Use the Right to Information to find out why your land survey is delayed.",
      "rights": [
        "Right to Information Act 2005 ensures transparency in administration.",
        "Public authorities must respond to requests within 30 days.",
        "Section 6 allows filing applications in English, Hindi, or local language.",
        "First Appeal can be filed if no response is received."
      ],
      "authority": "Public Information Officer (Tehsil)",
      "steps": [
        "Draft specific questions about the survey application status.",
        "Pay the nominal RTI fee via treasury or online.",
        "Send the application via Registered Post for a delivery record."
      ]
    },
    {
      "id": "pharmacy-above-mrp-price",
      "title": "Pharmacy above-MRP medicine",
      "blurb": "Report a chemist for charging more than the Maximum Retail Price on medicines.",
      "rights": [
        "DPCO 2013 regulates prices of essential medicines in India.",
        "It is illegal to sell any drug above its MRP.",
        "Consumer Protection Act 2019 covers unfair trade practices.",
        "Report price violations on the NPPA Pharma Sahi Daam app."
      ],
      "authority": "Drug Inspector / NPPA",
      "steps": [
        "Insist on a proper tax invoice showing the price charged.",
        "Compare the bill price with the MRP printed on packaging.",
        "Register a complaint on the National Consumer Helpline portal."
      ]
    },
    {
      "id": "leasehold-to-freehold-conversion",
      "title": "Leasehold to freehold conversion",
      "blurb": "Convert your temporary land lease into permanent ownership for full property rights.",
      "rights": [
        "State government policies allow conversion on payment of charges.",
        "Freehold status grants absolute ownership and easier bank loans.",
        "Right to transfer property without NOC after conversion.",
        "Conversion rules are usually governed by local Development Authorities."
      ],
      "authority": "Local Development Authority (e.g. DDA)",
      "steps": [
        "Apply for conversion through the authority's dedicated online portal.",
        "Pay the calculated conversion charges and pending lease dues.",
        "Execute and register the Conveyance Deed at the Sub-Registrar office."
      ]
    },
    {
      "id": "mobile-porting-denial",
      "title": "Mobile number porting denial",
      "blurb": "Take action if your telecom service provider is blocking your request to switch networks.",
      "rights": [
        "TRAI regulations allow porting after 90 days of activation.",
        "Service providers cannot deny MNP for minor outstanding dues.",
        "Right to receive a Unique Porting Code within 5 minutes.",
        "Grievance redressal available through the Appellate Authority of the telco."
      ],
      "authority": "TRAI / Telecom Ombudsman",
      "steps": [
        "Generate a UPC by SMSing 'PORT' to 1900.",
        "Report porting rejection to the TRAI analytics portal.",
        "Lodge a complaint via the company’s Nodal Officer email."
      ]
    },
    {
      "id": "auto-service-spurious-parts",
      "title": "Auto service spurious parts",
      "blurb": "Claim compensation if a service center installs fake parts in your vehicle.",
      "rights": [
        "Consumer Protection Law protects against counterfeit goods and services.",
        "Right to be informed about the quality and origin of parts.",
        "Motor Vehicles Act links safety to genuine spare parts.",
        "Right to repair and replacement under manufacturer warranty terms."
      ],
      "authority": "Consumer Disputes Redressal Commission",
      "steps": [
        "Retain the old parts and the new service invoice.",
        "Get a third-party mechanic's report confirming the fake parts.",
        "File a complaint on the INGRAM Consumer Affairs portal."
      ]
    },
    {
      "id": "airline-damaged-baggage-compensation",
      "title": "Damaged airline baggage compensation",
      "blurb": "Seek monetary compensation for luggage damaged during domestic or international flights.",
      "rights": [
        "Carriage by Air Act governs liability for baggage damage.",
        "DGCA Passenger Charter fixes liability limits for domestic flights.",
        "Property Irregularity Report (PIR) must be filed before leaving airport.",
        "Right to claim repair costs or replacement value of bags."
      ],
      "authority": "DGCA / AirSewa Portal",
      "steps": [
        "File a PIR at the airline counter before exiting arrival.",
        "Submit a formal written claim within 7 days of arrival.",
        "Escalate to the AirSewa portal if the airline refuses payment."
      ]
    },
    {
      "id": "unauthorised-construction-blocking-street",
      "title": "Unauthorised construction blocking street",
      "blurb": "Report illegal structures that obstruct public roads or common access paths.",
      "rights": [
        "Municipal Corporation Acts prohibit building on public land.",
        "Right to unobstructed movement on public streets and roads.",
        "Authorities must demolish structures built without a Sanctioned Plan.",
        "Public Nuisance under Section 268 of the Indian Penal Code."
      ],
      "authority": "Municipal Corporation / Local Body",
      "steps": [
        "Note the exact location and nature of the encroachment.",
        "Lodge a complaint on the Municipal Corporation’s citizen app.",
        "Submit a written petition to the Ward Commissioner's office."
      ]
    },
    {
      "id": "solar-rooftop-subsidy",
      "title": "Solar rooftop subsidy",
      "blurb": "Claim the government financial incentive for installing solar panels at your home.",
      "rights": [
        "PM-Surya Ghar Scheme provides direct subsidies for solar.",
        "Right to net-metering as per State Electricity Regulatory commissions.",
        "Subsidies are credited directly to user bank accounts post-installation.",
        "MNRE guidelines ensure quality standards for empanelled vendors."
      ],
      "authority": "Ministry of New & Renewable Energy",
      "steps": [
        "Apply via the National Portal for Rooftop Solar.",
        "Install the system through an empanelled vendor only.",
        "Submit the installation report and photos to claim subsidy."
      ]
    },
    {
      "id": "bank-signature-mismatch",
      "title": "Old bank signature mismatch",
      "blurb": "Update your outdated signature in bank records to resume account operations.",
      "rights": [
        "RBI Master Circulars allow updating of KYC and signatures.",
        "Banks must provide a standard form for signature change.",
        "Right to access funds despite physical changes due to age.",
        "Right to use thumb impressions if physical signing is impossible."
      ],
      "authority": "Bank Branch Manager",
      "steps": [
        "Visit the branch with a valid Aadhaar or Passport.",
        "Submit a fresh signature card in the presence of the manager.",
        "Ensure the change is updated in the system before leaving."
      ]
    },
    {
      "id": "fixed-rate-loan-hike",
      "title": "Sudden fixed-rate home loan hike",
      "blurb": "Challenge a bank for unilaterally increasing interest rates on a fixed-rate loan.",
      "rights": [
        "RBI Fair Practices Code prohibits opaque pricing of loans.",
        "Fixed rates cannot be changed unless clearly stated in contracts.",
        "Right to switch to floating rates without penalty in some cases.",
        "Consumer Protection Act covers 'unfair contracts' in banking services."
      ],
      "authority": "Banking Ombudsman (RBI)",
      "steps": [
        "Review your original loan agreement for 'force majeure' clauses.",
        "Send a written objection to the bank's Nodal Officer.",
        "File a complaint with the RBI CMS portal after 30 days."
      ]
    },
    {
      "id": "factory-noise-pollution-night",
      "title": "Factory noise pollution at night",
      "blurb": "Report factories operating loud machinery during prohibited hours in residential areas.",
      "rights": [
        "Noise Pollution (Regulation and Control) Rules 2000 set limits.",
        "Industrial noise must not exceed 70/75 dB during the day.",
        "Loud speakers and heavy machinery are restricted from 10 PM.",
        "Right to sleep is a fundamental right under Article 21."
      ],
      "authority": "Police / District Magistrate",
      "steps": [
        "Record the noise levels using a mobile decibel meter app.",
        "Call 100 or visit the local police station at night.",
        "Submit a petition to the SDM for a permanent injunction."
      ]
    },
    {
      "id": "tax-demand-notice-appeal",
      "title": "Tax demand notice appeal",
      "blurb": "Legally contest an incorrect Income Tax demand notice sent by the department.",
      "rights": [
        "Section 246A of Income Tax Act allows filing of appeals.",
        "Right to rectification of mistakes under Section 154.",
        "Stay of demand can be requested by paying 20% disputed tax.",
        "Faceless Appeal Scheme 2021 ensures impartial, digital dispute resolution."
      ],
      "authority": "CIT (Appeals) / IT Portal",
      "steps": [
        "Log in to the E-filing portal to view the demand notice.",
        "Submit a 'Response to Outstanding Demand' stating your reasons.",
        "File Form 35 online within 30 days for a formal appeal."
      ]
    },
    {
      "id": "duplicate-share-certificate",
      "title": "Duplicate Share Certificate Issuance",
      "blurb": "The company is not issuing a duplicate certificate despite losing the original shares.",
      "rights": [
        "Companies Act 2013 Section 46 mandates issuing duplicates on loss.",
        "SEBI Listing Regulations allow renewal within 30 days of request.",
        "Right to receive investor services under Investor Education Fund rules.",
        "Legal remedy available via National Company Law Tribunal for denial."
      ],
      "authority": "Company Registrar / SEBI SCORES",
      "steps": [
        "File an FIR for lost documents and publish an advertisement.",
        "Submit the indemnity bond and affidavit to the company registrar.",
        "Escalate to SEBI SCORES if no response within 30 days."
      ]
    },
    {
      "id": "bank-refusing-damaged-notes",
      "title": "Exchange of Damaged Currency Notes",
      "blurb": "A bank is refusing to exchange or accept soiled and mutilated currency notes.",
      "rights": [
        "RBI Note Refund Rules 2009 require banks to exchange notes.",
        "Citizens can swap up to 20 notes daily for free.",
        "Right to fair treatment under RBI Charter of Customer Rights.",
        "Banking Ombudsman Scheme covers grievances regarding currency exchange service."
      ],
      "authority": "Banking Ombudsman / RBI",
      "steps": [
        "Request the Branch Manager to show the RBI circular.",
        "File a formal complaint in the bank's grievance register.",
        "Escalate the matter to the RBI CMS portal if unresolved."
      ]
    },
    {
      "id": "hidden-insurance-premium-fees",
      "title": "Undisclosed Insurance Premium Fees",
      "blurb": "Insurance companies charging extra fees that were not mentioned in the policy document.",
      "rights": [
        "IRDAI Protection of Policyholders Interest Regulations prohibit hidden charges.",
        "Right to a 15-day free look period for policy review.",
        "Consumer Protection Act 2019 covers unfair trade practices in insurance.",
        "Insurance Act Section 45 protects against arbitrary policy modifications."
      ],
      "authority": "IRDAI Bima Bharosa / Ombudsman",
      "steps": [
        "Write to the insurance company's Nodal Officer for clarification.",
        "Review the policy wordings for mentioned administrative or hidden charges.",
        "Lodge a complaint on the IRDAI Bima Bharosa portal."
      ]
    },
    {
      "id": "new-water-connection",
      "title": "Applying for New Water Connection",
      "blurb": "Delay or rejection in providing a fresh water connection to a residential property.",
      "rights": [
        "State Municipal Acts mandate provision of essential water services.",
        "Right to timely service under State Right to Service Acts.",
        "Fair pricing as per the approved municipal water tariff schedules.",
        "Public Grievance cell access for administrative delays in connections."
      ],
      "authority": "Municipal Corporation / Jal Board",
      "steps": [
        "Submit the application with property tax and ownership proof.",
        "Obtain an acknowledgment receipt with a unique tracking number.",
        "Approach the Zonal Engineer if the connection takes over month."
      ]
    },
    {
      "id": "employer-denying-relieving-letter",
      "title": "Employer Refusing Relieving Letter",
      "blurb": "The company is withholding experience or relieving letters after a valid resignation.",
      "rights": [
        "Employment contract terms generally mandate issuance of experience certificates.",
        "Unfair labor practice under Industrial Disputes Act 1947.",
        "Right to livelihood under Article 21 includes fair exit documentation.",
        "Legal notice for recovery of documents under Civil Procedure Code."
      ],
      "authority": "Labour Commissioner / SAMADHAN",
      "steps": [
        "Send a formal request email to the HR Head.",
        "Issue a legal notice through the SAMADHAN portal or lawyer.",
        "File a complaint with the district labor office for mediation."
      ]
    },
    {
      "id": "gas-agency-delayed-cylinders",
      "title": "Delay in LPG Cylinder Delivery",
      "blurb": "LPG distributor consistently delaying the delivery of booked cooking gas cylinders.",
      "rights": [
        "LPG Control Order mandates delivery within 48 hours of booking.",
        "Right to prompt service under the Citizen Charter of Oil Companies.",
        "Redressal via MoPNG e-Seva for distributor negligence or delays.",
        "National Consumers Helpline covers deficiency in essential utility services."
      ],
      "authority": "District Supply Officer / MoPNG e-Seva",
      "steps": [
        "Check booking status on the official LPG provider mobile app.",
        "Call the toll-free number 1906 for instant grievance registration.",
        "Contact the Sales Area Manager of the oil company directly."
      ]
    },
    {
      "id": "certified-sale-deed-copy",
      "title": "Obtaining Certified Sale Deed Copy",
      "blurb": "Difficulty in getting an official certified copy of a property sale deed.",
      "rights": [
        "Registration Act 1908 Section 57 allows public inspection of books.",
        "Right to Information Act allows request for public land records.",
        "State Revenue department rules require issuance of certified land copies.",
        "IGRS portals allow online search and download of registered deeds."
      ],
      "authority": "Sub-Registrar Office / IGRS Portal",
      "steps": [
        "Search for the document reference number on the IGRS portal.",
        "Apply for the certified copy by paying the prescribed fee.",
        "Visit the Sub-Registrar’s office if the online search fails."
      ]
    },
    {
      "id": "insurance-surveyor-undervaluing-repairs",
      "title": "Surveyor Undervaluing Insurance Claim",
      "blurb": "The insurance surveyor has assessed the repair costs significantly lower than actuals.",
      "rights": [
        "IRDAI Protection of Policyholders Interest Regulations mandate fair assessment.",
        "Surveyors must follow the code of conduct under Insurance Act.",
        "Right to dispute the surveyor report with supporting garage estimates.",
        "Right to approach Insurance Ombudsman for settlement disputes."
      ],
      "authority": "Insurance Ombudsman",
      "steps": [
        "Submit a written protest letter along with an independent estimate.",
        "Email the company's internal grievance cell with photographic evidence.",
        "File a complaint with the Insurance Ombudsman if unresolved."
      ]
    },
    {
      "id": "bribe-demand-property-clearance",
      "title": "Reporting Bribe for Property Clearance",
      "blurb": "Government officials demanding illegal gratification for clearing property related files.",
      "rights": [
        "Prevention of Corruption Act 1988 makes bribe demands illegal.",
        "Right to corruption-free service under various State Service Acts.",
        "Anonymity protection under the Whistleblowers Protection Act 11.",
        "Central Vigilance Commission guidelines for reporting public servant misconduct."
      ],
      "authority": "Anti-Corruption Bureau (ACB) / CVC",
      "steps": [
        "Do not pay the bribe and record the demand evidence.",
        "Contact the local Anti-Corruption Bureau on their helpline number.",
        "File an online complaint via the state vigilance department portal."
      ]
    },
    {
      "id": "seed-subsidy-state-portal",
      "title": "Claiming Seed Subsidy Online",
      "blurb": "Struggling to receive or apply for government subsidies on agricultural seeds.",
      "rights": [
        "National Food Security Mission provides for subsidized high-quality seeds.",
        "State Agriculture Policies guarantee direct benefit transfers for eligible farmers.",
        "Right to transparent allotment under the DBT Star Fertilizer portal.",
        "Grievance redressal available under the Department of Agriculture and Cooperation."
      ],
      "authority": "Department of Agriculture / DBT Portal",
      "steps": [
        "Register on the State's Farmer Portal with land records.",
        "Purchase seeds from authorized dealers and keep original bills.",
        "Upload invoices on the portal to trigger the subsidy payment."
      ]
    },
    {
      "id": "gender-entry-labour-card",
      "title": "Correcting Gender on Labour Card",
      "blurb": "Incorrect gender mentioned on the building and construction worker identity card.",
      "rights": [
        "BOCW Welfare Board rules allow for correction of personal details.",
        "Right to dignity and correct identity under Transgender Persons Act.",
        "Article 14 guarantees equality and error correction in public records.",
        "State Labour Department service charters define timelines for card updates."
      ],
      "authority": "BOCW Welfare Board / Labour Office",
      "steps": [
        "Obtain the correction form from the local Labour office.",
        "Attach Aadhaar card and a self-declaration affidavit for gender.",
        "Submit the file and track the update via the portal."
      ]
    },
    {
      "id": "lost-courier-consignment-compensation",
      "title": "Compensation for Lost Courier",
      "blurb": "The courier company lost the parcel and is refusing to pay compensation.",
      "rights": [
        "Consumer Protection Act 2019 covers deficiency in logistics services.",
        "Carriage by Road Act makes the carrier liable for losses.",
        "Right to refund and value-based compensation for declared items.",
        "Indian Contract Act mandates fulfillment of delivery obligations."
      ],
      "authority": "Consumer Court / National Consumer Helpline",
      "steps": [
        "Lodge a formal complaint with the courier’s customer grievance cell.",
        "Send a legal notice claiming the declared value of items.",
        "File a case on the E-Daakhil portal if ignored."
      ]
    },
    {
      "id": "neighbour-cctv-facing-window",
      "title": "CCTV Invasion of Privacy",
      "blurb": "A private CCTV camera installed by a neighbor is recording your private rooms.",
      "rights": [
        "Right to Privacy is a fundamental right under Article 21.",
        "Section 66E of IT Act covers violation of bodily privacy.",
        "Bhartiya Nyaya Sanhita provisions against stalking and voyeurism.",
        "Legal precedents prohibit cameras from recording interior private spaces."
      ],
      "authority": "Local Police Station / DCP",
      "steps": [
        "Request the neighbor in writing to re-align the camera angle.",
        "File a complaint at the local station for privacy harassment.",
        "Apply for a permanent injunction in Civil Court if required."
      ]
    },
    {
      "id": "cpgrams-delayed-passport",
      "title": "Passport Delay Complaint via CPGRAMS",
      "blurb": "The passport office is delaying issuance beyond the standard processing time.",
      "rights": [
        "Passports Act 1967 entitles citizens to timely travel documents.",
        "CPGRAMS allows citizens to escalate delays in central government services.",
        "Right to know status under the Passport Seva Citizen Charter.",
        "Right to Information Act to query specific reasons for delay."
      ],
      "authority": "Regional Passport Officer / CPGRAMS",
      "steps": [
        "Check the exact status on the Passport Seva Kendra website.",
        "Log onto CPGRAMS and file a grievance against MEA.",
        "Attend the 'Passport Adalat' if conducted at your regional office."
      ]
    },
    {
      "id": "vehicle-engine-number-correction",
      "title": "Correcting Vehicle Engine Number",
      "blurb": "Mismatch in the engine number printed on the RC versus the vehicle.",
      "rights": [
        "Central Motor Vehicles Act allows for correction of clerical errors.",
        "Right to an accurate Registration Certificate under RTO guidelines.",
        "Provision for re-inspection by the Motor Vehicle Inspector (MVI).",
        "Parivahan Sewa portal provides online facilities for data correction requests."
      ],
      "authority": "Regional Transport Office (RTO)",
      "steps": [
        "Apply for 'Correction in RC' on the Parivahan Sewa website.",
        "Take the vehicle to the RTO for physical engine verification.",
        "Submit the MVI report to the clerk for database update."
      ]
    },
    {
      "id": "hospital-denying-medical-history",
      "title": "Accessing Hospital Medical Records",
      "blurb": "A hospital is refusing to provide copies of medical history or discharge files.",
      "rights": [
        "MCI Code of Ethics mandates Providing records within 72 hours.",
        "Patient Rights Charter by NHRC guarantees access to medical records.",
        "Consumer Protection Act allows patients access to service-related data.",
        "Right to Information extends to private hospitals receiving government land."
      ],
      "authority": "State Medical Council / Health Department",
      "steps": [
        "Submit a written request to the Hospital Medical Superintendent.",
        "Mention the 72-hour deadline as per National Medical Commission rules.",
        "Complain to the District Health Officer if they still refuse."
      ]
    },
    {
      "id": "builder-changing-blueprint-unapproved",
      "title": "Unauthorized Change in Building Plan",
      "blurb": "Developer changed the building layout or amenities without the buyer's consent.",
      "rights": [
        "RERA Act Section 14 prohibits changes without two-thirds buyers' consent.",
        "Right to receive the exact layout promised in the allotment.",
        "Consumer Protection Act protects against unfair alterations in contracts.",
        "Right to withdraw from the project with full refund for changes."
      ],
      "authority": "RERA Authority / Consumer Forum",
      "steps": [
        "Compare the original signed brochure plan with the current structure.",
        "Send a formal objection letter to the builder via speed-post.",
        "File a complaint with the State RERA for plan restoration."
      ]
    },
    {
      "id": "dairy-equipment-subsidy",
      "title": "Subsidy for Dairy Equipment",
      "blurb": "Applying for or claiming financial assistance for purchasing dairy machinery.",
      "rights": [
        "National Livestock Mission provides subsidies for dairy modernization.",
        "Direct Benefit Transfer policy ensures funds reach the farmer's account.",
        "Animal Husbandry Department provides support for milk processing units.",
        "State-specific dairy schemes offer incentives for fodder and cooling units."
      ],
      "authority": "Animal Husbandry Department / NABARD",
      "steps": [
        "Submit a detailed project report to the local Veterinary Officer.",
        "Apply through the e-Gopala app or department portal.",
        "Verify the purchase with the department to release the subsidy."
      ]
    },
    {
      "id": "epfo-employment-dates-correction",
      "title": "Correcting EPFO Joining Dates",
      "blurb": "Incorrect joining or leaving dates in the EPF database affecting withdrawals.",
      "rights": [
        "EPF Scheme 1952 mandates accurate maintenance of member records.",
        "Right to use the Joint Declaration form for date corrections.",
        "EPFIGMS portal provides a dedicated channel for record error grievances.",
        "Employers are legally bound to verify and correct employee portal data."
      ],
      "authority": "EPFO Commissioner / EPFIGMS",
      "steps": [
        "Download the 'Joint Declaration' form from the EPFO website.",
        "Get the form signed and stamped by your current/former employer.",
        "Upload the form and supporting proofs on the EPFO portal."
      ]
    },
    {
      "id": "penalty-on-zero-balance-account",
      "title": "Penalty on Basic Savings Account",
      "blurb": "Bank charging penalties for low balance in a basic or salary account.",
      "rights": [
        "RBI Master Circular prohibits penalties on Basic Savings Bank accounts.",
        "Banks must give one month notice before charging for low balance.",
        "Accounts with zero activity for two years cannot be penalized further.",
        "Right to switch or close accounts without unreasonable charges."
      ],
      "authority": "Banking Ombudsman / RBI",
      "steps": [
        "Check if the account is classified as a BSBD account.",
        "Request the bank to reverse the charges via written application.",
        "Lodge a complaint on the RBI CMS portal if unresolved."
      ]
    },
    {
      "id": "tanker-selling-municipal-water",
      "title": "Illegal Sale of Municipal Water",
      "blurb": "Private tankers stealing municipal water supply and selling it to citizens.",
      "rights": [
        "State Water Supply Acts prohibit the unauthorized sale of public water.",
        "Water theft is a punishable offense under Indian Penal Code.",
        "Right to equitable water distribution by the local municipal body.",
        "Public nuisance laws allow citizens to report illegal commercial activity."
      ],
      "authority": "Municipal Commissioner / Police",
      "steps": [
        "Record the tanker number and the location of the theft.",
        "Submit a written complaint to the local Ward Office.",
        "Call the municipal helpline or police to report the activity."
      ]
    },
    {
      "id": "faulty-fast-running-water-meter",
      "title": "Faulty Water Meter Testing",
      "blurb": "The water meter is running too fast, leading to inflated bills.",
      "rights": [
        "Municipal Water Rules allow consumers to challenge meter accuracy.",
        "Right to have the meter tested at a government-approved lab.",
        "Right to bill adjustment if the meter is found to be faulty.",
        "Right to install a private ISI-marked meter after departmental approval."
      ],
      "authority": "Water Department / Jal Sansthan",
      "steps": [
        "Apply for 'Meter Testing' at the local water office.",
        "Pay the nominal testing fee and get a receipt.",
        "Provide access to the technician for meter removal and testing."
      ]
    },
    {
      "id": "poultry-farm-licence",
      "title": "Obtaining Poultry Farm Licence",
      "blurb": "Legal procedure for registering and licensing a new poultry farming business.",
      "rights": [
        "Animal Husbandry department rules govern the registration of farms.",
        "Right to do business under Article 19 with valid permits.",
        "Pollution Control Board guidelines for waste management compliance.",
        "FSSAI registration is required if selling processed poultry products."
      ],
      "authority": "Animal Husbandry Dept / Panchayat",
      "steps": [
        "Check the land zoning for suitability for poultry farming.",
        "Apply for a No Objection Certificate from the local Panchayat.",
        "Submit the application to the District Animal Husbandry Office."
      ]
    },
    {
      "id": "e-commerce-vendor-account-blocked",
      "title": "Blocked E-commerce Seller Account",
      "blurb": "Online marketplace blocked the seller account without providing valid reasons.",
      "rights": [
        "Consumer Protection (E-Commerce) Rules demand fair treatment of sellers.",
        "Indian Contract Act mandates adherence to the terms of service.",
        "Right to notice and opportunity to be heard before suspension.",
        "FDI Policy on E-commerce prohibits discriminatory practices against vendors."
      ],
      "authority": "Ministry of Commerce / Consumer Court",
      "steps": [
        "Appeal through the marketplace's internal seller grievance portal.",
        "Review the performance metrics and compliance violation notices.",
        "Send a legal notice for restoration or release of funds."
      ]
    },
    {
      "id": "developer-encroaching-park",
      "title": "Park Encroachment by Developer",
      "blurb": "Real estate developer is building on land designated for a public park.",
      "rights": [
        "Approved Master Plan layouts protect designated green spaces.",
        "RERA Act prohibits using common areas for unauthorized construction.",
        "Right to a clean environment under Article 21 of Constitution.",
        "Environment Protection laws prevent destruction of community parks."
      ],
      "authority": "Development Authority / RERA",
      "steps": [
        "Obtain the approved layout plan from the municipal office.",
        "File a complaint for 'Violation of Plan' with RERA.",
        "Request a stay order from the local Civil Court."
      ]
    },
    {
      "id": "denial-weekly-holiday",
      "title": "Employer Denying Weekly Holiday",
      "blurb": "Your employer refuses to give you one mandatory day of rest during the week.",
      "rights": [
        "Section 13 of the Minimum Wages Act mandates one weekly holiday for all employees.",
        "State Shops and Establishments Acts require one day off per week for commercial staff.",
        "The Factories Act 1948 forbids working more than ten consecutive days without a holiday.",
        "Working on a rest day entitles you to overtime pay as per labour regulations."
      ],
      "authority": "Local Labour Commissioner / SAMADHAN Portal",
      "steps": [
        "Submit the generated notice to your HR or employer via email.",
        "File a formal complaint on the SAMADHAN portal if the employer refuses.",
        "Keep records of your attendance and the denied holiday periods."
      ]
    },
    {
      "id": "partnership-deed-correction",
      "title": "Partnership Firm Deed Correction",
      "blurb": "Errors in your registered partnership deed need legal amendment to be valid.",
      "rights": [
        "The Indian Partnership Act, 1932 permits amendment via a supplementary deed.",
        "Changes must be notified to the Registrar of Firms under Section 63.",
        "The Rectification of Instruments (Specific Relief Act) covers errors in legal documents.",
        "Right to accurate documentation is essential for firm banking and tax compliance."
      ],
      "authority": "Registrar of Firms (RoF)",
      "steps": [
        "Draft and sign a Supplementary Deed with all current partners.",
        "Submit Form V or the relevant state form to the Registrar.",
        "Pay the prescribed amendment fee and collect the acknowledgment."
      ]
    },
    {
      "id": "tv-warranty-denial",
      "title": "TV Warranty Denial Voltage Surge",
      "blurb": "The manufacturer refuses warranty repair claiming damage was caused by a power surge.",
      "rights": [
        "Consumer Protection Act 2019 protects against unfair contract terms and service deficiency.",
        "Manufacturers must prove external cause before summarily rejecting a valid warranty claim.",
        "The Bureau of Indian Standards (BIS) prescribes safety standards for voltage resilience.",
        "Failure to provide promised repair constitutes a breach of the sales contract."
      ],
      "authority": "District Consumer Disputes Redressal Commission",
      "steps": [
        "Send a formal notice to the service center and manufacturer.",
        "Request a technical report stating the exact cause of the failure.",
        "File a grievance on the NCH (National Consumer Helpline) portal."
      ]
    },
    {
      "id": "digilocker-dl-refusal",
      "title": "Refusal of DigiLocker Driving Licence",
      "blurb": "Government officials or police refuse to accept your digital driving licence.",
      "rights": [
        "IT Act 2000 grants electronic documents the same legal status as physical ones.",
        "Ministry of Road Transport circulars mandate acceptance of DigiLocker and mParivahan documents.",
        "Rule 139 of Central Motor Vehicles Rules allows digital proof of registration.",
        "Citizens cannot be penalized for not carrying physical cards if digital ones exist."
      ],
      "authority": "Regional Transport Office (RTO) / Traffic Police",
      "steps": [
        "Show the official Ministry of Road Transport circular to the officer.",
        "Record the officer's name and station if they persist in refusal.",
        "File a complaint with the senior Transport Commissioner of your state."
      ]
    },
    {
      "id": "weaver-interest-subvention",
      "title": "Weaver Interest Subvention Subsidy",
      "blurb": "You are eligible for interest subsidy on loans but haven't received it.",
      "rights": [
        "Ministry of Textiles' Concessional Credit Scheme provides a 6% interest subvention.",
        "MUDRA loan guidelines ensure subsidized interest rates for registered handloom weavers.",
        "Right to timely credit support is part of the National Handloom Development Programme.",
        "Banks must process subsidy claims upon verified Weaver Photo ID Card submission."
      ],
      "authority": "Lead District Manager (LDM) / NABARD",
      "steps": [
        "Submit a written request to your bank manager for the subsidy.",
        "Verify your status on the Handloom Weaver portal with your ID.",
        "Approach the Weaver’s Service Centre (WSC) if the bank stalls."
      ]
    },
    {
      "id": "commercial-ebill-name-correction",
      "title": "Commercial Electricity Bill Correction",
      "blurb": "Your business electricity bill reflects the wrong owner or entity name.",
      "rights": [
        "Electricity Act 2003 mandates accurate billing and consumer data maintenance.",
        "State Electricity Regulatory Commissions prescribe timelines for name change applications.",
        "Consumers have the right to claim ownership/tenancy via registered lease deeds.",
        "Incorrect billing can be challenged through the Consumer Grievance Redressal Forum."
      ],
      "authority": "Electricity Distribution Company (DISCOM)",
      "steps": [
        "Apply through the DISCOM portal with a registered lease or deed.",
        "Pay the process fee and clear any outstanding bill arrears.",
        "Submit the generated letter to the Assistant Engineer if delayed."
      ]
    },
    {
      "id": "travel-refund-denial",
      "title": "Travel Agency Refund Curfew",
      "blurb": "A travel agency refuses a refund for a trip cancelled due to curfew.",
      "rights": [
        "Force Majeure clauses in contracts often apply to government-imposed movement restrictions.",
        "Consumer Protection Act prevents agencies from retaining money for services not rendered.",
        "The principle of 'unjust enrichment' forbids charging for cancelled flights or hotels.",
        "DGCA guidelines regulate refunds for travel disruptions beyond the passenger's control."
      ],
      "authority": "District Consumer Commission / INGRAM",
      "steps": [
        "Send a legal notice citing the government curfew order and policy.",
        "Request a credit note or full refund within 15 days.",
        "Escalate the dispute to the National Consumer Helpline (NCH) online."
      ]
    },
    {
      "id": "toxic-chemical-fumes",
      "title": "Toxic Chemical Fumes in Colony",
      "blurb": "Local industrial activity is releasing harmful fumes into your residential area.",
      "rights": [
        "Article 21 of the Constitution guarantees the right to a clean environment.",
        "The Air (Prevention and Control of Pollution) Act prohibits unauthorized toxic emissions.",
        "NGT orders mandate buffer zones between residential areas and hazardous industries.",
        "Local municipal acts allow the removal of public nuisances affecting health."
      ],
      "authority": "State Pollution Control Board (SPCB)",
      "steps": [
        "File a written complaint with the Pollution Control Board regional office.",
        "Gather video evidence and resident signatures for a collective petition.",
        "Submit an application to the District Magistrate for immediate inspection."
      ]
    },
    {
      "id": "rti-deceased-pension",
      "title": "RTI on Deceased's Pension Transfer",
      "blurb": "Seeking information on why a deceased family member's pension wasn't transferred.",
      "rights": [
        "The Right to Information Act 2005 allows citizens to access public records.",
        "Legal heirs have the right to know status of family pension applications.",
        "The Pensioners' Portal mandates transparency in processing nominee claims.",
        "Public authorities must respond to RTI queries within 30 days of receipt."
      ],
      "authority": "Public Information Officer (PIO), Pension Dept",
      "steps": [
        "Draft an RTI application asking for the file movement status.",
        "Attach the death certificate and proof of your legal heirship.",
        "Pay the 10 rupee RTI fee via postal order or online."
      ]
    },
    {
      "id": "property-tax-split",
      "title": "Property Tax Split Between Owners",
      "blurb": "Dividing the property tax bill between co-owners of a shared property.",
      "rights": [
        "State Municipal Corporation Acts allow for the apportionment of tax based on share.",
        "Individual tax assessments can be requested after a legal partition or deed.",
        "Right to pay only your share of tax exists upon proving possession.",
        "The Transfer of Property Act recognizes individual liabilities of joint owners."
      ],
      "authority": "Municipal Corporation / Panchayat Secretary",
      "steps": [
        "Submit a partition deed or court order of division to the body.",
        "File an application for 'mutation' to create separate tax IDs.",
        "Follow up with the Revenue Officer for updated tax assessments."
      ]
    },
    {
      "id": "faulty-home-security-alarm",
      "title": "Faulty Home Security Alarm",
      "blurb": "The security system you purchased fails to function or triggers false alarms.",
      "rights": [
        "The Consumer Protection Act protects against 'deficiency in service' and manufacturing defects.",
        "Standard warranties must cover hardware replacement for malfunctioning sensors or sirens.",
        "The Sale of Goods Act implies products must be fit for their purpose.",
        "Maintenance contracts (AMC) legally bind service providers to resolve issues promptly."
      ],
      "authority": "Consumer Court / National Consumer Helpline",
      "steps": [
        "Email the company detailing the fault and previous service requests.",
        "Document instances of system failure or false alarms with dates.",
        "Request a replacement or refund if the product is unfixable."
      ]
    },
    {
      "id": "uncleared-garbage-dump",
      "title": "Uncleared Public Garbage Dump",
      "blurb": "Solid waste is piling up in your locality, creating a health hazard.",
      "rights": [
        "Solid Waste Management Rules 2016 mandate daily waste collection by local bodies.",
        "Municipalities are legally bound to maintain public sanitation and hygiene levels.",
        "Right to Life under Article 21 includes the right to a clean neighborhood.",
        "The Swachh Bharat Mission portal allows tracking of unsolved cleanliness complaints."
      ],
      "authority": "Municipal Ward Officer / Swachhata App",
      "steps": [
        "Upload a photo of the dump to the Swachhata App.",
        "Send the generated letter to the Ward Councilor and Health Officer.",
        "Gather neighbors to file a joint petition if no action occurs."
      ]
    },
    {
      "id": "artisan-id-card",
      "title": "Artisan ID Card Under Textiles",
      "blurb": "Facing delays or denial in receiving your official Artisan Identity Card.",
      "rights": [
        "Pahchan scheme provides identity cards to all genuine artisans across India.",
        "Registered artisans are entitled to healthcare and insurance under various textile schemes.",
        "The Ministry of Textiles mandates transparent issuance via field offices and camps.",
        "Right to government benefits requires valid ID card recognition for traditional craftsmen."
      ],
      "authority": "Development Commissioner (Handicrafts)",
      "steps": [
        "Check your application status on the official Pahchan portal.",
        "Visit the nearest Marketing and Service Extension Centre for verification.",
        "Submit the generated letter to the Assistant Director of Handicrafts."
      ]
    },
    {
      "id": "wrong-pan-corporate",
      "title": "Wrong PAN Linked to Company",
      "blurb": "Your personal PAN is incorrectly linked to a corporate account or entity.",
      "rights": [
        "Income Tax Act requires 100% accuracy in the linking of PAN data.",
        "Taxpayers have the right to challenge incorrect TDS/TCS entries via Form 26AS.",
        "The PAN Grievance Redressal system allows for the correction of data mismatches.",
        "Banks are liable for financial errors caused by the linkage of wrong credentials."
      ],
      "authority": "Income Tax PAN Services Unit / UTIITSL / NSDL",
      "steps": [
        "Inform the bank or corporate entity of the error in writing.",
        "Submit a correction request via the TIN-NSDL or UTIITSL website.",
        "File a grievance on the Income Tax e-filing portal immediately."
      ]
    },
    {
      "id": "airline-name-correction-fee",
      "title": "Airline Name-Correction Fee Dispute",
      "blurb": "The airline is charging high fees to fix a minor spelling mistake.",
      "rights": [
        "DGCA circulars state that no fee applies for correcting spelling errors in names.",
        "Passengers have the right to correct names to match government-issued IDs.",
        "Unreasonable fees for clerical corrections constitute an unfair trade practice.",
        "Airlines must prioritize safety and identity matching over administrative revenue."
      ],
      "authority": "Directorate General of Civil Aviation (DGCA) / AirSewa",
      "steps": [
        "Email the airline citing the DGCA circular on name corrections.",
        "Provide a copy of your Aadhaar or Passport as proof.",
        "Lodge a complaint on the AirSewa portal if the fee persists."
      ]
    },
    {
      "id": "unsafe-flammable-warehouse",
      "title": "Unsafe Flammable Warehouse",
      "blurb": "A nearby warehouse is storing flammable materials without proper safety measures.",
      "rights": [
        "The Petroleum Act and Explosives Act regulate the storage of hazardous goods.",
        "Warehouses must have a valid Fire No Objection Certificate (NOC) and equipment.",
        "National Building Code 2016 sets standards for fire safety in storage spaces.",
        "Public nuisance and endangerment of life are punishable under the BNS."
      ],
      "authority": "Chief Fire Officer / District Magistrate",
      "steps": [
        "Contact the local Fire Station to report unsafe storage practices.",
        "Submit the generated letter to the District Magistrate's office.",
        "Request an inspection of the premises for fire safety compliance."
      ]
    },
    {
      "id": "worker-unsafe-machinery",
      "title": "Worker on Unsafe Machinery",
      "blurb": "You are being forced to operate machinery that lacks basic safety guards.",
      "rights": [
        "Section 21 of the Factories Act 1948 mandates fencing of dangerous machinery.",
        "Workers have a right to a safe working environment under Indian Labour Laws.",
        "Employers are liable for injuries caused by the lack of safety appliances.",
        "The Occupational Safety, Health and Working Conditions Code mandates hazard-free workplaces."
      ],
      "authority": "Directorate of Industrial Safety and Health (DISH)",
      "steps": [
        "Report the specific safety hazard to your supervisor in writing.",
        "Take photos of the unfenced or faulty machinery as evidence.",
        "File a complaint with the Factory Inspector if risks are ignored."
      ]
    },
    {
      "id": "certified-building-plan",
      "title": "Certified Building Plan Copy",
      "blurb": "Requesting an official certified copy of your property's sanctioned building plan.",
      "rights": [
        "RTI Act 2005 allows owners to obtain copies of plans from local bodies.",
        "Municipal Acts grant property owners access to their approved sanction letters.",
        "The Real Estate (Regulation and Development) Act ensures transparency in sanctioned plans.",
        "Property owners need certified plans for legal transfers, loans, and renovations."
      ],
      "authority": "Town Planning Dept / Municipal Corporation",
      "steps": [
        "Apply through the local municipality's civic center or online portal.",
        "Pay the search fee and copying charges as per the schedule.",
        "Use an RTI application if the department refuses to provide the file."
      ]
    },
    {
      "id": "mfi-illegal-interest",
      "title": "MFI Illegal Compounding Interest",
      "blurb": "A Microfinance Institution is charging higher interest than RBI guidelines allow.",
      "rights": [
        "RBI Master Direction 2022 caps the pricing of loans by Microfinance Institutions.",
        "MFIs are prohibited from charging usurious rates or hidden compounding fees.",
        "Borrowers have a right to a simplified fact sheet showing the annual interest rate.",
        "Fair Practices Code mandates ethical debt collection and transparent interest rates."
      ],
      "authority": "RBI Ombudsman / Microfinance Institutions Network (MFIN)",
      "steps": [
        "Request a loan statement and interest calculation sheet from the MFI.",
        "Compare the rate with the current RBI-approved margin limits.",
        "Lodge a complaint on the RBI CMS portal for unfair pricing."
      ]
    },
    {
      "id": "ration-distributor-mixing",
      "title": "Ration Distributor Mixing Grains",
      "blurb": "The Fair Price Shop is mixing stones or poor-quality grains into rations.",
      "rights": [
        "National Food Security Act (NFSA) mandates the supply of quality food grains.",
        "Adulteration of food is a criminal offence under the Food Safety Act.",
        "Beneficiaries have the right to inspect grain quality before taking delivery.",
        "The Essential Commodities Act regulates the fair distribution of food items."
      ],
      "authority": "District Supply Officer (DSO) / FSSAI",
      "steps": [
        "Collect a sample of the mixed grain as physical evidence.",
        "Submit a complaint to the District Food and Supplies Controller.",
        "Call the state Food Helpline or 1967 to report the shopkeeper."
      ]
    },
    {
      "id": "borewell-sinking-permit",
      "title": "Borewell Sinking Permit",
      "blurb": "Seeking legal permission to dig a borewell for your home or business.",
      "rights": [
        "Central Ground Water Authority (CGWA) guidelines regulate all new borewells.",
        "State Ground Water Acts require mandatory registration of drilling rigs and wells.",
        "Citizens in non-notified areas can apply for NOCs for domestic use.",
        "Right to water is recognized globally, but extraction is subject to regulation."
      ],
      "authority": "Central Ground Water Board (CGWB) / District Collector",
      "steps": [
        "Apply for an NOC on the CGWA online portal with property details.",
        "Obitain a certificate from a hydrogeologist if required by your state.",
        "Notify the local body before starting the actual drilling process."
      ]
    },
    {
      "id": "esic-card-correction",
      "title": "ESIC Card Correction",
      "blurb": "Correcting errors in your name, father's name, or date of birth on the ESI card.",
      "rights": [
        "The ESI Act 1948 entitles insured persons to accurate medical and cash benefits.",
        "Employees have the right to correct demographic data through the Pehchan portal.",
        "Incorrect details can lead to the denial of critical medical treatment at hospitals.",
        "Employers are legally responsible for updating employee data in the ESIC system."
      ],
      "authority": "ESIC Regional Office / Employer HR",
      "steps": [
        "Submit a written request for correction to your employer's HR department.",
        "Provide Aadhaar or a birth certificate as supporting evidence for changes.",
        "Check the updated status on the ESIC IP Portal using your login."
      ]
    },
    {
      "id": "hotel-luxury-tax-gst",
      "title": "Hotel Luxury Tax above GST",
      "blurb": "A hotel is charging an additional 'luxury tax' on top of the GST amount.",
      "rights": [
        "GST replaced all previous luxury and service taxes in the hospitality sector.",
        "Charging old taxes like 'Luxury Tax' today is an illegal and fraudulent practice.",
        "The Consumer Protection Act prohibits overcharging and deceptive billing by hotels.",
        "Hotels must only charge the GST rate applicable to their room tariff."
      ],
      "authority": "Anti-Profiteering Authority / Consumer Court",
      "steps": [
        "Ask the hotel to remove the luxury tax line item from the bill.",
        "If they refuse, pay under protest and keep the physical bill copy.",
        "File a complaint on the NCH portal for illegal taxation."
      ]
    },
    {
      "id": "workshop-no-first-aid",
      "title": "Workshop Without First-Aid Station",
      "blurb": "Your workplace lacks a first-aid box or emergency medical supplies.",
      "rights": [
        "Section 45 of the Factories Act mandates one first-aid box per 150 workers.",
        "Shops and Establishments Acts require basic medical kits in commercial workshops.",
        "Employers must ensure first-aid boxes are accessible during all working hours.",
        "The Occupational Health and Safety Code makes medical readiness a mandatory duty."
      ],
      "authority": "Labour Inspector / Health and Safety Officer",
      "steps": [
        "Request the management to provide a fully stocked first-aid kit immediately.",
        "Take a photo of the empty or missing first-aid station.",
        "Report the safety violation to the local Labour Department office."
      ]
    },
    {
      "id": "broadband-low-speed",
      "title": "Broadband 10% of Promised Speed",
      "blurb": "Your internet service provider is delivering significantly lower speeds than your plan.",
      "rights": [
        "TRAI Quality of Service regulations mandate at least 80% of promised speeds.",
        "The Telecom Consumers Protection Regulation allows for credits for service outages.",
        "Consumer Protection Act classifies consistent low speed as a 'deficiency of service'.",
        "Broadband providers must provide a minimum download speed as defined by the government."
      ],
      "authority": "Telecom Regulatory Authority of India (TRAI) / Appellate Authority",
      "steps": [
        "Log a formal complaint and obtain a unique 'Service Request' number.",
        "Run and screenshot multiple speed tests at different times of the day.",
        "Escalate to the ISP's Nodal Officer or the Appellate Authority."
      ]
    }
  ],
  "senior": [
    {
      "id": "cpengrams-frozen-pension",
      "title": "Unfreeze Pension via CPENGRAMS",
      "blurb": "Resolve stopped or frozen pension payments through the central government online grievance portal for retired employees.",
      "rights": [
        "Access DP&PW portal under CCS Pension Rules",
        "Right to timely pension disbursement",
        "Redressal under Central Grievance Monitoring System",
        "Status tracking via unique registration number"
      ],
      "authority": "Department of Pension & Pensioners' Welfare",
      "steps": [
        "Login to CPENGRAMS portal with PPO details",
        "Submit detailed grievance with bank statements",
        "Track status and appeal if unremedied"
      ]
    },
    {
      "id": "handwritten-will-drafting",
      "title": "Drafting a Valid Holographic Will",
      "blurb": "Create a legally binding handwritten document to ensure your assets are distributed according to your wishes.",
      "rights": [
        "Section 63 of Indian Succession Act",
        "Self-written wills need no special stamp paper",
        "Right to alter will anytime while sound",
        "Two witnesses must sign for validity"
      ],
      "authority": "Sub-Registrar Office (for registration)",
      "steps": [
        "Write entire content clearly in your handwriting",
        "Sign in the presence of two witnesses",
        "Optional: Register at Sub-Registrar for safety"
      ]
    },
    {
      "id": "elder-abuse-eviction",
      "title": "Eviction for Elder Abuse",
      "blurb": "Seek protection and evict abusive relatives from your property under senior citizen protection laws.",
      "rights": [
        "Maintenance and Welfare of Parents Act 2007",
        "Right to live with dignity and peace",
        "Section 23 allows voiding property transfers",
        "Tribunals permit summary eviction of abusive kin"
      ],
      "authority": "Maintenance Tribunal / SDM",
      "steps": [
        "File application with maintenance tribunal officer",
        "Submit evidence of abuse or harassment",
        "Attend hearing for eviction or protection order"
      ]
    },
    {
      "id": "senior-national-medical-cover",
      "title": "National Health Cover for Seniors",
      "blurb": "Access government-backed health insurance schemes designed specifically for elderly citizens across India.",
      "rights": [
        "Coverage under Ayushman Bharat PM-JAY",
        "Right to cashless treatment at empaneled hospitals",
        "Priority under National Programme for Health Care",
        "Benefits for all citizens above 70 years"
      ],
      "authority": "National Health Authority / PM-JAY",
      "steps": [
        "Check eligibility on the PM-JAY portal",
        "Carry Aadhaar to a PM-JAY Kendra",
        "Register to receive the e-health card"
      ]
    },
    {
      "id": "fd-maturity-ombudsman",
      "title": "Escalate FD Maturity Delays",
      "blurb": "Report banks that delay or refuse to pay matured Fixed Deposit amounts with accrued interest.",
      "rights": [
        "RBI Integrated Ombudsman Scheme 2021",
        "Right to interest on delayed payments",
        "Fair Treatment Code for bank customers",
        "Legal recourse under Consumer Protection Act"
      ],
      "authority": "Banking Ombudsman (RBI)",
      "steps": [
        "Submit written complaint to Branch Manager",
        "Wait 30 days for bank response",
        "File online complaint at RBI CMS portal"
      ]
    },
    {
      "id": "jeevan-pramaan-digital",
      "title": "Digital Life Certificate Submission",
      "blurb": "Submit your life certificate digitally from home to ensure uninterrupted pension payments.",
      "rights": [
        "Jeevan Pramaan Digital Life Certificate scheme",
        "Exemption from physical bank visits",
        "Section 4 of Aadhaar Act authentication",
        "Acceptance by all major pension agencies"
      ],
      "authority": "Jeevan Pramaan / Pension Disbursing Agency",
      "steps": [
        "Download Jeevan Pramaan app on mobile",
        "Perform biometric or face-scan authentication",
        "Save Pramaan ID for future verification"
      ]
    },
    {
      "id": "bank-nominee-correction",
      "title": "Correcting Nominee in Bank Account",
      "blurb": "Update or fix errors in nominee names to ensure smooth transfer of funds later.",
      "rights": [
        "Banking Regulation Act Section 45ZA",
        "Right to change nomination anytime",
        "RBI Master Circular on Customer Service",
        "Nominee's right to claim as trustee"
      ],
      "authority": "Bank Branch Manager",
      "steps": [
        "Fill prescribed Nomination Form (DA1/DA3)",
        "Attach Aadhaar copy of the nominee",
        "Obtain stamped acknowledgement from the bank"
      ]
    },
    {
      "id": "senior-travel-complaint",
      "title": "Rail/Air Travel Assistance Grievance",
      "blurb": "Complain about lack of wheelchairs or lower-berth seating as a senior traveler.",
      "rights": [
        "Railways Lower-Berth Quota for seniors",
        "DGCA guidelines for elderly passenger assistance",
        "Right to free wheelchair at terminals",
        "Consumer Protection Act for service deficiency"
      ],
      "authority": "RailMadad / AirSewa Portal",
      "steps": [
        "Record PNR and details of deficiency",
        "File complaint on RailMadad or AirSewa",
        "Escalate to Nodal Officer if unresolved"
      ]
    },
    {
      "id": "cghs-reimbursement-delay",
      "title": "CGHS Medical Reimbursement Claim",
      "blurb": "Recover pending medical expenses for central government pensioners through the CGHS portal.",
      "rights": [
        "Central Government Health Scheme guidelines",
        "Right to timely reimbursement for emergencies",
        "Access to CGHS Beneficiary portal",
        "Hospitals cannot refuse emergency senior care"
      ],
      "authority": "Additional Director, CGHS",
      "steps": [
        "Upload medical bills on CGHS portal",
        "Submit physical documents to Wellness Centre",
        "Track claim status using beneficiary ID"
      ]
    },
    {
      "id": "iepf-dividend-reclaim",
      "title": "Reclaim Forgotten Shares and Dividends",
      "blurb": "Recover shares or dividends transferred to the government’s Investor Education and Protection Fund.",
      "rights": [
        "Companies Act Section 124 and 125",
        "Right to reclaim assets from IEPF",
        "IEPF Authority (Accounting/Audit) Rules",
        "Online filing of IEPF-5 claim form"
      ],
      "authority": "IEPF Authority / Ministry of Corporate Affairs",
      "steps": [
        "Fill Form IEPF-5 on MCA website",
        "Send physical documents to Company Secretary",
        "Track verification status through Nodal Officer"
      ]
    },
    {
      "id": "dob-mismatch-correction",
      "title": "Resolve Service Book DOB Mismatch",
      "blurb": "Correct discrepancies between official service records and Aadhaar to prevent pension delays.",
      "rights": [
        "Fundamental Rules of Service for employees",
        "Right to correction of clerical errors",
        "UIDAI Aadhaar Update Policy guidelines",
        "Right to fair administrative hearing"
      ],
      "authority": "Head of Department / Pension Office",
      "steps": [
        "Gather school or birth certificates as proof",
        "Submit formal representation to previous employer",
        "Update Aadhaar if office records are correct"
      ]
    },
    {
      "id": "fir-land-grab-senior",
      "title": "FIR for Land Grabbing",
      "blurb": "Take legal action when property is illegally occupied while you are away.",
      "rights": [
        "Section 441 of IPC (Criminal Trespass)",
        "Special protection for seniors' property rights",
        "Right to file FIR under BNSS",
        "Priority hearing for elderly property disputes"
      ],
      "authority": "Police Station / Superintendent of Police",
      "steps": [
        "Visit local police station to file FIR",
        "Provide ownership documents and evidence of grab",
        "Request senior-citizen priority handling from SP"
      ]
    },
    {
      "id": "indira-gandhi-pension",
      "title": "Indira Gandhi Old Age Pension",
      "blurb": "Apply for the central government's monthly financial assistance for elderly citizens.",
      "rights": [
        "National Social Assistance Programme (NSAP)",
        "Right to pension for BPL seniors",
        "Article 41 of the Indian Constitution",
        "Direct Benefit Transfer to bank accounts"
      ],
      "authority": "Social Welfare Department / Panchayat",
      "steps": [
        "Obtain BPL certificate and age proof",
        "Submit application at Block or Municipality",
        "Verify bank account for direct transfers"
      ]
    },
    {
      "id": "form-15h-standard",
      "title": "Stop TDS with Form 15H",
      "blurb": "Submit a self-declaration to banks to prevent tax deduction on interest income.",
      "rights": [
        "Section 197A of Income Tax Act",
        "Zero TDS for income below exemption",
        "Standard deduction for senior citizens",
        "Right to refund if wrongly deducted"
      ],
      "authority": "Bank Branch Manager / Income Tax",
      "steps": [
        "Download Form 15H from bank portal",
        "Fill details of all fixed deposits held",
        "Submit to bank at start of financial year"
      ]
    },
    {
      "id": "mf-transmission-spouse",
      "title": "Mutual Fund Transfer to Spouse",
      "blurb": "Transfer mutual fund holdings to the surviving spouse after a partner's demise.",
      "rights": [
        "SEBI circulars on transmission of units",
        "Right of nominee to inherit units",
        "Simplified documentation for small holdings",
        "AMFI guidelines on transmission procedure"
      ],
      "authority": "Asset Management Company / CAMS / Karvy",
      "steps": [
        "Submit Form T3 with death certificate",
        "Provide KYC and bank details of spouse",
        "Request updation of unit ownership"
      ]
    },
    {
      "id": "state-senior-concession",
      "title": "Apply for Senior Concession Card",
      "blurb": "Get a state-issued ID card to access travel, medical, and utility discounts.",
      "rights": [
        "State Senior Citizen Welfare Policies",
        "Right to discounted bus/train fares",
        "Priority queues in government offices",
        "Reduced fees for municipal services"
      ],
      "authority": "District Social Welfare Office",
      "steps": [
        "Apply online via State e-District portal",
        "Upload proof of age and residence",
        "Collect card after physical or digital verification"
      ]
    },
    {
      "id": "reverse-mortgage-loan",
      "title": "Bank Reverse Mortgage Scheme",
      "blurb": "Convert your home equity into monthly income while continuing to live in it.",
      "rights": [
        "National Housing Bank (NHB) guidelines",
        "Right to occupy home for lifetime",
        "Income tax exemption on loan amounts",
        "No repayment required during owner's life"
      ],
      "authority": "Public Sector Bank / Housing Finance Company",
      "steps": [
        "Inquire at bank for RM loan eligibility",
        "Submit property documents and valuation report",
        "Execute loan agreement with legal counsel"
      ]
    },
    {
      "id": "broken-senior-tracks",
      "title": "Repair Senior Walking Tracks",
      "blurb": "Demand repairs for damaged walking tracks and gym equipment in public parks.",
      "rights": [
        "Municipal Corporation Act duty of maintenance",
        "Right to safe public infrastructure",
        "National Policy for Older Persons (NPOP)",
        "Direct grievance redressal via municipal apps"
      ],
      "authority": "Municipal Corporation / Horticulture Dept",
      "steps": [
        "Take photos of broken tracks or equipment",
        "Submit complaint via Municipal mobile app",
        "Follow up with local Ward Councilor"
      ]
    },
    {
      "id": "dead-landline-repair",
      "title": "Repairing Dead BSNL/MTNL Line",
      "blurb": "Escalate long-pending landline or broadband repair issues with government telecom providers.",
      "rights": [
        "TRAI Quality of Service regulations",
        "Right to rent rebate for dead phones",
        "Citizen's Charter of BSNL/MTNL",
        "Right to reach appellate authority"
      ],
      "authority": "BSNL/MTNL SDO or PG Cell",
      "steps": [
        "Register complaint via toll-free number",
        "Obtain complaint docket number and date",
        "Email the Area General Manager for escalation"
      ]
    },
    {
      "id": "insurance-mis-selling",
      "title": "Insurance Mis-selling Dispute",
      "blurb": "Cancel insurance policies pushed by banks through deceptive practices or hidden lock-ins.",
      "rights": [
        "IRDAI Protection of Policyholders Interests",
        "Right to 15-day Free Look period",
        "Ombudsman Rules for unfair trade practices",
        "Right to full refund for fraud"
      ],
      "authority": "Insurance Ombudsman",
      "steps": [
        "Send written protest to Insurance Company",
        "Wait 15 days for a resolution",
        "Approach Insurance Ombudsman with all documents"
      ]
    },
    {
      "id": "spouse-death-certificate",
      "title": "Procuring Spouse Death Certificate",
      "blurb": "Obtain the official document required for all legal and financial settlements.",
      "rights": [
        "Registration of Births and Deaths Act",
        "Right to first copy of certificate",
        "Timely issuance within 21 days",
        "Legal requirement for pension and inheritance"
      ],
      "authority": "Municipal Registrar of Births/Deaths",
      "steps": [
        "Collect hospital discharge summary or slip",
        "Apply at the local municipal office",
        "Download digital copy once approved online"
      ]
    },
    {
      "id": "adip-aid-scheme",
      "title": "Free Hearing Aids/Calipers (ADIP)",
      "blurb": "Apply for free assistive devices like hearing aids or wheelchairs under government schemes.",
      "rights": [
        "Assistance to Disabled Persons (ADIP) scheme",
        "Right to durable and standard aids",
        "Rights of Persons with Disabilities Act",
        "Priority for elderly with low income"
      ],
      "authority": "ALIMCO / Social Justice Ministry",
      "steps": [
        "Obtain disability certificate from government doctor",
        "Register at an ADIP camp or ALIMCO",
        "Submit Aadhaar and income proof for device"
      ]
    },
    {
      "id": "sgb-maturity-claim",
      "title": "Sovereign Gold Bond Maturity",
      "blurb": "Ensure timely redemption and payment of Sovereign Gold Bonds upon maturity.",
      "rights": [
        "RBI Sovereign Gold Bond Operational Guidelines",
        "Right to redemption price based on IBJA",
        "Tax-free capital gains for individuals",
        "Automated credit to linked bank account"
      ],
      "authority": "RBI / Depository (NSDL/CDSL)",
      "steps": [
        "Update bank details in Demat or Bank",
        "Submit maturity form 6 months in advance",
        "Verify credit of funds on maturity date"
      ]
    },
    {
      "id": "society-tenant-discrimination",
      "title": "Housing Society Discrimination",
      "blurb": "Challenge housing society rules that unfairly target or restrict single elderly tenants.",
      "rights": [
        "Co-operative Societies Act Bylaws",
        "Right to residence without discrimination",
        "Article 15 of the Constitution",
        "Registrar of Societies' power to intervene"
      ],
      "authority": "Registrar of Co-operative Societies",
      "steps": [
        "Request written copy of society's restriction",
        "Submit grievance to Society Management Committee",
        "File appeal with the District Registrar"
      ]
    },
    {
      "id": "ppo-address-update",
      "title": "Update PPO Address on Relocation",
      "blurb": "Change your registered address in pension records to ensure communication and medical benefits.",
      "rights": [
        "PPO Portability under Central Pension Rules",
        "Right to transfer pension between banks",
        "DP&PW guidelines for easy relocation",
        "Ensures continued CGHS and postal services"
      ],
      "authority": "Central Pension Accounting Office (CPAO)",
      "steps": [
        "Inform current bank branch about move",
        "Submit change of address form to CPPC",
        "Update address on SPARSH or Pension portal"
      ]
    },
    {
      "id": "virtual-court-frail-seniors",
      "title": "Virtual Court Appearance for Frail Seniors",
      "blurb": "Senior citizens with health issues can request to attend court hearings remotely through video conferencing solutions.",
      "rights": [
        "Article 21 ensures right to access justice without physical hardship.",
        "Video Conferencing Rules allow remote appearances for medical reasons.",
        "Section 327 of CrPC supports flexible court proceedings for safety.",
        "The e-Courts project portal provides links for virtual hearing access."
      ],
      "authority": "District Court Registrar",
      "steps": [
        "File a formal application citing medical grounds and age.",
        "Attach a valid doctor's certificate recommending restricted physical movement.",
        "Request the court clerk for the specific meeting link."
      ]
    },
    {
      "id": "nalsa-free-legal-aid",
      "title": "Applying for NALSA Free Legal Aid",
      "blurb": "Seniors are entitled to free legal services regardless of income to ensure justice for all.",
      "rights": [
        "Legal Services Authorities Act, 1987 grants free legal aid.",
        "Senior citizens are a protected category under NALSA regulations.",
        "Article 39A of Constitution mandates free legal help for poor.",
        "NALSA portal provides online application tracking for legal assistance."
      ],
      "authority": "District Legal Services Authority (DLSA)",
      "steps": [
        "Submit an application at the nearest DLSA office desk.",
        "Provide proof of age and details of the legal dispute.",
        "Meet the assigned lawyer to discuss the case details."
      ]
    },
    {
      "id": "revoke-property-gift-deed",
      "title": "Revoking Property Gift Deed",
      "blurb": "Seniors can cancel property transfers if the children fail to provide basic maintenance or care.",
      "rights": [
        "Section 23 of Senior Citizens Act allows revoking gift deeds.",
        "Transfer is deemed void if basic physical needs aren't met.",
        "Clause applies to property transferred after the 2007 Act.",
        "Maintenance Tribunal has the power to declare transfers void."
      ],
      "authority": "Maintenance Tribunal / SDM",
      "steps": [
        "Collect evidence showing lack of maintenance or physical abuse.",
        "File a petition under Section 23 at the SDM office.",
        "Attend the hearing to testify about the breach of trust."
      ]
    },
    {
      "id": "missing-lpg-subsidy-dbt",
      "title": "Tracing Missing LPG Subsidy",
      "blurb": "Recover pending LPG subsidies that were not credited to your bank account via Direct Benefit Transfer.",
      "rights": [
        "PAHAL (DBTL) scheme mandates timely subsidy credit to consumers.",
        "Consumer Protection Act protects against service deficiency in fuel.",
        "Right to Information Act allows checking subsidy status online.",
        "Petroleum Ministry guidelines ensure grievance redressal for DBT issues."
      ],
      "authority": "LPG Agency / MyLPG.in Portal",
      "steps": [
        "Check your bank statement and Aadhaar linking status online.",
        "Submit a written complaint to the gas agency manager.",
        "Escalate to the District Nodal Officer if unresolved locally."
      ]
    },
    {
      "id": "hospital-overcharging-emergency-diagnostics",
      "title": "Disputing Hospital Emergency Overcharging",
      "blurb": "Hospitals cannot charge excessively for diagnostic tests during emergency admissions for senior citizens.",
      "rights": [
        "Clinical Establishments Act mandates display of standard rate charts.",
        "Charter of Patient Rights prohibits overcharging during medical emergencies.",
        "Consumer Protection Act allows compensation for unfair trade practices.",
        "National Pharmaceutical Pricing Authority regulates costs of medical devices."
      ],
      "authority": "District Medical Officer",
      "steps": [
        "Request an itemized bill comparing rates with the price list.",
        "File a formal protest letter with the hospital administrator.",
        "Complain to the State Clinical Establishment Regulatory Commission."
      ]
    },
    {
      "id": "zero-liability-stolen-card",
      "title": "Zero-Liability for Stolen Bank Card",
      "blurb": "Report unauthorized transactions on your stolen card to ensure you are not held liable.",
      "rights": [
        "RBI Circular on Customer Liability limits loss after reporting.",
        "Zero liability applies if fraud is reported within three days.",
        "Limited liability applies for delays up to seven days.",
        "Banking Ombudsman Scheme covers disputes regarding unauthorized electronic transactions."
      ],
      "authority": "Bank Branch Manager",
      "steps": [
        "Block the card immediately via the bank's toll-free number.",
        "Register a Cyber Cell complaint or local police FIR.",
        "Submit a written dispute form to your bank manager."
      ]
    },
    {
      "id": "senior-day-care-registration",
      "title": "Senior Day-Care Centre Registration",
      "blurb": "Ensuring day-care centers for seniors follow government standards and provide required safety and amenities.",
      "rights": [
        "Senior Citizens Act 2007 mandates standards for care homes.",
        "State Senior Citizen Policies provide guidelines for recreational centers.",
        "National Policy on Older Persons supports community-based care services.",
        "Social Justice Ministry provides grants for maintaining senior centers."
      ],
      "authority": "Social Welfare Department",
      "steps": [
        "Verify the center's registration certificate and safety audit reports.",
        "Check if the facility meets basic health and sanitation norms.",
        "Report any mismanagement to the District Social Welfare Officer."
      ]
    },
    {
      "id": "consolidating-dormant-pf-accounts",
      "title": "Consolidating Dormant PF Accounts",
      "blurb": "Merging multiple old Provident Fund accounts into one to simplify pension and withdrawal processes.",
      "rights": [
        "EPF Scheme 1952 allows consolidation of multiple member IDs.",
        "Universal Account Number (UAN) facilitates seamless transfer of funds.",
        "EPFO guidelines mandate interest payments even on dormant accounts.",
        "EPFIGMS portal provides a dedicated platform for PF grievances."
      ],
      "authority": "EPFO Regional Commissioner",
      "steps": [
        "Activate your UAN and link it with your Aadhaar.",
        "Apply for 'One Employee-One EPF Account' on the portal.",
        "Submit Form 13 to the current employer for transfer."
      ]
    },
    {
      "id": "govt-quarters-vacate-extension",
      "title": "Requesting Govt Quarters Extension",
      "blurb": "Retiring officials can request extra time to vacate government housing on medical or compassionate grounds.",
      "rights": [
        "Public Premises Act allows temporary stay extensions post-retirement.",
        "Directorate of Estates rules permit extensions for medical reasons.",
        "Seniority and health status are considered for concessional stays.",
        "Fundamental Rules allow retention of quarters for specific periods."
      ],
      "authority": "Directorate of Estates",
      "steps": [
        "Submit an extension application three months before your retirement.",
        "Attach medical reports or proof of children's academic sessions.",
        "Pay the prescribed market rent or concessional fee promptly."
      ]
    },
    {
      "id": "bank-refusing-doorstep-banking",
      "title": "Bank Refusing Doorstep Services",
      "blurb": "Seniors over 70 and differently-abled persons are entitled to basic banking services at home.",
      "rights": [
        "RBI Master Circular mandates doorstep banking for seniors over 70.",
        "Services include cash delivery, pickup, and life certificate submission.",
        "Banking Codes and Standards Board protects rights of seniors.",
        "Doorstep Banking (DSB) alliance provides integrated services across banks."
      ],
      "authority": "Bank Manager / Banking Ombudsman",
      "steps": [
        "Apply for doorstep services through the bank's official app.",
        "Submit a written request citing the RBI circular 2017.",
        "Escalate the matter to the Nodal Officer if refused."
      ]
    },
    {
      "id": "rti-lost-postal-bonds",
      "title": "RTI for Lost Postal Bonds",
      "blurb": "Use the Right to Information to trace details of lost or misplaced postal savings bonds.",
      "rights": [
        "Right to Information Act 2005 allows access to records.",
        "Post Office Savings Bank Manual contains rules for duplicates.",
        "Public Records Act mandates preservation of financial investment data.",
        "India Post grievance portal tracks status of lost certificates."
      ],
      "authority": "Public Information Officer, India Post",
      "steps": [
        "File an RTI application asking for certificate serial numbers.",
        "Pay the nominal fee and provide your identity proof.",
        "Apply for duplicate bonds using the information received."
      ]
    },
    {
      "id": "cable-operator-arbitrary-cuts",
      "title": "Disputing Arbitrary Cable Channel Cuts",
      "blurb": "Prevent cable or DTH providers from removing subscribed channels without prior notice or refund.",
      "rights": [
        "TRAI New Tariff Order grants consumers right to choose.",
        "Service providers must give 15 days notice before removing channels.",
        "Consumer Protection Act prohibits deficiency in prepaid media services.",
        "TRAI Quality of Service Regulations ensures broadcast continuity."
      ],
      "authority": "Nodal Officer / TRAI",
      "steps": [
        "Contact the cable provider's customer care and record complaint.",
        "Check the TRAI Channel Selector app for your plan.",
        "File a grievance on the NCH portal if unresolved."
      ]
    },
    {
      "id": "elderline-14567-escalation",
      "title": "Escalating Elderline 14567 Complaints",
      "blurb": "Escalating unresolved requests made through the national senior helpline for better legal or social protection.",
      "rights": [
        "National Helpline for Senior Citizens (Elderline) is legally recognized.",
        "Maintenance and Welfare of Parents Act supports helpline actions.",
        "Social Justice Ministry guidelines mandate time-bound response to calls.",
        "Article 41 directs states to assist elderly in distress."
      ],
      "authority": "State Social Welfare Commissioner",
      "steps": [
        "Quote your original call reference number for all follow-ups.",
        "Write to the District Social Welfare Officer about the delay.",
        "Request a field visit from the designated helpline officer."
      ]
    },
    {
      "id": "disputing-tds-on-pension",
      "title": "Disputing Double TDS on Pension",
      "blurb": "Rectifying errors where Tax Deducted at Source is cut twice from your pension income.",
      "rights": [
        "Income Tax Act Section 197 allows for lower tax.",
        "Section 194P provides TDS relief for seniors over 75.",
        "CBDT circulars mandate rectification of duplicate tax processing errors.",
        "TRACES portal allows seniors to view Form 26AS details."
      ],
      "authority": "Income Tax Assessing Officer",
      "steps": [
        "Download Form 26AS to verify the double tax entries.",
        "Submit a rectification request to the bank's TDS cell.",
        "File a grievance on the Income Tax e-filing portal."
      ]
    },
    {
      "id": "updating-nps-mobile-number",
      "title": "Updating Mobile in NPS Account",
      "blurb": "Changing your registered phone number in the National Pension System to receive OTPs and alerts.",
      "rights": [
        "PFRDA Regulations allow subscribers to update personal contact data.",
        "NPS Trust guidelines mandate digital access for all senior subscribers.",
        "Right to Service includes timely updates to pension profiles.",
        "CRA (Central Recordkeeping Agency) portal provides online modification tools."
      ],
      "authority": "NPS Point of Presence (PoP)",
      "steps": [
        "Submit Form S2 to your bank or NPS office.",
        "Provide a self-attested copy of your Aadhaar and PAN.",
        "Verify the update via the Protean or KFintech portal."
      ]
    },
    {
      "id": "bank-refusing-honour-cheque",
      "title": "Bank Refusing to Honour Cheque",
      "blurb": "Taking action when a bank wrongfully rejects a cheque despite having sufficient funds.",
      "rights": [
        "Negotiable Instruments Act defines bank obligations for cheque payments.",
        "Banking Ombudsman Scheme covers wrongful dishonour of valid cheques.",
        "Consumer Protection Act treats wrongful rejection as service deficiency.",
        "RBI Fair Practices Code requires banks to explain rejections."
      ],
      "authority": "Banking Ombudsman",
      "steps": [
        "Obtain the 'Cheque Return Memo' stating the reason for rejection.",
        "Write to the bank manager requesting immediate rectification and costs.",
        "File an online complaint with the RBI CMS portal."
      ]
    },
    {
      "id": "property-mutation-after-death",
      "title": "Property Mutation After Spouse Demise",
      "blurb": "Transferring the title of joint or individual property to the surviving spouse's name.",
      "rights": [
        "State Land Revenue Codes govern the mutation of records.",
        "Hindu Succession Act / Personal Laws define legal heirship rights.",
        "Right to Service Act ensures time-bound property record updates.",
        "E-Dharti or State Bhulekh portals provide online mutation tracking."
      ],
      "authority": "Tehsildar / Municipal Corporation",
      "steps": [
        "Obtain the official death certificate and legal heir certificate.",
        "Apply for 'Dakhil-Kharij' (mutation) at the local revenue office.",
        "Submit a public notice in a newspaper if requested."
      ]
    },
    {
      "id": "senior-travel-concession-irctc",
      "title": "Senior Travel Concession on IRCTC",
      "blurb": "Accessing information and updates regarding fare concessions and lower berth quotas for seniors.",
      "rights": [
        "Railway Act allows for concessional fares for different age categories.",
        "Lower Berth Quota rules ensure safety for senior passengers.",
        "Citizen Charter of Indian Railways promises priority for elderly.",
        "IRCTC portal provides automatic allotment of lower berths for seniors."
      ],
      "authority": "Railways Grievance Cell",
      "steps": [
        "Ensure your age is correctly updated in the IRCTC profile.",
        "Select the 'Senior Citizen' option during the booking process.",
        "Carry valid age proof during travel for TTE verification."
      ]
    },
    {
      "id": "discharge-summary-denial-hospital",
      "title": "Discharge Summary Denial Resolution",
      "blurb": "Hospitals must provide a detailed discharge summary including treatment and medications upon leaving.",
      "rights": [
        "National Council for Clinical Establishments mandates discharge summaries.",
        "Section 13 of Consumer Protection Act ensures right to information.",
        "Charter of Patient Rights includes access to all medical records.",
        "Indian Medical Council Ethics prohibit withholding records for non-payment."
      ],
      "authority": "State Health Department",
      "steps": [
        "Refuse to leave the premises without a signed summary.",
        "Call the local police or health helpline if detained.",
        "File a formal complaint with the State Medical Council."
      ]
    },
    {
      "id": "society-refusing-lift-repair",
      "title": "Society Refusing Lift Repair",
      "blurb": "Compelling the Housing Society to repair elevators which are essential for senior citizen mobility.",
      "rights": [
        "State Apartment Ownership Act mandates maintenance of common areas.",
        "RERA rules require builders/societies to keep lifts functional.",
        "Model Bye-laws of Cooperatives prioritise safety for senior members.",
        "Article 21 includes right to lead life with dignity."
      ],
      "authority": "Registrar of Cooperative Societies",
      "steps": [
        "Issue a formal letter to the Society Management Committee.",
        "Gather support from other residents and record the grievance.",
        "Apply to the District Consumer Forum for essential services."
      ]
    },
    {
      "id": "unclaimed-insurance-maturity-recovery",
      "title": "Recovering Unclaimed Insurance Maturity",
      "blurb": "Retrieving funds from insurance policies that have matured but remain unpaid to the senior.",
      "rights": [
        "IRDAI Protection of Policyholders' Interests Regulations ensure timely payout.",
        "Senior Citizens' Welfare Fund receives unclaimed amounts after ten years.",
        "Insurance Act mandates companies to trace beneficiaries and pay.",
        "Bima Bharosa portal provides a centralized system for insurance complaints."
      ],
      "authority": "Insurance Ombudsman",
      "steps": [
        "Search for your policy number on the insurer's website.",
        "Submit an Unclaimed Amount Claim Form with bank details.",
        "Escalate to IRDAI if the company does not respond."
      ]
    },
    {
      "id": "pension-arrears-calculation-dispute",
      "title": "Pension Arrears Calculation Dispute",
      "blurb": "Correcting errors in the calculation of back-dated pension payments due to you.",
      "rights": [
        "CCS (Pension) Rules provide guidelines for accurate arrears calculation.",
        "Article 300A protects pension as a form of property.",
        "EPFO Manual ensures interest on delayed pension arrears payments.",
        "CPENGRAMS portal allows tracking of central pension payment grievances."
      ],
      "authority": "Principal Accountant General (A&E)",
      "steps": [
        "Request a detailed calculation sheet from the Pension office.",
        "File a written discrepancy report citing the missing months.",
        "Use the CPENGRAMS online portal for a formal escalation."
      ]
    },
    {
      "id": "recovery-money-lent-relative",
      "title": "Recovering Money Lent to Relatives",
      "blurb": "Legal ways to recover personal loans given to family members using civil law.",
      "rights": [
        "Order 37 of Civil Procedure Code allows summary suits.",
        "Indian Contract Act validates oral and written debt agreements.",
        "Section 138 of NI Act applies if cheques bounce.",
        "Senior Citizens Act provides protection against financial exploitation by kids."
      ],
      "authority": "Civil Court / Maintenance Tribunal",
      "steps": [
        "Send a legal notice demanding repayment within 15 days.",
        "Collect WhatsApp chats, bank transfers, or witness statements as proof.",
        "File a suit for recovery in the local civil court."
      ]
    },
    {
      "id": "senior-driving-licence-renewal",
      "title": "Senior Driving Licence Medical",
      "blurb": "Understanding the medical requirements and simplified process for renewing a driver's licence after 60.",
      "rights": [
        "Motor Vehicles Act Section 8 mandates medical fitness certificates.",
        "Form 1-A is the required medical certificate for senior drivers.",
        "Parivahan Sewa portal allows online booking for renewal appointments.",
        "State-specific concessions might exist for senior lane priority."
      ],
      "authority": "Regional Transport Office (RTO)",
      "steps": [
        "Get Form 1-A signed by a registered medical practitioner.",
        "Apply online on the Sarathi Parivahan website for renewal.",
        "Visit the RTO for biometric verification and document submission."
      ]
    },
    {
      "id": "hospital-denied-cashless-pmjay",
      "title": "Hospital Denied Cashless PMJAY",
      "blurb": "Action to take when a PMJAY empanelled hospital refuses free treatment to eligible seniors.",
      "rights": [
        "Ayushman Bharat (PM-JAY) guidelines mandate cashless service for seniors.",
        "Empanelled hospitals cannot charge for covered procedures and drugs.",
        "National Health Authority protects beneficiaries against refusal of service.",
        "PMJAY Grievance Portal allows for reporting hospital non-compliance."
      ],
      "authority": "State Health Agency / PMJAY Helpline",
      "steps": [
        "Show your Ayushman Card to the Hospital PMJAY Mitra.",
        "Call the 14555 helpline immediately if treatment is denied.",
        "File a complaint with the District Grievance Redressal Committee."
      ]
    },
    {
      "id": "bank-locker-survivor-access",
      "title": "Accessing Bank Locker After Joint-Holder Death",
      "blurb": "Banks must allow the surviving joint holder to access the locker if a nomination or survivorship clause exists.",
      "rights": [
        "RBI Master Circular allows access to survivors without requiring a succession certificate if nomination exists.",
        "Section 45-ZE of Banking Regulation Act protects the bank when delivering assets to nominees.",
        "Banks must complete the claim process within 15 days of receiving the death certificate and claim form.",
        "Access cannot be denied unless a court order restrains the bank from allowing operations."
      ],
      "authority": "Bank Branch Manager / Banking Ombudsman",
      "steps": [
        "Submit a formal claim letter with the death certificate and locker key to the branch manager.",
        "Provide identity proof of the survivor and witness signatures as per the bank's KYC requirements.",
        "Escalate to the Banking Ombudsman via the CMS portal if the bank delays access beyond 15 days."
      ]
    },
    {
      "id": "hawker-blocking-gate",
      "title": "Hawker Blocking Residential Gate Access",
      "blurb": "Senior citizens have a right to clear access to their homes for safety and medical emergencies.",
      "rights": [
        "Street Vendors Act 2014 prohibits vending in 'no-vending zones' or blocking residential entry points.",
        "Article 21 of the Constitution guarantees the right to life, which includes unobstructed access to one’s home.",
        "Local Municipal Acts empower authorities to remove encroachments that pose a public nuisance or safety risk.",
        "The Maintenance and Welfare of Parents and Senior Citizens Act ensures their right to live with dignity."
      ],
      "authority": "Town Vending Committee / Local Municipality",
      "steps": [
        "Submit a written complaint to the local Ward Officer or Municipal Commissioner with photos of the obstruction.",
        "Request the local police station to clear the gate citing safety concerns for senior residents.",
        "File a grievance on the State's online CM Helpline or municipal portal for permanent relocation of the hawker."
      ]
    },
    {
      "id": "society-nominee-transfer-refusal",
      "title": "Society Refusing Flat Transfer to Nominee",
      "blurb": "Housing societies must transfer membership to the registered nominee after the death of the primary owner.",
      "rights": [
        "The Supreme Court ruled that societies are bound to admit the nominee as a member upon death.",
        "Section 30 of the Maharashtra Co-operative Societies Act mandates transfer based on a valid nomination.",
        "Model Bye-laws state that a nominee holds the property in trust for the legal heirs.",
        "Societies cannot demand a succession certificate if a valid nomination was filed with them earlier."
      ],
      "authority": "Registrar of Cooperative Societies",
      "steps": [
        "Submit the nomination form and death certificate to the Society Secretary with a formal transfer request.",
        "Wait for 15 days for a response from the Society Management Committee regarding the membership update.",
        "File an appeal with the Deputy Registrar of Cooperative Societies if the application is rejected or ignored."
      ]
    },
    {
      "id": "wrong-ppo-nominee",
      "title": "Correcting Wrong Nominee on Pension Order",
      "blurb": "Correcting errors in your Pension Payment Order is necessary to ensure financial security for your survivors.",
      "rights": [
        "Central Civil Services (Pension) Rules allow for the updating of family details and nominations at any time.",
        "The Pensioner's Portal provides mechanisms for correcting clerical errors in the Pension Payment Order (PPO).",
        "Pension disbursing banks are mandated to assist seniors in resolving PPO discrepancies as per RBI guidelines.",
        "Article 300A protects your right to property, including the right to designate your legal pension beneficiaries."
      ],
      "authority": "Pension Disbursing Authority / CPPC",
      "steps": [
        "Submit a letter to the Head of Office where you retired, requesting a nomination correction.",
        "Attach a copy of the original PPO and a fresh nomination form (Form 1) with correct details.",
        "Follow up with the Central Pension Accounting Office (CPAO) if the revised PPO is not issued."
      ]
    },
    {
      "id": "widow-pension-reactivation",
      "title": "Reactivating Stopped Widow Pension",
      "blurb": "Pensions often stop due to missing life certificates or bank errors and can be restored with proof.",
      "rights": [
        "The NSAP guidelines ensure that monthly pensions for widows continue until remarriage or death.",
        "Life certificates can now be submitted digitally via Jeevan Pramaan from home using biometric devices.",
        "Government circulars mandate that arrears must be paid for the period the pension was wrongly stopped.",
        "Right to Services Act in many states ensures a time-bound resolution for social security benefit issues."
      ],
      "authority": "District Social Welfare Officer",
      "steps": [
        "Visit the bank or pension office to verify if a Life Certificate (Jeevan Pramaan) is pending.",
        "Submit a physical life certificate or Aadhaar-based digital verification to the pension disbursing office.",
        "Apply for the release of accumulated arrears through a written representation to the Social Welfare Department."
      ]
    },
    {
      "id": "cremation-denial-rights",
      "title": "Denial of Cremation or Burial Rights",
      "blurb": "Every individual has the right to a decent burial or cremation according to their religious beliefs.",
      "rights": [
        "Article 21 of the Constitution extends the right to dignity even after death for all citizens.",
        "The Supreme Court held that the right to a decent burial is a fundamental right.",
        "Local municipal laws mandate that public crematoriums cannot deny services based on caste or social status.",
        "The Indian Penal Code Section 297 punishes anyone committing trespass on burial sites or insulting the dead."
      ],
      "authority": "Local Police / Municipal Commissioner",
      "steps": [
        "Contact the local police station immediately to report the denial of access to the burial ground.",
        "Notify the Municipal Health Officer or Ward Councillor to seek urgent intervention for the last rites.",
        "File a formal complaint for discrimination if the denial was based on community or status."
      ]
    },
    {
      "id": "disability-pension-npds",
      "title": "Applying for Disability Pension (NPDS)",
      "blurb": "Seniors with disabilities can claim financial aid under the National Social Assistance Programme.",
      "rights": [
        "Indira Gandhi National Disability Pension Scheme covers persons aged 18-79 with over 80% disability.",
        "The Rights of Persons with Disabilities Act, 2016, ensures social security and health benefits for seniors.",
        "Beneficiaries are entitled to a monthly cash transfer directly into their linked bank or post office accounts.",
        "State-specific schemes often supplement the Central pension amount for low-income senior citizens with disabilities."
      ],
      "authority": "Social Welfare Department / BDO Office",
      "steps": [
        "Obtain a Disability Certificate (at least 80%) from a recognized Government Medical Board or civil hospital.",
        "Submit the pension application form at the Block Development Office or Municipal office with income proof.",
        "Check the status of the application on the NSAP portal using your Aadhaar or mobile number."
      ]
    },
    {
      "id": "wrong-fd-penalty",
      "title": "Contesting Wrongful Bank FD Penalty",
      "blurb": "Banks cannot charge premature withdrawal penalties if the FD was renewed or closed under specific conditions.",
      "rights": [
        "RBI Master Direction states no penalty is applicable if the FD is closed for reinvestment in another scheme.",
        "Banks must clearly disclose penalty terms at the time of opening the Fixed Deposit account.",
        "Senior citizen schemes often have different penalty waivers depending on the bank's board-approved policy.",
        "The Consumer Protection Act protects seniors against 'unfair trade practices' like hidden bank charges."
      ],
      "authority": "Bank Manager / Banking Ombudsman",
      "steps": [
        "Request a detailed breakup of the penalty and the specific rule used from the bank branch.",
        "Submit a written protest letter to the Nodal Officer of the bank if the charge is incorrect.",
        "File a complaint on the RBI CMS portal if the bank doesn't refund the wrong penalty within 30 days."
      ]
    },
    {
      "id": "fake-bank-telecaller-fraud",
      "title": "Reporting Fake Bank Officer Calls",
      "blurb": "Seniors are often targets of phishing; reporting these calls protects your account and others.",
      "rights": [
        "The Information Technology Act covers identity theft and cheating by personation via communication devices.",
        "RBI guidelines state that banks never ask for OTP, CVV, or passwords over phone calls.",
        "Victims of cyber fraud have a 'Zero Liability' right if they report the fraud immediately.",
        "The 'Chakshu' facility on Sanchar Saathi portal allows citizens to report suspected fraudulent communication."
      ],
      "authority": "Cyber Cell / Sanchar Saathi Portal",
      "steps": [
        "Block the caller immediately and do not share any personal info, OTP, or banking details.",
        "Report the mobile number on the Sanchar Saathi (Chakshu) portal to help disconnect the fraudster.",
        "Call the National Cyber Crime Helpline at 1930 if you have lost any money to the caller."
      ]
    },
    {
      "id": "society-maintenance-hike-no-agm",
      "title": "Unfair Society Maintenance Hike",
      "blurb": "Housing societies cannot increase maintenance charges without a majority vote in a General Body Meeting.",
      "rights": [
        "Cooperative Society Acts require any change in charges to be approved by the Annual General Body.",
        "Model Bye-laws state that maintenance must be divided based on flat area or equally as per rules.",
        "Seniors have the right to inspect society records and audit reports under the Right to Information.",
        "Members have the right to challenge arbitrary decisions by the Managing Committee that bypass official procedures."
      ],
      "authority": "Registrar of Cooperative Societies",
      "steps": [
        "Write a letter to the Society Secretary asking for the minutes of the AGM where the hike was approved.",
        "Organize a signature campaign with other residents if the hike was implemented without an official meeting.",
        "File a dispute with the Deputy Registrar if the committee refuses to roll back the illegal hike."
      ]
    },
    {
      "id": "apartment-parking-misallocation",
      "title": "Resolving Misallocated Apartment Parking",
      "blurb": "Seniors should have easy access to their designated parking spot as recorded in their sale deed.",
      "rights": [
        "RERA mandates that parking slots must be clearly marked and assigned as per the allotment letter.",
        "The Supreme Court has ruled that open parking spaces cannot be sold separately by developers.",
        "Under State Apartment Acts, common areas and parking are governed by the residents' association bylaws.",
        "Senior citizens' ease of movement is a priority in residential planning and accessibility standards."
      ],
      "authority": "RERA / Society Management Committee",
      "steps": [
        "Check your original sale deed or allotment letter to confirm the specific parking slot number assigned.",
        "Submit a written complaint to the Society Office regarding the encroachment or misallocation of your spot.",
        "Initiate a complaint with RERA if the developer has failed to provide the parking promised in the agreement."
      ]
    },
    {
      "id": "forced-senior-eviction",
      "title": "Preventing Forced Eviction by Landlord",
      "blurb": "Landlords cannot arbitrarily evict senior citizens without following the legal due process of law.",
      "rights": [
        "State Rent Control Acts protect tenants from eviction except on specific grounds like non-payment of rent.",
        "Landlords must provide a formal legal notice and a reasonable time period before seeking eviction.",
        "The Maintenance and Welfare of Parents and Senior Citizens Act prevents even family members from illegal eviction.",
        "For seniors, courts often take a sympathetic view to prevent homelessness and ensure basic living security."
      ],
      "authority": "Rent Controller / Local Police",
      "steps": [
        "Respond to any informal threats with a written communication stating you will only vacate via legal process.",
        "File a police complaint if the landlord uses physical force, cuts utilities, or locks you out.",
        "Seek an injunction from the local Civil Court or Rent Controller to stay the illegal eviction process."
      ]
    },
    {
      "id": "eps-95-pension-recalculation",
      "title": "Recalculating Old EPS-95 Pension",
      "blurb": "Eligible pensioners can apply for higher pensions based on actual salaries as per Supreme Court rulings.",
      "rights": [
        "The 2022 Supreme Court judgment allows eligible employees to opt for higher pension contributions retrospectively.",
        "EPS-95 rules entitle members to a pension based on their service years and average salary.",
        "EPFO is mandated to provide an online portal for the joint option of higher pension benefits.",
        "Pensioners have the right to a transparent calculation of their pensionable service and salary history."
      ],
      "authority": "EPFO / Regional Provident Fund Commissioner",
      "steps": [
        "Check eligibility for higher pension on the EPFO portal based on your retirement date and contribution history.",
        "Submit a joint option form with your former employer through the EPFO's unified member portal.",
        "Track the application status and file a grievance on EPFiGMS if the recalculation is delayed."
      ]
    },
    {
      "id": "postal-savings-interest-delay",
      "title": "Addressing Postal Savings Interest Delay",
      "blurb": "Post offices must credit interest on Senior Citizen Savings Schemes (SCSS) on the scheduled dates.",
      "rights": [
        "Post Office Savings Bank Manual mandates timely credit of interest for all small savings schemes.",
        "The SCSS Rules 2004 specify quarterly interest payments for senior citizens on fixed dates.",
        "Citizens are entitled to a 'Citizen's Charter' guarantee providing timelines for grievance redressal in postal services.",
        "The Right to Information Act can be used to ask for reasons behind systemic delays in credits."
      ],
      "authority": "Postmaster / Department of Posts",
      "steps": [
        "Visit the Post Office with your passbook to check if the interest has been processed but not printed.",
        "Submit a written complaint to the Senior Postmaster describing the duration of the interest credit delay.",
        "Escalate the matter to the Postmaster General or use the online India Post grievance portal."
      ]
    },
    {
      "id": "stolen-jewellery-family-recovery",
      "title": "Recovering Stolen Jewellery from Family",
      "blurb": "Theft, even within the family, is a crime, and seniors can seek legal help to recover assets.",
      "rights": [
        "The Maintenance and Welfare of Parents and Senior Citizens Act allows for the recovery of gifted property.",
        "Section 380 of the IPC deals with theft in a dwelling house, applicable regardless of the relationship.",
        "Seniors have the right to reside in their own homes without fear of being robbed of their assets.",
        "The Senior Citizen Act Tribunal can order family members to return properties taken through fraud or coercion."
      ],
      "authority": "Maintenance Tribunal / Local Police",
      "steps": [
        "Demand the return of the jewellery in writing, ideally through a lawyer's notice to create a record.",
        "File a complaint under the Senior Citizens Act at the Sub-Divisional Magistrate (SDM) office for asset recovery.",
        "File a formal FIR at the local police station if the family member refuses to return the items."
      ]
    },
    {
      "id": "family-denying-medical-decisions",
      "title": "Protecting Rights to Medical Decisions",
      "blurb": "Senior citizens have the legal right to make their own choices regarding their medical treatment.",
      "rights": [
        "The Mental Healthcare Act 2017 allows individuals to make 'Advance Directives' for their future medical care.",
        "Consent for any medical procedure must be taken from the patient if they are conscious and capable.",
        "Article 21 protects the right to autonomy and self-determination regarding one's own body and health.",
        "The Supreme Court recognizes the Right to Die with Dignity, including refusing life-prolonging treatments."
      ],
      "authority": "Hospital Administrator / Medical Council",
      "steps": [
        "Inform the treating doctor and hospital management in writing that you alone authorize your medical decisions.",
        "Prepare a legally valid 'Living Will' or Advance Medical Directive and notify your primary healthcare provider.",
        "Appoint a trusted person as your 'Healthcare Power of Attorney' if you fear future incapacity."
      ]
    },
    {
      "id": "pan-aadhaar-link-penalty-waiver",
      "title": "PAN-Aadhaar Linking Penalty Waiver Claim",
      "blurb": "Very senior citizens (80+) are exempt from mandatory PAN-Aadhaar linking and related penalties.",
      "rights": [
        "Income Tax Department Notification 37/2017 exempts those aged 80 and above from mandatory Aadhaar linking.",
        "Non-residents and citizens in certain states (Assam, Meghalaya, J&K) may also be exempt from these rules.",
        "Seniors wrongly charged a penalty of ₹1000 for non-linking are entitled to a refund or waiver.",
        "Taxpayers have the right to a fair hearing under the Taxpayer's Charter regarding wrongful penalty levies."
      ],
      "authority": "Income Tax Officer / AO",
      "steps": [
        "Check your age in the PAN database to confirm you are above 80 years old.",
        "Submit a grievance on the Income Tax e-filing portal requesting a waiver citing the exemption notification.",
        "Write to your Jurisdictional Assessing Officer with age proof to stop the PAN from becoming inoperative."
      ]
    },
    {
      "id": "pension-bank-ppo-printout",
      "title": "Obtaining PPO Printout from Bank",
      "blurb": "Banks are required to provide a copy of the Pension Payment Order (PPO) to the pensioner.",
      "rights": [
        "RBI guidelines mandate that banks must provide a copy of the PPO to the pensioner upon request.",
        "The PPO is an essential document for availing of various senior citizen benefits and hospital empanelment.",
        "Pension disbursing banks must maintain a 'Pensioner’s Half' of the PPO for the client's easy access.",
        "The Charter of Rights for Pensioners ensures that banks assist them in all documentation without harassment."
      ],
      "authority": "Bank Branch Manager / CPPC",
      "steps": [
        "Submit a written application to the Bank Manager requesting the 'Pensioner’s Half' of your PPO.",
        "Provide your pension account number and identity proof to verify your request at the branch.",
        "Register a complaint on the bank’s internal grievance portal if the branch claims they don't have it."
      ]
    },
    {
      "id": "society-blocking-flat-sale",
      "title": "Society Blocking Sale of Senior's Flat",
      "blurb": "Housing societies cannot legally stop a member from selling their property to a person of their choice.",
      "rights": [
        "Cooperative Society laws prohibit the refusal of 'No Objection Certificates' (NOC) for flat sales without valid reasons.",
        "The Supreme Court has ruled that societies cannot restrict the sale of a flat based on a buyer's community.",
        "Model Bye-laws state that a transfer of shares must be processed if all dues are cleared.",
        "The Right to Property under Article 300A ensures owners can dispose of their assets freely."
      ],
      "authority": "Registrar of Cooperative Societies",
      "steps": [
        "Clear all pending maintenance dues and submit a formal request for an NOC to the society office.",
        "If the society doesn't respond in 30 days, it is deemed 'deemed permission' under many state laws.",
        "File a complaint with the Deputy Registrar of Societies to force the issuance of the transfer certificate."
      ]
    },
    {
      "id": "unsafe-staircase-old-building",
      "title": "Repairing Unsafe Staircase in Building",
      "blurb": "Maintenance of safe common areas is the legal responsibility of the building management or landlord.",
      "rights": [
        "Municipal Corporation Acts mandate that owners keep buildings in a safe condition to prevent accidents.",
        "Flat owners in a society are entitled to safe common facilities as part of their maintenance fees.",
        "The Real Estate (Regulation and Development) Act ensures that structural defects are fixed by the developer if recently built.",
        "Senior citizens have a right to 'age-friendly' infrastructure under national policies for senior welfare."
      ],
      "authority": "Municipal Corporation / Society Committee",
      "steps": [
        "Send a written notice to the Society Chairman regarding the specific structural risk and need for repairs.",
        "If ignored, invite a local Municipal structural engineer to inspect and issue a notice to the society.",
        "File a complaint with the Consumer Court for 'deficiency of service' if common area maintenance is neglected."
      ]
    },
    {
      "id": "frozen-joint-account-death-error",
      "title": "Unfreezing Joint Account After Wrongful Update",
      "blurb": "Banks cannot freeze a 'joint or survivor' account if only one primary holder has passed away.",
      "rights": [
        "RBI Master Circular clarifies that surviving holders can continue to operate accounts with survivorship clauses.",
        "Banks are permitted to delete the deceased's name and allow the survivor to operate the same account.",
        "Unlocking accounts is a priority service for seniors to ensure they have access to funds for living.",
        "A death notification should only stop payments from the deceased’s individual accounts, not joint operative ones."
      ],
      "authority": "Bank Manager / Nodal Officer",
      "steps": [
        "Provide the death certificate and a request letter to the branch to remove the deceased person's name.",
        "Submit fresh KYC documents for the surviving holder to ensure the account remains active and compliant.",
        "Escalate to the bank's Nodal Officer if the branch refuses to allow withdrawals from the joint account."
      ]
    },
    {
      "id": "credit-card-auto-renewal-stop",
      "title": "Stopping Unwanted Credit Card Renewal",
      "blurb": "Banks must get explicit consent before renewing or upgrading credit cards for senior citizens.",
      "rights": [
        "RBI Master Direction on Credit Cards prohibits the auto-renewal of cards without the customer's clear consent.",
        "Charges for cards issued or renewed without consent must be reversed by the bank immediately.",
        "Seniors have the 'Right to Be Informed' about any recurring charges or fees attached to banking products.",
        "Unsolicited credit cards or upgrades constitute a violation of consumer rights and banking fair practice codes."
      ],
      "authority": "Bank Customer Care / Banking Ombudsman",
      "steps": [
        "Send a written instruction via email or registered post to the bank to cancel the card immediately.",
        "Monitor your statement for renewal fees and raise a formal dispute for any unauthorized charges.",
        "File a complaint on the RBI CMS portal if the bank continues to charge for the unwanted card."
      ]
    },
    {
      "id": "senior-mou-old-age-home",
      "title": "Standardizing MoU with Old-Age Home",
      "blurb": "A formal agreement ensures that the old-age home provides promised medical care and facilities.",
      "rights": [
        "The Maintenance and Welfare of Parents and Senior Citizens Act sets standards for old-age home facilities.",
        "Model Rules mandate that every home must have a signed agreement detailing services and refund policies.",
        "Seniors have the right to a safe, hygienic environment and access to grievance redressal within the home.",
        "The Consumer Protection Act applies to services provided by private old-age homes for a fee."
      ],
      "authority": "District Social Welfare Officer",
      "steps": [
        "Review the Memorandum of Understanding (MoU) to ensure it includes medical emergency protocols and fee breakups.",
        "Keep a signed and witnessed copy of the agreement before paying any upfront security deposit or donation.",
        "Report any violation of the MoU terms to the District Collector or the Social Welfare Department."
      ]
    },
    {
      "id": "doctor-refusing-house-call",
      "title": "Addressing Doctor Refusing House Call",
      "blurb": "While not mandatory, ethical guidelines encourage doctors to assist bedridden seniors through home visits.",
      "rights": [
        "The Indian Medical Council (Professional Conduct) Regulations state that doctors should respond to emergencies when possible.",
        "Government health schemes like CGHS provide for home visits by doctors for severely incapacitated senior citizens.",
        "Tele-medicine guidelines now allow doctors to provide consultations over video if physical visits are not possible.",
        "The Right to Health includes the right of elderly patients to receive reasonable medical care and accessibility."
      ],
      "authority": "Medical Council / District Health Officer",
      "steps": [
        "Request a 'Tele-consultation' if the doctor is unable to visit the home physically due to schedule constraints.",
        "Contact the local Government Hospital or District Health Officer for a 'Home Care' visit if eligible.",
        "Register on the e-Sanjeevani portal for a free government video consultation from your home."
      ]
    },
    {
      "id": "caregiver-theft-fir",
      "title": "Filing FIR for Caregiver Theft",
      "blurb": "Seniors must report theft by domestic staff quickly to increase the chances of recovery.",
      "rights": [
        "Section 381 of the IPC specifically deals with theft by a clerk or servant, carrying stricter penalties.",
        "The police are mandated to register a Zero FIR if the crime is reported, regardless of jurisdiction.",
        "Seniors can use the 'Senior Citizen Cell' of the local police for assistance in filing complaints.",
        "Police Verification of domestic help is a recommended safety procedure backed by various state police advisories."
      ],
      "authority": "Local Police Station / ACP",
      "steps": [
        "Go to the nearest police station immediately with a list and photos of the stolen items.",
        "Provide the caregiver’s ID proof, photograph, and contact details to the Investigating Officer for the FIR.",
        "Request a signed copy of the FIR and follow up with the Senior Citizen Helpline (14567)."
      ]
    },
    {
      "id": "unpaid-rent-recovery",
      "title": "Recovery of unpaid rent from tenant",
      "blurb": "Your tenant has stopped paying rent and refuses to vacate the premises despite multiple reminders and requests.",
      "rights": [
        "Right to recover arrears under the Rent Control Act of your specific state.",
        "Right to evict for non-payment under Section 106 of Transfer of Property Act.",
        "Fast-track eviction for seniors under the Maintenance and Welfare of Parents Act.",
        "Right to claim interest on delayed payments as per the Rent Agreement."
      ],
      "authority": "Rent Controller or Civil Court",
      "steps": [
        "Send a formal legal notice to the tenant demanding payment within fifteen days.",
        "File an eviction petition before the Rent Controller if the notice is ignored.",
        "Submit the registered lease deed and bank statements as evidence of non-payment."
      ]
    },
    {
      "id": "fd-interest-misquoted",
      "title": "Bank misquoted FD interest rate",
      "blurb": "The bank provided a lower interest rate on your Fixed Deposit than what was initially promised or advertised.",
      "rights": [
        "Right to receive promised rates under RBI Master Direction on Interest Rates.",
        "Protection against unfair trade practices under the Consumer Protection Act 2019.",
        "Right to the higher 'Senior Citizen' rate under standard bank policy guidelines.",
        "Right to grievance redressal via the Integrated Ombudsman Scheme, 2021."
      ],
      "authority": "Banking Ombudsman (RBI)",
      "steps": [
        "Submit a written complaint to the Branch Manager and get a receipt.",
        "Wait 30 days for a response or a resolution from the bank.",
        "Escalate the matter to the RBI CMS portal if the bank's response is unsatisfactory."
      ]
    },
    {
      "id": "old-age-home-privacy",
      "title": "Privacy violation by old-age home",
      "blurb": "The management of your senior living facility is invading your personal space or sharing private information without consent.",
      "rights": [
        "Fundamental Right to Privacy under Article 21 of the Indian Constitution.",
        "Right to dignity and privacy under the Senior Citizens Welfare Rules.",
        "Protection of personal health data under the Digital Personal Data Protection Act.",
        "Right to peaceful residence under the Maintenance and Welfare of Parents Act."
      ],
      "authority": "District Social Welfare Officer",
      "steps": [
        "Issue a written warning to the management citing specific instances of intrusion.",
        "File a formal complaint with the District Magistrate or Social Welfare Department.",
        "Apply for an injunction if the harassment or privacy breach continues unabated."
      ]
    },
    {
      "id": "refusal-of-surgery-consent",
      "title": "Hospital refusing surgery without family",
      "blurb": "The hospital is denying you necessary surgery because a family member is not present to sign the forms.",
      "rights": [
        "Right to self-determination and medical autonomy under Supreme Court 'Common Cause' verdict.",
        "Right to healthcare under Article 21 of the Constitution of India.",
        "Right to give informed consent as a legally competent adult regardless of age.",
        "Patient rights as defined by the National Human Rights Commission charter."
      ],
      "authority": "Medical Superintendent / State Medical Council",
      "steps": [
        "Show your valid ID and sign the 'Informed Consent' form yourself.",
        "Request the Duty Officer to record your self-consent in the medical file.",
        "Escalate to the District Health Officer if the hospital remains uncooperative."
      ]
    },
    {
      "id": "co-op-society-election",
      "title": "Senior co-op society election dispute",
      "blurb": "Irregularities or unfair practices are occurring in the management elections of your cooperative housing society.",
      "rights": [
        "Right to fair elections under the State Cooperative Societies Act.",
        "Right to contest and vote under the Model Bye-Laws for societies.",
        "Right to appeal against election results to the Registrar of Cooperatives.",
        "Right to access the voter list and election notification timeline."
      ],
      "authority": "Registrar of Cooperative Societies",
      "steps": [
        "File a written protest with the Returning Officer during the election process.",
        "Submit a complaint to the Deputy Registrar detailing the specific electoral malpractice.",
        "File a dispute case before the Cooperative Court if the Registrar fails to act."
      ]
    },
    {
      "id": "telecom-auto-renew-scam",
      "title": "Telecom auto-renewing senior pack",
      "blurb": "Your service provider is automatically charging you for expensive packs or services you never consented to.",
      "rights": [
        "Right to explicit consent for Value Added Services under TRAI regulations.",
        "Protection against hidden charges under the Consumer Protection Act, 2019.",
        "Right to deactivate any service via the '155223' toll-free helpline.",
        "Right to refund for unauthorized deductions under TRAI Quality of Service norms."
      ],
      "authority": "Telecom Regulatory Authority (TRAI)",
      "steps": [
        "Call the customer care executive and demand an immediate deactivation and refund.",
        "Register a formal grievance on the telecom company's appellate authority portal.",
        "File a complaint on the National Consumer Helpline if the refund is denied."
      ]
    },
    {
      "id": "loss-of-pension-book",
      "title": "Loss of pension book",
      "blurb": "You have lost your Pension Payment Order (PPO) or pension book and need a replacement.",
      "rights": [
        "Right to a duplicate PPO under Central Civil Services (Pension) Rules.",
        "Right to uninterrupted pension payments even if the physical book is lost.",
        "Entitlement to digital PPO via the DigiLocker or Bhavishya portal.",
        "Right to assistance from the Pension Disbursing Agency (PDA) or bank."
      ],
      "authority": "Pension Disbursing Bank / CPPC",
      "steps": [
        "File a Lost Article Report or FIR at the local police station.",
        "Submit a written application for a duplicate PPO to your pension bank.",
        "Provide an indemnity bond if required by the bank to process the request."
      ]
    },
    {
      "id": "senior-cyber-fraud",
      "title": "Cyber fraud on bank account",
      "blurb": "Unauthorized digital transactions have taken place, leading to a financial loss from your bank account.",
      "rights": [
        "Zero liability for seniors if reported within 3 days as per RBI guidelines.",
        "Right to assistance under the National Cyber Crime Reporting Portal framework.",
        "Protection against phishing and identity theft under the Information Technology Act.",
        "Right to immediate account blocking and forensic investigation by the bank."
      ],
      "authority": "Cyber Crime Police / National Cyber Crime Portal",
      "steps": [
        "Call 1930 immediately to report the fraud and freeze the money trail.",
        "Inform your bank branch in writing to block all cards and digital access.",
        "File a formal complaint on the 'cybercrime.gov.in' portal with transaction details."
      ]
    },
    {
      "id": "chit-fund-recovery",
      "title": "Recovery from chit fund scheme",
      "blurb": "A chit fund company is refusing to pay your matured amount or has vanished with your savings.",
      "rights": [
        "Right to repayment under the Prize Chits and Money Circulation Schemes Act.",
        "Legal protection under the Banning of Unregulated Deposit Schemes (BUDS) Act.",
        "Right to claim assets through the state-appointed Competent Authority.",
        "Right to file a criminal case for cheating under the BNS code."
      ],
      "authority": "Economic Offences Wing (EOW)",
      "steps": [
        "Collect all payment receipts, subscription forms, and the original chit agreement.",
        "File a group or individual complaint at the local police station (EOW).",
        "Register your claim with the NCLT if the company is in liquidation."
      ]
    },
    {
      "id": "poa-revocation",
      "title": "Power-of-Attorney revocation",
      "blurb": "You wish to cancel a Power of Attorney you previously granted to someone you no longer trust.",
      "rights": [
        "Right to revoke authority under Section 201 of the Indian Contract Act.",
        "Right to issue a 'Deed of Revocation' for any registered Power of Attorney.",
        "Right to regain full control over property and financial decisions.",
        "Legal protection against any actions taken by the agent after revocation notice."
      ],
      "authority": "Sub-Registrar Office",
      "steps": [
        "Execute a formal 'Deed of Revocation' on a stamped paper.",
        "Register the revocation deed at the same Sub-Registrar office where it began.",
        "Publish a notice in a local newspaper and inform your bank immediately."
      ]
    },
    {
      "id": "wrong-succession-certificate",
      "title": "Wrong succession certificate copy",
      "blurb": "The succession certificate issued contains errors in names, shares, or property details of deceased relatives.",
      "rights": [
        "Right to seek correction under Section 152 of the Civil Procedure Code.",
        "Right to apply for an amendment under the Indian Succession Act, 1925.",
        "Right to fair distribution of assets according to personal inheritance laws.",
        "Right to challenge a fraudulent certificate in a court of law."
      ],
      "authority": "Civil Court",
      "steps": [
        "File a 'Miscellaneous Application' for correction in the court that issued it.",
        "Attach an affidavit explaining the factual errors along with supporting ID documents.",
        "Obtain the certified amended copy after the court verifies the corrections."
      ]
    },
    {
      "id": "auditor-refusing-accounts",
      "title": "Society auditor refusing accounts",
      "blurb": "The society's auditor is not providing the financial audit reports or is blocking access to accounts.",
      "rights": [
        "Right of members to inspect books under the Co-operative Societies Act.",
        "Auditor’s duty to present accounts annually under the Model Bye-Laws.",
        "Right to file a complaint against auditor negligence with the ICAI.",
        "Right to demand a special audit through the Registrar's office."
      ],
      "authority": "Registrar of Co-operative Societies",
      "steps": [
        "Submit a formal requisition letter to the Society Secretary and the Auditor.",
        "File an application under the RTI Act if the society receives government aid.",
        "Approach the District Deputy Registrar to appoint an administrative auditor."
      ]
    },
    {
      "id": "vrs-pension-refusal",
      "title": "Refusal of pension after VRS",
      "blurb": "Your employer is denying or delaying your pension benefits after you took Voluntary Retirement (VRS).",
      "rights": [
        "Right to pension as 'deferred wages' under Article 300A of the Constitution.",
        "Entitlement to terminal benefits as per the specific VRS Scheme terms.",
        "Protection against arbitrary withholding of funds under the Payment of Gratuity Act.",
        "Right to interest on delayed pension payments as per Supreme Court rulings."
      ],
      "authority": "Labour Commissioner / Industrial Tribunal",
      "steps": [
        "Send a formal letter to the HR department requesting the pension breakdown.",
        "File a grievance with the Regional Labour Commissioner if the response fails.",
        "Initiate a legal suit in the High Court for the release of dues."
      ]
    },
    {
      "id": "bank-loan-discrimination",
      "title": "Discriminatory bank loan denial",
      "blurb": "A bank has rejected your loan application solely based on your age, despite your repayment capacity.",
      "rights": [
        "Right to non-discrimination under RBI’s Fair Practices Code for Lenders.",
        "Right to a written explanation for loan rejection under RBI guidelines.",
        "Right to use pensions or rental income as valid criteria for eligibility.",
        "Protection against age-based bias under the Consumer Protection Act."
      ],
      "authority": "Banking Ombudsman",
      "steps": [
        "Request a written 'rejection letter' stating the specific reasons for denial.",
        "Submit a representation to the Zonal Manager proving your collateral and income.",
        "Lodge a complaint via the RBI CMS portal for discriminatory practices."
      ]
    },
    {
      "id": "grandchildren-visit-ban",
      "title": "Society banning visits by grandchildren",
      "blurb": "The Housing Society is unfairly restricting your grandchildren from visiting or using the common facilities.",
      "rights": [
        "Right to enjoy property without harassment under the Indian Easements Act.",
        "Right to live with family under the Maintenance and Welfare of Parents Act.",
        "Prohibition of discriminatory bye-laws under the State Co-operative Societies Act.",
        "Right to use common areas as a legitimate member/resident of the society."
      ],
      "authority": "Registrar of Housing Societies",
      "steps": [
        "Write to the Managing Committee stating the rule violates your fundamental rights.",
        "Attend the General Body Meeting to officially challenge the discriminatory rule.",
        "File a complaint with the Cooperative Court to quash the illegal bye-law."
      ]
    },
    {
      "id": "unsafe-society-lift",
      "title": "Unsafe lift in housing complex",
      "blurb": "The elevator in your building is poorly maintained, posing a serious safety risk to senior residents.",
      "rights": [
        "Right to safe infrastructure under the State Lifts and Escalators Act.",
        "Duty of the Society to maintain common areas under Model Bye-Laws.",
        "Right to life and safety as guaranteed by Article 21 of the Constitution.",
        "Consumer right to service quality under the Consumer Protection Act, 2019."
      ],
      "authority": "Lift Inspector / Electrical Inspectorate",
      "steps": [
        "Email the Society Committee demanding urgent maintenance and an inspection report.",
        "Submit a formal complaint to the local Lift Inspectorate department.",
        "File a consumer case for 'deficiency of service' if the risk persists."
      ]
    },
    {
      "id": "building-collapse-safety",
      "title": "Building collapse safety complaint",
      "blurb": "The structural integrity of your building is compromised, and the management is ignoring the danger.",
      "rights": [
        "Right to a safe living environment under Municipal Corporation Acts.",
        "Right to demand a structural audit for buildings over 30 years old.",
        "Protection against negligence under the Real Estate (Regulation and Development) Act.",
        "Right to emergency evacuation and transit shelter if declared 'C1' category."
      ],
      "authority": "Municipal Commissioner / Ward Officer",
      "steps": [
        "Hire a licensed structural auditor to conduct an independent safety assessment.",
        "Submit the audit report to the Municipal Corporation and the Police Station.",
        "Apply for a 'Mandatory Injunction' in court to compel urgent structural repairs."
      ]
    },
    {
      "id": "insurance-claim-rejection",
      "title": "Recovery of medical insurance claim",
      "blurb": "The insurance company has rejected your valid medical claim based on technicalities or pre-existing diseases.",
      "rights": [
        "Right to claim settlement under IRDAI (Protection of Policyholders’ Interests) Regulations.",
        "Right to fair assessment of 'pre-existing diseases' after the moratorium period.",
        "Right to a clear, written explanation for any claim repudiation.",
        "Right to approach the Insurance Ombudsman for claims up to 30 Lakhs."
      ],
      "authority": "Insurance Ombudsman",
      "steps": [
        "Request the 'Repudiation Letter' and the specific clause used for rejection.",
        "Appeal to the insurance company's Internal Grievance Redressal Officer (GRO).",
        "File a complaint on the Bima Bharosa portal if the appeal is rejected."
      ]
    },
    {
      "id": "cancel-joint-locker-access",
      "title": "Cancelling joint-locker access",
      "blurb": "You want to prevent an estranged son from accessing a joint locker you primarily own.",
      "rights": [
        "Right to modify locker mandates under RBI’s Revised Locker Guidelines, 2021.",
        "Right to operate or freeze accounts as a primary holder.",
        "Protection of assets under the Maintenance and Welfare of Parents Act.",
        "Right to terminate a joint-mandate with a written 'stop-operation' instruction."
      ],
      "authority": "Bank Branch Manager",
      "steps": [
        "Submit a written instruction to the bank to freeze the locker immediately.",
        "Apply to change the operating mandate from 'Either or Survivor' to 'Jointly'.",
        "Request the bank to replace the lock at your own cost if necessary."
      ]
    },
    {
      "id": "senior-bus-pass-issue",
      "title": "Re-issuance of senior bus pass",
      "blurb": "You are facing difficulties in renewing or getting a duplicate of your senior citizen bus pass.",
      "rights": [
        "Right to subsidized travel under State Transport Corporation welfare schemes.",
        "Right to timely service under the State's Right to Public Services Act.",
        "Entitlement to senior concessions as per the National Policy on Older Persons.",
        "Right to use Aadhaar or Voter ID as valid proof for age."
      ],
      "authority": "State Transport Undertaking (STU)",
      "steps": [
        "Apply online or at a designated depot with your age proof and photographs.",
        "Obtain an acknowledgment receipt for your application and the prescribed fee.",
        "Contact the Depot Manager or use the RTI Act if delayed beyond fifteen days."
      ]
    },
    {
      "id": "nri-relative-funds",
      "title": "Repatriation of NRI relative funds",
      "blurb": "You need to bring home the funds or assets of an NRI family member who passed away abroad.",
      "rights": [
        "Right to inherit foreign assets under FEMA (Foreign Exchange Management Act).",
        "Right to repatriate up to USD 1 million per year under RBI rules.",
        "Right to legal assistance through the Indian Embassy's Consular services.",
        "Right to claim funds from NRE/NRO accounts as a legal nominee."
      ],
      "authority": "Reserve Bank of India (FED) / NSDL",
      "steps": [
        "Obtain an attested Death Certificate and a Succession Certificate or Probate.",
        "Submit the documents to the Indian Embassy for 'Attestation' and verification.",
        "Coordinate with the Authorized Dealer Bank in India to complete FEMA formalities."
      ]
    },
    {
      "id": "senior-digital-signature",
      "title": "Senior digital signature certificate",
      "blurb": "You need a Digital Signature Certificate (DSC) for legal or tax work but find the process difficult.",
      "rights": [
        "Right to obtain DSC under the Information Technology Act, 2000.",
        "Right to paperless KYC using Aadhaar for senior citizens.",
        "Protection of digital identity under the Controller of Certifying Authorities (CCA).",
        "Right to appoint a representative to assist with the technical application process."
      ],
      "authority": "Controller of Certifying Authorities (CCA)",
      "steps": [
        "Choose a licensed Certifying Authority (CA) like eMudhra or NSDL.",
        "Complete the video-verification process using a smartphone or at a center.",
        "Download the certificate onto a secure USB token provided by the agency."
      ]
    },
    {
      "id": "coop-bank-scam-recovery",
      "title": "Recovery from cooperative bank scam",
      "blurb": "Your savings are stuck in a cooperative bank that is under RBI restrictions due to a scam.",
      "rights": [
        "Right to deposit insurance up to Rs. 5 Lakhs under DICGC Act.",
        "Right to timely payment of insured amount within 90 days of moratorium.",
        "Priority status for senior citizens in fund disbursement during liquidation.",
        "Right to information regarding the bank’s financial health under RTI."
      ],
      "authority": "DICGC / RBI Administrator",
      "steps": [
        "Submit your claim form and KYC documents to the bank's designated administrator.",
        "Check the DICGC website for the list of depositors eligible for repayment.",
        "Join a Registered Depositors' Association to escalate the matter to the High Court."
      ]
    },
    {
      "id": "society-wheelchair-ramp",
      "title": "Society refusing wheelchair ramp",
      "blurb": "The housing society management is refusing to install a wheelchair ramp for your accessibility needs.",
      "rights": [
        "Right to a barrier-free environment under the Rights of Persons with Disabilities Act.",
        "Fundamental Right to movement under Article 19 of the Constitution.",
        "Obligation of societies to provide basic amenities under State Bye-Laws.",
        "Protection against harassment under the Maintenance and Welfare of Parents Act."
      ],
      "authority": "District Social Welfare Officer",
      "steps": [
        "Give a written request to the Society Secretary citing the Disabilities Act.",
        "Offer to pay for the ramp if the society cites lack of funds.",
        "Complain to the Court of the Chief Commissioner for Persons with Disabilities."
      ]
    },
    {
      "id": "hospital-senior-discount",
      "title": "Hospital denying senior discount",
      "blurb": "A hospital is refusing to provide the mandatory senior citizen discounts on beds or tests.",
      "rights": [
        "Right to discounted treatment in government-aided or trust-run hospitals.",
        "Entitlement to priority treatment under the National Programme for Health Care of Elderly.",
        "Right to transparent billing as per the Clinical Establishments Act.",
        "Protection against overcharging under the Consumer Protection Act."
      ],
      "authority": "District Health Officer",
      "steps": [
        "Ask for the hospital's 'Citizen's Charter' to verify their discount policy.",
        "Pay the bill under protest and ensure the 'Senior Citizen' status is noted.",
        "File a complaint with the State Health Department or the Consumer Forum."
      ]
    }
  ]
};

export type StringKey =
  | "appName" | "tagline" | "chooseLang" | "whoAreYou" | "pickProblem" | "knowRights"
  | "listen" | "stopListen" | "continue" | "back" | "tellUs" | "yourName" | "namePh"
  | "against" | "againstPh" | "describe" | "describePh" | "generate" | "generating"
  | "yourLetter" | "downloadPdf" | "copyText" | "copied" | "actionPlan" | "reset"
  | "mic" | "listening" | "step" | "of"
  // Landing + navigation
  | "heroKicker" | "heroTitle" | "heroBody" | "ctaStart" | "ctaLearn"
  | "featSolutionsTitle" | "featSolutionsBody"
  | "featLangsTitle" | "featLangsBody"
  | "featAnonTitle" | "featAnonBody"
  | "featDraftTitle" | "featDraftBody"
  | "availableIn" | "trustLine"
  // Profile cards
  | "profileYouthTitle" | "profileYouthSub"
  | "profileAdultTitle" | "profileAdultSub"
  | "profileSeniorTitle" | "profileSeniorSub"
  // Category / list
  | "browseByCategory" | "allCategories" | "searchPh" | "noResults"
  // Step 4 helpers
  | "suggestions" | "clickToAdd" | "helpful" | "notHelpful" | "thanksFeedback"
  // Senior simple mode
  | "simpleMode" | "biggerText" | "readAloud"
  // Draft option
  | "notNeededBanner" | "draftAnyway"
  // Result page
  | "formalPreview" | "submitTo" | "aiWarning" | "translating" | "availableFull";

export type Strings = Record<StringKey, string>;

export const T: Record<Lang, Partial<Strings>> = {
  "en": {
    "appName": "Nyayify",
    "tagline": "Anonymous. Free. No lawyer needed.",
    "chooseLang": "Choose your language",
    "whoAreYou": "Who are we helping today?",
    "pickProblem": "What can we help you with?",
    "knowRights": "Know Your Rights",
    "listen": "Listen to Guide",
    "stopListen": "Stop",
    "continue": "Continue",
    "back": "Back",
    "tellUs": "Tell us what happened",
    "yourName": "Your name (optional)",
    "namePh": "Your name or leave empty for anonymity",
    "against": "Who is this against?",
    "againstPh": "e.g. Landlord, Company, Authority",
    "describe": "Describe what happened",
    "describePh": "In your own words — dates, amounts, what they said…",
    "generate": "Generate Application",
    "generating": "Drafting your application…",
    "yourLetter": "Your Formal Application",
    "downloadPdf": "Download PDF",
    "copyText": "Copy Text",
    "copied": "Copied!",
    "actionPlan": "Your Action Plan",
    "reset": "Start Over",
    "mic": "Tap to speak",
    "listening": "Listening…",
    "step": "Step",
    "of": "of",
    "heroKicker": "Voice · Safety · Access",
    "heroTitle": "Your voice. Your rights. Your language.",
    "heroBody": "Nyayify is a free, anonymous legal companion for every Indian citizen — real solutions first, formal applications only when you need them.",
    "ctaStart": "Get help now",
    "ctaLearn": "How it works",
    "featSolutionsTitle": "Solutions first",
    "featSolutionsBody": "Real helplines, portals and steps before any paperwork.",
    "featLangsTitle": "22 Indian languages",
    "featLangsBody": "Speak, read and draft in the language you think in.",
    "featAnonTitle": "100% anonymous",
    "featAnonBody": "No login, no tracking. Everything stays on your device.",
    "featDraftTitle": "Court-ready drafts",
    "featDraftBody": "Tailored formal applications citing the exact Act & Section.",
    "availableIn": "Available in",
    "trustLine": "Built for the Constitution of India · सत्यमेव जयते",
    "profileYouthTitle": "Youth & Students",
    "profileYouthSub": "Ages 15 – 25 · Education, cyber safety, first job",
    "profileAdultTitle": "Working Adults",
    "profileAdultSub": "Ages 26 – 60 · Work, family, housing, consumer",
    "profileSeniorTitle": "Senior Citizens",
    "profileSeniorSub": "Ages 60+ · Simplified, larger text, spoken guidance",
    "browseByCategory": "Browse by category",
    "allCategories": "All",
    "searchPh": "Search your issue…",
    "noResults": "No matching issues. Try a different search.",
    "suggestions": "Quick suggestions — tap to add",
    "clickToAdd": "Tap to add",
    "helpful": "Helpful",
    "notHelpful": "Not helpful",
    "thanksFeedback": "Thank you — your feedback helps us improve.",
    "simpleMode": "Simple mode",
    "biggerText": "Bigger text",
    "readAloud": "Read aloud",
    "notNeededBanner": "Good news — a formal letter may not be needed. Follow the steps above.",
    "draftAnyway": "Still want a written application? Draft one anyway →",
    "formalPreview": "Formal Application Preview",
    "submitTo": "Submit to",
    "aiWarning": "⚠ AI-assisted draft based on Indian law. Review before submission. Nothing is stored on our servers.",
    "translating": "Translating…",
    "availableFull": "Available in 22 Indian languages",
  },
  "hi": {
    "appName": "Nyayify",
    "tagline": "गुमनाम। नि:शुल्क। वकील की ज़रूरत नहीं।",
    "chooseLang": "अपनी भाषा चुनें",
    "whoAreYou": "आज हम किसकी मदद कर रहे हैं?",
    "pickProblem": "हम आपकी किस प्रकार मदद कर सकते हैं?",
    "knowRights": "अपने अधिकार जानें",
    "listen": "गाइड सुनें",
    "stopListen": "रोकें",
    "continue": "आगे बढ़ें",
    "back": "पीछे",
    "tellUs": "हमें बताएं कि क्या हुआ",
    "yourName": "आपका नाम (वैकल्पिक)",
    "namePh": "आपका नाम या गुमनाम रहने के लिए खाली छोड़ें",
    "against": "यह किसके खिलाफ है?",
    "againstPh": "जैसे: मकान मालिक, कंपनी, अधिकारी",
    "describe": "जो हुआ उसका वर्णन करें",
    "describePh": "अपने शब्दों में — तारीखें, रकम, उन्होंने क्या कहा…",
    "generate": "आवेदन पत्र तैयार करें",
    "generating": "आपका आवेदन पत्र तैयार किया जा रहा है…",
    "yourLetter": "आपका औपचारिक आवेदन",
    "downloadPdf": "PDF डाउनलोड करें",
    "copyText": "टेक्स्ट कॉपी करें",
    "copied": "कॉपी हो गया!",
    "actionPlan": "आपकी कार्य योजना",
    "reset": "फिर से शुरू करें",
    "mic": "बोलने के लिए दबाएं",
    "listening": "सुन रहे हैं…",
    "step": "चरण",
    "of": "का",
    "heroKicker": "आवाज़ · सुरक्षा · पहुंच",
    "heroTitle": "आपकी आवाज़। आपके अधिकार। आपकी भाषा।",
    "heroBody": "Nyayify हर भारतीय नागरिक के लिए एक नि:शुल्क, गुमनाम कानूनी साथी है — पहले वास्तविक समाधान, औपचारिक आवेदन केवल तभी जब आपको ज़रूरत हो।",
    "ctaStart": "अभी मदद लें",
    "ctaLearn": "यह कैसे काम करता है",
    "featSolutionsTitle": "पहले समाधान",
    "featSolutionsBody": "कागजी कार्रवाई से पहले वास्तविक हेल्पलाइन, पोर्टल और ज़रूरी कदम।",
    "featLangsTitle": "22 भारतीय भाषाएं",
    "featLangsBody": "उसी भाषा में बोलें, पढ़ें और ड्राफ्ट तैयार करें जिसमें आप सोचते हैं।",
    "featAnonTitle": "100% गुमनाम",
    "featAnonBody": "कोई लॉगिन नहीं, कोई ट्रैकिंग नहीं। सब कुछ आपके डिवाइस पर रहता है।",
    "featDraftTitle": "कोर्ट-योग्य ड्राफ्ट",
    "featDraftBody": "सटीक एक्ट और धारा के साथ तैयार किए गए औपचारिक आवेदन पत्र।",
    "availableIn": "इनमें उपलब्ध है",
    "trustLine": "भारत के संविधान के लिए निर्मित · सत्यमेव जयते",
    "profileYouthTitle": "युवा और छात्र",
    "profileYouthSub": "उम्र 15 – 25 · शिक्षा, साइबर सुरक्षा, पहली नौकरी",
    "profileAdultTitle": "कामकाजी वयस्क",
    "profileAdultSub": "उम्र 26 – 60 · काम, परिवार, आवास, उपभोक्ता",
    "profileSeniorTitle": "वरिष्ठ नागरिक",
    "profileSeniorSub": "उम्र 60+ · सरल और बड़े अक्षर, बोलकर मार्गदर्शन",
    "browseByCategory": "श्रेणी के अनुसार देखें",
    "allCategories": "सभी",
    "searchPh": "अपनी समस्या खोजें…",
    "noResults": "कोई मेल नहीं मिला। कुछ और खोज कर देखें।",
    "suggestions": "त्वरित सुझाव — जोड़ने के लिए दबाएं",
    "clickToAdd": "जोड़ने के लिए दबाएं",
    "helpful": "मददगार",
    "notHelpful": "मददगार नहीं",
    "thanksFeedback": "धन्यवाद — आपकी प्रतिक्रिया हमें सुधार करने में मदद करती है।",
    "simpleMode": "सरल मोड",
    "biggerText": "बड़े अक्षर",
    "readAloud": "बोलकर सुनाएं",
    "notNeededBanner": "खुशखबरी — शायद औपचारिक पत्र की ज़रूरत नहीं है। ऊपर दिए गए चरणों का पालन करें।",
    "draftAnyway": "अभी भी लिखित आवेदन चाहिए? फिर भी एक ड्राफ्ट बनाएं →",
    "formalPreview": "औपचारिक आवेदन की झलक",
    "submitTo": "जमा करें",
    "aiWarning": "⚠ यह भारतीय कानून पर आधारित AI-सहायता से बना ड्राफ्ट है। जमा करने से पहले जांचें। हमारे सर्वर पर कुछ भी संग्रहीत नहीं होता।",
    "translating": "अनुवाद हो रहा है…",
    "availableFull": "22 भारतीय भाषाओं में उपलब्ध",
  },
  "bn": {
    "appName": "Nyayify",
    "tagline": "বেনামী। বিনামূল্যে। আইনজীবীর প্রয়োজন নেই।",
    "chooseLang": "আপনার ভাষা বেছে নিন",
    "whoAreYou": "আমরা আজ কাকে সাহায্য করছি?",
    "pickProblem": "আমরা আপনাকে কী বিষয়ে সাহায্য করতে পারি?",
    "knowRights": "আপনার অধিকারগুলি জানুন",
    "listen": "নির্দেশিকা শুনুন",
    "stopListen": "বন্ধ করুন",
    "continue": "এগিয়ে যান",
    "back": "পিছনে",
    "tellUs": "কী ঘটেছে আমাদের বলুন",
    "yourName": "আপনার নাম (ঐচ্ছিক)",
    "namePh": "আপনার নাম লিখুন অথবা বেনামী থাকতে ফাঁকা রাখুন",
    "against": "এটি কার বিরুদ্ধে?",
    "againstPh": "যেমন: বাড়িওয়ালা, কোম্পানি, কর্তৃপক্ষ",
    "describe": "কী ঘটেছে তা বর্ণনা করুন",
    "describePh": "আপনার নিজের ভাষায় লিখুন — তারিখ, পরিমাণ, তারা কী বলেছিল…",
    "generate": "আবেদনপত্র তৈরি করুন",
    "generating": "আপনার আবেদনপত্রের খসড়া তৈরি হচ্ছে…",
    "yourLetter": "আপনার আনুষ্ঠানিক আবেদনপত্র",
    "downloadPdf": "PDF ডাউনলোড করুন",
    "copyText": "লেখাটি কপি করুন",
    "copied": "কপি করা হয়েছে!",
    "actionPlan": "আপনার কর্মপরিকল্পনা",
    "reset": "নতুন করে শুরু করুন",
    "mic": "কথা বলতে ট্যাপ করুন",
    "listening": "শুনছি…",
    "step": "ধাপ",
    "of": "/",
    "heroKicker": "কণ্ঠস্বর · নিরাপত্তা · সুযোগ",
    "heroTitle": "আপনার কণ্ঠ। আপনার অধিকার। আপনার ভাষা।",
    "heroBody": "Nyayify প্রত্যেক ভারতীয় নাগরিকের জন্য এক মুক্ত, বেনামী আইনি সহায়তাকারী — আগে সমাধান, ফর্মাল অ্যাপ্লিকেশন কেবল তখনই যখন আপনার প্রয়োজন।",
    "ctaStart": "এখনই সাহায্য নিন",
    "ctaLearn": "এটি কীভাবে কাজ করে",
    "featSolutionsTitle": "আগে সমাধান",
    "featSolutionsBody": "কাগজপত্রের ঝামেলায় যাওয়ার আগে প্রকৃত হেল্পলাইন, পোর্টাল এবং পদক্ষেপগুলি জানুন।",
    "featLangsTitle": "২২টি ভারতীয় ভাষা",
    "featLangsBody": "যে ভাষায় আপনি চিন্তা করেন, সেই ভাষাতেই কথা বলুন, পড়ুন এবং খসড়া তৈরি করুন।",
    "featAnonTitle": "সম্পূর্ণ বেনামী",
    "featAnonBody": "কোনো লগ-ইন বা ট্র্যাকিং নেই। সবকিছু আপনার ডিভাইসেই থাকে।",
    "featDraftTitle": "আদালতের উপযোগী খসড়া",
    "featDraftBody": "নির্দিষ্ট আইন ও ধারা উল্লেখ করে তৈরি করা ফর্মাল অ্যাপ্লিকেশন।",
    "availableIn": "উপলব্ধ",
    "trustLine": "ভারতের সংবিধান অনুসারে নির্মিত · সত্যমেব জয়তে",
    "profileYouthTitle": "যুবক ও ছাত্রছাত্রী",
    "profileYouthSub": "১৫ – ২৫ বছর · শিক্ষা, সাইবার নিরাপত্তা, প্রথম চাকরি",
    "profileAdultTitle": "কর্মজীবী প্রাপ্তবয়স্ক",
    "profileAdultSub": "২৬ – ৬০ বছর · কাজ, পরিবার, আবাসন, উপভোক্তা",
    "profileSeniorTitle": "প্রবীণ নাগরিক",
    "profileSeniorSub": "৬০+ বছর · সরলীকৃত, বড় লেখা, মৌখিক নির্দেশিকা",
    "browseByCategory": "বিভাগ অনুযায়ী খুঁজুন",
    "allCategories": "সব",
    "searchPh": "আপনার সমস্যাটি খুঁজুন…",
    "noResults": "কোনো মিল পাওয়া যায়নি। অন্য কিছু লিখে খুঁজুন।",
    "suggestions": "দ্রুত পরামর্শ — যোগ করতে ট্যাপ করুন",
    "clickToAdd": "যোগ করতে ট্যাপ করুন",
    "helpful": "সাহায্যকারী",
    "notHelpful": "সাহায্যকর নয়",
    "thanksFeedback": "ধন্যবাদ — আপনার মতামত আমাদের উন্নত করতে সাহায্য করবে।",
    "simpleMode": "সহজ মোড",
    "biggerText": "বড় লেখা",
    "readAloud": "পড়ে শুনুন",
    "notNeededBanner": "ভালো খবর — ফর্মাল লেটারের হয়তো প্রয়োজন নেই। উপরের পদক্ষেপগুলো অনুসরণ করুন।",
    "draftAnyway": "তবুও কি লিখিত আবেদনপত্র চান? একটি খসড়া তৈরি করুন →",
    "formalPreview": "আনুষ্ঠানিক আবেদনের প্রাকদর্শন",
    "submitTo": "জমা দিন",
    "aiWarning": "⚠ ভারতীয় আইনের ভিত্তিতে AI-সহায়তায় তৈরি খসড়া। জমা দেওয়ার আগে যাচাই করুন। আমাদের সার্ভারে কিছুই সংরক্ষিত হয় না।",
    "translating": "অনুবাদ চলছে…",
    "availableFull": "২২টি ভারতীয় ভাষায় উপলব্ধ",
  },
  "te": {
    "appName": "Nyayify",
    "tagline": "అజ్ఞాతంగా. ఉచితంగా. న్యాయవాది అవసరం లేకుండానే.",
    "chooseLang": "మీ భాషను ఎంచుకోండి",
    "whoAreYou": "ఈ రోజు మేము ఎవరికి సహాయం చేయాలి?",
    "pickProblem": "మేము మీకు దేనిలో సహాయం చేయగలం?",
    "knowRights": "మీ హక్కుల గురించి తెలుసుకోండి",
    "listen": "గైడ్‌ను వినండి",
    "stopListen": "ఆపు",
    "continue": "కొనసాగించు",
    "back": "వెనుకకు",
    "tellUs": "ఏం జరిగిందో మాకు చెప్పండి",
    "yourName": "మీ పేరు (ఐచ్ఛికం)",
    "namePh": "మీ పేరు రాయండి లేదా అజ్ఞాతంగా ఉండటానికి ఖాళీగా వదిలేయండి",
    "against": "ఇది ఎవరికి వ్యతిరేకంగా?",
    "againstPh": "ఉదా. యజమాని, కంపెనీ, అధికారి",
    "describe": "ఏం జరిగిందో వివరించండి",
    "describePh": "మీ స్వంత మాటల్లో — తేదీలు, మొత్తం, వారు ఏమి చెప్పారు...",
    "generate": "దరఖాస్తును సిద్ధం చేయండి",
    "generating": "మీ దరఖాస్తును సిద్ధం చేస్తున్నాము...",
    "yourLetter": "మీ అధికారిక దరఖాస్తు",
    "downloadPdf": "PDF డౌన్‌లోడ్ చేయండి",
    "copyText": "కాపీ చేయండి",
    "copied": "కాపీ అయింది!",
    "actionPlan": "మీ కార్యాచరణ ప్రణాళిక",
    "reset": "మొదటి నుండి ప్రారంభించండి",
    "mic": "మాట్లాడటానికి నొక్కండి",
    "listening": "వింటున్నాము...",
    "step": "దశ",
    "of": "/",
    "heroKicker": "వాయిస్ · భద్రత · యాక్సెస్",
    "heroTitle": "మీ గొంతు. మీ హక్కులు. మీ భాష.",
    "heroBody": "Nyayify ప్రతి భారతీయ పౌరుడి కోసం ఒక ఉచిత, అజ్ఞాత న్యాయ సహాయకుడు — ముందుగా పరిష్కారాలు, మీకు అవసరమైనప్పుడే అధికారిక దరఖాస్తులు.",
    "ctaStart": "ఇప్పుడే సహాయం పొందుండి",
    "ctaLearn": "ఇది ఎలా పనిచేస్తుంది",
    "featSolutionsTitle": "ముందుగా పరిష్కారాలు",
    "featSolutionsBody": "కాగితం పనికి ముందే హెల్ప్‌లైన్‌లు, పోర్టల్‌లు మరియు ఇతర మార్గాల సమాచారం.",
    "featLangsTitle": "22 భారతీయ భాషలు",
    "featLangsBody": "మీరు ఆలోచించే భాషలోనే మాట్లాడండి, చదవండి మరియు దరఖాస్తు చేసుకోండి.",
    "featAnonTitle": "100% అజ్ఞాతం",
    "featAnonBody": "లాగిన్ లేదు, ట్రాకింగ్ లేదు. ప్రతిదీ మీ పరికరంలోనే ఉంటుంది.",
    "featDraftTitle": "కోర్టుకు సిద్ధంగా ఉండే డ్రాఫ్ట్‌లు",
    "featDraftBody": "ఖచ్చితమైన చట్టం & సెక్షన్లను పేర్కొంటూ రూపొందించిన అధికారిక దరఖాస్తులు.",
    "availableIn": "అందుబాటులో ఉన్న భాషలు",
    "trustLine": "భారత రాజ్యాంగం కోసం నిర్మించబడింది · सत्यमेव जयते",
    "profileYouthTitle": "యువత & విద్యార్థులు",
    "profileYouthSub": "వయస్సు 15 – 25 · విద్య, సైబర్ భద్రత, మొదటి ఉద్యోగం",
    "profileAdultTitle": "ఉద్యోగస్థులు",
    "profileAdultSub": "వయస్సు 26 – 60 · పని, కుటుంబం, ఇల్లు, వినియోగదారుల హక్కులు",
    "profileSeniorTitle": "సీనియర్ సిటిజన్లు",
    "profileSeniorSub": "వయస్సు 60+ · సరళమైన, పెద్ద అక్షరాలు, వాయిస్ గైడెన్స్",
    "browseByCategory": "కేటగిరీ ద్వారా వెతకండి",
    "allCategories": "అన్నీ",
    "searchPh": "మీ సమస్య కోసం వెతకండి...",
    "noResults": "సరిపోలే సమస్యలు ఏవీ లేవు. మరోసారి ప్రయత్నించండి.",
    "suggestions": "త్వరిత సూచనలు — జోడించడానికి నొక్కండి",
    "clickToAdd": "జోడించడానికి నొక్కండి",
    "helpful": "సహాయంగా ఉంది",
    "notHelpful": "సహాయంగా లేదు",
    "thanksFeedback": "ధన్యవాదాలు — మీ ఫీడ్‌బ్యాక్ మమ్మల్ని మెరుగుపరుస్తుంది.",
    "simpleMode": "సరళమైన మోడ్",
    "biggerText": "పెద్ద అక్షరాలు",
    "readAloud": "గట్టిగా చదవండి",
    "notNeededBanner": "శుభవార్త — అధికారిక లేఖ అవసరం లేకపోవచ్చు. పైన ఉన్న సూచనలను అనుసరించండి.",
    "draftAnyway": "ఇప్పటికీ లిఖితపూర్వక దరఖాస్తు కావాలా? ఒకదాన్ని సిద్ధం చేయండి →",
    "formalPreview": "అధికారిక దరఖాస్తు ప్రివ్యూ",
    "submitTo": "సమర్పించండి",
    "aiWarning": "⚠ భారత చట్టం ఆధారంగా AI-సహాయంతో రూపొందించిన ముసాయిదా. సమర్పించే ముందు తనిఖీ చేయండి. మా సర్వర్‌లో ఏమీ నిల్వ చేయబడదు.",
    "translating": "అనువాదం జరుగుతోంది…",
    "availableFull": "22 భారతీయ భాషలలో అందుబాటులో ఉంది",
  },
  "mr": {
    "appName": "Nyayify",
    "tagline": "निनावी. विनामूल्य. वकिलाची गरज नाही.",
    "chooseLang": "तुमची भाषा निवडा",
    "whoAreYou": "आज आम्ही कोणाला मदत करत आहोत?",
    "pickProblem": "आम्ही तुम्हाला कशात मदत करू शकतो?",
    "knowRights": "तुमचे हक्क जाणून घ्या",
    "listen": "मार्गदर्शक ऐका",
    "stopListen": "थांबवा",
    "continue": "पुढे चला",
    "back": "मागे",
    "tellUs": "काय घडले ते आम्हाला सांगा",
    "yourName": "तुमचे नाव (पर्यायी)",
    "namePh": "तुमचे नाव किंवा अनामिक राहण्यासाठी रिकामे सोडा",
    "against": "हे कोणाविरुद्ध आहे?",
    "againstPh": "उदा. घरमालक, कंपनी, अधिकारी",
    "describe": "काय घडले त्याचे वर्णन करा",
    "describePh": "तुमच्या स्वतःच्या शब्दांत — तारखा, रक्कम, ते काय म्हणाले…",
    "generate": "अर्ज तयार करा",
    "generating": "तुमचा अर्ज मसुदा तयार होत आहे…",
    "yourLetter": "तुमचा औपचारिक अर्ज",
    "downloadPdf": "PDF डाउनलोड करा",
    "copyText": "मजकूर कॉपी करा",
    "copied": "कॉपी केले!",
    "actionPlan": "तुमची कृती योजना",
    "reset": "न्हा नव्याने सुरुवात करा",
    "mic": "बोलण्यासाठी टॅप करा",
    "listening": "ऐकत आहे…",
    "step": "पायरी",
    "of": "पैकी",
    "heroKicker": "आवाज · सुरक्षितता · सुलभता",
    "heroTitle": "तुमचा आवाज. तुमचे हक्क. तुमची भाषा.",
    "heroBody": "Nyayify प्रत्येक भारतीय नागरिकासाठी एक विनामूल्य, निनावी कायदेशीर सोबती आहे — प्रथम प्रत्यक्ष उपाय, आणि गरज पडल्यास औपचारिक अर्ज.",
    "ctaStart": "आता मदत मिळवा",
    "ctaLearn": "हे कसे कार्य करते",
    "featSolutionsTitle": "प्रथम उपाय",
    "featSolutionsBody": "कागदी कार्यवाही करण्यापूर्वी प्रत्यक्ष हेल्पलाइन, पोर्टल आणि पायऱ्या.",
    "featLangsTitle": "२२ भारतीय भाषा",
    "featLangsBody": "ज्या भाषेत तुम्ही विचार करता, त्याच भाषेत बोला, वाचा आणि मसुदा तयार करा.",
    "featAnonTitle": "१००% निनावी",
    "featAnonBody": "लॉगिन नाही, ट्रॅकिंग नाही. सर्व काही तुमच्या डिव्हाइसवर सुरक्षित राहते.",
    "featDraftTitle": "न्यायालयीन मसुदे",
    "featDraftBody": "अचूक कायदा आणि कलमांचा उल्लेख करून तयार केलेले औपचारिक अर्ज.",
    "availableIn": "मध्ये उपलब्ध",
    "trustLine": "भारतीय संविधानासाठी निर्मित · सत्यमेव जयते",
    "profileYouthTitle": "युवक आणि विद्यार्थी",
    "profileYouthSub": "वय १५ – २५ · शिक्षण, सायबर सुरक्षा, पहिली नोकरी",
    "profileAdultTitle": "कामगार वर्ग",
    "profileAdultSub": "वय २६ – ६० · काम, कुटुंब, गृहनिर्माण, ग्राहक",
    "profileSeniorTitle": "ज्येष्ठ नागरिक",
    "profileSeniorSub": "वय ६०+ · सोपे, मोठे अक्षर, तोंडी मार्गदर्शन",
    "browseByCategory": "श्रेणीनुसार शोधा",
    "allCategories": "सर्व",
    "searchPh": "तुमची समस्या शोधा…",
    "noResults": "कोणतेही निकाल आढळले नाहीत. दुसरा शोध प्रयत्न करा.",
    "suggestions": "द्रुत सूचना — जोडण्यासाठी टॅप करा",
    "clickToAdd": "जोडण्यासाठी टॅप करा",
    "helpful": "उपयुक्त",
    "notHelpful": "उपयुक्त नाही",
    "thanksFeedback": "धन्यवाद — तुमच्या अभिप्रायामुळे आम्हाला सुधारण्यास मदत होते.",
    "simpleMode": "सोपा मोड",
    "biggerText": "मोठे अक्षर",
    "readAloud": "मोठ्याने वाचा",
    "notNeededBanner": "आनंदाची बातमी — औपचारिक पत्राची गरज नसू शकते. वरील पायऱ्या फॉलो करा.",
    "draftAnyway": "तरीही लेखी अर्ज हवा आहे? मसुदा तयार करा →",
    "formalPreview": "औपचारिक अर्जाची झलक",
    "submitTo": "सादर करा",
    "aiWarning": "⚠ भारतीय कायद्यावर आधारित AI-सहाय्याने तयार केलेला मसुदा. सादर करण्यापूर्वी तपासा. आमच्या सर्व्हरवर काहीही साठवले जात नाही.",
    "translating": "भाषांतर होत आहे…",
    "availableFull": "22 भारतीय भाषांमध्ये उपलब्ध",
  },
  "ta": {
    "appName": "Nyayify",
    "tagline": "அநாமதேயமானது. இலவசமானது. வழக்கறிஞர் தேவையில்லை.",
    "chooseLang": "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    "whoAreYou": "இன்று நாம் யாருக்கு உதவி செய்யப் போகிறோம்?",
    "pickProblem": "உங்களுக்கு எதில் நாங்கள் உதவ முடியும்?",
    "knowRights": "உங்கள் உரிமைகளை அறிந்துகொள்ளுங்கள்",
    "listen": "வழிகாட்டலைக் கேட்கவும்",
    "stopListen": "நிறுத்து",
    "continue": "தொடரவும்",
    "back": "பின்செல்",
    "tellUs": "நடந்ததை எங்களிடம் கூறுங்கள்",
    "yourName": "உங்கள் பெயர் (விருப்பப்பட்டால்)",
    "namePh": "உங்கள் பெயர் அல்லது அநாமதேயமாக இருக்க காலியாக விடவும்",
    "against": "இது யாருக்கு எதிரானது?",
    "againstPh": "எ.கா. வீட்டு உரிமையாளர், நிறுவனம், அதிகாரி",
    "describe": "நடந்ததை விவரிக்கவும்",
    "describePh": "உங்கள் சொந்த வார்த்தைகளில் — தேதிகள், தொகைகள், அவர்கள் சொன்னவை…",
    "generate": "விண்ணப்பத்தை உருவாக்கு",
    "generating": "உங்கள் விண்ணப்பம் தயாரிக்கப்படுகிறது…",
    "yourLetter": "உங்கள் முறையான விண்ணப்பம்",
    "downloadPdf": "PDF தரவிறக்கம் செய்",
    "copyText": "உரையை நகலெடு",
    "copied": "நகலெடுக்கப்பட்டது!",
    "actionPlan": "உங்கள் செயல் திட்டம்",
    "reset": "மீண்டும் தொடங்கவும்",
    "mic": "பேச தட்டவும்",
    "listening": "கவனித்துக் கொண்டிருக்கிறது…",
    "step": "படி",
    "of": "-இல்",
    "heroKicker": "குரல் · பாதுகாப்பு · அணுகல்",
    "heroTitle": "உங்கள் குரல். உங்கள் உரிமை. உங்கள் மொழி.",
    "heroBody": "Nyayify என்பது ஒவ்வொரு இந்தியக் குடிமகனுக்கும் ஒரு இலவச, அநாமதேய சட்டத் துணையாகும் — முதலில் உண்மையான தீர்வுகள், தேவைப்படும்போது மட்டுமே முறையான விண்ணப்பங்கள்.",
    "ctaStart": "இப்போதே உதவி பெறவும்",
    "ctaLearn": "இது எப்படி வேலை செய்கிறது",
    "featSolutionsTitle": "முதலில் தீர்வுகள்",
    "featSolutionsBody": "எந்தவொரு காகிதப் பணிகளுக்கும் முன்பாக உண்மையான உதவி எண்கள், இணையதளங்கள் மற்றும் வழிமுறைகள்.",
    "featLangsTitle": "22 இந்திய மொழிகள்",
    "featLangsBody": "நீங்கள் யோசிக்கும் மொழியிலேயே பேசவும், படிக்கவும் மற்றும் விண்ணப்பம் தயார் செய்யவும்.",
    "featAnonTitle": "100% அநாமதேயமானது",
    "featAnonBody": "உள்நுழைவு இல்லை, கண்காணிப்பு இல்லை. அனைத்தும் உங்கள் சாதனத்திலேயே இருக்கும்.",
    "featDraftTitle": "நீதிமன்றத்திற்குத் தயார் செய்த விண்ணப்பங்கள்",
    "featDraftBody": "சரியான சட்டம் மற்றும் பிரிவைக் குறிப்பிட்டுத் தயாரிக்கப்பட்ட முறையான விண்ணப்பங்கள்.",
    "availableIn": "கிடைக்கும் மொழிகள்",
    "trustLine": "இந்திய அரசியலமைப்பிற்காக உருவாக்கப்பட்டது · सत्यमेव जयते",
    "profileYouthTitle": "இளைஞர்கள் மற்றும் மாணவர்கள்",
    "profileYouthSub": "வயது 15 – 25 · கல்வி, இணைய பாதுகாப்பு, முதல் வேலை",
    "profileAdultTitle": "வேலைக்குச் செல்லும் பெரியவர்கள்",
    "profileAdultSub": "வயது 26 – 60 · வேலை, குடும்பம், இருப்பிடம், நுகர்வோர்",
    "profileSeniorTitle": "மூத்த குடிமக்கள்",
    "profileSeniorSub": "வயது 60+ · எளிமைப்படுத்தப்பட்ட, பெரிய உரை, ஒலி வழிகாட்டல்",
    "browseByCategory": "வகை வாரியாகத் தேடுங்கள்",
    "allCategories": "அனைத்தும்",
    "searchPh": "உங்கள் பிரச்சனையைத் தேடுங்கள்…",
    "noResults": "முடிவுகள் எதுவும் இல்லை. வேறு தேடலை முயலவும்.",
    "suggestions": "விரைவான பரிந்துரைகள் — சேர்க்க தட்டவும்",
    "clickToAdd": "சேர்க்க தட்டவும்",
    "helpful": "உதவியாக இருந்தது",
    "notHelpful": "உதவியாக இல்லை",
    "thanksFeedback": "நன்றி — உங்கள் கருத்து நாங்கள் மேம்பட உதவுகிறது.",
    "simpleMode": "எளிமையான முறை",
    "biggerText": "பெரிய உரை",
    "readAloud": "சத்தமாக வாசிக்கவும்",
    "notNeededBanner": "நல்ல செய்தி — முறையான கடிதம் தேவைப்படாமல் இருக்கலாம். மேலே உள்ள படிகளைப் பின்பற்றவும்.",
    "draftAnyway": "இன்னும் எழுத்துப்பூர்வமான விண்ணப்பம் வேண்டுமா? ஒன்றை உருவாக்கவும் →",
    "formalPreview": "முறையான விண்ணப்பத்தின் முன்னோட்டம்",
    "submitTo": "சமர்ப்பிக்கவும்",
    "aiWarning": "⚠ இந்திய சட்டத்தின் அடிப்படையில் AI-உதவியுடன் உருவாக்கப்பட்ட வரைவு. சமர்ப்பிக்கும் முன் சரிபார்க்கவும். எங்கள் சர்வரில் எதுவும் சேமிக்கப்படவில்லை.",
    "translating": "மொழிபெயர்ப்பு நடைபெறுகிறது…",
    "availableFull": "22 இந்திய மொழிகளில் கிடைக்கிறது",
  },
  "ur": {
    "appName": "Nyayify",
    "tagline": "گمنام۔ مفت۔ وکیل کی ضرورت نہیں۔",
    "chooseLang": "اپنی زبان منتخب کریں",
    "whoAreYou": "آج ہم کس کی مدد کر رہے ہیں؟",
    "pickProblem": "ہم آپ کی کس طرح مدد کر سکتے ہیں؟",
    "knowRights": "اپنے حقوق جانیں",
    "listen": "گائیڈ سنیں",
    "stopListen": "روکیں",
    "continue": "آگے بڑھیں",
    "back": "پیچھے",
    "tellUs": "ہمیں بتائیں کہ کیا ہوا",
    "yourName": "آپ کا نام (اختیاری)",
    "namePh": "آپ کا نام یا گمنام رہنے کے لیے خالی چھوڑ دیں",
    "against": "یہ کس کے خلاف ہے؟",
    "againstPh": "مثلاً مکان مالک، کمپنی، اتھارٹی",
    "describe": "بیان کریں کہ کیا ہوا",
    "describePh": "اپنے الفاظ میں — تواریخ، رقم، انہوں نے کیا کہا…",
    "generate": "درخواست تیار کریں",
    "generating": "آپ کی درخواست تیار کی جا رہی ہے…",
    "yourLetter": "آپ کی رسمی درخواست",
    "downloadPdf": "PDF ڈاؤن لوڈ کریں",
    "copyText": "متن کاپی کریں",
    "copied": "کاپی ہو گیا!",
    "actionPlan": "آپ کا لائحہ عمل",
    "reset": "دوبارہ شروع کریں",
    "mic": "بولنے کے لیے ٹیپ کریں",
    "listening": "سُن رہا ہے…",
    "step": "مرحلہ",
    "of": "کا",
    "heroKicker": "آواز · تحفظ · رسائی",
    "heroTitle": "آپ کی آواز۔ آپ کے حقوق۔ آپ کی زبان۔",
    "heroBody": "Nyayify ہر ہندوستانی شہری کے لیے ایک مفت اور گمنام قانونی ساتھی ہے — پہلے حقیقی حل، اور رسمی درخواستیں صرف اس وقت جب آپ کو ضرورت ہو۔",
    "ctaStart": "ابھی مدد حاصل کریں",
    "ctaLearn": "یہ کیسے کام کرتا ہے",
    "featSolutionsTitle": "حل پہلے",
    "featSolutionsBody": "کاغذی کارروائی سے پہلے اصل ہیلپ لائنز، پورٹلز اور مراحل۔",
    "featLangsTitle": "22 ہندوستانی زبانیں",
    "featLangsBody": "اسی زبان میں بولیں، پڑھیں اور مسودہ تیار کریں جس میں آپ سوچتے ہیں۔",
    "featAnonTitle": "100% گمنام",
    "featAnonBody": "کوئی لاگ ان نہیں، کوئی ٹریکنگ نہیں۔ سب کچھ آپ کے آلے پر رہتا ہے۔",
    "featDraftTitle": "عدالت کے لیے تیار مسودے",
    "featDraftBody": "متعلقہ ایکٹ اور دفعہ کے حوالے کے ساتھ تیار کردہ رسمی درخواستیں۔",
    "availableIn": "دستیاب ہے",
    "trustLine": "بھارت کے آئین کے لیے بنایا گیا ہے · सत्यमेव जयते",
    "profileYouthTitle": "نوجوان اور طلباء",
    "profileYouthSub": "عمر 15 – 25 · تعلیم، سائبر تحفظ، پہلی ملازمت",
    "profileAdultTitle": "کام کرنے والے افراد",
    "profileAdultSub": "عمر 26 – 60 · کام، خاندان، رہائش، صارفین",
    "profileSeniorTitle": "معمر شہری",
    "profileSeniorSub": "عمر 60+ · سادہ، بڑا متن، صوتی رہنمائی",
    "browseByCategory": "زمرہ کے لحاظ سے تلاش کریں",
    "allCategories": "تمام",
    "searchPh": "اپنا مسئلہ تلاش کریں…",
    "noResults": "کوئی مماثل مسئلہ نہیں ملا۔ کوئی دوسری تلاش آزمائیں۔",
    "suggestions": "فوری تجاویز — شامل کرنے کے لیے ٹیپ کریں",
    "clickToAdd": "شامل کرنے کے لیے ٹیپ کریں",
    "helpful": "مددگار",
    "notHelpful": "مددگار نہیں",
    "thanksFeedback": "شکریہ — آپ کی رائے ہمیں بہتر بنانے میں مدد دیتی ہے۔",
    "simpleMode": "سادہ موڈ",
    "biggerText": "بڑا متن",
    "readAloud": "بلند آواز میں پڑھیں",
    "notNeededBanner": "اچھی خبر — شاید رسمی خط کی ضرورت نہیں۔ اوپر دیے گئے مراحل پر عمل کریں۔",
    "draftAnyway": "پھر بھی تحریری درخواست چاہتے ہیں؟ بہر حال مسودہ تیار کریں ←",
    "formalPreview": "رسمی درخواست کا پیش منظر",
    "submitTo": "جمع کروائیں",
    "aiWarning": "⚠ بھارتی قانون کی بنیاد پر AI کی مدد سے تیار کردہ مسودہ۔ جمع کرنے سے پہلے جائزہ لیں۔ ہمارے سرور پر کچھ بھی محفوظ نہیں ہوتا۔",
    "translating": "ترجمہ ہو رہا ہے…",
    "availableFull": "22 بھارتی زبانوں میں دستیاب",
  },
  "gu": {
    "appName": "Nyayify",
    "tagline": "નિનામી. મફત. વકીલની જરૂર નથી.",
    "chooseLang": "તમારી ભાષા પસંદ કરો",
    "whoAreYou": "આજે આપણે કોને મદદ કરી રહ્યા છીએ?",
    "pickProblem": "અમે તમને કઈ બાબતમાં મદદ કરી શકીએ?",
    "knowRights": "તમારા અધિકારો જાણો",
    "listen": "માર્ગદર્શિકા સાંભળો",
    "stopListen": "બંધ કરો",
    "continue": "આગળ વધો",
    "back": "પાછા જાઓ",
    "tellUs": "શું થયું તે અમને કહો",
    "yourName": "તમારું નામ (વૈકલ્પિક)",
    "namePh": "તમારું નામ અથવા અનામી રહેવા માટે ખાલી છોડો",
    "against": "આ કોની વિરુદ્ધ છે?",
    "againstPh": "દા.ત. મકાનમાલિક, કંપની, સત્તાધિકારી",
    "describe": "શું થયું તેનું વર્ણન કરો",
    "describePh": "તમારા પોતાના શબ્દોમાં — તારીખો, રકમ, તેઓએ શું કહ્યું…",
    "generate": "અરજી તૈયાર કરો",
    "generating": "તમારી અરજીનો ડ્રાફ્ટ તૈયાર થઈ રહ્યો છે…",
    "yourLetter": "તમારી ઔપચારિક અરજી",
    "downloadPdf": "PDF ડાઉનલોડ કરો",
    "copyText": "લખાણ કોપી કરો",
    "copied": "કોપી થઈ ગયું!",
    "actionPlan": "તમારી કાર્ય યોજના",
    "reset": "ફરીથી શરૂ કરો",
    "mic": "બોલવા માટે ટેપ કરો",
    "listening": "સાંભળી રહ્યા છીએ…",
    "step": "પગલું",
    "of": "ના",
    "heroKicker": "અવાજ · સુરક્ષા · સુલભતા",
    "heroTitle": "તમારો અવાજ. તમારા અધિકાર. તમારી ભાષા.",
    "heroBody": "Nyayify દરેક ભારતીય નાગરિક માટે મફત, અનામી કાનૂની સાથી છે — પહેલા વાસ્તવિક ઉકેલ, અને જ્યારે જરૂર હોય ત્યારે જ ઔપચારિક અરજી.",
    "ctaStart": "અત્યારે મદદ મેળવો",
    "ctaLearn": "તે કેવી રીતે કામ કરે છે",
    "featSolutionsTitle": "પહેલા ઉકેલ",
    "featSolutionsBody": "કોઈપણ કાગળકામ પહેલાં વાસ્તવિક હેલ્પલાઇન્સ, પોર્ટલ અને જરૂરી પગલાં.",
    "featLangsTitle": "22 ભારતીય ભાષાઓ",
    "featLangsBody": "તમે જે ભાષામાં વિચારો છો તેમાં બોલો, વાંચો અને ડ્રાફ્ટ કરો.",
    "featAnonTitle": "100% અનામી",
    "featAnonBody": "કોઈ લોગિન નહીં, કોઈ ટ્રેકિંગ નહીં. બધું તમારા ઉપકરણ પર જ રહે છે.",
    "featDraftTitle": "કોર્ટ માટે તૈયાર ડ્રાફ્ટ",
    "featDraftBody": "ચોક્કસ કાયદા અને કલમો ટાંકીને તૈયાર કરેલી ઔપચારિક અરજીઓ.",
    "availableIn": "આમાં ઉપલબ્ધ",
    "trustLine": "ભારતના બંધારણ માટે નિર્મિત · सत्यमेव जयते",
    "profileYouthTitle": "યુવાનો અને વિદ્યાર્થીઓ",
    "profileYouthSub": "ઉંમર 15 - 25 · શિક્ષણ, સાયબર સુરક્ષા, પ્રથમ નોકરી",
    "profileAdultTitle": "કામ કરતા લોકો",
    "profileAdultSub": "ઉંમર 26 - 60 · કામ, પરિવાર, આવાસ, ગ્રાહક લક્ષી",
    "profileSeniorTitle": "વરિષ્ઠ નાગરિકો",
    "profileSeniorSub": "ઉંમર 60+ · સરળ, મોટા અક્ષરો, બોલીને માર્ગદર્શન",
    "browseByCategory": "કેટેગરી મુજબ જુઓ",
    "allCategories": "બધા",
    "searchPh": "તમારી સમસ્યા શોધો…",
    "noResults": "કોઈ પરિણામ મળ્યા નથી. બીજું કઈ લખી પ્રયાસ કરો.",
    "suggestions": "ઝડપી સૂચનો — ઉમેરવા માટે ટેપ કરો",
    "clickToAdd": "ઉમેરવા માટે ટેપ કરો",
    "helpful": "મદદરૂપ",
    "notHelpful": "મદદરૂપ નથી",
    "thanksFeedback": "આભાર — તમારો પ્રતિસાદ અમને સુધારવામાં મદદ કરે છે.",
    "simpleMode": "સરળ મોડ",
    "biggerText": "મોટા અક્ષરો",
    "readAloud": "મોટેથી વાંચો",
    "notNeededBanner": "સારા સમાચાર — ઔપચારિક અરજીની કદાચ જરૂર નથી. ઉપરના પગલાં અનુસરો.",
    "draftAnyway": "તેમ છતાં લેખિત અરજી જોઈએ છે? તો પણ ડ્રાફ્ટ કરો →",
    "formalPreview": "ઔપચારિક અરજીની ઝલક",
    "submitTo": "સબમિટ કરો",
    "aiWarning": "⚠ ભારતીય કાયદા આધારિત AI-સહાયિત ડ્રાફ્ટ. સબમિટ કરતા પહેલા તપાસો. અમારા સર્વર પર કંઈ સંગ્રહિત થતું નથી.",
    "translating": "અનુવાદ થઈ રહ્યો છે…",
    "availableFull": "22 ભારતીય ભાષાઓમાં ઉપલબ્ધ",
  },
  "kn": {
    "appName": "Nyayify",
    "tagline": "ಅನಾಮಧೇಯ. ಉಚಿತ. ವಕೀಲರ ಅಗತ್ಯವಿಲ್ಲ.",
    "chooseLang": "ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ",
    "whoAreYou": "ಇಂದು ನಾವು ಯಾರಿಗೆ ಸಹಾಯ ಮಾಡುತ್ತಿದ್ದೇವೆ?",
    "pickProblem": "ನಾವು ನಿಮಗೆ ಯಾವುದರಲ್ಲಿ ಸಹಾಯ ಮಾಡಬಹುದು?",
    "knowRights": "ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ",
    "listen": "ಮಾರ್ಗದರ್ಶನ ಆಲಿಸಿ",
    "stopListen": "ನಿಲ್ಲಿಸಿ",
    "continue": "ಮುಂದುವರಿಸಿ",
    "back": "ಹಿಂದಕ್ಕೆ",
    "tellUs": "ಏನಾಯಿತು ಎಂದು ನಮಗೆ ತಿಳಿಸಿ",
    "yourName": "ನಿಮ್ಮ ಹೆಸರು (ಐಚ್ಛಿಕ)",
    "namePh": "ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಅನಾಮಧೇಯವಾಗಿರಲು ಖಾಲಿ ಬಿಡಿ",
    "against": "ಇದು ಯಾರ ವಿರುದ್ಧ?",
    "againstPh": "ಉದಾ. ಮನೆಮಾಲೀಕರು, ಕಂಪನಿ, ಅಧಿಕಾರಿ",
    "describe": "ಏನಾಯಿತು ಎಂದು ವಿವರಿಸಿ",
    "describePh": "ನಿಮ್ಮ ಸ್ವಂತ ಮಾತುಗಳಲ್ಲಿ — ದಿನಾಂಕಗಳು, ಮೊತ್ತಗಳು, ಅವರು ಏನು ಹೇಳಿದರು…",
    "generate": "ಅರ್ಜಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಿ",
    "generating": "ನಿಮ್ಮ ಅರ್ಜಿಯನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗುತ್ತಿದೆ…",
    "yourLetter": "ನಿಮ್ಮ ಔಪಚಾರಿಕ ಅರ್ಜಿ",
    "downloadPdf": "PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ",
    "copyText": "ಪಠ್ಯವನ್ನು ಕಾಪಿ ಮಾಡಿ",
    "copied": "ಕಾಪಿ ಮಾಡಲಾಗಿದೆ!",
    "actionPlan": "ನಿಮ್ಮ ಕ್ರಿಯಾ ಯೋಜನೆ",
    "reset": "ಮತ್ತೆ ಮೊದಲಿನಿಂದ ಪ್ರಾರಂಭಿಸಿ",
    "mic": "ಮಾತನಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    "listening": "ಆಲಿಸುತ್ತಿದೆ…",
    "step": "ಹಂತ",
    "of": "ರ",
    "heroKicker": "ಧ್ವನಿ · ಸುರಕ್ಷತೆ · ಪ್ರವೇಶ",
    "heroTitle": "ನಿಮ್ಮ ಧ್ವನಿ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು. ನಿಮ್ಮ ಭಾಷೆ.",
    "heroBody": "Nyayify ಪ್ರತಿಯೊಬ್ಬ ಭಾರತೀಯ ಪ್ರಜೆಗೆ ಉಚಿತ, ಅನಾಮಧೇಯ ಕಾನೂನು ಸಂಗಾತಿಯಾಗಿದೆ — ಮೊದಲು ನೈಜ ಪರಿಹಾರಗಳು, ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ ಔಪಚಾರಿಕ ಅರ್ಜಿಗಳು.",
    "ctaStart": "ಈಗಲೇ ಸಹಾಯ ಪಡೆಯಿರಿ",
    "ctaLearn": "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    "featSolutionsTitle": "ಮೊದಲು ಪರಿಹಾರಗಳು",
    "featSolutionsBody": "ಯಾವುದೇ ದಾಖಲೆಗಳ ಮೊದಲು ಸಹಾಯವಾಣಿಗಳು, ಪೋರ್ಟಲ್‌ಗಳು ಮತ್ತು ಪರಿಹಾರದ ಹಂತಗಳು.",
    "featLangsTitle": "22 ಭಾರತೀಯ ಭಾಷೆಗಳು",
    "featLangsBody": "ನೀವು ಯೋಚಿಸುವ ಭಾಷೆಯಲ್ಲಿಯೇ ಮಾತನಾಡಿ, ಓದಿ ಮತ್ತು ಅರ್ಜಿ ಸಿದ್ಧಪಡಿಸಿ.",
    "featAnonTitle": "100% ಅನಾಮಧೇಯ",
    "featAnonBody": "ಲಾಗಿನ್ ಇಲ್ಲ, ಟ್ರ್ಯಾಕಿಂಗ್ ಇಲ್ಲ. ಎಲ್ಲವೂ ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿಯೇ ಇರುತ್ತದೆ.",
    "featDraftTitle": "ನ್ಯಾಯಾಲಯಕ್ಕೆ ಸಿದ್ಧವಿರುವ ಅರ್ಜಿಗಳು",
    "featDraftBody": "ಸರಿಯಾದ ಕಾಯ್ದೆ ಮತ್ತು ಸೆಕ್ಷನ್ ಅನ್ನು ಉಲ್ಲೇಖಿಸಿ ಸಿದ್ಧಪಡಿಸಿದ ಅರ್ಜಿಗಳು.",
    "availableIn": "ಇಲ್ಲಿ ಲಭ್ಯವಿದೆ",
    "trustLine": "ಭಾರತದ ಸಂವಿಧಾನಕ್ಕಾಗಿ ರೂಪಿಸಲಾಗಿದೆ · सत्यमेव जयते",
    "profileYouthTitle": "ಯುವಕರು ಮತ್ತು ವಿದ್ಯಾರ್ಥಿಗಳು",
    "profileYouthSub": "15 – 25 ವರ್ಷ ವಯಸ್ಸಿನವರು · ಶಿಕ್ಷಣ, ಸೈಬರ್ ಸುರಕ್ಷತೆ, ಮೊದಲ ಕೆಲಸ",
    "profileAdultTitle": "ಕೆಲಸ ಮಾಡುವ ವಯಸ್ಕರು",
    "profileAdultSub": "26 – 60 ವರ್ಷ ವಯಸ್ಸಿನವರು · ಕೆಲಸ, ಕುಟುಂಬ, ವಸತಿ, ಗ್ರಾಹಕ ಹಕ್ಕುಗಳು",
    "profileSeniorTitle": "ಹಿರಿಯ ನಾಗರಿಕರು",
    "profileSeniorSub": "60+ ವರ್ಷ ವಯಸ್ಸಿನವರು · ಸರಳೀಕೃತ, ದೊಡ್ಡ ಅಕ್ಷರಗಳು, ಧ್ವನಿ ಮಾರ್ಗದರ್ಶನ",
    "browseByCategory": "ವರ್ಗದ ಮೂಲಕ ಹುಡುಕಿ",
    "allCategories": "ಎಲ್ಲಾ",
    "searchPh": "ನಿಮ್ಮ ಸಮಸ್ಯೆಯನ್ನು ಹುಡುಕಿ…",
    "noResults": "ಸರಿಯಾದ ಫಲಿತಾಂಶಗಳು ಸಿಗುತ್ತಿಲ್ಲ. ಬೇರೆ ಹುಡುಕಾಟ ಬಳಸಿ ನೋಡಿ.",
    "suggestions": "ತ್ವರಿತ ಸಲಹೆಗಳು — ಸೇರಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    "clickToAdd": "ಸೇರಿಸಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    "helpful": "ಸಹಕಾರಿಯಾಗಿದೆ",
    "notHelpful": "ಸಹಕಾರಿಯಾಗಿಲ್ಲ",
    "thanksFeedback": "ಧನ್ಯವಾದಗಳು — ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆ ನಮಗೆ ಸುಧಾರಿಸಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    "simpleMode": "ಸರಳ ಮೋಡ್",
    "biggerText": "ದೊಡ್ಡ ಅಕ್ಷರಗಳು",
    "readAloud": "ಗಟ್ಟಿಯಾಗಿ ಓದಿ",
    "notNeededBanner": "ಶುಭ ಸುದ್ದಿ — ಔಪಚಾರಿಕ ಪತ್ರದ ಅಗತ್ಯವಿಲ್ಲದಿರಬಹುದು. ಮೇಲಿನ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.",
    "draftAnyway": "ಇನ್ನೂ ಲಿಖಿತ ಅರ್ಜಿ ಬೇಕೇ? ಆದರೂ ಒಂದು ಅರ್ಜಿ ಸಿದ್ಧಪಡಿಸಿ →",
    "formalPreview": "ಔಪಚಾರಿಕ ಅರ್ಜಿಯ ಪೂರ್ವವೀಕ್ಷಣೆ",
    "submitTo": "ಸಲ್ಲಿಸಿ",
    "aiWarning": "⚠ ಭಾರತೀಯ ಕಾನೂನಿನ ಆಧಾರದ ಮೇಲೆ AI-ಸಹಾಯದಿಂದ ರಚಿಸಲಾದ ಕರಡು. ಸಲ್ಲಿಸುವ ಮೊದಲು ಪರಿಶೀಲಿಸಿ. ನಮ್ಮ ಸರ್ವರ್‌ನಲ್ಲಿ ಏನೂ ಸಂಗ್ರಹವಾಗುವುದಿಲ್ಲ.",
    "translating": "ಅನುವಾದವಾಗುತ್ತಿದೆ…",
    "availableFull": "22 ಭಾರತೀಯ ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯವಿದೆ",
  },
  "or": {
    "appName": "Nyayify",
    "tagline": "ଅଜ୍ଞାତ। ମାଗଣା। ଓକିଲଙ୍କ ଆବଶ୍ୟକତା ନାହିଁ।",
    "chooseLang": "ଆପଣଙ୍କ ଭାଷା ବାଛନ୍ତୁ",
    "whoAreYou": "ଆଜି ଆମେ କାହାକୁ ସାହାଯ୍ୟ କରୁଛୁ?",
    "pickProblem": "ଆମେ ଆପଣଙ୍କୁ କିପରି ସାହାଯ୍ୟ କରିପାରିବା?",
    "knowRights": "ଆପଣଙ୍କ ଅଧିକାର ବିଷୟରେ ଜାଣନ୍ତୁ",
    "listen": "ମାର୍ଗଦର୍ଶିକା ଶୁଣନ୍ତୁ",
    "stopListen": "ବନ୍ଦ କରନ୍ତୁ",
    "continue": "ଆଗକୁ ବଢ଼ନ୍ତୁ",
    "back": "ପଛକୁ",
    "tellUs": "କ’ଣ ଘଟିଲା ଆମକୁ କୁହନ୍ତୁ",
    "yourName": "ଆପଣଙ୍କ ନାମ (ଇଚ୍ଛାଧୀନ)",
    "namePh": "ଆପଣଙ୍କ ନାମ କିମ୍ବା ଅଜ୍ଞାତ ରହିବା ପାଇଁ ଏହାକୁ ଖାଲି ଛାଡ଼ନ୍ତୁ",
    "against": "ଏହା କାହା ବିରୁଦ୍ଧରେ?",
    "againstPh": "ଉଦାହରଣ: ଘର ମାଲିକ, କମ୍ପାନୀ, କର୍ତ୍ତୃପକ୍ଷ",
    "describe": "କ’ଣ ଘଟିଲା ବର୍ଣ୍ଣନା କରନ୍ତୁ",
    "describePh": "ଆପଣଙ୍କ ନିଜ ଶବ୍ଦରେ — ତାରିଖ, ରାଶି, ସେମାନେ କ’ଣ କହିଲେ…",
    "generate": "ଆବେଦନ ପତ୍ର ପ୍ରସ୍ତୁତ କରନ୍ତୁ",
    "generating": "ଆପଣଙ୍କ ଆବେଦନ ପତ୍ର ପ୍ରସ୍ତୁତ ହେଉଛି…",
    "yourLetter": "ଆପଣଙ୍କ ଆନୁଷ୍ଠାନିକ ଆବେଦନ ପତ୍ର",
    "downloadPdf": "PDF ଡାଉନଲୋଡ୍ କରନ୍ତୁ",
    "copyText": "ଲେଖା କପି କରନ୍ତୁ",
    "copied": "କପି ହୋଇଗଲା!",
    "actionPlan": "ଆପଣଙ୍କ କାର୍ଯ୍ୟ ଯୋଜନା",
    "reset": "ପୁଣି ଆରମ୍ଭ କରନ୍ତୁ",
    "mic": "କହିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ",
    "listening": "ଶୁଣୁଛି…",
    "step": "ପଦକ୍ଷେପ",
    "of": "ର",
    "heroKicker": "ସ୍ୱର · ସୁରକ୍ଷା · ସୁବିଧା",
    "heroTitle": "ଆପଣଙ୍କ ସ୍ୱର। ଆପଣଙ୍କ ଅଧିକାର। ଆପଣଙ୍କ ଭାଷା।",
    "heroBody": "Nyayify ପ୍ରତ୍ୟେକ ଭାରତୀୟ ନାଗରିକଙ୍କ ପାଇଁ ଏକ ମାଗଣା, ଅଜ୍ଞାତ ଆଇନଗତ ସାଥୀ — ପ୍ରଥମେ ପ୍ରକୃତ ସମାଧାନ ଏବଂ ଆବଶ୍ୟକ ହେଲେ ଆନୁଷ୍ଠାନିକ ଆବେଦନ ପ୍ରସ୍ତୁତି।",
    "ctaStart": "ବର୍ତ୍ତମାନ ସାହାଯ୍ୟ ପାଆନ୍ତୁ",
    "ctaLearn": "ଏହା କିପରି କାମ କରେ",
    "featSolutionsTitle": "ପ୍ରଥମେ ସମାଧାନ",
    "featSolutionsBody": "କୌଣସି କାଗଜପତ୍ର କାମ ପୂର୍ବରୁ ପ୍ରକୃତ ହେଲ୍ପଲାଇନ, ପୋର୍ଟାଲ ଏବଂ ପଦକ୍ଷେପ।",
    "featLangsTitle": "22ଟି ଭାରତୀୟ ଭାଷା",
    "featLangsBody": "ଆପଣ ଚିନ୍ତା କରୁଥିବା ଭାଷାରେ କୁହନ୍ତୁ, ପଢ଼ନ୍ତୁ ଏବଂ ଲେଖନ୍ତୁ।",
    "featAnonTitle": "100% ଅଜ୍ଞାତ",
    "featAnonBody": "କୌଣସି ଲଗଇନ୍ ନାହିଁ, କୌଣସି ଟ୍ରାକିଂ ନାହିଁ। ସବୁକିଛି ଆପଣଙ୍କ ଡିଭାଇସରେ ରହେ।",
    "featDraftTitle": "କୋର୍ଟ ପାଇଁ ପ୍ରସ୍ତୁତ ଡ୍ରାଫ୍ଟ",
    "featDraftBody": "ସଠିକ୍ ଆଇନ ଏବଂ ଧାରା ଉଲ୍ଲେଖ କରାଯାଇଥିବା ଆନୁଷ୍ଠାନିକ ଆବେଦନ।",
    "availableIn": "ଏହି ଭାଷାରେ ଉପଲବ୍ଧ",
    "trustLine": "ଭାରତର ସମ୍ବିଧାନ ପାଇଁ ନିର୍ମିତ · सत्यमेव जयते",
    "profileYouthTitle": "ଯୁବକ ଏବଂ ଛାତ୍ରଛାତ୍ରୀ",
    "profileYouthSub": "ବୟସ 15 – 25 · ଶିକ୍ଷା, ସାଇବର ସୁରକ୍ଷା, ପ୍ରଥମ ଚାକିରି",
    "profileAdultTitle": "କାର୍ଯ୍ୟରତ ବୟସ୍କ",
    "profileAdultSub": "ବୟସ 26 – 60 · କାମ, ପରିବାର, ଗୃହ, ଗ୍ରାହକ ସମସ୍ୟା",
    "profileSeniorTitle": "ବରିଷ୍ଠ ନାଗରିକ",
    "profileSeniorSub": "ବୟସ 60+ · ସରଳୀକୃତ, ବଡ଼ ଅକ୍ଷର, ଶୁଣାଯାଉଥିବା ମାର୍ଗଦର୍ଶନ",
    "browseByCategory": "ବିଭାଗ ଅନୁସାରେ ଦେଖନ୍ତୁ",
    "allCategories": "ସମସ୍ତ",
    "searchPh": "ଆପଣଙ୍କ ସମସ୍ୟା ଖୋଜନ୍ତୁ…",
    "noResults": "କୌଣସି ସମସ୍ୟା ମିଳିଲା ନାହିଁ। ଅନ୍ୟ କିଛି ଲେଖି ଖୋଜନ୍ତୁ।",
    "suggestions": "ଶୀଘ୍ର ପରାମର୍ଶ — ଯୋଡ଼ିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ",
    "clickToAdd": "ଯୋଡ଼ିବା ପାଇଁ ଟ୍ୟାପ୍ କରନ୍ତୁ",
    "helpful": "ସାହାଯ୍ୟକାରୀ",
    "notHelpful": "ସାହାଯ୍ୟକାରୀ ନୁହେଁ",
    "thanksFeedback": "ଧନ୍ୟବାଦ — ଆପଣଙ୍କ ମତାମତ ଆମକୁ ଉନ୍ନତି କରିବାରେ ସାହାଯ୍ୟ କରେ।",
    "simpleMode": "ସରଳ ମୋଡ୍",
    "biggerText": "ବଡ଼ ଅକ୍ଷର",
    "readAloud": "ଉଚ୍ଚ ସ୍ୱରରେ ପଢ଼ନ୍ତୁ",
    "notNeededBanner": "ଭଲ ଖବର — ଏକ ଆନୁଷ୍ଠାନିକ ପତ୍ରର ଆବଶ୍ୟକତା ନଥାଇପାରେ। ଉପରୋକ୍ତ ପଦକ୍ଷେପଗୁଡିକ ଅନୁସରଣ କରନ୍ତୁ।",
    "draftAnyway": "ତଥାପି ଏକ ଲିଖିତ ଆବେଦନ ଚାହୁଁଛନ୍ତି? ଗୋଟିଏ ପ୍ରସ୍ତୁତ କରନ୍ତୁ →",
    "formalPreview": "ଆନୁଷ୍ଠାନିକ ଆବେଦନର ପ୍ରାକ୍‌ଦର୍ଶନ",
    "submitTo": "ଦାଖଲ କରନ୍ତୁ",
    "aiWarning": "⚠ ଭାରତୀୟ ଆଇନ ଉପରେ ଆଧାରିତ AI-ସହାୟତାରେ ପ୍ରସ୍ତୁତ ଡ୍ରାଫ୍ଟ। ଦାଖଲ କରିବା ପୂର୍ବରୁ ଯାଞ୍ଚ କରନ୍ତୁ। ଆମ ସର୍ଭରରେ କିଛି ସଂରକ୍ଷିତ ହୁଏନାହିଁ।",
    "translating": "ଅନୁବାଦ ଚାଲିଛି…",
    "availableFull": "22ଟି ଭାରତୀୟ ଭାଷାରେ ଉପଲବ୍ଧ",
  },
  "ml": {
    "appName": "Nyayify",
    "tagline": "രഹസ്യസ്വഭാവമുള്ളത്. സൗജന്യം. അഭിഭാഷകന്റെ ആവശ്യമില്ല.",
    "chooseLang": "നിങ്ങളുടെ ഭാഷ തിരഞ്ഞെടുക്കുക",
    "whoAreYou": "ഇന്ന് ഞങ്ങൾ ആരെയാണ് സഹായിക്കേണ്ടത്?",
    "pickProblem": "നിങ്ങളെ എന്ത് കാര്യത്തിലാണ് ഞങ്ങൾ സഹായിക്കേണ്ടത്?",
    "knowRights": "നിങ്ങളുടെ അവകാശങ്ങൾ അറിയുക",
    "listen": "നിർദ്ദേശങ്ങൾ കേൾക്കുക",
    "stopListen": "നിർത്തുക",
    "continue": "തുടരുക",
    "back": "പിന്നിലേക്ക്",
    "tellUs": "എന്താണ് സംഭവിച്ചതെന്ന് ഞങ്ങളോട് പറയൂ",
    "yourName": "നിങ്ങളുടെ പേര് (നിർബന്ധമില്ല)",
    "namePh": "നിങ്ങളുടെ പേര് നൽകുക, അല്ലെങ്കിൽ അജ്ഞാതമായി തുടരാൻ ഇത് ഒഴിവാക്കുക",
    "against": "ഇത് ആർക്കെതിരെയാണ്?",
    "againstPh": "ഉദാഹരണത്തിന്: വീട്ടുടമസ്ഥൻ, കമ്പനി, അധികാരികൾ",
    "describe": "എന്താണ് സംഭവിച്ചതെന്ന് വിവരിക്കുക",
    "describePh": "തീയതികൾ, തുക, അവർ പറഞ്ഞ കാര്യങ്ങൾ എന്നിവ നിങ്ങളുടെ സ്വന്തം വാക്കുകളിൽ വിവരിക്കുക…",
    "generate": "അപേക്ഷ തയ്യാറാക്കുക",
    "generating": "നിങ്ങളുടെ അപേക്ഷ തയ്യാറാക്കുന്നു…",
    "yourLetter": "നിങ്ങളുടെ ഔദ്യോഗിക അപേക്ഷ",
    "downloadPdf": "PDF ഡൗൺലോഡ് ചെയ്യുക",
    "copyText": "വാചകം കോപ്പി ചെയ്യുക",
    "copied": "കോപ്പി ചെയ്തു!",
    "actionPlan": "നിങ്ങളുടെ പ്രവർത്തന പദ്ധതി",
    "reset": "ആദ്യമേ തുടങ്ങുക",
    "mic": "സംസാരിക്കാൻ ടാപ്പ് ചെയ്യുക",
    "listening": "ശ്രദ്ധിക്കുന്നു…",
    "step": "ഘട്ടം",
    "of": "/",
    "heroKicker": "ശബ്ദം · സുരക്ഷിതം · പ്രാപ്യം",
    "heroTitle": "നിങ്ങളുടെ ശബ്ദം. നിങ്ങളുടെ അവകാശങ്ങൾ. നിങ്ങളുടെ ഭാഷ.",
    "heroBody": "Nyayify ഓരോ ഇന്ത്യൻ പൗരനും വേണ്ടിയുള്ള ഒരു സൗജന്യ അജ്ഞാത നിയമ സഹായിയാണ് — ആദ്യം യഥാർത്ഥ പരിഹാരങ്ങൾ, ആവശ്യമെങ്കിൽ മാത്രം ഔദ്യോഗിക അപേക്ഷകൾ.",
    "ctaStart": "സഹായം നേടുക",
    "ctaLearn": "ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു",
    "featSolutionsTitle": "പരിഹാരങ്ങൾക്കായി മുൻഗണന",
    "featSolutionsBody": "രേഖകൾ തയ്യാറാക്കുന്നതിന് മുമ്പ് തന്നെ ഹെൽപ്പ് ലൈനുകൾ, പോർട്ടലുകൾ, മറ്റ് വഴികൾ എന്നിവ ലഭ്യമാണ്.",
    "featLangsTitle": "22 ഇന്ത്യൻ ഭാഷകൾ",
    "featLangsBody": "നിങ്ങൾ ചിന്തിക്കുന്ന ഭാഷയിൽ തന്നെ സംസാരിക്കാനും വായിക്കാനും അപേക്ഷ തയ്യാറാക്കാനും സാധിക്കും.",
    "featAnonTitle": "100% സ്വകാര്യത",
    "featAnonBody": "ലോഗിൻ ചെയ്യേണ്ടതില്ല, ട്രാക്കിംഗ് ഇല്ല. എല്ലാം നിങ്ങളുടെ ഫോണിൽ സുരക്ഷിതമായിരിക്കും.",
    "featDraftTitle": "കോടതിയിൽ നൽകാൻ സാധിക്കുന്ന അപേക്ഷകൾ",
    "featDraftBody": "അതാത് നിയമങ്ങളും വകുപ്പുകളും ഉൾപ്പെടുത്തിയ ഔദ്യോഗിക അപേക്ഷകൾ.",
    "availableIn": "ലഭ്യമായ ഭാഷകൾ:",
    "trustLine": "ഇന്ത്യൻ ഭരണഘടനക്കായി നിർമ്മിച്ചത് · सत्यमेव जयते",
    "profileYouthTitle": "യുവജനങ്ങൾ & വിദ്യാർത്ഥികൾ",
    "profileYouthSub": "15 – 25 വയസ്സ് · വിദ്യാഭ്യാസം, സൈബർ സുരക്ഷ, ആദ്യ ജോലി",
    "profileAdultTitle": "മുതിർന്നവർ",
    "profileAdultSub": "26 – 60 വയസ്സ് · ജോലി, കുടുംബം, താമസം, ഉപഭോക്തൃ സേവനങ്ങൾ",
    "profileSeniorTitle": "മുതിർന്ന പൗരന്മാർ",
    "profileSeniorSub": "60 വയസ്സിന് മുകളിൽ · ലളിതമായ ഭാഷ, വലിയ അക്ഷരങ്ങൾ, കേട്ട് മനസ്സിലാക്കാവുന്ന നിർദ്ദേശങ്ങൾ",
    "browseByCategory": "വിഭാഗങ്ങൾ അനുസരിച്ച് നോക്കുക",
    "allCategories": "എല്ലാം",
    "searchPh": "നിങ്ങളുടെ പ്രശ്നം തിരയുക…",
    "noResults": "ഫലങ്ങൾ ഒന്നും ലഭ്യമല്ല. മറ്റൊരു രീതിയിൽ തിരഞ്ഞു നോക്കൂ.",
    "suggestions": "ക്വിക്ക് സജഷൻസ് — ചേർക്കാൻ ടാപ്പ് ചെയ്യുക",
    "clickToAdd": "ചേർക്കാൻ ടാപ്പ് ചെയ്യുക",
    "helpful": "ഉപകാരപ്രദം",
    "notHelpful": "ഉപകാരപ്രദമല്ല",
    "thanksFeedback": "നന്ദി — നിങ്ങളുടെ അഭിപ്രായം മെച്ചപ്പെടാൻ ഞങ്ങളെ സഹായിക്കും.",
    "simpleMode": "ലളിതമായ മോഡ്",
    "biggerText": "വലിയ അക്ഷരങ്ങൾ",
    "readAloud": "ഉറക്കെ വായിക്കുക",
    "notNeededBanner": "നല്ല വാർത്ത — ഒരു ഔദ്യോഗിക കത്തിന്റെ ആവശ്യം ഇല്ലാതിരിക്കാം. മുകളിലുള്ള ഘട്ടങ്ങൾ പാലിക്കുക.",
    "draftAnyway": "ഇപ്പോഴും ഒരു രേഖാമൂലമുള്ള അപേക്ഷ വേണോ? ഒരെണ്ണം തയ്യാറാക്കാം →",
    "formalPreview": "ഔപചാരിക അപേക്ഷയുടെ പ്രിവ്യൂ",
    "submitTo": "സമർപ്പിക്കുക",
    "aiWarning": "⚠ ഇന്ത്യൻ നിയമത്തെ അടിസ്ഥാനമാക്കി AI-സഹായത്തോടെ തയ്യാറാക്കിയ കരട്. സമർപ്പിക്കുന്നതിന് മുമ്പ് പരിശോധിക്കുക. ഞങ്ങളുടെ സെർവറിൽ ഒന്നും സൂക്ഷിക്കുന്നില്ല.",
    "translating": "വിവർത്തനം ചെയ്യുന്നു…",
    "availableFull": "22 ഇന്ത്യൻ ഭാഷകളിൽ ലഭ്യമാണ്",
  },
  "pa": {
    "appName": "Nyayify",
    "tagline": "ਗੁਪਤ। ਮੁਫ਼ਤ। ਕਿਸੇ ਵਕੀਲ ਦੀ ਲੋੜ ਨਹੀਂ।",
    "chooseLang": "ਆਪਣੀ ਭਾਸ਼ਾ ਚੁਣੋ",
    "whoAreYou": "ਅੱਜ ਅਸੀਂ ਕਿਸਦੀ ਮਦਦ ਕਰ ਰਹੇ ਹਾਂ?",
    "pickProblem": "ਅਸੀਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦੇ ਹਾਂ?",
    "knowRights": "ਆਪਣੇ ਅਧਿਕਾਰ ਜਾਣੋ",
    "listen": "ਗਾਈਡ ਸੁਣੋ",
    "stopListen": "ਰੁਕੋ",
    "continue": "ਜਾਰੀ ਰੱਖੋ",
    "back": "ਪਿੱਛੇ",
    "tellUs": "ਸਾਨੂੰ ਦੱਸੋ ਕੀ ਹੋਇਆ",
    "yourName": "ਤੁਹਾਡਾ ਨਾਮ (ਵਿਕਲਪਿਕ)",
    "namePh": "ਆਪਣਾ ਨਾਮ ਲਿਖੋ ਜਾਂ ਗੁਪਤ ਰਹਿਣ ਲਈ ਖਾਲੀ ਛੱਡੋ",
    "against": "ਇਹ ਕਿਸ ਦੇ ਵਿਰੁੱਧ ਹੈ?",
    "againstPh": "ਉਦਾਹਰਨ ਵਜੋਂ: ਮਕਾਨ ਮਾਲਕ, ਕੰਪਨੀ, ਅਧਿਕਾਰੀ",
    "describe": "ਦੱਸੋ ਕੀ ਹੋਇਆ ਸੀ",
    "describePh": "ਆਪਣੇ ਸ਼ਬਦਾਂ ਵਿੱਚ — ਮਿਤੀ, ਰਕਮ, ਉਹਨਾਂ ਨੇ ਕੀ ਕਿਹਾ…",
    "generate": "ਅਰਜ਼ੀ ਤਿਆਰ ਕਰੋ",
    "generating": "ਤੁਹਾਡੀ ਅਰਜ਼ੀ ਲਿਖੀ ਜਾ ਰਹੀ ਹੈ…",
    "yourLetter": "ਤੁਹਾਡੀ ਰਸਮੀ ਅਰਜ਼ੀ",
    "downloadPdf": "PDF ਡਾਊਨਲੋਡ ਕਰੋ",
    "copyText": "ਲਿਖਤ ਕਾਪੀ ਕਰੋ",
    "copied": "ਕਾਪੀ ਹੋ ਗਿਆ!",
    "actionPlan": "ਤੁਹਾਡੀ ਕਾਰਵਾਈ ਦੀ ਯੋਜਨਾ",
    "reset": "ਦੁਬਾਰਾ ਸ਼ੁਰੂ ਕਰੋ",
    "mic": "ਬੋਲਣ ਲਈ ਦਬਾਓ",
    "listening": "ਸੁਣ ਰਿਹਾ ਹੈ…",
    "step": "ਕਦਮ",
    "of": "ਵਿੱਚੋਂ",
    "heroKicker": "ਆਵਾਜ਼ · ਸੁਰੱਖਿਆ · ਪਹੁੰਚ",
    "heroTitle": "ਤੁਹਾਡੀ ਆਵਾਜ਼। ਤੁਹਾਡੇ ਅਧਿਕਾਰ। ਤੁਹਾਡੀ ਭਾਸ਼ਾ।",
    "heroBody": "Nyayify ਹਰ ਭਾਰਤੀ ਨਾਗਰਿਕ ਲਈ ਇੱਕ ਮੁਫ਼ਤ ਅਤੇ ਗੁਪਤ ਕਾਨੂੰਨੀ ਸਾਥੀ ਹੈ — ਪਹਿਲਾਂ ਅਸਲ ਹੱਲ, ਰਸਮੀ ਅਰਜ਼ੀਆਂ ਸਿਰਫ਼ ਉਦੋਂ ਹੀ ਜਦੋਂ ਤੁਹਾਨੂੰ ਲੋੜ ਹੋਵੇ।",
    "ctaStart": "ਹੁਣੇ ਮਦਦ ਲਓ",
    "ctaLearn": "ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ",
    "featSolutionsTitle": "ਪਹਿਲਾਂ ਹੱਲ",
    "featSolutionsBody": "ਕਾਗਜ਼ੀ ਕਾਰਵਾਈ ਤੋਂ ਪਹਿਲਾਂ ਅਸਲ ਹੈਲਪਲਾਈਨਾਂ, ਪੋਰਟਲ ਅਤੇ ਕਦਮ।",
    "featLangsTitle": "22 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ",
    "featLangsBody": "ਉਸੇ ਭਾਸ਼ਾ ਵਿੱਚ ਬੋਲੋ, ਪੜ੍ਹੋ ਅਤੇ ਲਿਖੋ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ ਸੋਚਦੇ ਹੋ।",
    "featAnonTitle": "100% ਗੁਪਤ",
    "featAnonBody": "ਕੋਈ ਲੌਗਇਨ ਨਹੀਂ, ਕੋਈ ਟ੍ਰੈਕਿੰਗ ਨਹੀਂ। ਸਭ ਕੁਝ ਤੁਹਾਡੀ ਆਪਣੀ ਡਿਵਾਈਸ 'ਤੇ ਰਹਿੰਦਾ ਹੈ।",
    "featDraftTitle": "ਅਦਾਲਤ ਲਈ ਤਿਆਰ ਡਰਾਫਟ",
    "featDraftBody": "ਸਹੀ ਐਕਟ (Act) ਅਤੇ ਸੈਕਸ਼ਨ (Section) ਦੇ ਹਵਾਲੇ ਨਾਲ ਬਣਾਈਆਂ ਗਈਆਂ ਰਸਮੀ ਅਰਜ਼ੀਆਂ।",
    "availableIn": "ਇਹਨਾਂ ਵਿੱਚ ਉਪਲਬਧ",
    "trustLine": "ਭਾਰਤੀ ਸੰਵਿਧਾਨ ਲਈ ਬਣਾਇਆ ਗਿਆ · ਸਤਯਮੇਵ ਜਯਤੇ",
    "profileYouthTitle": "ਨੌਜਵਾਨ ਅਤੇ ਵਿਦਿਆਰਥੀ",
    "profileYouthSub": "ਉਮਰ 15 – 25 · ਸਿੱਖਿਆ, ਸਾਈਬਰ ਸੁਰੱਖਿਆ, ਪਹਿਲੀ ਨੌਕਰੀ",
    "profileAdultTitle": "ਕੰਮਕਾਜੀ ਬਾਲਗ",
    "profileAdultSub": "ਉਮਰ 26 – 60 · ਕੰਮ, ਪਰਿਵਾਰ, ਰਿਹਾਇਸ਼, ਖਪਤਕਾਰ",
    "profileSeniorTitle": "ਸੀਨੀਅਰ ਸਿਟੀਜ਼ਨ",
    "profileSeniorSub": "ਉਮਰ 60+ · ਸਰਲ, ਵੱਡੇ ਅੱਖਰ, ਬੋਲ ਕੇ ਮਾਰਗਦਰਸ਼ਨ",
    "browseByCategory": "ਸ਼੍ਰੇਣੀ ਅਨੁਸਾਰ ਦੇਖੋ",
    "allCategories": "ਸਭ",
    "searchPh": "ਆਪਣੀ ਸਮੱਸਿਆ ਖੋਜੋ…",
    "noResults": "ਕੋਈ ਮਿਲਦੀ-ਜੁਲਦੀ ਸਮੱਸਿਆ ਨਹੀਂ ਮਿਲੀ। ਕੁਝ ਹੋਰ ਖੋਜ ਕੇ ਦੇਖੋ।",
    "suggestions": "ਤੁਰੰਤ ਸੁਝਾਅ — ਜੋੜਨ ਲਈ ਦਬਾਓ",
    "clickToAdd": "ਜੋੜਨ ਲਈ ਦਬਾਓ",
    "helpful": "ਮਦਦਗਾਰ",
    "notHelpful": "ਮਦਦਗਾਰ ਨਹੀਂ",
    "thanksFeedback": "ਧੰਨਵਾਦ — ਤੁਹਾਡੀ ਫੀਡਬੈਕ ਸਾਨੂੰ ਬਿਹਤਰ ਬਣਾਉਣ ਵਿੱਚ ਮਦਦ ਕਰੇਗੀ।",
    "simpleMode": "ਸਧਾਰਨ ਮੋਡ",
    "biggerText": "ਵੱਡੇ ਅੱਖਰ",
    "readAloud": "ਉੱਚੀ ਪੜ੍ਹੋ",
    "notNeededBanner": "ਚੰਗੀ ਖ਼ਬਰ — ਸ਼ਾਇਦ ਰਸਮੀ ਚਿੱਠੀ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ। ਉੱਪਰ ਦਿੱਤੇ ਕਦਮਾਂ ਦੀ ਪਾਲਣਾ ਕਰੋ।",
    "draftAnyway": "ਫਿਰ ਵੀ ਲਿਖਤੀ ਅਰਜ਼ੀ ਚਾਹੁੰਦੇ ਹੋ? ਫਿਰ ਵੀ ਇੱਕ ਡਰਾਫਟ ਬਣਾਓ →",
    "formalPreview": "ਰਸਮੀ ਅਰਜ਼ੀ ਦੀ ਝਲਕ",
    "submitTo": "ਜਮ੍ਹਾਂ ਕਰੋ",
    "aiWarning": "⚠ ਭਾਰਤੀ ਕਾਨੂੰਨ 'ਤੇ ਆਧਾਰਿਤ AI-ਸਹਾਇਤਾ ਨਾਲ ਤਿਆਰ ਡਰਾਫਟ। ਜਮ੍ਹਾਂ ਕਰਨ ਤੋਂ ਪਹਿਲਾਂ ਜਾਂਚ ਕਰੋ। ਸਾਡੇ ਸਰਵਰ 'ਤੇ ਕੁਝ ਵੀ ਸਟੋਰ ਨਹੀਂ ਹੁੰਦਾ।",
    "translating": "ਅਨੁਵਾਦ ਹੋ ਰਿਹਾ ਹੈ…",
    "availableFull": "22 ਭਾਰਤੀ ਭਾਸ਼ਾਵਾਂ ਵਿੱਚ ਉਪਲਬਧ",
  },
  "as": {
    "appName": "Nyayify",
    "tagline": "বেনামী। বিনামূলীয়া। কোনো উকীলৰ প্ৰয়োজন নাই।",
    "chooseLang": "আপোনাৰ ভাষা বাছনি কৰক",
    "whoAreYou": "আজি আমি কাক সহায় কৰি আছো?",
    "pickProblem": "আমি আপোনাক কি বিষয়ত সহায় কৰিব পাৰো?",
    "knowRights": "আপোনাৰ অধিকাৰসমূহ জানক",
    "listen": "নিৰ্দেশাৱলী শুনক",
    "stopListen": "বন্ধ কৰক",
    "continue": "আগলৈ যাওক",
    "back": "পাছলৈ",
    "tellUs": "কি ঘটিছিল আমাক জনাওক",
    "yourName": "আপোনাৰ নাম (ঐচ্ছিক)",
    "namePh": "আপোনাৰ নাম লিখক বা বেনামী হৈ থাকিবলৈ খালী থৈ দিয়ক",
    "against": "কাৰ বিৰুদ্ধে এই অভিযোগ?",
    "againstPh": "উদাহৰণস্বৰূপ: ঘৰৰ মালিক, কোম্পানী, কৰ্তৃপক্ষ",
    "describe": "কি ঘটিছিল বৰ্ণনা কৰক",
    "describePh": "আপোনাৰ নিজৰ ভাষাত লিখক — তাৰিখ, ধনৰ পৰিমাণ, তেওঁলোকে কি কৈছিল…",
    "generate": "আবেদনখন প্ৰস্তুত কৰক",
    "generating": "আপোনাৰ আবেদনৰ খচৰা তৈয়াৰ কৰা হৈছে…",
    "yourLetter": "আপোনাৰ আনুষ্ঠানিক আবেদন",
    "downloadPdf": "PDF ডাউনলোড কৰক",
    "copyText": "লিখনীটো কপি কৰক",
    "copied": "কপি কৰা হ’ল!",
    "actionPlan": "আপোনাৰ কৰ্মপৰিকল্পনা",
    "reset": "পুনৰ আৰম্ভ কৰক",
    "mic": "ক’বলৈ ইয়াত টিপক",
    "listening": "শুনি থকা হৈছে…",
    "step": "খোজ",
    "of": "ৰ",
    "heroKicker": "কণ্ঠ · সুৰক্ষা · সৰলতা",
    "heroTitle": "আপোনাৰ কণ্ঠ। আপোনাৰ অধিকাৰ। আপোনাৰ ভাষা।",
    "heroBody": "Nyayify প্ৰতিগৰাকী ভাৰতীয় নাগৰিকৰ বাবে এক বিনামূলীয়া, বেনামী আইনী সংগী — ইয়াত প্ৰথমে সঠিক সমাধান দিয়া হয় আৰু প্ৰয়োজন হ'লেহে আনুষ্ঠানিক আবেদনৰ ব্যৱস্থা কৰা হয়।",
    "ctaStart": "এতিয়াই সহায় লওক",
    "ctaLearn": "ই কেনেকৈ কাম কৰে",
    "featSolutionsTitle": "প্ৰথমে সমাধান",
    "featSolutionsBody": "কাগজ-পত্ৰৰ কামৰ আগতে প্ৰকৃত হেল্পলাইন, প'ৰ্টেল আৰু পদক্ষেপসমূহৰ জাননী।",
    "featLangsTitle": "২২ টা ভাৰতীয় ভাষা",
    "featLangsBody": "আপুনি যিটো ভাষাত চিন্তা কৰে, সেই ভাষাতেই কওক, পঢ়ক আৰু লিখক।",
    "featAnonTitle": "১০০% বেনামী",
    "featAnonBody": "কোনো লগ-ইন বা অনুসৰণ (tracking) কৰা নহয়। সকলো তথ্য আপোনাৰ ডিভাইচতে থাকে।",
    "featDraftTitle": "আদালতৰ বাবে উপযোগী খচৰা",
    "featDraftBody": "সঠিক আইন আৰু ধাৰা উল্লেখ কৰি তৈয়াৰ কৰা আনুষ্ঠানিক আবেদনসমূহ।",
    "availableIn": "উপলব্ধ ভাষা",
    "trustLine": "ভাৰতৰ সংবিধানৰ বাবে নিৰ্মিত · সত্যমেভ জয়তে",
    "profileYouthTitle": "যুৱক-যুৱতী আৰু ছাত্ৰ-ছাত্ৰী",
    "profileYouthSub": "১৫ – ২৫ বছৰ · শিক্ষা, চাইবাৰ সুৰক্ষা, প্ৰথম চাকৰি",
    "profileAdultTitle": "কৰ্মৰত প্ৰাপ্তবয়স্ক",
    "profileAdultSub": "২৬ – ৬০ বছৰ · কাম, পৰিয়াল, বাসস্থান, গ্ৰাহক সুৰক্ষা",
    "profileSeniorTitle": "জ্যেষ্ঠ নাগৰিক",
    "profileSeniorSub": "৬০+ বছৰ · সৰল আৰু ডাঙৰ আখৰ, মুখেৰে দিয়া নিৰ্দেশাৱলী",
    "browseByCategory": "বিভাগ অনুসৰি সন্ধান কৰক",
    "allCategories": "সকলো",
    "searchPh": "আপোনাৰ সমস্যাটো ইয়াতে বিচাৰক…",
    "noResults": "কোনো মিল থকা সমস্যা পোৱা নগ’ল। অন্য কিবা শব্দৰে চেষ্টা কৰক।",
    "suggestions": "ক্ষিপ্ৰ পৰামৰ্শ — সংযোগ কৰিবলৈ টিপক",
    "clickToAdd": "যোগ কৰিবলৈ টিপক",
    "helpful": "সহায়ক",
    "notHelpful": "সহায়ক নহয়",
    "thanksFeedback": "ধন্যবাদ — আপোনাৰ মতামত আমাক উন্নত কৰাত সহায় কৰিব।",
    "simpleMode": "সহজ মোড",
    "biggerText": "ডাঙৰ আখৰ",
    "readAloud": "ডাঙৰকৈ পঢ়ি শুনাওক",
    "notNeededBanner": "ভাল খবৰ — এখন আনুষ্ঠানিক চিঠিৰ প্ৰয়োজন নহ’বও পাৰে। ওপৰৰ পদক্ষেপসমূহ অনুসৰণ কৰক।",
    "draftAnyway": "তথাপিও এখন লিখিত আবেদন বিচাৰে নেকি? এখন খচৰা তৈয়াৰ কৰক →",
    "formalPreview": "আনুষ্ঠানিক আবেদনৰ পূৰ্বদৰ্শন",
    "submitTo": "দাখিল কৰক",
    "aiWarning": "⚠ ভাৰতীয় আইনৰ ভিত্তিত AI-সহায়ত প্ৰস্তুত কৰা খচৰা। দাখিল কৰাৰ আগতে পৰীক্ষা কৰক। আমাৰ চাৰ্ভাৰত একোৱে সংৰক্ষিত নহয়।",
    "translating": "অনুবাদ চলি আছে…",
    "availableFull": "22টা ভাৰতীয় ভাষাত উপলব্ধ",
  },
  "mai": {
    "appName": "Nyayify",
    "tagline": "नाम अनाम रहत। नि:शुल्क। कोनो वकील कऽ जरूरत नै।",
    "chooseLang": "अपनी भाषा चुनू",
    "whoAreYou": "आइ हम ककर सहायता करि सकैत छी?",
    "pickProblem": "हम अहाँक कोन समस्या मे मदद कऽ सकैत छी?",
    "knowRights": "अप्पन अधिकार जानू",
    "listen": "मार्गदर्शिका सुनू",
    "stopListen": "रुकू",
    "continue": "आगाँ बढ़ू",
    "back": "पाछाँ",
    "tellUs": "कि भेल, से हमरा बताउ",
    "yourName": "अहाँक नाम (वैकल्पिक)",
    "namePh": "अप्पन नाम लिखू या अनाम रहय लेल खाली छोड़ि दियौ",
    "against": "ई ककर विरुद्ध अछि?",
    "againstPh": "जेना कि: मकान मालिक, कंपनी, अधिकारी",
    "describe": "कि भेल, ओकर वर्णन करू",
    "describePh": "अप्पन शब्द मे — तारीख, राशि, ओ कि कहलनि…",
    "generate": "आवेदन बनाउ",
    "generating": "अहाँक आवेदन तैयार भऽ रहल अछि…",
    "yourLetter": "अहाँक औपचारिक आवेदन",
    "downloadPdf": "PDF डाउनलोड करू",
    "copyText": "टेक्स्ट कॉपी करू",
    "copied": "कॉपी भऽ गेल!",
    "actionPlan": "अहाँक कार्य योजना",
    "reset": "फेहर सँ शुरू करू",
    "mic": "बोलय लेल टैप करू",
    "listening": "सुनि रहल छी…",
    "step": "चरण",
    "of": "कऽ",
    "heroKicker": "आवाज · सुरक्षा · पहुँच",
    "heroTitle": "अहाँक आवाज। अहाँक अधिकार। अहाँक भाषा।",
    "heroBody": "Nyayify प्रत्येक भारतीय नागरिक लेल एकटा नि:शुल्क, अनाम कानूनी साथी अछि — पहलें वास्तविक समाधान, आ कानूनी आवेदन केवल जखन अहाँक जरूरत होय।",
    "ctaStart": "एखने मदद लिअ",
    "ctaLearn": "ई कना काज करैत अछि",
    "featSolutionsTitle": "पहलें समाधान",
    "featSolutionsBody": "कोनो कागजी कार्रवाई सँ पहिने वास्तविक हेल्पलाइन, पोर्टल आ चरण।",
    "featLangsTitle": "२२ भारतीय भाषा",
    "featLangsBody": "ओहि भाषा मे बोलू, पढ़ू आ ड्राफ्ट करू जाहि मे अहाँ सोचैत छी।",
    "featAnonTitle": "१००% अनाम",
    "featAnonBody": "कोनो लॉगिन नै, कोनो ट्रैकिंग नै। सभ किछु अहाँक डिवाइस पर सुरक्षित रहत।",
    "featDraftTitle": "कोर्ट लेल तैयार ड्राफ्ट",
    "featDraftBody": "सटीक एक्ट आ सेक्शन कऽ उल्लेख कऽ कएल गेल औपचारिक आवेदन।",
    "availableIn": "एहि भाषा मे उपलब्ध अछि",
    "trustLine": "भारतक संविधान लेल निर्मित · सत्यमेव जयते",
    "profileYouthTitle": "युवा आ विद्यार्थी",
    "profileYouthSub": "उम्र १५ – २५ · शिक्षा, साइबर सुरक्षा, पहिल नौकरी",
    "profileAdultTitle": "कामकाजी वयस्क",
    "profileAdultSub": "उम्र २६ – ६० · काम, परिवार, आवास, उपभोक्ता",
    "profileSeniorTitle": "वरिष्ठ नागरिक",
    "profileSeniorSub": "उम्र ६०+ · सरल, पैघ अक्षर, बोलिकय मार्गदर्शन",
    "browseByCategory": "श्रेणी अनुसार खोजू",
    "allCategories": "सभ",
    "searchPh": "अप्पन समस्या खोजू…",
    "noResults": "कोनो समस्या नै मिलल। दोसर सर्च कऽ देखू।",
    "suggestions": "त्वरित सुझाव — जोड़य लेल टैप करू",
    "clickToAdd": "जोड़य लेल टैप करू",
    "helpful": "उपयोगी",
    "notHelpful": "उपयोगी नै",
    "thanksFeedback": "धन्यवाद — अहाँक फीडबैक सँ हमरा सुधार मे मदद मिलैत अछि।",
    "simpleMode": "सरल मोड",
    "biggerText": "पैघ अक्षर",
    "readAloud": "बोलिकय पढ़ू",
    "notNeededBanner": "नीक समाचार — औपचारिक पत्रक शायद जरूरत नै अछि। ऊपर देल गेल स्टेप्स कऽ पालन करू।",
    "draftAnyway": "तखनो लिखित आवेदन चाहैत छी? बनाउ →",
    "formalPreview": "औपचारिक आवेदनक झलक",
    "submitTo": "जमा करू",
    "aiWarning": "⚠ भारतीय कानूनक आधार पर AI-सहायतासँ बनल ड्राफ्ट। जमा करबासँ पहिने जाँच करू। हमर सर्वर पर किछु सुरक्षित नहि होइत अछि।",
    "translating": "अनुवाद भ' रहल अछि…",
    "availableFull": "22 भारतीय भाषामे उपलब्ध",
  },
  "sat": {
    "appName": "Nyayify",
    "tagline": "ᱩᱠᱩ ᱛᱟᱦᱮᱸᱱ ᱢᱮ ᱾ ᱢᱟᱜᱽᱬᱟ ᱾ ᱟᱹᱭᱤᱱᱡᱤᱵᱤ ᱵᱟᱝ ᱠᱚ ᱞᱟᱹᱠᱛᱤᱭᱟ ᱾",
    "chooseLang": "ᱟᱢᱟᱜ ᱯᱟᱹᱨᱥᱤ ᱵᱟᱪᱷᱟᱣ ᱢᱮ",
    "whoAreYou": "ᱛᱮᱦᱮᱧ ᱫᱚ ᱚᱠᱚᱭ ᱞᱮ ᱜᱚᱲᱚᱣᱟᱭ ᱠᱟᱱᱟ?",
    "pickProblem": "ᱟᱞᱮ ᱪᱮᱫ ᱨᱮ ᱜᱚᱲᱚ ᱞᱮ ᱮᱢ ᱫᱟᱲᱮᱭᱟᱢᱟ?",
    "knowRights": "ᱟᱢᱟᱜ ᱚᱭᱫᱟᱹᱨ ᱠᱚ ᱵᱟᱰᱟᱭ ᱢᱮ",
    "listen": "ᱫᱤᱥᱟᱹ-ᱩᱫᱩᱜ ᱟᱸᱡᱚᱢ ᱢᱮ",
    "stopListen": "ᱛᱷᱩᱠᱩᱢ",
    "continue": "ᱞᱟᱦᱟᱜ ᱢᱮ",
    "back": "ᱛᱟᱭᱚᱢ",
    "tellUs": "ᱪᱮᱫ ᱪᱤᱠᱟᱹ ᱟᱠᱟᱱᱟ ᱞᱟᱹᱭ ᱟᱞᱮ ᱢᱮ",
    "yourName": "ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ (ᱢᱚᱱᱮ ᱠᱷᱟᱱ)",
    "namePh": "ᱟᱢᱟᱜ ᱧᱩᱛᱩᱢ ᱥᱮ ᱩᱠᱩ ᱛᱟᱦᱮᱸᱱ ᱞᱟᱹᱜᱤᱫ ᱠᱷᱟᱹᱞᱤ ᱜᱮ ᱵᱟᱹᱜᱤᱭᱟᱜ ᱢᱮ",
    "against": "ᱱᱚᱣᱟ ᱫᱚ ᱚᱠᱚᱭ ᱵᱤᱨᱩᱫᱽ ᱨᱮ?",
    "againstPh": "ᱡᱮᱞᱮᱠᱟ- ᱚᱲᱟᱜ ᱢᱟᱹᱞᱤᱠ, ᱠᱚᱢᱯᱟᱱᱤ, ᱟᱹᱢᱟᱹᱞᱤᱭᱟᱹ",
    "describe": "ᱪᱮᱫ ᱦᱩᱭ ᱟᱠᱟᱱᱟ ᱚᱱᱟ ᱵᱟᱵᱚᱛ ᱚᱞ ᱢᱮ",
    "describePh": "ᱟᱢᱟᱜ ᱟᱹᱲᱟᱹ ᱛᱮ ᱚᱞ ᱢᱮ — ᱢᱟᱹᱦᱤᱛ, ᱴᱟᱠᱟ-ᱯᱩᱭᱥᱟᱹ, ᱩᱱᱠᱩ ᱪᱮᱫ ᱠᱚ ᱢᱮᱱ ᱟᱠᱟᱫᱟ…",
    "generate": "ᱫᱚᱨᱠᱷᱟᱥᱛᱚ ᱛᱮᱭᱟᱨ ᱢᱮ",
    "generating": "ᱟᱢᱟᱜ ᱫᱚᱨᱠᱷᱟᱥᱛᱚ ᱰᱨᱟᱯᱷᱴ ᱦᱩᱭᱩᱜ ᱠᱟᱱᱟ…",
    "yourLetter": "ᱟᱢᱟᱜ ᱨᱟᱡᱽᱟᱹᱨᱤ ᱫᱚᱨᱠᱷᱟᱥᱛᱚ",
    "downloadPdf": "PDF ᱰᱟᱣᱩᱱᱞᱚᱰ ᱢᱮ",
    "copyText": "ᱚᱞ ᱠᱚᱯᱤ ᱢᱮ",
    "copied": "ᱠᱚᱯᱤ ᱮᱱᱟ!",
    "actionPlan": "ᱟᱢᱟᱜ ᱠᱟᱹᱢᱤ ᱦᱚᱨᱟ",
    "reset": "ᱮᱛᱚᱦᱚᱵ ᱠᱷᱚᱱ ᱮᱦᱚᱵ ᱢᱮ",
    "mic": "ᱨᱚᱲ ᱞᱟᱹᱜᱤᱫ ᱚᱛᱟ ᱢᱮ",
    "listening": "ᱟᱸᱡᱚᱢᱮᱫᱟ…",
    "step": "ᱛᱷᱟᱨ",
    "of": "ᱨᱮᱱᱟᱜ",
    "heroKicker": "ᱟᱲᱟᱝ · ᱥᱩᱨᱚᱠᱷᱤᱭᱟᱹ · ᱥᱮᱴᱮᱨ",
    "heroTitle": "ᱟᱢᱟᱜ ᱟᱲᱟᱝ ᱾ ᱟᱢᱟᱜ ᱚᱭᱫᱟᱹᱨ ᱾ ᱟᱢᱟᱜ ᱯᱟᱹᱨᱥᱤ ᱾",
    "heroBody": "Nyayify ᱫᱚ ᱥᱤᱧᱚᱛ ᱨᱤᱱ ᱡᱚᱛᱚ ᱱᱟᱜᱟᱨᱤᱭᱟᱹ ᱠᱚ ᱞᱟᱹᱜᱤᱫ ᱢᱤᱫ ᱢᱟᱜᱽᱬᱟ, ᱩᱠᱩ ᱟᱹᱭᱤᱱ ᱜᱚᱲᱚᱭᱤᱡ ᱠᱟᱱᱟᱭ — ᱞᱟᱦᱟ ᱛᱮ ᱥᱟᱹᱨᱤ ᱥᱚᱞᱦᱮ, ᱞᱟᱹᱠᱛᱤ ᱯᱟᱲᱟᱣ ᱞᱮᱱ ᱠᱷᱟᱱ ᱮᱱᱟᱝ ᱫᱚᱨᱠᱷᱟᱥᱛᱚ ᱾",
    "ctaStart": "ᱱᱤᱛᱚᱜ ᱜᱮ ᱜᱚᱲᱚ ᱦᱟᱛᱟᱣ ᱢᱮ",
    "ctaLearn": "ᱱᱚᱣᱟ ᱪᱮᱫ ᱞᱮᱠᱟ ᱠᱟᱹᱢᱤᱭᱟ",
    "featSolutionsTitle": "ᱥᱚᱞᱦᱮ ᱞᱟᱦᱟ",
    "featSolutionsBody": "ᱡᱟᱦᱟᱸᱱᱟᱜ ᱠᱟᱜᱚᱡᱽ ᱠᱟᱹᱢᱤ ᱢᱟᱲᱟᱝ ᱨᱮ ᱥᱟᱹᱨᱤ ᱦᱮᱞᱯᱞᱟᱭᱤᱱ, ᱯᱳᱨᱴᱟᱞ ᱟᱨ ᱛᱷᱟᱨ ᱠᱚ ᱾",
    "featLangsTitle": "᱒᱒ ᱜᱚᱴᱟᱝ ᱥᱤᱧᱚᱛᱤᱭᱟᱹ ᱯᱟᱹᱨᱥᱤ",
    "featLangsBody": "ᱟᱢ ᱡᱟᱦᱟᱸ ᱯᱟᱹᱨᱥᱤ ᱛᱮᱢ ᱵᱷᱟᱹᱵᱤᱭᱟ, ᱚᱱᱟ ᱛᱮᱜᱮ ᱨᱚᱲ, ᱯᱟᱲᱦᱟᱣ ᱟᱨ ᱰᱨᱟᱯᱷᱴ ᱢᱮ ᱾",
    "featAnonTitle": "᱑᱐᱐% ᱩᱠᱩ",
    "featAnonBody": "ᱞᱚᱜᱽ-ᱤᱱ ᱵᱟᱹᱱᱩᱜᱼᱟ, ᱴᱨᱟᱠᱤᱝ ᱵᱟᱹᱱᱩᱜᱼᱟ ᱾ ᱡᱚᱛᱚᱣᱟᱜ ᱟᱢᱟᱜ ᱰᱮᱵᱷᱟᱭᱤᱥ ᱨᱮᱜᱮ ᱛᱟᱦᱮᱸᱱᱟ ᱾",
    "featDraftTitle": "ᱠᱳᱨᱴ ᱞᱟᱹᱜᱤᱫ ᱰᱨᱟᱯᱷᱴ",
    "featDraftBody": "ᱥᱟᱹᱨᱤ ᱮᱠᱴ (Act) ᱟᱨ ᱥᱮᱠᱥᱚᱱ (Section) ᱚᱞ ᱠᱟᱛᱮ ᱵᱮᱱᱟᱣ ᱟᱠᱟᱱ ᱫᱚᱨᱠᱷᱟᱥᱛᱚ ᱾",
    "availableIn": "ᱱᱚᱣᱟ ᱨᱮ ᱧᱟᱢᱚᱜᱼᱟ",
    "trustLine": "ᱥᱤᱧᱚᱛ ᱨᱮᱱᱟᱜ ᱥᱚᱢᱵᱤᱫᱷᱟᱱ ᱞᱟᱹᱜᱤᱫ ᱵᱮᱱᱟᱣ ᱟᱠᱟᱱᱟ · सत्यमेव जयते",
    "profileYouthTitle": "ᱡᱩᱣᱟᱹᱱ ᱟᱨ ᱯᱟᱹᱴᱷᱩᱣᱟᱹ ᱠᱚ",
    "profileYouthSub": "ᱩᱢᱮᱨ ᱑᱕ – ᱒᱕ · ᱥᱮᱪᱮᱫ, ᱥᱟᱭᱵᱟᱨ ᱥᱩᱨᱚᱠᱷᱤᱭᱟᱹ, ᱯᱩᱭᱞᱩ ᱠᱟᱹᱢᱤ",
    "profileAdultTitle": "ᱠᱟᱹᱢᱤᱭᱟᱹ ᱦᱚᱲ ᱠᱚ",
    "profileAdultSub": "ᱩᱢᱮᱨ ᱒᱖ – ᱖᱐ · ᱠᱟᱹᱢᱤ, ᱜᱷᱟᱨᱚᱸᱡᱽ, ᱚᱲᱟᱜ, ᱠᱷᱟᱹᱣᱴᱤᱭᱟᱹ",
    "profileSeniorTitle": "ᱵᱟᱹᱭᱨᱟᱹ ᱱᱟᱜᱟᱨᱤᱭᱟᱹ ᱠᱚ",
    "profileSeniorSub": "ᱩᱢᱮᱨ ᱖᱐+ · ᱟᱞᱜᱟ, ᱢᱟᱨᱟᱝ ᱚᱞ, ᱨᱚᱲ ᱛᱮ ᱱᱤᱨᱫᱮᱥ",
    "browseByCategory": "ᱛᱷᱚᱠ ᱞᱮᱠᱟᱛᱮ ᱥᱮᱸᱫᱽᱨᱟᱭ ᱢᱮ",
    "allCategories": "ᱡᱚᱛᱚ",
    "searchPh": "ᱟᱢᱟᱜ ᱮᱴᱠᱮᱴᱚᱬᱮ ᱥᱮᱸᱫᱽᱨᱟᱭ ᱢᱮ…",
    "noResults": "ᱱᱚᱣᱟ ᱞᱮᱠᱟᱱ ᱮᱴᱠᱮᱴᱚᱬᱮ ᱵᱟᱝ ᱧᱟᱢ ᱞᱮᱱᱟ ᱾ ᱮᱴᱟᱜ ᱞᱮᱠᱟ ᱥᱮᱸᱫᱽᱨᱟᱭ ᱢᱮ ᱾",
    "suggestions": "ᱞᱚᱜᱚᱱ ᱥᱩᱡᱷᱟᱹᱣ ᱠᱚ — ᱥᱮᱞᱮᱫ ᱞᱟᱹᱜᱤᱫ ᱚᱛᱟ ᱢᱮ",
    "clickToAdd": "ᱥᱮᱞᱮᱫ ᱞᱟᱹᱜᱤᱫ ᱚᱛᱟ ᱢᱮ",
    "helpful": "ᱜᱚᱲᱚᱣᱟᱱ",
    "notHelpful": "ᱵᱟᱝ ᱜᱚᱲᱚᱣᱟᱱ",
    "thanksFeedback": "ᱥᱟᱨᱦᱟᱣ — ᱟᱢᱟᱜ ᱢᱚᱛᱚᱢᱚᱛ ᱟᱞᱮ ᱥᱩᱫᱷᱟᱹᱨᱚᱜ ᱨᱮ ᱜᱚᱲᱚ ᱞᱮᱭᱟ ᱾",
    "simpleMode": "ᱟᱞᱜᱟ ᱢᱳᱰ",
    "biggerText": "ᱢᱟᱨᱟᱝ ᱚᱞ",
    "readAloud": "ᱡᱚᱨ ᱛᱮ ᱯᱟᱲᱦᱟᱣ ᱢᱮ",
    "notNeededBanner": "ᱱᱟᱯᱟᱭ ᱠᱷᱚᱵᱚᱨ — ᱨᱟᱡᱽᱟᱹᱨᱤ ᱪᱤᱴᱷᱤ ᱨᱮᱱᱟᱜ ᱞᱟᱹᱠᱛᱤ ᱵᱟᱹᱱᱩᱜ ᱠᱟᱱᱟ ᱾ ᱪᱮᱛᱟᱱ ᱨᱮᱱᱟᱜ ᱛᱷᱟᱨ ᱠᱚ ᱯᱟᱸᱡᱟ ᱢᱮ ᱾",
    "draftAnyway": "ᱮᱱᱦᱚᱸ ᱚᱞ ᱟᱠᱟᱱ ᱫᱚᱨᱠᱷᱟᱥᱛᱚ ᱞᱟᱹᱠᱛᱤᱭᱟ? ᱢᱤᱫᱴᱟᱹᱝ ᱰᱨᱟᱯᱷᱴ ᱢᱮ →",
    "formalPreview": "ᱠᱟᱹᱨᱛᱚ ᱚᱨᱡᱤ ᱨᱮᱭᱟᱜ ᱡᱷᱚᱞᱚᱠ",
    "submitTo": "ᱡᱚᱢᱟ ᱢᱮ",
    "aiWarning": "⚠ ᱦᱤᱸᱫᱩᱥᱛᱟᱱ ᱟᱭᱤᱱ ᱨᱮᱭᱟᱜ ᱟᱫᱷᱟᱨ ᱨᱮ AI ᱛᱮ ᱛᱮᱭᱟᱨ ᱟᱠᱟᱱ ᱰᱨᱟᱯᱷᱴ ᱾ ᱡᱚᱢᱟ ᱨᱮᱭᱟᱜ ᱞᱟᱦᱟ ᱧᱮᱞ ᱢᱮ ᱾ ᱟᱞᱮᱭᱟᱜ ᱥᱟᱨᱣᱟᱨ ᱨᱮ ᱡᱟᱦᱟᱸᱭ ᱵᱟᱝ ᱥᱟᱺᱭᱛᱮ ᱛᱚᱨ ᱾",
    "translating": "ᱛᱚᱨᱡᱚᱢᱟ ᱦᱩᱭ ᱠᱟᱱᱟ…",
    "availableFull": "22 ᱦᱤᱸᱫᱩᱥᱛᱟᱱ ᱯᱟᱹᱨᱥᱤ ᱨᱮ ᱧᱟᱢ ᱦᱩᱭᱩᱜ ᱠᱟᱱᱟ",
  },
  "kok": {
    "appName": "Nyayify",
    "tagline": "निनावी. फु़कट. वकि लाची गरज ना.",
    "chooseLang": "तुमची भास वेंचून काडात",
    "whoAreYou": "आज आमि कोणाक आदार दिवचे?",
    "pickProblem": "आमि तुमकां कसली मदत करूं येता?",
    "knowRights": "तुमचे हक्क जाणून घेयात",
    "listen": "मार्गदर्शक आयकात",
    "stopListen": "थांबयात",
    "continue": "फुडें वचात",
    "back": "फाटीं",
    "tellUs": "कितें जालें तें सांगात",
    "yourName": "तुमचें नांव (ऐच्छिक)",
    "namePh": "तुमचें नांव वा निनावी रावपा खातीर रिकामें सोडा",
    "against": "हैं कोणाचे आड आसा?",
    "againstPh": "उदा. घरधनी, कंपनी, अधिकारी",
    "describe": "कितें जालें तें विस्कटावन सांगात",
    "describePh": "तुमच्या उतरांनी — तारखो, पयशे, ते कितें म्हणले…",
    "generate": "अर्ज तयार करात",
    "generating": "तुमचो अर्ज तयार जाता…",
    "yourLetter": "तुमचो रितसर अर्ज",
    "downloadPdf": "PDF डाऊनलोड करात",
    "copyText": "मजकूर कॉपी करात",
    "copied": "कॉपी केलें!",
    "actionPlan": "तुमची कृती येवजण",
    "reset": "परतून सुरवात करात",
    "mic": "बोलपा खातीर टॅप करात",
    "listening": "आयकता…",
    "step": "पायरी",
    "of": "पैकी",
    "heroKicker": "आवाज · सुरक्षा · प्रवेश",
    "heroTitle": "तुमचो आवाज. तुमचे हक्क. तुमची भास.",
    "heroBody": "Nyayify हें दर एका भारतीय नागरिका खातीर एक मोफत आनी निनावी कायदेशीर सांगाती — पयलीं खरे उपाय, आनी गरज पडल्यारच रितसर अर्ज.",
    "ctaStart": "आतां मदत घेयात",
    "ctaLearn": "हें कशें काम करता",
    "featSolutionsTitle": "पयलीं उपाय",
    "featSolutionsBody": "कसल्याय कागदपत्रां पयलीं खरे हेल्पलाईन, पोर्टल आनी उपाय.",
    "featLangsTitle": "२२ भारतीय भासो",
    "featLangsBody": "ज्या भाशेंत तुमी विचार करतात, त्याच भाशेंत उलयोत, वाचात आनी मसुदो तयार करात.",
    "featAnonTitle": "१००% निनावी",
    "featAnonBody": "लॉगिन ना, ट्रॅकिंग ना. सगळें तुमच्या डिव्हायसाचेरच उरता.",
    "featDraftTitle": "कोर्टा खातीर तयार अर्ज",
    "featDraftBody": "योग्य कलम आनी कायद्याचो उल्लेख करून तयार केल्लें रितसर अर्ज.",
    "availableIn": "ह्या भासांनी उपलब्ध",
    "trustLine": "भारताच्या संविधाना खातीर तयार केल्लें · सत्यमेव जयते",
    "profileYouthTitle": "तरणाटे आनी विद्यार्थी",
    "profileYouthSub": "पिराय १५ – २५ · शिक्षण, सायबर सुरक्षा, पयली नोकरी",
    "profileAdultTitle": "नोकरी-धंदो करपी",
    "profileAdultSub": "पिराय २६ – ६० · काम, कुटुंब, घर, गिरायक हक्क",
    "profileSeniorTitle": "ज्येष्ठ नागरिक",
    "profileSeniorSub": "पिराय ६०+ · सोपी आनी व्हड अक्षरां, आयकुपा सारकीं मार्गदर्शिका",
    "browseByCategory": "शाखां प्रमाणे सोदात",
    "allCategories": "सगळे",
    "searchPh": "तुमची समस्या सोदात…",
    "noResults": "कसलेच निकाल मेळ्ळे नात. वेगळें सोदून पळयात.",
    "suggestions": "रोखडे सुचोवणे — जोडपा खातीर टॅप करात",
    "clickToAdd": "जोडपा खातीर टॅप करात",
    "helpful": "उपयोगी",
    "notHelpful": "उपयोगी ना",
    "thanksFeedback": "देव बरें करूं — तुमच्या प्रतिसादाक लागून आमकां सुदारणा करपाक मदत जाता.",
    "simpleMode": "सोपी पद्धत",
    "biggerText": "व्हड अक्षरां",
    "readAloud": "गोंयकारान वाचून दाखयात",
    "notNeededBanner": "बरी खबर — रितसर पत्राची गरज नासूं येता. वयर दिल्लयो पायऱ्यो पाळात.",
    "draftAnyway": "तरी लेगीत बरयल्लो अर्ज जाय? मसुदो तयार करात →",
    "formalPreview": "अधिकृत अर्जाची झलक",
    "submitTo": "सादर करात",
    "aiWarning": "⚠ भारतीय कायद्याचेर आदारीत AI-आदारान तयार केल्लो मसुदो. सादर करचे आदीं तपासात. आमच्या सर्व्हरार कांयच सांठोवन दवरनात.",
    "translating": "अणकार जातलो…",
    "availableFull": "22 भारतीय भासांनी उपलब्ध",
  },
  "sd": {
    "appName": "Nyayify",
    "tagline": "گمنام. مفت. ڪنهن وڪيل جي ضرورت ناهي.",
    "chooseLang": "پنهنجي ٻولي چونڊيو",
    "whoAreYou": "اڄ اسان ڪنهن جي مدد ڪري رهيا آهيون؟",
    "pickProblem": "اسان توهان جي ڪهڙي مدد ڪري سگهون ٿا؟",
    "knowRights": "پنهنجا حق ڄاڻو",
    "listen": "رهنمائي ٻڌو",
    "stopListen": "بند ڪريو",
    "continue": "جاري رکو",
    "back": "واپس",
    "tellUs": "اسان کي ٻڌايو ته ڇا ٿيو",
    "yourName": "توهان جو نالو (اختياري)",
    "namePh": "توهان جو نالو يا گمنام رهڻ لاءِ خالي ڇڏيو",
    "against": "هي ڪنهن جي خلاف آهي؟",
    "againstPh": "مثال طور: مالڪ مڪان، ڪمپني، اختياريون",
    "describe": "جيڪو ٿيو ان جي وضاحت ڪريو",
    "describePh": "پنهنجي لفظن ۾ — تاريخون، رقمون، جيڪو هنن چيو…",
    "generate": "درخواست تيار ڪريو",
    "generating": "توهان جي درخواست لکي رهيا آهيون…",
    "yourLetter": "توهان جي باضابطا درخواست",
    "downloadPdf": "PDF ڊائون لوڊ ڪريو",
    "copyText": "متن ڪاپي ڪريو",
    "copied": "ڪاپي ٿي ويو!",
    "actionPlan": "توهان جي عملي رٿا",
    "reset": "شروع کان شروع ڪريو",
    "mic": "ڳالهائڻ لاءِ ٽيپ ڪريو",
    "listening": "ٻڌي رهيا آهيون…",
    "step": "قدم",
    "of": "جو",
    "heroKicker": "آواز · تحفظ · رسائي",
    "heroTitle": "توهان جو آواز. توهان جا حق. توهان جي ٻولي.",
    "heroBody": "Nyayify هر هندستاني شهري لاءِ هڪ مفت، گمنام قانوني ساٿي آهي — پهرين حقيقي حل، ۽ باضابطا درخواستون صرف تڏهن جڏهن توهان کي ضرورت هجي.",
    "ctaStart": "هاڻي مدد حاصل ڪريو",
    "ctaLearn": "هي ڪيئن ڪم ڪري ٿو",
    "featSolutionsTitle": "پهرين حل",
    "featSolutionsBody": "ڪنهن به ڪاغذي ڪارروائي کان اڳ حقيقي هيلپ لائنز، پورٽلز ۽ قدم.",
    "featLangsTitle": "22 هندستاني ٻوليون",
    "featLangsBody": "ان ٻوليءَ ۾ ڳالهايو، پڙهو ۽ لکو جنهن ۾ توهان سوچيو ٿا.",
    "featAnonTitle": "100% گمنام",
    "featAnonBody": "ڪو به لاگ ان يا ٽريڪنگ ناهي. هر شيءِ توهان جي ڊوائيس تي رهي ٿي.",
    "featDraftTitle": "عدالت لاءِ تيار مسودا",
    "featDraftBody": "صحيح ايڪٽ ۽ سيڪشن جي حوالي سان تيار ڪيل باضابطا درخواستون.",
    "availableIn": "تي دستياب آهي",
    "trustLine": "هندستان جي آئين لاءِ تيار ڪيل · सत्यमेव जयते",
    "profileYouthTitle": "نوجوان ۽ شاگرد",
    "profileYouthSub": "عمر 15 – 25 · تعليم، سائبر تحفظ، پهريون نوڪري",
    "profileAdultTitle": "نوڪري ڪندڙ بالغن",
    "profileAdultSub": "عمر 26 – 60 · ڪم، خاندان، رهائش، صارفين جا مسئلا",
    "profileSeniorTitle": "بزرگ شهري",
    "profileSeniorSub": "عمر 60+ · سادو، وڏو متن، زباني رهنمائي",
    "browseByCategory": "زمري موجب ڳوليو",
    "allCategories": "سڀ",
    "searchPh": "پنهنجو مسئلو ڳوليو…",
    "noResults": "ڪوبه ملندڙ مسئلو ناهي. ڪنهن ٻي ڳولا جي ڪوشش ڪريو.",
    "suggestions": "تڪڙا مشورا — شامل ڪرڻ لاءِ ٽيپ ڪريو",
    "clickToAdd": "شامل ڪرڻ لاءِ ٽيپ ڪريو",
    "helpful": "مددگار",
    "notHelpful": "مددگار نه آهي",
    "thanksFeedback": "توهان جي مهرباني — توهان جي راءِ اسان کي بهتر بنائڻ ۾ مدد ڪري ٿي.",
    "simpleMode": "سادو موڊ",
    "biggerText": "وڏو متن",
    "readAloud": "وڏي آواز ۾ پڙهو",
    "notNeededBanner": "خوشخبري — شايد باضابطا خط جي ضرورت ناهي. مٿي ڏنل قدمن تي عمل ڪريو.",
    "draftAnyway": "پوءِ به لکت ۾ درخواست چاهيو ٿا؟ ته پوءِ مسودو تيار ڪريو →",
    "formalPreview": "رسمي درخواست جو پيش نظارو",
    "submitTo": "جمع ڪريو",
    "aiWarning": "⚠ ھندستاني قانون جي بنياد تي AI جي مدد سان تيار ٿيل مسودو. جمع ڪرڻ کان اڳ جائزو وٺو. اسان جي سرور تي ڪجھ به محفوظ نه ٿو ٿئي.",
    "translating": "ترجمو ٿي رهيو آهي…",
    "availableFull": "22 ھندستاني ٻولين ۾ موجود",
  },
  "ne": {
    "appName": "Nyayify",
    "tagline": "बेनामी। नि:शुल्क। कुनै वकिलको आवश्यकता छैन।",
    "chooseLang": "आफ्नो भाषा छान्नुहोस्",
    "whoAreYou": "आज हामी कसलाई सहयोग गर्दैछौं?",
    "pickProblem": "हामी तपाईंलाई केमा मद्दत गर्न सक्छौं?",
    "knowRights": "आफ्नो अधिकार जान्नुहोस्",
    "listen": "गाइड सुन्नुहोस्",
    "stopListen": "रोक्नुहोस्",
    "continue": "जारी राख्नुहोस्",
    "back": "पछि",
    "tellUs": "के भएको थियो हामीलाई भन्नुहोस्",
    "yourName": "तपाईंको नाम (ऐच्छिक)",
    "namePh": "तपाईंको नाम वा बेनामी रहन खाली छोड्नुहोस्",
    "against": "यो कसको विरुद्ध हो?",
    "againstPh": "जस्तै: घरबेटी, कम्पनी, अधिकारी",
    "describe": "के भएको थियो व्याख्या गर्नुहोस्",
    "describePh": "आफ्नै शब्दमा — मिति, रकम, उनीहरूले के भने…",
    "generate": "निवेदन तयार गर्नुहोस्",
    "generating": "तपाईंको निवेदनको मस्यौदा तयार हुँदैछ…",
    "yourLetter": "तपाईंको औपचारिक निवेदन",
    "downloadPdf": "PDF डाउनलोड गर्नुहोस्",
    "copyText": "टेक्स्ट कपी गर्नुहोस्",
    "copied": "कपी गरियो!",
    "actionPlan": "तपाईंको कार्य योजना",
    "reset": "फेरि सुरु गर्नुहोस्",
    "mic": "बोल्नको लागि ट्याप गर्नुहोस्",
    "listening": "सुन्दैछ…",
    "step": "चरण",
    "of": "को",
    "heroKicker": "आवाज · सुरक्षा · पहुँच",
    "heroTitle": "तपाईंको आवाज। तपाईंको अधिकार। तपाईंको भाषा।",
    "heroBody": "Nyayify प्रत्येक भारतीय नागरिकको लागि एक नि:शुल्क, बेनामी कानुनी सहयोगी हो — पहिले वास्तविक समाधान, आवश्यक पर्दा मात्रै औपचारिक निवेदन।",
    "ctaStart": "अहिले नै मद्दत लिनुहोस्",
    "ctaLearn": "यसले कसरी काम गर्छ",
    "featSolutionsTitle": "पहिले समाधान",
    "featSolutionsBody": "कागजी कार्य भन्दा पहिले वास्तविक हेल्पलाइन, पोर्टल र चरणहरू।",
    "featLangsTitle": "२२ भारतीय भाषाहरू",
    "featLangsBody": "तपाईंले सोच्ने भाषामै बोल्नुहोस्, पढ्नुहोस् र मस्यौदा तयार गर्नुहोस्।",
    "featAnonTitle": "१००% बेनामी",
    "featAnonBody": "कुनै लगइन छैन, कुनै ट्रयाकिङ छैन। सबै कुरा तपाईंको उपकरणमै रहन्छ।",
    "featDraftTitle": "अदालतको लागि तयार मस्यौदा",
    "featDraftBody": "सटीक ऐन र दफा उल्लेख गरिएको अनुकूलित औपचारिक निवेदन।",
    "availableIn": "उपलब्ध छ",
    "trustLine": "भारतको संविधानको लागि निर्मित · सत्यमेव जयते",
    "profileYouthTitle": "युवा र विद्यार्थी",
    "profileYouthSub": "उमेर १५ – २५ · शिक्षा, साइबर सुरक्षा, पहिलो जागिर",
    "profileAdultTitle": "कामकाजी वयस्क",
    "profileAdultSub": "उमेर २६ – ६० · काम, परिवार, आवास, उपभोक्ता",
    "profileSeniorTitle": "जेष्ठ नागरिक",
    "profileSeniorSub": "उमेर ६०+ · सरलीकृत, ठूला अक्षर, मौखिक मार्गदर्शन",
    "browseByCategory": "कोटि अनुसार ब्राउज गर्नुहोस्",
    "allCategories": "सबै",
    "searchPh": "आफ्नो समस्या खोज्नुहोस्…",
    "noResults": "कुनै पनि मुद्दा फेला परेन। अर्को खोजी प्रयास गर्नुहोस्।",
    "suggestions": "द्रुत सुझावहरू — थप्नको लागि ट्याप गर्नुहोस्",
    "clickToAdd": "थप्नको लागि ट्याप गर्नुहोस्",
    "helpful": "उपयोगी",
    "notHelpful": "उपयोगी छैन उपयोगी",
    "thanksFeedback": "धन्यवाद — तपाईंको प्रतिक्रियाले हामीलाई सुधार गर्न मद्दत गर्दछ।",
    "simpleMode": "साधारण मोड",
    "biggerText": "ठूलो अक्षर",
    "readAloud": "ठूलो स्वरले पढ्नुहोस्",
    "notNeededBanner": "खुसीको खबर — औपचारिक पत्रको आवश्यकता नहुन सक्छ। माथिका चरणहरू पछ्याउनुहोस्।",
    "draftAnyway": "अझै पनि लिखित निवेदन चाहनुहुन्छ? जे भए पनि एउटा मस्यौदा तयार गर्नुहोस् →",
    "formalPreview": "औपचारिक निवेदनको पूर्वावलोकन",
    "submitTo": "पेस गर्नुहोस्",
    "aiWarning": "⚠ भारतीय कानुनमा आधारित AI-सहायताबाट तयार पारिएको मस्यौदा। पेस गर्नुअघि जाँच गर्नुहोस्। हाम्रो सर्भरमा केही पनि सुरक्षित हुँदैन।",
    "translating": "अनुवाद हुँदैछ…",
    "availableFull": "22 भारतीय भाषामा उपलब्ध",
  },
  "ks": {
    "appName": "Nyayify",
    "tagline": "गुपिथ. मुफ़्त. वकीलुच ज़रूरत छि ने.",
    "chooseLang": "पनन ज़बान चुनिव",
    "whoAreYou": "अज़ क्यस करव मदद?",
    "pickProblem": "असि क्यथ मन्ज़ ह्यकव तुहंज़ मदद करित़?",
    "knowRights": "पनन हक़ ज़ानिव",
    "listen": "राहनुमाई बुज़िव",
    "stopListen": "रुकिव",
    "continue": "ब्रोंह पकिव",
    "back": "पछ क्युन",
    "tellUs": "असि वनिव क्यिा गछ?",
    "yourName": "तुहुंद नाव (मर्ज़ी मुत़ाबिक़)",
    "namePh": "पनुन नाव या गुपिथ रोज़न खत़र त्राइव खाली",
    "against": "यि छि कस खिलाफ़?",
    "againstPh": "मसलन: मकालदार, कंपनी, सरकारी इदारा",
    "describe": "यि गछ तमिच वज़ाहत करिव",
    "describePh": "पनन लफ्ज़न मन्ज़ — तारीक, रकम, तिमव क्या वोन…",
    "generate": "दर्खास्त बनाविव",
    "generating": "तुहंज़ि दरखास्तुक मसौद तय्यार गछ़ान…",
    "yourLetter": "तुहुंद बा-ज़ाबता दरखास्त",
    "downloadPdf": "PDF डाउनलोड करिव",
    "copyText": "लिखिथ नक़ल करिव",
    "copied": "नक़ल कोरमुत़!",
    "actionPlan": "तुहुंद अमली मंसूब",
    "reset": "नवि सरि शुरू करिव",
    "mic": "बोलन खत़र छुये",
    "listening": "बुज़ान…",
    "step": "मरहला",
    "of": "यिमुक",
    "heroKicker": "आवाज़ · हिफ़ाज़त · रसाई",
    "heroTitle": "तुहंज़ि आवाज़. तुहुंद हक़. तुहंज़ ज़बान.",
    "heroBody": "Nyayify छु प्रत्यक हिंदुस्तानी शहरिय खत़र अख मुफ़्त त़े गुपिथ क़ानूनी साथी — गोड असली हल, त़े बा-ज़ाबता दरखास्त त़िहल़े यलि ज़रूरत आसि.",
    "ctaStart": "वुनुय मदद हासिल करिव",
    "ctaLearn": "यि कथ पाज़ि करान काम",
    "featSolutionsTitle": "गोड हल",
    "featSolutionsBody": "काग़ज़ी कारव़ाई ब्रोंह असली हेल्पलाइन, पोर्टल त़े मरहले.",
    "featLangsTitle": "२२ हिंदुस्तानी ज़बान",
    "featLangsBody": "तमि ज़बानि मन्ज़ बोलिव, परिव त़े लिखिव यथ मन्ज़ तुह्य सोचान छि.",
    "featAnonTitle": "१००% गुपिथ",
    "featAnonBody": "न लॉगिन, न ट्रैकिंग. सारुय छु तुहंदिस डिवाइसस प्यठ रोज़ान.",
    "featDraftTitle": "अदालतय खत़र तय्यार मसौद",
    "featDraftBody": "मुकम्मल एक्ट त़े सेक्शन हुंद हवाला दित़ बा-ज़ाबता दरखास्त.",
    "availableIn": "यथ मन्ज़ दस्तयाब",
    "trustLine": "भारतक आईन खत़र बनोवमुत़ · सत्यमेव जयते",
    "profileYouthTitle": "जवान त़े तुलबा",
    "profileYouthSub": "उम्र १५ – २५ · त़लीम, साइबर हिफ़ाज़त, गोडन्यिक नौकरी",
    "profileAdultTitle": "काम करन व़ालि बालिग़",
    "profileAdultSub": "उम्र २६ – ६० · काम, खानदान, मकान, सारिफ़",
    "profileSeniorTitle": "बुज़ुर्ग शहरी",
    "profileSeniorSub": "उम्र ६०+ · आसान, बड अक्षर, बोलिथ राहनुमाई",
    "browseByCategory": "ज़ातस मुत़ाबिक़ छानिव",
    "allCategories": "सोरुय",
    "searchPh": "पनुन मसला त़ांडिव…",
    "noResults": "केंह मसला मिल्योव न. बियि कोशिश करिव.",
    "suggestions": "तीज़ मशवरि — शामिल करन खत़र छुये",
    "clickToAdd": "शामिल करन खत़र छुये",
    "helpful": "फायदामंद",
    "notHelpful": "फायदामंद न",
    "thanksFeedback": "शुक्रिया — तुहुंद मशवरुह छु असि बेहतर बननस मन्ज़ मदद करान.",
    "simpleMode": "आसान तरीका",
    "biggerText": "बड अक्षर",
    "readAloud": "ज़ोर स़ांद परिव",
    "notNeededBanner": "खशखबरी — बा-ज़ाबता चिट्ठी लिखनच ज़रूरत शायद आसि न. ह्यरि द्युतमुत़ मरहलव प्यठ अमल करिव.",
    "draftAnyway": "त़ि क्यह तुह्य छि बा-ज़ाबता दरखास्त चाहान? फिरी त़ि बनाविव →",
    "formalPreview": "बा-ज़ाबता दरखास्त हुंज झलक",
    "submitTo": "पेश करिव",
    "aiWarning": "⚠ हिंदुस्तानी कानून पेठ बनोवमुत AI-मदद वाजिन मसौदा। पेश करनि खोत ब्रोंठ पर्ज़्नाविव। असिन्ज़ सर्वर पेठ क्याह ती न छु सा़ंबरान।",
    "translating": "तर्जुमह गछान छु…",
    "availableFull": "22 हिंदुस्तानी ज़बानन मंज़ दस्तयाब",
  },
  "sa": {
    "appName": "Nyayify",
    "tagline": "अज्ञाननामत्वम्। निःशुल्कम्। अधिवक्ता मास्तु।",
    "chooseLang": "स्वभाषां चिनुत",
    "whoAreYou": "वयं कस्य साहाय्यं कुर्मः?",
    "pickProblem": "वयं किं साहाय्यं कर्तुं शक्नुमः?",
    "knowRights": "स्वाधिकारान् जानन्तु",
    "listen": "मार्गदर्शिकां शृण्वन्तु",
    "stopListen": "विश्राम्यताम्",
    "continue": "अनुवर्तताम्",
    "back": "पृष्ठतः",
    "tellUs": "किम् अभवत् इति वदन्तु",
    "yourName": "भवतः नाम (वैकल्पिकम्)",
    "namePh": "भवतः नाम अथवा अज्ञाननामत्वार्थं रिक्तं त्यजन्तु",
    "against": "कस्य विरुद्धम् एतत् अस्ति?",
    "againstPh": "उदा. गृहस्वामी, संस्था, अधिकारी",
    "describe": "घटनां वर्णयन्तु",
    "describePh": "स्वशब्देषु — तिथयः, राशयः, यत् ते उक्तवन्तः…",
    "generate": "आवेदनं सृजन्तु",
    "generating": "आवेदनस्य रूपरेखां लिखति…",
    "yourLetter": "भवतः औपचारिकम् आवेदनम्",
    "downloadPdf": "PDF अवतरणम्",
    "copyText": "पाठं प्रतिलिपिं कुर्वन्तु",
    "copied": "प्रतिलिपिं कृतम्!",
    "actionPlan": "भवतः कार्ययोजना",
    "reset": "पुनः आरम्भं कुर्वन्तु",
    "mic": "भाषणार्थं स्पृशन्तु",
    "listening": "शृणोति…",
    "step": "पदम",
    "of": "इत्यस्य",
    "heroKicker": "वाणी · सुरक्षा · प्रवेशः",
    "heroTitle": "भवतः वाणी। भवतः अधिकाराः। भवतः भाषा।",
    "heroBody": "यस्य कस्यापि भारतीयनागरिकस्य कृते Nyayify एकः निःशुल्कः, अनामः विधिकसहचरः अस्ति — प्रथमं वास्तवाः परिहाराः, ततः आवश्यकतायां सत्याम् औपचारिकम् आवेदनम्।",
    "ctaStart": "अधुना साहाय्यं प्राप्नुवन्तु",
    "ctaLearn": "कथं कार्यं करोति",
    "featSolutionsTitle": "प्रथमं परिहाराः",
    "featSolutionsBody": "पञ्जीकरणरूपरेखायाः पूर्वं वास्तवाः साहाय्यवाण्यः, द्वाराणि तथा पदानि।",
    "featLangsTitle": "२२ भारतीयभाषाः",
    "featLangsBody": "यस्यां भाषायां भवन्तः चिन्तयन्ति, तस्यामेव वदन्तु, पठन्तु, लिखन्तु च।",
    "featAnonTitle": "१००% अनामत्वम्",
    "featAnonBody": "न प्रवेशः, न अनुसन्धानम्। सर्वं भवतः यन्त्रे एव तिष्ठति।",
    "featDraftTitle": "न्यायालय-योग्याः रूपरेखाः",
    "featDraftBody": "सटीकं नियमं विभागं च उल्लेखयन्तः निर्मिताः औपचारिक्यः रूपरेखाः।",
    "availableIn": "उपलब्धम् अस्ति",
    "trustLine": "भारतस्य संविधानार्थं निर्मितम् · सत्यमेव जयते",
    "profileYouthTitle": "युवानः छात्राः च",
    "profileYouthSub": "वयः १५ – २५ · शिक्षा, साइबर-सुरक्षा, प्रथमकार्यम्",
    "profileAdultTitle": "कर्मिणः प्रौढाः",
    "profileAdultSub": "वयः २६ – ६० · कार्यम्, परिवारः, आवासः, उपभोक्ता",
    "profileSeniorTitle": "ज्येष्ठनागरिकाः",
    "profileSeniorSub": "वयः ६०+ · सरलीकृतम्, विशालः पाठः, मौखिकं मार्गदर्शनम्",
    "browseByCategory": "वर्गेण अन्विष्यन्तु",
    "allCategories": "सर्वे",
    "searchPh": "समस्याम् अन्विष्यन्तु…",
    "noResults": "कोऽपि परिणामः न प्राप्तः। अन्यत् अन्वेषणं प्रयतन्ताम्।",
    "suggestions": "शीघ्रपरामर्शाः — योजयितुं स्पृशन्तु",
    "clickToAdd": "योजयितुं स्पृशन्तु",
    "helpful": "सहायकम्",
    "notHelpful": "न सहायकम्",
    "thanksFeedback": "धन्यवादः — भवतः प्रतिपुष्टिः अस्मान् परिष्कर्तुं साहाय्यं करोति।",
    "simpleMode": "सरलक्रमः",
    "biggerText": "विशालः पाठः",
    "readAloud": "उच्चैः पठन्तु",
    "notNeededBanner": "सुसंवादः — औपचारिकपत्रस्य आवश्यकता न स्यात्। उपरिष्टात् पदानि अनुसरन्तु।",
    "draftAnyway": "तथापि लिखितम् आवेदनम् इच्छन्ति वा? रूपरेखां लिखन्तु →",
    "formalPreview": "औपचारिक-आवेदनस्य पूर्वावलोकनम्",
    "submitTo": "समर्पयन्तु",
    "aiWarning": "⚠ भारतीय-विधि-आधारितः AI-सहायेन निर्मितः रूपरेखा। समर्पणात् पूर्वं परीक्ष्यताम्। अस्माकं सर्वरे किमपि न संगृह्यते।",
    "translating": "अनुवादः क्रियते…",
    "availableFull": "22 भारतीय-भाषासु उपलब्धम्",
  },
  "doi": {
    "appName": "Nyayify",
    "tagline": "गुमनाम। मुफ़्त। वकीले दी कोई बरत कोंई।",
    "chooseLang": "अपनी भाषा चुनो",
    "whoAreYou": "आज अस कीदी मदद करा करदे आं?",
    "pickProblem": "अस तुंदी केह् मदद करी सकदे आं?",
    "knowRights": "अपने अधिकार जानो",
    "listen": "गाइड सुनो",
    "stopListen": "रोको",
    "continue": "जारी रक्खो",
    "back": "पिच्छे",
    "tellUs": "सानूं दस्सो केह् होईया",
    "yourName": "तुंदा नां (वैकल्पिक)",
    "namePh": "तुंदा नां या गुमनाम रहन लेई खाली छड्डो",
    "against": "एह् कीदे खिलाफ ऐ?",
    "againstPh": "जसकै- मकान मालिक, कंपनी, अधिकारी",
    "describe": "होई दी घटना दा वर्णन करो",
    "describePh": "अपने शब्दे च — तारीख, रकम, उंने केह् आखिया…",
    "generate": "आवेदन त्यार करो",
    "generating": "तुंदा आवेदन त्यार होई रिहा ऐ…",
    "yourLetter": "तुंदा औपचारिक आवेदन",
    "downloadPdf": "PDF डाउनलोड करो",
    "copyText": "टेक्स्ट कॉपी करो",
    "copied": "कॉपी होई गेआ!",
    "actionPlan": "तुंदी कार्य योजना",
    "reset": "परतियै शुरू करो",
    "mic": "बोलन लेई टैप करो",
    "listening": "सुनदे पए आं…",
    "step": "कदम",
    "of": "दा",
    "heroKicker": "अवाज़ · सुरक्षा · पहुँच",
    "heroTitle": "तुंदी अवाज़। तुंदे अधिकार। तुंदी भाषा।",
    "heroBody": "Nyayify हर भारतीय नागरिक लेई इक मुफ़्त, गुमनाम कानूनी साथी ऐ — पैह्ले असली समाधान, ते औपचारिक आवेदन सिर्फ तां जेकर तुसेंगी लोड होवै।",
    "ctaStart": "हुणै मदद हासल करो",
    "ctaLearn": "एह् किय्यां कम्म करदा ऐ",
    "featSolutionsTitle": "पैह्ले समाधान",
    "featSolutionsBody": "कागजी कार्रवाई शा पैह्ले असली हेल्पलाइन, पोर्टल ते ज़रूरी कदम।",
    "featLangsTitle": "22 भारतीय भाषां",
    "featLangsBody": "उसै भाषा च बोलो, पढ़ो ते ड्राफ्ट त्यार करो जिस च तुस सोचदे ओ।",
    "featAnonTitle": "100% गुमनाम",
    "featAnonBody": "कोई लॉगिन नेईं, कोई ट्रैकिंग नेईं। सब कुझ तुंदे डिवाइस पर ई रंदा ऐ।",
    "featDraftTitle": "कोर्ट लेई तैयार ड्राफ्ट",
    "featDraftBody": "सटीक एक्ट ते सेक्शन दा हवाला दिंदे होई त्यार कीते गेदे औपचारिक आवेदन।",
    "availableIn": "इत्थै उपलब्ध ऐ",
    "trustLine": "भारत दे संविधान लेई त्यार कीता गेदा · सत्यमेव जयते",
    "profileYouthTitle": "युवा ते विद्यार्थी",
    "profileYouthSub": "उम्र 15 – 25 · शिक्षा, साइबर सुरक्षा, पैह्ली नौकरी",
    "profileAdultTitle": "कम्म करने आह्ले वयस्क",
    "profileAdultSub": "उम्र 26 – 60 · कम्म, परिवार, रिहायश, उपभोक्ता",
    "profileSeniorTitle": "बुजुर्ग नागरिक",
    "profileSeniorSub": "उम्र 60+ · सरल, बड्डे अक्षर, बोलीयै मार्गदर्शन",
    "browseByCategory": "श्रेणी अनुसार देखो",
    "allCategories": "सभ",
    "searchPh": "अपनी समस्या लब्भो…",
    "noResults": "कोई मेल खंदा मामला नेईं लब्भीया। बक्खरे तरीकें कन्नै लब्भो।",
    "suggestions": "झटपट सुझाव — जोड़ने लेई टैप करो",
    "clickToAdd": "जोड़ने लेई टैप करो",
    "helpful": "मददगार",
    "notHelpful": "मददगार नेईं",
    "thanksFeedback": "धन्यवाद — तुंदी प्रतिक्रिया सानूं सुधार करने च मदद करदी ऐ।",
    "simpleMode": "सरल मोड",
    "biggerText": "बड्डे अक्षर",
    "readAloud": "बोलियै सुनाओ",
    "notNeededBanner": "खुशखबरी — इक औपचारिक चिट्ठी दी शायद लोड नेईं ऐ। उप्पर दित्ते गेदे कदम चल्लो।",
    "draftAnyway": "फिर वी लिखित आवेदन चांदे ओ? तां वी ड्राफ्ट त्यार करो →",
    "formalPreview": "औपचारिक अर्ज़ी दी झलक",
    "submitTo": "जमा करो",
    "aiWarning": "⚠ भारती कानून उप्पर आधारित AI-सहायता कन्नै त्यार कीता ड्राफ्ट। जमा करने थमां पैह्ले जांच करो। साढ़े सर्वर उप्पर कुछ बी सांभेआ नेईं जांदा।",
    "translating": "अनुवाद होआ करदा ऐ…",
    "availableFull": "22 भारती भाशाएं च उपलब्ध",
  },
  "mni": {
    "appName": "Nyayify",
    "tagline": "অজ্ঞাত। মমল লৈত্রবা। উকিল মথৌ তাদে।",
    "chooseLang": "অদোমগী লোন খনবিয়ু",
    "whoAreYou": "ঙসি ঐখোয়না কাীবু মতেং পাংগদগে?",
    "pickProblem": "ঐখোয়না অদোম্বু করম্বা হিদাংকন মতেং পাংগদগে?",
    "knowRights": "অদোমগী হকশিং খঙজিনবিয়ু",
    "listen": "লমজিং-লমতাকপা তাবিয়ু",
    "stopListen": "লেপউ",
    "continue": "মখা চত্থয়ু",
    "back": "হনখিবু",
    "tellUs": "করি থোকখিবগে হায়বিয়ু",
    "yourName": "অদোমগী মিং (অপশননি)",
    "namePh": "অদোমগী মিং নত্রগা মিং খঙহনদনবগীদমক হাংনা থম্লম্মু",
    "against": "করম্বা মাইয়োক্তা?",
    "againstPh": "অহুদি- থৌপু, কোম্পানী, কত্থোরিতী",
    "describe": "থোকখিবা অদু ময়েক শেংনা তাকপীয়ু",
    "describePh": "অদোমগী মশাগী ওইবা ৱাহৈদা — তারিখ, শেল-থুম, মখোয়না হায়খিবশিং…",
    "generate": "দরখায়স্ত শাগৎলু",
    "generating": "অদোমগী দরখায়স্ত শাগৎলি…",
    "yourLetter": "অদোমগী ফোর্মেদ দরখায়স্ত",
    "downloadPdf": "PDF দাউনলোদ তৌ",
    "copyText": "টেক্সট কোপী তৌ",
    "copied": "কোপী তৌরে!",
    "actionPlan": "অদোমগী কর্মপরিকল্পনা",
    "reset": "অমুক হন্না হৌবীয়ু",
    "mic": "ঙাংনবগীদমক নমশিল্লু",
    "listening": "তাবীয়ু…",
    "step": "খোঙথাং",
    "of": "গী",
    "heroKicker": "খোল্লাউ · অশোক-অপন লৈত্রবা · প্রৱেশ",
    "heroTitle": "অদোমগী খোল্লাউ। অদোমগী হক। অদোমগী লোন।",
    "heroBody": "Nyayify অসি ভারতকী নাগরিক খুদিংগীদমক মমল লৈত্রবা, অজ্ঞাত ওইবা ভিনিং লিগেল কম্পেনিয়ননি — অহানবা ওইনা অচুম্বা পাম্বৈশিং, দরখায়স্ত অসি মথৌ তারকপা মতমদতা শাগৎলি।",
    "ctaStart": "হৌজিক মতেং লৌবিয়ু",
    "ctaLearn": "অসি করম্না থবক তৌবগে",
    "featSolutionsTitle": "অহানবা থৌরাং",
    "featSolutionsBody": "দরখায়স্ত শাগৎত্রিঙৈ মমাংদা হেল্পলাইন, পোর্টাল অমসুং খোঙথাংশিং পীয়ি।",
    "featLangsTitle": "ভারতকী লোন ২২",
    "featLangsBody": "অদোম্না খনবগী লোনদা ঙাংবিয়ু, পাবিয়ু অমসুং শাগৎপীয়ু।",
    "featAnonTitle": "১০০% অজ্ঞাত",
    "featAnonBody": "লোগিন মথৌ তাদে, টাকিং তৌদে। পুম্নমক অদোমগী দিভাইসতা লৈগনি।",
    "featDraftTitle": "কোর্টতা পীনবা শেম-শাবা ড্রাফট",
    "featDraftBody": "অচুম্বা এক্ট অমসুং সেক্সনশিং পীরগা শেম-শাবা দরখায়স্ত।",
    "availableIn": "ফংলিবা লোনশিং",
    "trustLine": "ভারতকী সংবিধানগীদমক শাবা · सत्यमेव जयते",
    "profileYouthTitle": "নহা অমসুং মহৈরোয়",
    "profileYouthSub": "চহি ১৫ – ২৫ · মহৈ-মশিং, সাইবার সেফটি, অহানবা থবক",
    "profileAdultTitle": "থবক তৌবা অহলশিং",
    "profileAdultSub": "চহি ২৬ – ৬০ · থবক, ইমুং-মনুং, ময়ুম, কঞ্জুমার",
    "profileSeniorTitle": "সিনিয়র সিটিজেন",
    "profileSeniorSub": "চহি ৬০+ · লাইনা খঙবা ঙম্বা, ফন্ট অচৌবা, ঙাংনা তাকপা লমজিং",
    "browseByCategory": "বিভাগনা খনবিয়ু",
    "allCategories": "পুম্নমক",
    "searchPh": "অদোমগী প্রোব্লেম থিবিয়ু…",
    "noResults": "করিশু ফংদে। অতোপ্পা মওংদা থিবিয়ু।",
    "suggestions": "মরী লৈনবা সজেসনশিং — এদ তৌনবা নম্লু",
    "clickToAdd": "এদ তৌনবা নম্লু",
    "helpful": "কান্নৈ",
    "notHelpful": "কান্নদে",
    "thanksFeedback": "থাগৎচরি — অদোমগী ফীডবেচনা ঐখোয়বু ফগৎহনবদা মতেং ওইগনি।",
    "simpleMode": "লাইবা মোদ",
    "biggerText": "অচৌবা ফন্ট",
    "readAloud": "ময়েক শেংনা তাবিয়ু",
    "notNeededBanner": "অফবা পাউ — ফোর্মেদ চিঠি অমগী মথৌ তাদ্রে। মথক্কী খোঙথাংশিং অদু ইনবীয়ু।",
    "draftAnyway": "তৌইগুম্বসু দরখায়স্ত অমদি পাম্বিবরা? ড্রাফট তৌবীয়ু →",
    "formalPreview": "শাসন-শাসনগী দরখায়স্তগী প্রিভিউ",
    "submitTo": "কৎথোক্কদবা",
    "aiWarning": "⚠ ভারতকী আইনগী মতুংইন্না AI-না মতেং পাংবগা শেমখ্রবা ড্রাফ্ট অসি। কৎথোক্তনবা মমাংদা য়েংশিন্দুনা লেপ্পীয়ু। খুন্নাইগী সর্ভরদা করিসু থমদে।",
    "translating": "হন্দোকপা চৎলি…",
    "availableFull": "ভারতকী লোন ২২দা ফংনরে",
  },
  "brx": {
    "appName": "Nyayify",
    "tagline": "बुंथिनाय गैया। रेब-बिफां गैया। उकिल नाङा।",
    "chooseLang": "नोंथांनि रावखौ सायख'",
    "whoAreYou": "दिनै जों सोरखौ मदद खालामनो?",
    "pickProblem": "जों नोंथांखौ माबादि मदद खालामनो हागौ?",
    "knowRights": "गावनि मोनथायफोरखौ मिथिखा",
    "listen": "लामोनथिं खोनास्रां",
    "stopListen": "थाद'",
    "continue": "सालाय लांदो",
    "back": "उनथिं",
    "tellUs": "मा जादों जोंनो खोनथा",
    "yourName": "नोंथांनि मुं (इच्छाधिन)",
    "namePh": "नोंथांनि मुं एबा मुं गैयाबालो दोननाय",
    "against": "बेयो सोरनि हेंथायै?",
    "againstPh": "जेरै- नोगोरा, कोम्पानी, बिबानगिरि",
    "describe": "मा जादों बेखौ फोरमाय",
    "describePh": "गावनि सोदोबफोराव — अक्ट', बिबां, बिथांमोना मा बुंदों…",
    "generate": "आरज बिलाइ बानाय",
    "generating": "नोंथांनि आरज बिलाइखौ लिरफुं गासिनो दं…",
    "yourLetter": "नोंथांनि नेमसा लिरनाय आरज बिलाइ",
    "downloadPdf": "PDF डाउनलोड खालाम",
    "copyText": "लिरनायखौ कपि खालाम",
    "copied": "कपि खालामियै!",
    "actionPlan": "नोंथांनि मावथांखि",
    "reset": "गोदानै जागायफिन",
    "mic": "बुंनो थाखाय थु",
    "listening": "खोनास्रां गासिनो दं…",
    "step": "खौसि",
    "of": "नि",
    "heroKicker": "राव · रैखाथि · सुबिदा",
    "heroTitle": "नोंथांनि राव। नोंथांनि मोनथाय। नोंथांनि राव।",
    "heroBody": "Nyayify आ बयबो भारतारि नोगोरारिनि थाखाय मोनसे रेब-बिफां गैयाबलाबो गनां एबा बुंथिनाय गैयै आइनि लोगो — गुबै बिथांखौ सिगां होयो, नेमसा लिरनाय आरज बिलाइखौ गोनांथि जायोब्लासो होयो।",
    "ctaStart": "दा नो मदद लानो",
    "ctaLearn": "बेयो माबोरै मावयो",
    "featSolutionsTitle": "बिथांखौ सिगां होयो",
    "featSolutionsBody": "जेबो बिलाइ-चेलायनि सिगां गुबै हेल्पलाइन, पोर्टल आरो खौसिफोर।",
    "featLangsTitle": "22 भारती रावफोर",
    "featLangsBody": "नोंथाङा जाय रावाव सानो, बे रावावनो बुं, फराय आरो लिर।",
    "featAnonTitle": "100% बुंथिनाय गैयै",
    "featAnonBody": "लॉग-इन नाङा, ट्र्याकिंग नाङा। गासैबो नोंथांनि डिभाइसावनो थागोन।",
    "featDraftTitle": "कर्ट-रेडी ड्राफ्टफोर",
    "featDraftBody": "थि एक्ट आरो सेकसनखौ सायख'नानै बानायनाय नेमसा आरज बिलाइफोर।",
    "availableIn": "मोननो हाथाव",
    "trustLine": "भारतनि संविधाननि थाखाय बानायनाय · सत्यमेव जयते",
    "profileYouthTitle": "सेंग्रा आरो फरायसा",
    "profileYouthSub": "बैसो 15 – 25 · सोलोंथाय, सायबर रैखाथि, गिबि खामानि",
    "profileAdultTitle": "खामानि मावफुं सुबुं",
    "profileAdultSub": "बैसो 26 – 60 · खामानि, नखर, न'-बां, गाहक",
    "profileSeniorTitle": "सिबियै सुबुं",
    "profileSeniorSub": "बैसो 60+ · गोरलै, देरसिन आखर, बुंनाय लामोनथिं",
    "browseByCategory": "रोखोम बादियै नाय",
    "allCategories": "गासैबो",
    "searchPh": "नोंथांनि जेंनाखौ नागिर…",
    "noResults": "जेबो मेलैयाखै। गुबुनबादि नायनानै नागिर।",
    "suggestions": "गोख्रै सुजायनाय — थुनानै दाजाब",
    "clickToAdd": "दाजाबनो थाखाय थु",
    "helpful": "मददगार",
    "notHelpful": "मददगार नङा",
    "thanksFeedback": "गोजोनथों — नोंथांनि मतामता जोंखौ साबसिन खालामनो मदद खालामो।",
    "simpleMode": "गोरलै म'ड",
    "biggerText": "गेदेर आखर",
    "readAloud": "सोरगिदिं फराय",
    "notNeededBanner": "खौरां गाहाम — नेमसा लिरनाय लायजामनि गोनांथि नङा जानो हागौ। गोजौनि खौसिफोरखौ फलो खालाम।",
    "draftAnyway": "बेबाबो लिरनाय आरज बिलाइ नांगौ? ड्राफ्ट बानायदो →",
    "formalPreview": "आफिसियेल आरजिनि झलक",
    "submitTo": "जमा खालाम",
    "aiWarning": "⚠ भारतारि आयेननि सायाव AI हेफाजाबजों बानायखांनाय ड्राफ्ट। जमा खालामनायनि सिगाङाव नाइबिजिर। जोंनि सार्भारआव मानिबा दोनखांनाय जायाखै।",
    "translating": "फोरजोबनाय जादों…",
    "availableFull": "22 भारतारि रावखौ मोनथाव",
  },
};
