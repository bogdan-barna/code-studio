/* Texts for the DreamJobs login + register prototypes, in Romanian, Hungarian and English.
   UI: static strings, referenced from the pages with data-i / data-i-attr / data-i-html / data-i-msg.
   PAGES: the strings that change with the chosen role, per page and language. */
window.LANGS = [
  {id:'ro', name:'Română',  flag:'assets/flag-ro.svg'},
  {id:'hu', name:'Magyar',  flag:'assets/flag-hu.svg'},
  {id:'en', name:'English', flag:'assets/flag-en.svg'}
];

window.UI = {
ro:{
  titleLogin:'Autentificare – DreamJobs.ro', titleReg:'Creează cont – DreamJobs.ro', langLabel:'Limba',
  navLabel:'Meniu principal', menu:'Meniu', navJobs:'Joburi', navCompanies:'Companii', navBlog:'Blog', navPodcast:'Podcast', navCv:'CV-Generator', navNew:'Nou', navEmployers:'Pentru angajatori',
  empAccess:'Access angajatori', empPrices:'Prețuri', empPremium:'Recrutare Premium', empAward:'Premiul Lovable Workplaces', empLogin:'Intră în contul de angajator', empRegister:'Creează cont de angajator',
  ftTagline:'Portalul tău de joburi', ftDesc:'Găsirea unui loc de muncă nu trebuie să fie stresantă. La DreamJobs, te ajutăm să descoperi rapid și ușor jobul care ți se potrivește cu adevărat.', ftNav:'Navighează rapid', ftWhy:'De ce să alegi DreamJobs?', ftTeam:'Echipa DreamJobs', ftContact:'Contact', ftJoin:'Alătură-te!', ftCandAcc:'Creează cont de candidat', ftEmpAcc:'Creează cont de angajator', ftCommunity:'Alătură-te comunității DreamJobs', ftForCand:'Pentru candidați', ftSalary:'Calculator salariu', ftAlerts:'Primește notificări cu joburi noi', ftJunior:'Joburi pentru studenți și juniori', ftLegal:'Informații legale', ftTerms:'Termeni de utilizare', ftPrivacy:'Politica de confidențialitate', ftCookies:'Politica de utilizare Cookie-uri', ftContactUs:'Contactează-ne',
  back:'Înapoi', roleGroup:'Tip de cont',
  cand:'Candidat', candSub:'Caut un loc de muncă', emp:'Angajator', empSub:'Recrutez pentru o companie',
  or:'sau cu adresa de e-mail', email:'Adresa de e-mail', pass:'Parolă', showPw:'Arată parola', hidePw:'Ascunde parola',
  noAcc:'Nu ai cont?', createAcc:'Creează cont', welcome:'Bine ai revenit', liIn:'Autentificare cu Linkedin', gIn:'Autentificare cu Google',
  remember:'Ține-mă minte', forgot:'Ai uitat parola?', code:'Intră cu un cod primit pe e-mail', passMsg:'Scrie parola.',
  haveAcc:'Ai deja cont?', loginBtn:'Intră în cont', regTitle:'Creează-ți contul', liCont:'Continuă cu LinkedIn', gCont:'Continuă cu Google',
  company:'Numele companiei', companyMsg:'Scrie numele companiei.', last:'Nume', lastMsg:'Scrie numele.', first:'Prenume', firstMsg:'Scrie prenumele.',
  rulesAria:'Cerințe pentru parolă', rLen:'Cel puțin 8 caractere', rUp:'Literă mare', rLow:'Literă mică', rNum:'Număr', rSym:'Caracter special',
  pass2:'Confirmă parola', termsMsg:'Ca să continui, acceptă termenii și condițiile.',
  termsHtml:'Accept <a href="#" onclick="return false">termenii și condițiile generale de utilizare</a>.',
  emailEmpty:'Scrie adresa de e-mail.', emailBad:'Adresa pare incompletă, de exemplu nume@exemplu.ro.',
  strongEmpty:'Alege o parolă.', strongBad:'Parola nu bifează încă toate cerințele de mai jos.',
  matchEmpty:'Scrie parola din nou.', matchBad:'Parolele nu sunt la fel.', proto:'Prototip: formularul nu este conectat încă.',
  chJob:'Job nou pentru tine', chJobSub:'Consultant vânzări · Cluj', chCv:'CV actualizat', chCvSub:'Vizibil pentru angajatori',
  chProf:'Profil creat', chProfSub:'Completează-l când vrei', chAlert:'Alertă de joburi activă', chAlertSub:'Vânzări · Cluj',
  scProfile:'Profil de companie', scD1:'Platformă de recrutare · România', scD2:'Conectăm candidații cu angajatorii potriviți, rapid și simplu.',
  tag1:'Bonus anual', tag2:'Tichete de masă', tag3:'Transport',
  scAd:'Anunț nou', scAi:'Scris cu AI', kPost:'Post', vPost:'Programator Full-Stack', kLoc:'Locație', vLoc:'Cluj-Napoca',
  kSal:'Salariu', vSal:'11.000 – 14.000 lei', kProg:'Program', vProg:'Hibrid, 3 zile remote', publish:'Publică anunțul', published:'Publicat',
  scCands:'Candidați', newCnt:'24 noi', vRec:'Recepționer', scPerf:'Performanța anunțului', active:'Activ', views:'vizualizări', applies:'aplicări',
  vSales:'Consultant vânzări', c1Title:'Generator de CV', c1Ready:'PDF gata', c1Exp:'Experiență', c1Edu:'Educație',
  c2Title:'Scrisoare de intenție', c2Greet:'Stimată echipă DreamJobs,', c2Body:'Vă scriu cu interes pentru postul de Consultant vânzări…',
  c2Tone:'Ton', c2ToneV:'Profesional', c2Ready:'Gata de trimis',
  c3Title:'Joburi pentru tine', c3Count:'12.400+', c3a:'Nordis Logistic · Cluj', c3b:'Bitwave Tech · Cluj', c3c:'Hotel Aurora · București',
  s1:'5.000 lei', s2:'12.000 lei', s3:'4.200 lei',
  mapTitleE:'Acoperire națională', mapTitleC:'Joburi în toată țara', mapBadge:'41 de județe', cB:'București', cC:'Cluj', cI:'Iași', cT:'Timișoara',
  prTitle:'Promovare inclusă', prBadge:'Cost mic', prViews:'Afișări', prClicks:'Clickuri', prApps:'Candidați', prN1:'48.200', prN2:'3.150', prN3:'126', prCpc:'Cost per candidat',
  dbTitle:'Bază de CV-uri', dbBadge:'85.000+ CV', db1:'Programator · 5 ani · Cluj', db2:'Contabil · 8 ani · Iași', db3:'Vânzări · 3 ani · Brașov', dbBuy:'Deblochează CV-ul', dbDone:'CV deblocat',
  c4Sub:'Recrutare · București', c4Emp:'angajați', c4Jobs:'joburi active', rating:'4,6', reviews:'128 recenzii',
  c5Title:'Calculator de salariu', c5Gross:'Salariu brut', c5Tax:'Taxe și contribuții', c5Net:'Salariu net', c5g:'6.000 lei', c5t:'– 2.490 lei', c5n:'3.510 lei'
},
hu:{
  titleLogin:'Belépés – DreamJobs.ro', titleReg:'Regisztráció – DreamJobs.ro', langLabel:'Nyelv',
  navLabel:'Főmenü', menu:'Menü', navJobs:'Állások', navCompanies:'Cégek', navBlog:'Blog', navPodcast:'Podcast', navCv:'CV-generátor', navNew:'Új', navEmployers:'Munkáltatóknak',
  empAccess:'Munkáltatói hozzáférés', empPrices:'Árak', empPremium:'Prémium toborzás', empAward:'Lovable Workplaces díj', empLogin:'Belépés a munkáltatói fiókba', empRegister:'Munkáltatói fiók létrehozása',
  ftTagline:'Az álláskereső portálod', ftDesc:'Az álláskeresésnek nem kell stresszesnek lennie. A DreamJobsnál segítünk gyorsan és könnyen megtalálni azt az állást, ami tényleg hozzád illik.', ftNav:'Gyors navigáció', ftWhy:'Miért a DreamJobs?', ftTeam:'A DreamJobs csapata', ftContact:'Kapcsolat', ftJoin:'Csatlakozz!', ftCandAcc:'Álláskereső fiók létrehozása', ftEmpAcc:'Munkáltatói fiók létrehozása', ftCommunity:'Csatlakozz a DreamJobs közösséghez', ftForCand:'Álláskeresőknek', ftSalary:'Fizetéskalkulátor', ftAlerts:'Értesítés új állásokról', ftJunior:'Állások diákoknak és pályakezdőknek', ftLegal:'Jogi információk', ftTerms:'Felhasználási feltételek', ftPrivacy:'Adatvédelmi szabályzat', ftCookies:'Cookie-szabályzat', ftContactUs:'Írj nekünk',
  back:'Vissza', roleGroup:'Fiók típusa',
  cand:'Álláskereső', candSub:'Munkát keresek', emp:'Munkáltató', empSub:'Cégnek toborzok',
  or:'vagy e-mail-címmel', email:'E-mail-cím', pass:'Jelszó', showPw:'Jelszó megjelenítése', hidePw:'Jelszó elrejtése',
  noAcc:'Nincs fiókod?', createAcc:'Fiók létrehozása', welcome:'Üdv újra!', liIn:'Belépés LinkedInnel', gIn:'Belépés Google-lel',
  remember:'Maradjak bejelentkezve', forgot:'Elfelejtetted a jelszavad?', code:'Belépés e-mailben kapott kóddal', passMsg:'Írd be a jelszavad.',
  haveAcc:'Van már fiókod?', loginBtn:'Belépés', regTitle:'Hozd létre a fiókod', liCont:'Folytatás LinkedInnel', gCont:'Folytatás Google-lel',
  company:'Cégnév', companyMsg:'Írd be a cég nevét.', last:'Vezetéknév', lastMsg:'Írd be a vezetékneved.', first:'Keresztnév', firstMsg:'Írd be a keresztneved.',
  rulesAria:'Jelszókövetelmények', rLen:'Legalább 8 karakter', rUp:'Nagybetű', rLow:'Kisbetű', rNum:'Szám', rSym:'Speciális karakter',
  pass2:'Jelszó megerősítése', termsMsg:'A folytatáshoz fogadd el a felhasználási feltételeket.',
  termsHtml:'Elfogadom az <a href="#" onclick="return false">általános felhasználási feltételeket</a>.',
  emailEmpty:'Írd be az e-mail-címed.', emailBad:'A cím hiányosnak tűnik, például nev@pelda.hu.',
  strongEmpty:'Válassz jelszót.', strongBad:'A jelszó még nem teljesíti az összes alábbi követelményt.',
  matchEmpty:'Írd be újra a jelszót.', matchBad:'A két jelszó nem egyezik.', proto:'Prototípus: az űrlap még nincs bekötve.',
  chJob:'Új állás neked', chJobSub:'Értékesítési tanácsadó · Kolozsvár', chCv:'Önéletrajz frissítve', chCvSub:'Látható a munkáltatóknak',
  chProf:'Profil létrehozva', chProfSub:'Töltsd ki, amikor szeretnéd', chAlert:'Állásértesítő bekapcsolva', chAlertSub:'Értékesítés · Kolozsvár',
  scProfile:'Cégprofil', scD1:'Toborzási platform · Románia', scD2:'Gyorsan és egyszerűen összekötjük az álláskeresőket a megfelelő munkáltatókkal.',
  tag1:'Éves bónusz', tag2:'Étkezési jegy', tag3:'Utazási támogatás',
  scAd:'Új hirdetés', scAi:'AI-jal írva', kPost:'Pozíció', vPost:'Full-Stack fejlesztő', kLoc:'Helyszín', vLoc:'Kolozsvár',
  kSal:'Fizetés', vSal:'11 000 – 14 000 lej', kProg:'Munkarend', vProg:'Hibrid, heti 3 nap remote', publish:'Hirdetés közzététele', published:'Közzétéve',
  scCands:'Jelöltek', newCnt:'24 új', vRec:'Recepciós', scPerf:'A hirdetés teljesítménye', active:'Aktív', views:'megtekintés', applies:'jelentkezés',
  vSales:'Értékesítési tanácsadó', c1Title:'Önéletrajz-készítő', c1Ready:'PDF kész', c1Exp:'Tapasztalat', c1Edu:'Tanulmányok',
  c2Title:'Motivációs levél', c2Greet:'Kedves DreamJobs csapat!', c2Body:'Nagy érdeklődéssel jelentkezem az értékesítési tanácsadó pozícióra…',
  c2Tone:'Hangnem', c2ToneV:'Professzionális', c2Ready:'Küldésre kész',
  c3Title:'Állások neked', c3Count:'12 400+', c3a:'Nordis Logistic · Kolozsvár', c3b:'Bitwave Tech · Kolozsvár', c3c:'Hotel Aurora · Bukarest',
  s1:'5 000 lej', s2:'12 000 lej', s3:'4 200 lej',
  mapTitleE:'Országos lefedettség', mapTitleC:'Állások országszerte', mapBadge:'41 megye', cB:'Bukarest', cC:'Kolozsvár', cI:'Jászvásár', cT:'Temesvár',
  prTitle:'Beépített promóció', prBadge:'Alacsony költség', prViews:'Megjelenés', prClicks:'Kattintás', prApps:'Jelentkező', prN1:'48 200', prN2:'3 150', prN3:'126', prCpc:'Költség jelöltenként',
  dbTitle:'Önéletrajz-adatbázis', dbBadge:'85 000+ CV', db1:'Fejlesztő · 5 év · Kolozsvár', db2:'Könyvelő · 8 év · Jászvásár', db3:'Értékesítő · 3 év · Brassó', dbBuy:'Önéletrajz feloldása', dbDone:'Önéletrajz feloldva',
  c4Sub:'Toborzás · Bukarest', c4Emp:'munkatárs', c4Jobs:'aktív állás', rating:'4,6', reviews:'128 értékelés',
  c5Title:'Bérkalkulátor', c5Gross:'Bruttó bér', c5Tax:'Járulékok és adó', c5Net:'Nettó bér', c5g:'6 000 lej', c5t:'– 2 490 lej', c5n:'3 510 lej'
},
en:{
  titleLogin:'Sign in – DreamJobs.ro', titleReg:'Create account – DreamJobs.ro', langLabel:'Language',
  navLabel:'Main menu', menu:'Menu', navJobs:'Jobs', navCompanies:'Companies', navBlog:'Blog', navPodcast:'Podcast', navCv:'CV Generator', navNew:'New', navEmployers:'For employers',
  empAccess:'Employer access', empPrices:'Prices', empPremium:'Premium recruitment', empAward:'Lovable Workplaces Award', empLogin:'Sign in to the employer account', empRegister:'Create an employer account',
  ftTagline:'Your job portal', ftDesc:"Finding a job doesn't have to be stressful. At DreamJobs, we help you discover the job that truly fits you, quickly and easily.", ftNav:'Quick links', ftWhy:'Why choose DreamJobs?', ftTeam:'The DreamJobs team', ftContact:'Contact', ftJoin:'Join us!', ftCandAcc:'Create a candidate account', ftEmpAcc:'Create an employer account', ftCommunity:'Join the DreamJobs community', ftForCand:'For candidates', ftSalary:'Salary calculator', ftAlerts:'Get alerts for new jobs', ftJunior:'Jobs for students and juniors', ftLegal:'Legal', ftTerms:'Terms of use', ftPrivacy:'Privacy policy', ftCookies:'Cookie policy', ftContactUs:'Contact us',
  back:'Back', roleGroup:'Account type',
  cand:'Candidate', candSub:'I’m looking for a job', emp:'Employer', empSub:'I hire for a company',
  or:'or with your email address', email:'Email address', pass:'Password', showPw:'Show password', hidePw:'Hide password',
  noAcc:'No account?', createAcc:'Create account', welcome:'Welcome back', liIn:'Sign in with LinkedIn', gIn:'Sign in with Google',
  remember:'Keep me signed in', forgot:'Forgot your password?', code:'Sign in with a code sent by email', passMsg:'Enter your password.',
  haveAcc:'Already have an account?', loginBtn:'Sign in', regTitle:'Create your account', liCont:'Continue with LinkedIn', gCont:'Continue with Google',
  company:'Company name', companyMsg:'Enter the company name.', last:'Last name', lastMsg:'Enter your last name.', first:'First name', firstMsg:'Enter your first name.',
  rulesAria:'Password requirements', rLen:'At least 8 characters', rUp:'Uppercase letter', rLow:'Lowercase letter', rNum:'Number', rSym:'Special character',
  pass2:'Confirm password', termsMsg:'To continue, accept the terms and conditions.',
  termsHtml:'I accept the <a href="#" onclick="return false">general terms and conditions of use</a>.',
  emailEmpty:'Enter your email address.', emailBad:'The address looks incomplete, for example name@example.com.',
  strongEmpty:'Choose a password.', strongBad:'The password doesn’t meet all the requirements below yet.',
  matchEmpty:'Enter the password again.', matchBad:'The passwords don’t match.', proto:'Prototype: the form isn’t connected yet.',
  chJob:'New job for you', chJobSub:'Sales consultant · Cluj', chCv:'CV updated', chCvSub:'Visible to employers',
  chProf:'Profile created', chProfSub:'Complete it whenever you like', chAlert:'Job alert on', chAlertSub:'Sales · Cluj',
  scProfile:'Company profile', scD1:'Recruitment platform · Romania', scD2:'We connect job seekers with the right employers, fast and simply.',
  tag1:'Annual bonus', tag2:'Meal vouchers', tag3:'Transport',
  scAd:'New job ad', scAi:'Written with AI', kPost:'Position', vPost:'Full-Stack Developer', kLoc:'Location', vLoc:'Cluj-Napoca',
  kSal:'Salary', vSal:'11,000 – 14,000 lei', kProg:'Schedule', vProg:'Hybrid, 3 days remote', publish:'Publish job ad', published:'Published',
  scCands:'Candidates', newCnt:'24 new', vRec:'Receptionist', scPerf:'Job ad performance', active:'Active', views:'views', applies:'applications',
  vSales:'Sales consultant', c1Title:'CV builder', c1Ready:'PDF ready', c1Exp:'Experience', c1Edu:'Education',
  c2Title:'Cover letter', c2Greet:'Dear DreamJobs team,', c2Body:'I’m writing to apply for the Sales consultant position…',
  c2Tone:'Tone', c2ToneV:'Professional', c2Ready:'Ready to send',
  c3Title:'Jobs for you', c3Count:'12,400+', c3a:'Nordis Logistic · Cluj', c3b:'Bitwave Tech · Cluj', c3c:'Hotel Aurora · Bucharest',
  s1:'5,000 lei', s2:'12,000 lei', s3:'4,200 lei',
  mapTitleE:'Nationwide reach', mapTitleC:'Jobs across the country', mapBadge:'41 counties', cB:'Bucharest', cC:'Cluj', cI:'Iași', cT:'Timișoara',
  prTitle:'Built-in promotion', prBadge:'Low cost', prViews:'Impressions', prClicks:'Clicks', prApps:'Applicants', prN1:'48,200', prN2:'3,150', prN3:'126', prCpc:'Cost per applicant',
  dbTitle:'CV database', dbBadge:'85,000+ CVs', db1:'Developer · 5 yrs · Cluj', db2:'Accountant · 8 yrs · Iași', db3:'Sales · 3 yrs · Brașov', dbBuy:'Unlock CV', dbDone:'CV unlocked',
  c4Sub:'Recruitment · Bucharest', c4Emp:'employees', c4Jobs:'open jobs', rating:'4.6', reviews:'128 reviews',
  c5Title:'Salary calculator', c5Gross:'Gross salary', c5Tax:'Taxes and contributions', c5Net:'Net salary', c5g:'6,000 lei', c5t:'– 2,490 lei', c5n:'3,510 lei'
}
};

