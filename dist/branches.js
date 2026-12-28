// Every course in the registration form, and the branch its sources are filed under.
// Used by the website and by the email functions in /api, so keep it as plain data.
globalThis.SCP_BRANCHES = {
  streams: {
    cse: 'Computer Science and IT', ece: 'Electronics and Communication', eee: 'Electrical', mech: 'Mechanical', civil: 'Civil',
    chem: 'Chemical', bio: 'Biotechnology', aero: 'Aerospace', agri: 'Agriculture', eng: 'Other B.Tech branches and M.Tech', dip: 'Diploma and ITI',
    sci: 'Science', com: 'Commerce', arts: 'Arts and Humanities', mgmt: 'Management', hotel: 'Hotel Management',
    med: 'Medicine, Dental and AYUSH', nur: 'Nursing', pharm: 'Pharmacy', vet: 'Veterinary', law: 'Law', edu: 'Education and Teaching',
    arch: 'Architecture, Design and Fine Arts', phd: 'Research (Ph.D)'
  },
  // [group, years, { course: branch }]
  courses: [
    ['Engineering (B.Tech / B.E.)', 4, { 'B.Tech Computer Science (CSE)': 'cse', 'B.Tech CSE (AI and ML)': 'cse', 'B.Tech CSE (Data Science)': 'cse', 'B.Tech CSE (Cyber Security)': 'cse', 'B.Tech Artificial Intelligence and Data Science': 'cse', 'B.Tech Information Technology': 'cse', 'B.Tech Electronics and Communication (ECE)': 'ece', 'B.Tech Electrical and Electronics (EEE)': 'eee', 'B.Tech Mechanical': 'mech', 'B.Tech Civil': 'civil', 'B.Tech Chemical': 'chem', 'B.Tech Biotechnology': 'bio', 'B.Tech Aerospace': 'aero', 'B.Tech Agricultural': 'agri', 'B.Tech (other branch)': 'eng' }],
    ['Diploma and ITI', 3, { 'Polytechnic Diploma': 'dip' }],
    ['Diploma and ITI', 2, { 'ITI': 'dip', 'D.Pharm': 'pharm', 'D.El.Ed': 'edu' }],
    ['Degree', 4, { 'B.Sc': 'sci', 'B.Com': 'com', 'B.A': 'arts', 'BBA': 'mgmt', 'BCA': 'cse', 'B.Sc Agriculture': 'agri', 'B.Sc Nursing': 'nur', 'B.Pharm': 'pharm', 'B.Des': 'arch', 'BFA': 'arch', 'Hotel Management': 'hotel' }],
    ['Medical', 5, { 'MBBS': 'med', 'BDS': 'med', 'BAMS': 'med', 'BHMS': 'med', 'BPT': 'med', 'B.V.Sc': 'vet' }],
    ['Medical', 6, { 'Pharm.D': 'pharm' }],
    ['Law, education and architecture', 3, { 'LLB': 'law' }],
    ['Law, education and architecture', 5, { 'BA LLB / BBA LLB': 'law', 'B.Arch': 'arch' }],
    ['Law, education and architecture', 2, { 'B.Ed': 'edu', 'LLM': 'law' }],
    ['Postgraduate', 2, { 'M.Tech': 'eng', 'MBA': 'mgmt', 'MCA': 'cse', 'M.Sc': 'sci', 'M.Com': 'com', 'M.A': 'arts', 'M.Pharm': 'pharm', 'M.Ed': 'edu' }],
    ['Postgraduate', 3, { 'MD / MS': 'med' }],
    ['Postgraduate', 6, { 'Ph.D': 'phd' }]
  ]
};

(() => {
  const B = globalThis.SCP_BRANCHES, ENG = ['cse', 'ece', 'eee', 'mech', 'civil', 'chem', 'bio', 'aero', 'agri', 'eng'];
  // Accounts made with the first version of the form have free text such as "CSE 2nd year"
  const GUESS = [['cse', /cse|computer|\bai\b|aiml|\bml\b|data sc|cyber|\bit\b|information tech|\bbca\b|\bmca\b/], ['mech', /mech/], ['civil', /civil/], ['ece', /\bece\b|electronics/], ['eee', /\beee\b|electrical/], ['chem', /chemical/], ['bio', /bio ?tech/], ['aero', /aero/], ['agri', /agri/], ['nur', /nurs/], ['pharm', /pharm/], ['med', /mbbs|\bbds\b|bams|bhms|\bbpt\b/], ['vet', /veterin|b\.?v\.?sc/], ['law', /llb|llm|\blaw\b/], ['edu', /b\.?ed\b|m\.?ed\b|d\.?el/], ['arch', /b\.?arch|design|\bbfa\b/], ['mgmt', /\bmba\b|\bbba\b/], ['com', /b\.?com|m\.?com/], ['hotel', /hotel/], ['dip', /diploma|polytechnic|\biti\b/], ['eng', /b\.? ?tech|m\.? ?tech|engineer/], ['sci', /b\.?sc|m\.?sc/], ['phd', /ph\.?d/]];
  // Saved course and year ("B.Tech Mechanical, 2nd year") to a branch; '' when it cannot be told
  B.of = year => {
    const course = String(year || '').replace(/, \S+ year$/, '');
    for (const g of B.courses) if (g[2][course]) return g[2][course];
    const t = course.toLowerCase(), hit = GUESS.find(g => g[1].test(t));
    return hit ? hit[0] : '';
  };
  // Is a deadline for this branch meant for this student? An unknown branch is included rather than missed.
  B.fits = (target, branch) => !target || !branch || target === branch || (target === 'engg' && ENG.includes(branch));
  B.label = b => b === 'engg' ? 'All engineering branches' : B.streams[b] || (b ? '' : 'All branches');
})();
