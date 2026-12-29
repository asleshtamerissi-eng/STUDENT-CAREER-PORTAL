// Source directory. One line each: Name | address | type | branches ("*" = every branch).
// E = all engineering branches, K = core (non-IT) engineering branches.
(() => {
const E = 'cse,ece,eee,mech,civil,chem,bio,aero,agri,eng', K = 'ece,eee,mech,civil,chem,aero,eng';
const RAW = {
sch: `National Scholarship Portal|scholarships.gov.in|Government|*
UGC scholarships and fellowships|www.ugc.gov.in|Government|*
PM Vidyalaxmi education loans|pmvidyalaxmi.co.in|Government|*
Buddy4Study|www.buddy4study.com|Private|*
Vidyasaarathi|www.vidyasaarathi.co.in|Private|*
Reliance Foundation Scholarships|www.scholarships.reliancefoundation.org|Private|*
Tata Trusts|www.tatatrusts.org|Private|*
Kotak Education Foundation|kotakeducation.org|Private|*
Karnataka State Scholarship Portal|ssp.postmatric.karnataka.gov.in|State|*
Andhra Pradesh Jnanabhumi|jnanabhumi.ap.gov.in|State|*
Telangana ePASS|telanganaepass.cgg.gov.in|State|*
MahaDBT Maharashtra|mahadbt.maharashtra.gov.in|State|*
Kerala e-Grantz|egrantz.kerala.gov.in|State|*
Uttar Pradesh Scholarship|scholarship.up.gov.in|State|*
Bihar Post Matric Scholarship|pmsonline.bihar.gov.in|State|*
West Bengal SVMCM|svmcm.wb.gov.in|State|*
Digital Gujarat|www.digitalgujarat.gov.in|State|*
Odisha State Scholarship|scholarship.odisha.gov.in|State|*
DAAD India|www.daad.in|Study abroad|*
Chevening|www.chevening.org|Study abroad|*
Commonwealth Scholarships|cscuk.fcdo.gov.uk|Study abroad|*
Fulbright (USIEF)|www.usief.org.in|Study abroad|*
Inlaks Foundation|www.inlaksfoundation.org|Study abroad|*
AICTE Pragati, Saksham and Swanath|aicte.gov.in/schemes/students-development-schemes|Government|${E},dip,mgmt
Foundation For Excellence|ffe.org/scholarships/|Private|${E},med,law
ONGC Merit Scholarship|www.buddy4study.com/scholarship/ongc-merit-scholarship|Private|${E},med,mgmt,sci
L&T Build India Scholarship|www.larsentoubro.com/careers/build-india-scholarship|Private|civil,eee,eng
FFE Synopsys Scholarship|ffe.org/ffe-synopsys-scholarship-program/|Private|cse,ece
INSPIRE Scholarship (DST)|online-inspire.gov.in|Government|sci,phd
ICAR scholarships and fellowships|www.icar.gov.in|Government|agri,vet
Department of Biotechnology fellowships|dbt.gov.in|Government|bio,sci,phd
AICTE|www.aicte.gov.in|Government|dip,mgmt,hotel,arch
CCRT cultural scholarships|ccrtindia.gov.in|Government|arts,arch
ICSSR fellowships|icssr.org|Government|arts,com,mgmt,edu,phd,law
UGC NET and JRF|ugcnet.nta.nic.in|Fellowship|arts,com,mgmt,edu,phd,law
CSIR fellowships|csirhrdg.res.in|Fellowship|sci,phd,pharm,vet
ICMR student programmes|www.icmr.gov.in|Government|med,nur,pharm,vet
Ministry of Ayush|ayush.gov.in|Government|med
IDIA Law scholarships|www.idialaw.org|Private|law
TNAI and SNAI nursing scholarships|scholarship.tnaionline.org|Professional body|nur
Indian Nursing Council|www.indiannursingcouncil.org|Professional body|nur
GPAT for M.Pharm stipend (NBEMS)|natboard.edu.in|Fellowship|pharm
ICAI (Chartered Accountants)|www.icai.org|Professional body|com
ICSI (Company Secretaries)|www.icsi.edu|Professional body|com
NCERT|ncert.nic.in|Government|edu
Council of Architecture|www.coa.gov.in|Professional body|arch
National Council for Hotel Management|nchm.gov.in|Government|hotel
Ministry of Tourism|tourism.gov.in|Government|hotel
Skill India Digital Hub|www.skillindiadigital.gov.in|Government|dip`,
crs: `SWAYAM|swayam.gov.in|Government|*
NPTEL|nptel.ac.in|Government|*
Skill India Digital|www.skillindiadigital.gov.in|Government|*
SWAYAM Prabha|www.swayamprabha.gov.in|Government|*
National Digital Library|ndl.iitkgp.ac.in|Government|*
Khan Academy|www.khanacademy.org|Free|*
MIT OpenCourseWare|ocw.mit.edu|Free|*
Coursera|www.coursera.org|Global platforms|*
edX|www.edx.org|Global platforms|*
Udemy|www.udemy.com|Global platforms|*
LinkedIn Learning|www.linkedin.com/learning|Global platforms|*
Internshala Trainings|trainings.internshala.com|Global platforms|*
Virtual Labs (IITs)|www.vlab.co.in|Government|${E},sci
MATLAB Academy|matlabacademy.mathworks.com|Free|${K}
Infosys Springboard|infyspringboard.onwingspan.com|Free|cse,mgmt
FutureSkills Prime|www.futureskillsprime.in|Government|cse,ece
freeCodeCamp|www.freecodecamp.org|Free|cse
Python official tutorial|docs.python.org/3/tutorial/|Programming languages|cse
Python course (GeeksforGeeks)|www.geeksforgeeks.org/python/free-python-course/|Programming languages|cse
Java (Dev.java, Oracle)|dev.java/learn/|Programming languages|cse
Java (W3Schools)|www.w3schools.com/java/|Programming languages|cse
C (Programiz)|www.programiz.com/c-programming|Programming languages|cse
C++ (LearnCpp)|www.learncpp.com|Programming languages|cse
JavaScript (Programiz)|www.programiz.com/javascript|Programming languages|cse
JavaScript.info|javascript.info|Programming languages|cse
C# (Microsoft)|learn.microsoft.com/en-us/dotnet/csharp/|Programming languages|cse
Go tour|go.dev/tour/|Programming languages|cse
Kotlin|kotlinlang.org/docs/getting-started.html|Programming languages|cse
SQL (W3Schools)|www.w3schools.com/sql/|Programming languages|cse
Web development (MDN)|developer.mozilla.org/en-US/docs/Learn_web_development|Frontend development|cse
HTML (W3Schools)|www.w3schools.com/html/|Frontend development|cse
CSS (web.dev, Google)|web.dev/learn/css|Frontend development|cse
Frontend path, paid (Scrimba)|scrimba.com/frontend-path-c0j|Frontend development|cse
React|react.dev/learn|Frontend development|cse
Angular|angular.dev/tutorials/first-app|Frontend development|cse
Vue.js|vuejs.org/guide/quick-start.html|Frontend development|cse
Bootstrap|getbootstrap.com/docs/5.3/getting-started/introduction/|Frontend development|cse
Frontend roadmap|roadmap.sh/frontend|Frontend development|cse
Back-End and APIs (freeCodeCamp)|www.freecodecamp.org/learn/back-end-development-and-apis/|Backend development|cse
Full Stack Open (Helsinki)|fullstackopen.com/en/|Backend development|cse
Node.js|nodejs.org/learn|Backend development|cse
Django tutorial|docs.djangoproject.com/en/stable/intro/tutorial01/|Backend development|cse
Spring Boot guides|spring.io/guides|Backend development|cse
MongoDB University|learn.mongodb.com|Backend development|cse
PostgreSQL tutorial|www.postgresql.org/docs/current/tutorial.html|Backend development|cse
PHP (W3Schools)|www.w3schools.com/php/|Backend development|cse
Backend roadmap|roadmap.sh/backend|Backend development|cse
Microsoft Learn|learn.microsoft.com|Free|cse
Harvard CS50|cs50.harvard.edu|Free|cse
Kaggle Learn|www.kaggle.com/learn|Free|cse
Cisco Networking Academy|www.netacad.com|Free|cse,ece
AWS Skill Builder|skillbuilder.aws|Free|cse
NIELIT|www.nielit.gov.in|Government|cse,ece
C-DAC|www.cdac.in|Government|cse,ece
All About Circuits|www.allaboutcircuits.com|Free|ece,eee
National Power Training Institute|npti.gov.in|Government|eee
National Institute of Solar Energy|nise.res.in|Government|eee
Autodesk Education|www.autodesk.com/education|Free for students|mech,civil,arch,aero,eng
SAE India|saeindia.org|Professional body|mech,aero
IIRS (ISRO) e-learning|elearning.iirs.gov.in|Government|aero,civil,agri,sci
NICMAR|www.nicmar.ac.in|Institute|civil
LearnChemE|learncheme.com|Free|chem
CIPET|www.cipet.gov.in|Government|chem,dip
EMBL-EBI Training|www.ebi.ac.uk/training|Free|bio,pharm,phd
iBiology|www.ibiology.org|Free|bio,sci
AgMOOCs|www.agmoocs.in|Government|agri
FAO eLearning Academy|elearning.fao.org|Free|agri,vet
MANAGE Hyderabad|www.manage.gov.in|Government|agri,vet
Bharat Skills (DGT)|bharatskills.gov.in|Government|dip
Directorate General of Training|dgt.gov.in|Government|dip
LibreTexts|libretexts.org|Free|sci
e-PG Pathshala|epgp.inflibnet.ac.in|Government|arts,com,sci,mgmt,law,edu,phd
NISM|www.nism.ac.in|Government|com,mgmt
Zerodha Varsity|zerodha.com/varsity|Free|com,mgmt
ICMAI (Cost Accountants)|icmai.in|Professional body|com
IIMBx|www.iimbx.edu.in|Free|mgmt,com
HubSpot Academy|academy.hubspot.com|Free|mgmt
IGNOU|www.ignou.ac.in|Government|arts,edu,hotel
British Council LearnEnglish|learnenglish.britishcouncil.org|Free|arts
WHO Academy|whoacademy.org|Free|med,nur,pharm
National Medical Commission|www.nmc.org.in|Government|med
Osmosis|www.osmosis.org|Global platforms|med,nur
Medscape|www.medscape.com|Free|med,pharm,nur
Pharmacy Council of India|www.pci.gov.in|Government|pharm
World Organisation for Animal Health|www.woah.org|Global body|vet
WIPO Academy|www.wipo.int/academy/en/|Global body|law
LawSikho|lawsikho.com|Private|law
DIKSHA|diksha.gov.in|Government|edu
CIET, NCERT|ciet.ncert.gov.in|Government|edu
Interaction Design Foundation|www.interaction-design.org|Global platforms|arch
Figma Learn|help.figma.com|Free|arch
Typsy hospitality courses|www.typsy.com|Global platforms|hotel
Tourism and Hospitality Skill Council|www.thsc.in|Government|hotel
Elsevier Researcher Academy|researcheracademy.elsevier.com|Free|phd
Shodhganga theses|shodhganga.inflibnet.ac.in|Government|phd`,
apt: `SATHEE (IIT Kanpur)|sathee.iitk.ac.in|Government|*
IndiaBIX|www.indiabix.com|Practice|*
PrepInsta|prepinsta.com|Practice|*
Examveda|www.examveda.com|Practice|*
GeeksforGeeks Aptitude|www.geeksforgeeks.org|Practice|*
Jagran Josh|www.jagranjosh.com|Practice|*
Testbook|testbook.com|Mock tests|*
Oliveboard|www.oliveboard.in|Mock tests|*
Adda247|www.adda247.com|Mock tests|*
Unacademy|unacademy.com|Mock tests|*
NPTEL GATE Portal|gate.nptel.ac.in|Official|${E},sci,arch,phd
Sanfoundry MCQs|www.sanfoundry.com|Practice|${E}
MADE EASY|www.madeeasy.in|Mock tests|${K}
LeetCode|leetcode.com|Coding|cse
HackerRank|www.hackerrank.com|Coding|cse
CodeChef|www.codechef.com|Coding|cse
Biotecnika|www.biotecnika.org|Practice|bio
AgriExam|www.agriexam.com|Practice|agri,vet
ixamBee|www.ixambee.com|Mock tests|agri,com,mgmt
Bharat Skills mock tests|bharatskills.gov.in|Official|dip
Railway Recruitment Board|www.rrbcdg.gov.in|Official|dip
Staff Selection Commission (JE)|ssc.gov.in|Official|dip
CSIR NET|csirnet.nta.nic.in|Official|sci,phd,bio
UGC NET|ugcnet.nta.nic.in|Official|arts,com,mgmt,edu,law,phd
UPSC previous papers|upsc.gov.in/examinations/previous-question-papers|Official|arts,law,sci
Drishti IAS|www.drishtiias.com|Practice|arts
Insights IAS|www.insightsonindia.com|Practice|arts
ICAI|www.icai.org|Official|com
Bankers Adda|www.bankersadda.com|Practice|com
CAT (IIMs)|iimcat.ac.in|Official|mgmt
XAT (XLRI)|xatonline.in|Official|mgmt
GMAT|www.mba.com|Official|mgmt
NBEMS (NEET PG, MDS, SS, GPAT)|natboard.edu.in|Official|med,pharm
AIIMS exams|www.aiimsexams.ac.in|Official|med,nur
PrepLadder|www.prepladder.com|Mock tests|med
Marrow|www.marrow.com|Mock tests|med
NCLEX|www.nclex.com|Official|nur
OET English test for healthcare|oet.com|Official|nur
National Testing Agency|www.nta.ac.in|Official|pharm,vet,hotel,arch
PharmaTutor|www.pharmatutor.org|Practice|pharm
ASRB (NET, ARS)|www.asrb.org.in|Official|vet,agri
CLAT Consortium|consortiumofnlus.ac.in|Official|law
All India Bar Examination|www.allindiabarexamination.com|Official|law
CTET|ctet.nic.in|Official|edu
Adda247 teaching exams|www.adda247.com/teaching-jobs-exam|Practice|edu
NATA|www.nata.in|Official|arch
CEED|www.ceed.iitb.ac.in|Official|arch
UCEED|www.uceed.iitb.ac.in|Official|arch
NCHM JEE|nchm.gov.in|Official|hotel
IRCTC tourism and catering|www.irctc.com|Official|hotel`,
gov: `National Career Service|www.ncs.gov.in|Job portals|*
Employment News|www.employmentnews.gov.in|Job portals|*
UPSC|upsc.gov.in|Exams|*
Staff Selection Commission|ssc.gov.in|Exams|*
IBPS bank exams|www.ibps.in|Banking|*
SBI Careers|sbi.bank.in/web/careers|Banking|*
RBI Opportunities|opportunities.rbi.org.in|Banking|*
Railway Recruitment Board|www.rrbcdg.gov.in|Exams|*
National Testing Agency|www.nta.ac.in|Exams|*
Indian Army|joinindianarmy.nic.in|Defence|*
Indian Navy|www.joinindiannavy.gov.in|Defence|*
Indian Air Force (AFCAT)|afcat.edcil.co.in|Defence|*
Andhra Pradesh PSC|psc.ap.gov.in|State|*
Telangana PSC|website.tgpsc.gov.in|State|*
Karnataka PSC|kpsc.karnataka.gov.in|State|*
Tamil Nadu PSC|www.tnpsc.gov.in|State|*
Kerala PSC|www.keralapsc.gov.in|State|*
Maharashtra PSC|mpsc.gov.in|State|*
Uttar Pradesh PSC|uppsc.up.nic.in|State|*
Bihar PSC|bpsc.bihar.gov.in|State|*
Gujarat PSC|gpsc.gujarat.gov.in|State|*
Rajasthan PSC|rpsc.rajasthan.gov.in|State|*
Madhya Pradesh PSC|mppsc.mp.gov.in|State|*
West Bengal PSC|psc.wb.gov.in|State|*
Odisha PSC|opsc.gov.in|State|*
ISRO Careers|www.isro.gov.in/Careers.html|Science|cse,ece,eee,mech,aero,civil,sci,dip,eng
DRDO|www.drdo.gov.in|Science|cse,ece,eee,mech,aero,chem,sci,eng
National Informatics Centre|www.nic.gov.in|Technology|cse
C-DAC Careers|careers.cdac.in|Technology|cse,ece
Bharat Electronics (BEL)|bel-india.in/job-notifications/|PSU|ece,cse,eee,mech
ECIL|www.ecil.co.in/jobopenings|PSU|ece,cse,eee
Airports Authority of India|www.aai.aero|PSU|ece,aero,civil
NTPC Careers|careers.ntpc.co.in|PSU|eee,mech,chem,eng
Power Grid|www.powergrid.in|PSU|eee,civil,eng
BHEL Careers|careers.bhel.in|PSU|mech,eee,dip,eng
Hindustan Aeronautics (HAL)|hal-india.co.in/career|PSU|aero,mech,dip
National Aerospace Laboratories|www.nal.res.in|Science|aero
NPCIL|www.npcil.nic.in|PSU|mech,chem,sci,eng
Coal India|www.coalindia.in|PSU|mech,civil,eng
IRCON|ircon.org|PSU|civil
RITES|www.rites.com|PSU|civil
NHAI|nhai.gov.in|Government|civil
CPWD|cpwd.gov.in|Government|civil,arch
Indian Oil job openings|iocl.com/latest-job-opening|PSU|chem,mech,eng
ONGC|ongcindia.com|PSU|chem,mech,sci
GAIL|gailonline.com|PSU|chem
BIRAC|birac.nic.in|Science|bio
Department of Biotechnology|dbt.gov.in|Science|bio
ICMR|www.icmr.gov.in|Science|bio,med,pharm
CSIR recruitment|www.csir.res.in/en/career-opportunities/recruitment|Science|bio,sci,phd,chem
BARC recruitment|www.barc.gov.in/careers/recruitment.html|Science|sci,phd
ASRB|www.asrb.org.in|Government|agri,vet,phd
NABARD Careers|www.nabard.org|Banking|agri,com,mgmt
Food Corporation of India|fci.gov.in|Government|agri,com,mgmt
Steel Authority of India|www.sail.co.in|PSU|dip,mech
SEBI|www.sebi.gov.in|Regulator|com,mgmt,law
CAG of India|cag.gov.in|Government|com
LIC of India|licindia.in|Insurance|com,mgmt,arts
Prasar Bharati|prasarbharati.gov.in|Government|arts
Archaeological Survey of India|asi.nic.in|Government|arts,arch
AIIMS recruitment|www.aiimsexams.ac.in|Health|med,nur,pharm
ESIC|www.esic.gov.in|Health|med,nur,pharm
National Health Mission|nhm.gov.in|Health|med,nur,pharm
CDSCO vacancies|cdsco.gov.in|Regulator|pharm
ICAR|www.icar.gov.in|Government|vet,agri
NDDB Careers|www.nddb.coop/opportunities/career|Government|vet
Animal Husbandry Department|dahd.gov.in|Government|vet
Supreme Court of India|www.sci.gov.in|Judiciary|law
eCourts (district courts)|ecourts.gov.in|Judiciary|law
Department of Legal Affairs|legalaffairs.gov.in|Government|law
Kendriya Vidyalaya Sangathan|kvsangathan.nic.in|Teaching|edu
Navodaya Vidyalaya vacancies|navodaya.gov.in|Teaching|edu
Eklavya schools (NESTS)|nests.tribal.gov.in|Teaching|edu
Central universities recruitment|curec.samarth.ac.in|Teaching|phd,edu,arts
Delhi Development Authority|dda.gov.in/latest-jobs|Government|arch
HUDCO|hudco.org.in|PSU|arch
India Tourism Development Corporation|itdc.co.in|PSU|hotel
IRCTC|www.irctc.com|PSU|hotel
Ministry of Tourism|tourism.gov.in|Government|hotel`,
int: `PM Internship Scheme|pminternship.mca.gov.in|Government|*
AICTE Internship Portal|internship.aicte-india.org|Government|*
National Apprenticeship (NATS)|nats.education.gov.in|Government|*
NITI Aayog Internship|www.niti.gov.in/internship|Government|*
Internshala|internshala.com|Internships|*
Unstop|unstop.com|Internships|*
LinkedIn Jobs|www.linkedin.com/jobs|Job portals|*
Naukri|www.naukri.com|Job portals|*
Indeed India|in.indeed.com|Job portals|*
foundit|www.foundit.in|Job portals|*
Glassdoor|www.glassdoor.co.in|Job portals|*
Freshersworld|www.freshersworld.com|Job portals|*
Apna|apna.co|Job portals|*
Google Careers|careers.google.com|Companies|cse
Microsoft Careers|careers.microsoft.com|Companies|cse
TCS Careers|www.tcs.com/careers|Companies|cse,ece,mgmt
Infosys Careers|www.infosys.com/careers|Companies|cse,mgmt
Wipro Careers|careers.wipro.com|Companies|cse
Wellfound startups|wellfound.com|Startups|cse
Texas Instruments|careers.ti.com|Companies|ece
Qualcomm|www.qualcomm.com/company/careers|Companies|ece
Siemens|jobs.siemens.com|Companies|eee,ece,mech
ABB|careers.abb|Companies|eee,mech
Tata Power|www.tatapower.com|Companies|eee
Larsen & Toubro|www.larsentoubro.com/careers|Companies|civil,mech,eee,chem,dip,eng
Tata Motors student programmes|www.tatamotors.com/careers/early-careers/|Companies|mech,dip,eng
Bosch India|www.bosch.in/careers/|Companies|mech,ece
Tata Projects|tataprojects.com/careers|Companies|civil
L&T Campus Engage|www.larsentoubro.com/careers/campus-engage|Companies|civil
Reliance Industries|www.ril.com|Companies|chem,eng,mgmt
Asian Paints|www.asianpaints.com|Companies|chem
Biocon|www.biocon.com|Companies|bio,pharm
Syngene|www.syngeneintl.com|Companies|bio,chem
Biotecnika jobs|www.biotecnika.org|Job portals|bio
Airbus|www.airbus.com/en/careers|Companies|aero
Boeing India|jobs.boeing.com/boeing-in-india|Companies|aero
ISRO|www.isro.gov.in|Research|aero,sci
ITC Careers|itcportal.com/careers.html|Companies|agri,hotel,mgmt
Godrej Agrovet early careers|www.godrejagrovet.com/careers/early-careers|Companies|agri
IFFCO|www.iffco.in|Companies|agri
Apprenticeship India (NAPS)|www.apprenticeshipindia.gov.in|Government|dip
Indian Academy of Sciences fellowships|www.ias.ac.in|Research|sci,phd,bio
TIFR|www.tifr.res.in|Research|sci,phd
JNCASR fellowships|www.jncasr.ac.in/fandeprogrammes|Research|sci,phd
Deloitte India|www.deloitte.com/in/en/careers.html|Companies|com,mgmt
EY India|www.ey.com/en_in/careers|Companies|com,mgmt
KPMG India|kpmg.com/in|Companies|com,mgmt
PwC India|www.pwc.in/careers.html|Companies|com
Teach For India|www.teachforindia.org|Social sector|arts,edu
United Nations Careers|careers.un.org|Global body|arts,law
DevNet NGO jobs|devnetjobsindia.org|Social sector|arts
Apollo Hospitals|www.apollohospitals.com|Hospitals|med,nur,pharm
Fortis Healthcare|www.fortishealthcare.com|Hospitals|med,nur
Manipal Hospitals|www.manipalhospitals.com|Hospitals|med,nur
ODEPC overseas nursing jobs|odepc.kerala.gov.in|Government|nur
Sun Pharma|sunpharma.com|Companies|pharm
Dr. Reddy's early careers|careers.drreddys.com|Companies|pharm
Cipla|www.cipla.com|Companies|pharm
Wildlife SOS|wildlifesos.org|Social sector|vet
Wildlife Institute of India|wii.gov.in|Research|vet
NDDB|www.nddb.coop|Government|vet
NALSA|nalsa.gov.in|Government|law
NHRC internships|nhrc.nic.in|Government|law
Lawctopus|www.lawctopus.com|Internships|law
Azim Premji Foundation|azimpremjifoundation.org|Social sector|edu
Pratham|www.pratham.org|Social sector|edu
Behance Jobs|www.behance.net/joblist|Job portals|arch
Dribbble Jobs|dribbble.com/jobs|Job portals|arch
Archinect Jobs|archinect.com/jobs|Job portals|arch
Taj Hotels (IHCL)|www.ihcltata.com/careers|Companies|hotel
Marriott|careers.marriott.com|Companies|hotel
Hosco hospitality jobs|www.hosco.com|Job portals|hotel
Indian Institute of Science|iisc.ac.in|Research|phd,eng`
};
const SRC = {};
for (const c in RAW) SRC[c] = RAW[c].split('\n').map(l => { const p = l.split('|'); return { n: p[0], u: 'https://' + p[1], g: p[2], b: p[3] == '*' ? null : p[3].split(',') }; });
const B = globalThis.SCP_BRANCHES, streamOf = course => { for (const g of B.courses) if (g[2][course]) return g[2][course]; return ''; };
globalThis.SCP = {
  src: SRC, streams: B.streams, streamOf,
  courseOptions: (esc, sel) => [...new Set(B.courses.map(g => g[0]))].map(l => `<optgroup label="${esc(l)}">${B.courses.filter(g => g[0] == l).flatMap(g => Object.keys(g[2])).map(n => `<option${n == sel ? ' selected' : ''}>${esc(n)}</option>`).join('')}</optgroup>`).join(''),
  years: n => { const g = B.courses.find(g => g[2][n]); return g ? g[1] : 0; },
  // topics: key, title, page, line, colours, photo
  topics: [
    ['sch', 'Scholarships', 'scholarships.html', 'Government, state, private and study-abroad funding.', '#1D4ED8,#1E3A8A', '7713364'],
    ['crs', 'Courses', 'courses.html', 'Free and paid learning for your branch.', '#0F766E,#115E59', '7976775'],
    ['apt', 'Aptitude', 'aptitude.html', 'Practice, mock tests and entrance exams.', '#6D28D9,#4C1D95', '6684265'],
    ['gov', 'Govt Jobs and Exams', 'govt-jobs.html', 'Central, state, PSU, bank and defence recruitment.', '#C2410C,#9A3412', '34525311'],
    ['int', 'Internships and Jobs', 'internships.html', 'Internships, apprenticeships and first jobs.', '#BE185D,#831843', '18848926']
  ]
};
})();