window.PAGES = {
login:{
  ro:{
    candidate:{lede:'Intră în cont ca să aplici și să urmărești aplicările tale.', reg:'Creează cont', submit:'Intră în cont',
      signupq:'Ești nou pe DreamJobs?', signup:'Creează cont de candidat', h2:'Jobul potrivit, mai aproape.',
      perks:['Aplici rapid, cu CV-ul salvat în cont','Vezi stadiul fiecărei aplicări','Primești joburi potrivite profilului tău']},
    employer:{lede:'Intră în contul companiei ca să publici anunțuri și să gestionezi candidații.', reg:'Cont de companie', submit:'Intră în contul de angajator',
      signupq:'Compania ta nu are cont?', signup:'Înregistrează compania', h2:'Echipa potrivită, mai repede.',
      perks:['Publici anunțuri în câteva minute','Toți candidații într-un singur loc','Profil de angajator vizibil pentru candidați']}
  },
  hu:{
    candidate:{lede:'Lépj be, hogy jelentkezhess és követhesd a jelentkezéseidet.', reg:'Fiók létrehozása', submit:'Belépés',
      signupq:'Új vagy a DreamJobson?', signup:'Álláskereső fiók létrehozása', h2:'A megfelelő állás, közelebb.',
      perks:['Gyors jelentkezés a mentett önéletrajzoddal','Minden jelentkezésed állapotát látod','A profilodhoz illő állásokat kapsz']},
    employer:{lede:'Lépj be a céges fiókba, hogy hirdetéseket tegyél közzé és kezeld a jelölteket.', reg:'Céges fiók', submit:'Belépés munkáltatóként',
      signupq:'A cégednek még nincs fiókja?', signup:'Cég regisztrálása', h2:'A megfelelő csapat, gyorsabban.',
      perks:['Hirdetésfeladás percek alatt','Minden jelölt egy helyen','Álláskeresőknek látható cégprofil']}
  },
  en:{
    candidate:{lede:'Sign in to apply and track your applications.', reg:'Create account', submit:'Sign in',
      signupq:'New to DreamJobs?', signup:'Create a candidate account', h2:'The right job, closer.',
      perks:['Apply fast with the CV saved in your account','See the status of every application','Get jobs that match your profile']},
    employer:{lede:'Sign in to your company account to post jobs and manage candidates.', reg:'Company account', submit:'Sign in as employer',
      signupq:'Your company has no account?', signup:'Register your company', h2:'The right team, faster.',
      perks:['Post job ads in minutes','All candidates in one place','An employer profile candidates can see']}
  }
},
register:{
  ro:{
    candidate:{lede:'Un profil de candidat te ajută să aplici mai ușor la jobul visurilor tale.', emailLabel:'Adresa de e-mail',
      submit:'Creează cont de candidat', loginLink:'Autentifică-te aici', h2:'Profilul tău, primul pas spre jobul potrivit.',
      perks:['Aplici rapid, cu CV-ul salvat în cont','Primești alerte pentru joburile care te interesează','Vezi stadiul fiecărei aplicări']},
    employer:{lede:'Contul de companie îți dă acces la anunțuri, candidați și profilul de angajator.', emailLabel:'Adresa de e-mail de serviciu',
      submit:'Creează cont de companie', loginLink:'Autentifică-te ca angajator', h2:'Adu-ți compania în fața candidaților potriviți.',
      perks:['Publici anunțuri în câteva minute','Toți candidații într-un singur loc','Profil de angajator vizibil pentru candidați']}
  },
  hu:{
    candidate:{lede:'Álláskereső profillal könnyebben jelentkezhetsz álmaid állására.', emailLabel:'E-mail-cím',
      submit:'Álláskereső fiók létrehozása', loginLink:'Jelentkezz be itt', h2:'A profilod az első lépés a megfelelő állás felé.',
      perks:['Gyors jelentkezés a mentett önéletrajzoddal','Értesítést kapsz az érdekes állásokról','Minden jelentkezésed állapotát látod']},
    employer:{lede:'A céges fiókkal hozzáférsz a hirdetésekhez, a jelöltekhez és a munkáltatói profilhoz.', emailLabel:'Munkahelyi e-mail-cím',
      submit:'Céges fiók létrehozása', loginLink:'Jelentkezz be munkáltatóként', h2:'Mutasd meg a cégedet a megfelelő álláskeresőknek.',
      perks:['Hirdetésfeladás percek alatt','Minden jelölt egy helyen','Álláskeresőknek látható cégprofil']}
  },
  en:{
    candidate:{lede:'A candidate profile makes it easier to apply for your dream job.', emailLabel:'Email address',
      submit:'Create candidate account', loginLink:'Sign in here', h2:'Your profile, the first step to the right job.',
      perks:['Apply fast with the CV saved in your account','Get alerts for the jobs you care about','See the status of every application']},
    employer:{lede:'A company account gives you access to job ads, candidates and your employer profile.', emailLabel:'Work email address',
      submit:'Create company account', loginLink:'Sign in as employer', h2:'Put your company in front of the right candidates.',
      perks:['Post job ads in minutes','All candidates in one place','An employer profile candidates can see']}
  }
}
};
