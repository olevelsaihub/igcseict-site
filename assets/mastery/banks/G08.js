/* Group G08 mastery bank: Why use a LAN, Online services and their features, Work, home working and surveillance, Paper 2 master slides and handouts, Rare device questions. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;   // R.roundDp(x, dp), R.roundSf(x, n)
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  // mc: single-answer item; the correct option is written first (the engine shuffles the options).
  function mc(skill, q, ok, bad, why, x) {
    var it = { skill: skill, kind: 'mcq', q: q, options: [ok].concat(bad), answer: 0, why: why };
    if (x) for (var k in x) it[k] = x[k];
    return it;
  }
  // ms: select-all item; the correct options are written first.
  function ms(skill, q, ok, bad, why, x) {
    var a = []; for (var i = 0; i < ok.length; i++) a.push(i);
    var it = { skill: skill, kind: 'multi', q: q, options: ok.concat(bad), answers: a, why: why };
    if (x) for (var k in x) it[k] = x[k];
    return it;
  }
  function nm(skill, q, answer, unit, why, tol, display) {
    var it = { skill: skill, kind: 'num', q: q, answer: answer, unit: unit, why: why, display: display == null ? String(answer) : display };
    if (tol != null) it.tol = tol;
    return it;
  }
  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  /* ---------------- ICT-NET-12 Benefits of using a local area network ---------------- */
  B['ICT-NET-12'] = { title: 'Benefits of using a local area network', items: [
    mc('shared peripherals', `Which one of these is a reason for connecting computers to a local area network (LAN)?`, `To let users share peripherals`, [`To make files impossible to copy`, `To stop all software updates`, `To remove the need for passwords`],
      `On a LAN, devices such as printers can be shared by everyone, so fewer devices are needed. The other options are not reasons for using a network.`),
    mc('shared peripherals', `A design studio has 14 staff. Dev says each person needs their own printer. Which reply gives the benefit of using a LAN instead?`, `A few printers can be shared, which cuts hardware costs`, [`Each printer will print every page much faster when it is shared by staff`, `Printers on a LAN never need ink or paper`, `Staff can print without being logged in`],
      `Sharing peripherals means the organisation buys fewer printers. That reduces hardware costs. Sharing does not make printers faster or remove running costs.`),
    mc('flexible access', `Students at a college sign in at any free computer in the building and see their own files. Which LAN benefit is this?`, `Flexible access`, [`Media streaming`, `Shared internet access`, `Shared peripherals`],
      `Signing in from any computer on the LAN and reaching your own files is flexible access. It is useful where people move between rooms or share desks.`),
    mc('shared data', `Two accountants at a firm need to open the same budget file at the same time, from different desks. Which LAN benefit makes this possible?`, `Shared data, because files are stored where both can reach them`, [`Shared peripherals, because both can use one printer`, `Flexible access, because the file is always the same size`, `Communication, because the file has to be copied by email each time it is changed`],
      `A LAN lets users share files, so colleagues can open the same file and work together. Printing and email are different benefits.`),
    mc('shared internet', `A small library has 20 computers. It pays for one internet connection that all 20 use through its LAN. What is the benefit?`, `Shared access to the internet, so each computer needs no connection of its own`, [`Faster downloads for each device, because more computers always means more speed for all`, `Safer browsing, because a LAN blocks all unsafe sites`, `No broadband bill, because the LAN replaces the internet`],
      `A LAN lets many devices share one internet connection, which saves paying for 20 separate ones. It does not remove the bill or guarantee more speed or safety.`),
    ms('benefits', `Select <b>all</b> the benefits of using a local area network.`, [`Users can share a printer`, `Users can share one internet connection`, `Users can reach their files from any computer on the LAN`], [`The network stops viruses completely`, `Software never needs updating`, `Every file is automatically encrypted`],
      `Shared peripherals, a shared internet connection and flexible access are LAN benefits. Stopping viruses, avoiding updates and encryption are not reasons for having a network.`),
    mc('communication', `Staff in a hospital office use a LAN to send each other messages and emails about rotas. Which benefit is this?`, `Communication`, [`Media streaming`, `Shared peripherals`, `Flexible access`],
      `A LAN makes it easy for users in one building to communicate, for example by email or messages.`),
    mc('media streaming', `A sports club keeps its training videos on one computer. Coaches watch them on tablets in different rooms through the club's LAN. Which benefit is this?`, `Media streaming`, [`Shared peripherals`, `Flexible access`, `Communication`],
      `Media streaming is listed as a LAN benefit: media is stored in one place and played on several devices on the network.`),
    mc('explanation quality', `Karim must <b>explain</b> a benefit of attaching an office printer to the network. Which answer would earn both marks?`, `It saves money, because each computer does not need its own printer`, [`It saves money, because it is cheaper`, `It is useful, because most offices have printers that are used every day by many people`, `It is better, because it is easier to use`],
      `Full marks need the benefit and a linked reason. The correct answer says what is saved and why. The others only say "cheaper", "useful" or "better" without a reason.`),
    mc('explanation quality', `A student writes: "Staff can share printers." This is a <b>describe</b> question worth 2 marks. What is missing?`, `The result of sharing, such as lower costs`, [`The name of the printer model`, `A statement that the printer is wireless and was bought from a well-known maker`, `The price of ink in dollars`],
      `Writing only what is shared earns one mark. The second mark is for what it allows or saves, for example reduced printer costs.`),
    mc('printer drawback', `A school plans to connect a laser printer to its network. Which is a drawback of doing this?`, `More cabling or a server may be needed, which costs more`, [`Nobody can use the printer from their own computer`, `The printer will be unable to print in colour`, `Each print job takes longer than one sent by a USB cable`],
      `A networked printer can need a server, extra cabling or technical skills to manage, so it can cost more. It can still be used from every computer.`),
    mc('printer drawback', `Why might a printer on a network become overloaded?`, `Any device on the network can send jobs to it at once`, [`Networked printers can only hold one page of paper at a time before it jams`, `Printers on a network have no memory`, `Only the printer's owner can send jobs`],
      `Because every connected device can send print jobs, too many jobs may arrive together and overload the printer.`),
    mc('printer drawback', `A manager finds that a networked printer has used up a lot of paper on unwanted print jobs. What is the main cause?`, `Unknown or unauthorised jobs can be sent from many devices`, [`The printer cannot count how many pages it prints for each person who uses it`, `The network always doubles every page`, `Printers on a network ignore the paper setting`],
      `Because many devices can send jobs, unwanted jobs may be printed, which wastes paper. Management software helps control this.`),
    ms('printer drawback', `Select <b>all</b> the possible drawbacks of connecting a printer to a network.`, [`It may need a server or more cabling, which adds cost`, `Too many jobs sent at once can overload it`, `Unwanted jobs can waste paper`], [`It stops anyone printing from a laptop`, `It must be replaced every week`, `It can only print black and white pages`],
      `Extra cost, overloading and wasted paper are real drawbacks. The other options are not true of networked printers.`),
    nm('cost saving', ``, 0, '', ''),
    mc('flexible access', `A company has fewer desks than staff, so people sit wherever there is a free computer and sign in to their own account. What does the LAN allow?`, `Hot desking, because files follow the user to any computer`, [`Media streaming, because films are played on every desk during the working day`, `Shared hardware, because the desk is shared`, `Communication, because staff speak at their desks`],
      `Flexible access lets a user sign in at any computer on the LAN and reach their own files, which supports hot desking.`),
    mc('two benefits', `Which pair gives <b>two different</b> benefits of a LAN?`, `Sharing printers and sharing one internet connection`, [`Sharing files and sharing documents`, `Sharing printers and sharing the printing machines that are in the same office`, `Sharing files and sharing folders of data`],
      `Each benefit must be different. A printer and an internet connection are different shared resources. Files and documents, or printers and printing machines, are the same idea in other words.`),
    mc('not a benefit', `Which of these is <b>not</b> a reason for connecting to a LAN?`, `To protect the computer from hackers`, [`To send messages to colleagues quickly`, `To use a shared printer`, `To share one internet connection`],
      `Protection from hackers comes from security measures such as firewalls and passwords. It is not a reason for using a network in itself.`),
    mc('definition', `Which description best fits a local area network (LAN)?`, `Computers on one site, such as a school building, that can share resources`, [`Computers across several countries joined by public networks`, `One computer that stores every user's files for the whole internet`, `A single device connected to just one other device by a short cable`],
      `A LAN covers a small area such as one building or site. Networks covering large areas are wide area networks (WANs).`),
    mc('shared internet', `A café has 6 devices that all need the internet. Which LAN benefit lowers its costs?`, `The devices share one connection, so only one is paid for`, [`The devices each get a free separate connection`, `The LAN makes the internet cheaper for everybody who lives in the same town`, `The devices do not need to be switched on`],
      `Sharing one internet connection across the LAN saves paying for a connection for every device.`),
    mc('shared data', `Tolu stores a worksheet on her school's LAN. Her colleague Beth opens it from another room and adds questions. Which statement explains the benefit?`, `Shared files let colleagues collaborate on the same document`, [`Files saved on a LAN are always much smaller than files saved anywhere else`, `Only the first person to open a file can see it`, `A LAN stops files from needing a save`],
      `Sharing files means colleagues can reach the same file, which makes working together easier.`),
    mc('printer benefit', `A teacher on the second floor sends a worksheet to a printer in the staff room without leaving her desk. Which reason explains why this is possible?`, `Print data is sent along the network connections`, [`The printer is attached to every computer by USB`, `The worksheet is copied by hand to the printer`, `The printer is built into the monitor`],
      `Computers on a network send print jobs through the network, so a person can print from any computer on it.`),
    mc('benefits', `A drama school has a LAN. Which statement is a <b>benefit</b> of this, rather than a benefit of the internet itself?`, `Staff can share one printer in the office`, [`Staff can search the web for scripts and read reviews of plays online`, `Staff can buy tickets online`, `Staff can post videos to a public site`],
      `Searching the web, buying online and posting publicly use the internet. Sharing a printer is a benefit of connecting devices on a LAN.`)
  ].filter(function (x) { return x.kind !== 'num' || x.q; }) };

  /* ---------------- ICT-SRV-01 Online services and their features ---------------- */
  B['ICT-SRV-01'] = { title: 'Online services and their features', items: [
    mc('service types', `Which one of these is a type of online service?`, `An online auction site`, [`A hard disk drive`, `A graphics tablet`, `A spreadsheet formula`],
      `Online services include shopping, booking, banking, auctions, education and gaming. The other options are hardware or software features, not online services.`),
    mc('service types', `A student is asked for one type of online service. Which answer would <b>not</b> be credited?`, `Social media`, [`Online banking`, `Online gaming`, `A travel booking site`],
      `Pearson does not accept social media as a type of online service. Banking, gaming and booking sites are all accepted.`),
    ms('service types', `Select <b>all</b> the types of online service.`, [`News and information provider`, `Entertainment streaming service`, `Education and training provider`], [`Surge protector`, `Optical mouse`, `Anti-virus scanner`],
      `News, streaming entertainment and online education are online services. A surge protector and a mouse are hardware, and anti-virus is software.`),
    mc('shopping features', `Which feature of a shopping site holds the items a customer plans to buy before they pay?`, `The basket`, [`The bid timer`, `The e-ticket`, `The class register`],
      `A shopping site has a basket that collects chosen items, then a checkout where the customer pays.`),
    ms('shopping features', `Select <b>all</b> the features you would expect on an online shopping site.`, [`A product catalogue`, `A checkout`, `Secure payment`], [`A bidding countdown`, `A seat-picking plan`, `A lesson timetable`],
      `A catalogue, checkout and secure payment are shopping features. Bidding belongs to auction sites and a seating plan to booking systems.`),
    mc('secure payment', `Why does an online shop use secure payment when a customer pays by card?`, `To protect the card details as they are sent`, [`To make the product arrive sooner`, `To lower the price of the order`, `To fill in the delivery address`],
      `Secure payment protects card details, usually by encrypting them, so that others cannot read them as they travel.`),
    mc('booking features', `Rosa uses a coach booking site. Which feature lets her see whether seats are free on a chosen day?`, `An availability checker`, [`A product basket`, `A bid history`, `A news ticker`],
      `A booking system lets customers check availability and choose a date or time before booking.`),
    mc('booking features', `After booking a theatre seat online, Ana receives a code to show at the door. What is this called?`, `An e-ticket`, [`A bid`, `A cookie banner`, `A catalogue`],
      `Booking systems give customers an e-ticket or confirmation by email or text message.`),
    mc('booking benefit', `A holidaymaker books flights online. Which answer is a benefit to her, explained in full for both marks?`, `It saves time, because there is no need to travel to the venue`, [`It saves time, because it is quick`, `It saves the company money, because it needs fewer staff`, `It is good, because customers like using computers`],
      `A full explanation gives the benefit and a reason that goes with it. The question asks for a benefit to customers, so a saving for the company does not answer it.`),
    mc('booking benefit', `Which is a benefit of an online booking system to <b>customers</b>?`, `It is available at any time of day`, [`The company needs fewer ticket sellers`, `The company gets paid before the event`, `The company can see all customers' names`],
      `Being available at any time is a benefit to customers. The other options are benefits to the company.`),
    mc('banking features', `Which feature would you expect an online bank to provide?`, `Making a transfer to another account`, [`Placing a bid against other users`, `Joining a virtual classroom`, `Choosing a seat on a flight`],
      `Online banks let customers check balances, make payments and transfers. Bidding, classrooms and seat choice belong to other services.`),
    ms('banking features', `Select <b>all</b> features of an online banking service.`, [`Checking an account balance`, `Paying a bill`, `Sending a payment to a friend`], [`Entering a timed auction`, `Joining a video lesson`, `Reading a product catalogue`],
      `Balance checks, paying bills and transfers are banking features. Auctions, lessons and catalogues are not.`),
    mc('banking scenario', `At 11 pm Hassan pays his phone bill from his tablet, without visiting a branch. Which type of online service is he using?`, `Online banking`, [`Online auction`, `A virtual learning environment`, `An entertainment download`],
      `Making payments from home at any time is a key feature of online banking.`),
    mc('auction features', `A user on an online auction site sees "2 hours left" next to a lamp and the current highest offer. What feature lets the user take part?`, `Placing a bid`, [`Using a basket`, `Booking a seat`, `Posting homework`],
      `Auction sites let users place bids, and auctions are timed. The highest bid when the time ends usually wins.`),
    mc('auction scenario', `Which service lets people offer a used bicycle so that buyers compete by raising offers before a closing time?`, `An auction site`, [`A booking system`, `A news provider`, `A VLE`],
      `Competing offers placed before a closing time is how an auction site works.`),
    mc('education', `A school uses a VLE. What is a VLE?`, `A virtual learning environment where pupils get lessons and tasks online`, [`A virtual language engine that translates web pages`, `A video loading element used by streaming sites`, `A visual layout editor for building posters`],
      `VLE stands for virtual learning environment. Pupils can open resources, take part in courses and hand in work online.`),
    mc('education', `Zainab, an adult learner, finishes a training course from home and asks a tutor questions through the provider's website. Which service type is this?`, `Education and training`, [`Entertainment on demand`, `News and information`, `Online shopping`],
      `Online courses, remote access and online support are features of education and training providers.`),
    mc('education', `Which of these would a school use as an online service?`, `Video conferencing for lessons held from home`, [`A coin-operated vending machine`, `A paper register in the office`, `A printer on the staff room desk`],
      `Video conferencing, online support and VLEs are online services used by schools. The others are not online.`),
    mc('entertainment', `Ben picks a film from a menu and starts watching it at once, at a time of his choice. Which type of online service provides this?`, `Entertainment on demand`, [`An auction site`, `Online banking`, `A booking system`],
      `Entertainment providers offer on-demand streaming and downloads that people can use when they choose.`),
    mc('news', `Which online service provides current stories, updated through the day?`, `A news and information provider`, [`A shopping site`, `A banking site`, `A gaming site`],
      `News and other information providers publish stories online, which can be updated as events happen.`),
    mc('distinct features', `A 2-mark question asks for two features of a shopping site. Which answer would earn both marks?`, `Basket and product catalogue`, [`Pay and payment`, `Buy things and buying`, `Checkout and the checkout page`],
      `Each feature must be different. Pay and payment, or checkout and checkout page, are the same feature repeated in other words.`),
    mc('right service', `A question asks about features of a <b>bank</b>. Which feature would not earn a mark?`, `A timer showing when bidding ends`, [`Setting up a new account`, `Reporting a lost card`, `Making a transfer`],
      `A bidding timer is an auction feature. The other three are things an online bank offers.`),
    mc('customer or company', `Which statement gives a benefit of online shopping to <b>customers</b>?`, `They can compare products without visiting several shops`, [`The shop needs a smaller building`, `The shop can sell to a wider market`, `The shop spends less on staff wages`],
      `Comparing items from home saves customers time and travel. The other benefits are for the shop.`)
  ] };

  /* ---------------- ICT-ONL-05 ICT and employment ---------------- */
  B['ICT-ONL-05'] = { title: 'ICT and employment: jobs, skills and team working', items: [
    mc('new jobs', `Which statement correctly explains a <b>positive</b> impact of the internet on employment?`, `New types of job are created, because the needs of employers change`, [`There are lots of jobs, so everyone finds work easily and no one needs training`, `People work from home, because they like being flexible`, `Staff get lonely, because they miss colleagues`],
      `A linked explanation gives the impact (new types of job) and the reason. "Lots of jobs" is too vague, and working from home and isolation are about working practices, not employment.`),
    mc('new jobs', `Which of these jobs exists mainly because of the growth of the internet?`, `A cybersecurity analyst`, [`A lighthouse keeper`, `A town crier`, `A typewriter repairer`],
      `Cybersecurity roles grew with the internet because of the risk of attacks. The other jobs belong to older technologies.`),
    mc('job losses', `A bank replaces its call-centre staff who answer simple balance queries with an AI chat service. What is the likely impact on employment?`, `Some jobs are lost, because routine tasks are automated`, [`More jobs are lost, because the internet is slow and employers dislike waiting`, `Staff gain jobs, because the bank pays less`, `No effect, because AI cannot do routine work`],
      `AI and automation can take over routine tasks, so jobs that did only those tasks may be lost. Other new roles may appear.`),
    mc('new skills', `Marisol has worked in a shop for years. Her employer now sells online. Which is a likely impact on her job?`, `She may need new skills, such as using online systems`, [`She will no longer need to speak to customers or to learn anything new`, `Her pay will rise by law`, `She will be given a new office`],
      `New technology changes jobs, so workers often have to learn new skills such as using online tools.`),
    mc('wider workforce', `A software company advertises on an online job network and receives applications from several countries. Which impact of the internet on employment is this?`, `Employers can reach a wider workforce`, [`Employees can work flexibly`, `Teams can share stored files`, `Workers get lonely`],
      `Online job networks give employers access to more potential workers than a local advert would.`),
    mc('employment or practices', `Which one of these is about <b>employment</b> rather than working practices?`, `Some jobs disappear because tasks are automated`, [`Staff can work at any time from anywhere that has an internet connection`, `A team edits one file from three countries`, `Colleagues rarely meet face to face`],
      `Jobs created, lost or changed are about employment. Flexible working, collaborating and less face-to-face contact are working practices.`),
    mc('employment or practices', `Which one of these is about <b>working practices</b> rather than employment?`, `A team uses hosted applications to edit one report together`, [`A new type of job appears for data analysts who study customer figures`, `Workers need digital marketing skills`, `Some drivers lose jobs to automated systems`],
      `How a team works together, for example with hosted applications, is a working practice. The other options are employment impacts.`),
    mc('collaboration', `A design team in three cities works on the same drawing using shared online storage and video calls. Which is a way the internet helps their working practice?`, `They can collaborate using hosted applications and online communication`, [`They are certain to finish earlier than any team working in an office`, `They no longer need any design skills`, `They only work the same hours`],
      `Hosted applications, shared storage and communication tools let a team collaborate from different places.`),
    mc('flexible working', `Which statement explains why a team can work flexibly?`, `The internet can be reached at any time and in any place`, [`All team members must be in the same room to use the shared tools`, `Work must be done in office hours`, `Each person has a separate network`],
      `Because the internet is accessible anytime, anywhere, team members can choose when and where they work.`),
    mc('negative practices', `A manager notices a remote team has less shared understanding of tasks. Which reason best explains this?`, `Less face-to-face contact reduces communication`, [`The internet gives them too little to read and too few messages to answer`, `Online files are always out of date`, `They share one printer`],
      `Remote teams lose face-to-face interaction, so they may feel isolated and understand each other less well.`),
    mc('negative practices', `Which is a negative impact of the internet on a team's working practices?`, `Distractions can lower productivity`, [`Documents can be edited together by people in different places`, `Work can be done from any place`, `Meetings can be held by video call`],
      `Online distractions, such as messages and websites, can reduce how much a team gets done. The others are benefits.`),
    mc('negative practices', `Nia's colleagues message her at 10 pm about tasks. Which negative impact is this an example of?`, `People may work beyond their normal hours`, [`The team cannot use online tools when they are working late`, `The team has too few jobs`, `The team has to meet in one room`],
      `The internet is accessible at any time, so people may feel they must work beyond their scheduled hours, which can affect health and productivity.`),
    mc('negative practices', `Which statement links a team drawback to its reason correctly?`, `Time is lost learning new skills, because some staff do not know the online tools`, [`Staff learn new skills quickly, because they dislike using the online tools at all`, `Staff are better connected to each other, because they already know all the online tools`, `Jobs are created, because staff cannot use the tools`],
      `Time to learn new skills is a drawback when workers are not yet familiar with online tools. The other statements reverse the cause and effect.`),
    mc('AI employment', `A website company starts using AI to create standard page layouts. Which is a likely <b>negative</b> impact on employment?`, `Less demand for junior designers, because AI automates repeated tasks`, [`More junior designers are needed, because AI makes errors`, `Designers are paid more, because pages get shorter`, `No impact, because layouts are never repeated`],
      `AI can do repetitive design tasks, which may reduce demand for people doing only that work.`),
    mc('AI employment', `A print shop begins using AI tools to prepare artwork. Which is a likely <b>positive</b> impact on one of its designers?`, `The designer can spend more time on creative decisions, because routine tasks are automated`, [`The designer has nothing left to do at all, because AI works completely by itself for the shop`, `The designer must work longer hours, because AI breaks`, `The designer is sure to earn more, because the shop now owns more computers than before`],
      `Automating routine tasks can free workers to focus on creative or complex work.`),
    mc('AI employment', `Which job is a new opportunity created by the spread of AI in business?`, `An AI specialist who sets up and checks AI tools`, [`A person who copies letters by hand`, `A person who operates a telegraph`, `A person who loads film into cinema projectors for the evening shows`],
      `New technology creates new roles, for example people who develop, manage and check AI systems.`),
    mc('new skills', `A marketing assistant is asked to learn how to promote products on websites. Which skill is this?`, `Digital marketing`, [`Typewriting`, `Cash handling`, `Manual filing`],
      `Digital marketing, data analysis and cybersecurity are examples of skills that employers need more of because of the internet.`),
    ms('employment impacts', `Select <b>all</b> the possible impacts of the internet on employment.`, [`New types of job appear`, `Workers may need to learn new skills`, `Some jobs are lost to automation`], [`Every worker is paid more`, `All tasks are done by one person`, `No employer needs staff any more`],
      `New jobs, new skill needs and some job losses are the usual employment impacts. The other options are not true.`),
    ms('team working', `Select <b>all</b> ways the internet changes how a team works together.`, [`Members can share files in online storage`, `Members can work at different times`, `Members can talk by video call`], [`Members must work in one building`, `Members need no communication`, `Members can only use paper`],
      `Online storage, flexible hours and video calls are ways the internet changes working practices. The other options are the opposite.`),
    mc('linked explanation', `A student answers a 2-mark question: "The internet affects employment because there are a lot of jobs." Why would this earn little credit?`, `It is vague and gives no type of job or reason`, [`It is wrong because it talks about too many different jobs`, `It is about working practices`, `It uses the word internet`],
      `A good answer says what changes, such as new types of job, and why, for example because employers' needs change. "A lot of jobs" is not enough.`),
    mc('two impacts', `A 4-mark question asks for <b>two</b> impacts of the internet on a team's working practices. Which pair of answers shows two different impacts?`, `Team members can work flexibly; team members may feel isolated`, [`People feel lonely; people feel isolated`, `The team shares files; the team shares documents`, `Staff work from home; staff work away from the office on most days`],
      `The impacts must be different. Loneliness and isolation, or sharing files and documents, repeat the same point.`),
    mc('wrong area', `A question asks about the impact of the internet on <b>employment</b>. Which answer would be rejected as being about the wrong area?`, `Employees can work flexibly, because the internet is always available`, [`New skills are needed in some jobs, because technology changes`, `New jobs appear, because employers' needs change`, `Jobs may be lost, because technology replaces tasks`],
      `Flexible working is a working practice, not an impact on employment, so it would not be credited here.`)
  ] };

  /* ---------------- ICT-ONL-06 Working from home ---------------- */
  var commuteScenarios = ['bus', 'train', 'tram'];
  B['ICT-ONL-06'] = { title: 'Working from home', items: [
    mc('enabling technology', `Describe how a tablet computer allows a person to work from home. Which answer is correct and complete?`, `It is light to carry, and it connects to the internet to reach cloud storage`, [`It is light to carry, and it stores every company file inside it, so it needs no internet`, `It connects to the internet, and it needs no software to run any work`, `It has a large keyboard, and it only works when it is plugged in at an office`],
      `Portability and internet access let workers carry their device home and use hosted applications and cloud storage there.`),
    mc('enabling technology', `Which two things are needed together for a person to do office work from home?`, `A portable device and an internet connection`, [`A printer and a paper filing cabinet kept at home`, `A server room and a wide area network with no internet`, `A telephone line and a fax machine`],
      `Digital devices such as laptops, plus internet access, are what enable people to work from home.`),
    mc('enabling technology', `Pavel keeps work files in cloud storage. How does this help him work from home?`, `He can reach the same files from any place with an internet connection`, [`He no longer needs a computer or any other device`, `His files cannot be seen by anyone else, even if he shares them`, `He no longer needs a password because the files are online`],
      `Cloud storage keeps files online, so they can be opened from home, from the office or on the move.`),
    mc('employee benefit', `Which is a benefit to an <b>employee</b> of working from home?`, `No travel to work, which saves time and money`, [`Lower rent and power bills for a smaller office`, `Access to a larger pool of workers to hire`, `Easier supervision by managers`],
      `Saving commuting time and cost is a benefit to the employee. Lower rent and wider recruitment benefit the employer, and easier supervision is a feature of the office.`),
    mc('employee benefit', `Which statement explains a benefit to an employee of working from home?`, `Hours can be more flexible, so work fits around family needs`, [`Hours are fixed by the employer, so work is easier to plan for all`, `Colleagues are nearby, so help is quicker`, `Meetings are held in person, so they are shorter`],
      `Flexible hours help a better work-life balance. The other options are features of working in an office.`),
    mc('employer benefit', `Which is a benefit to an <b>employer</b> of staff working from home?`, `Lower costs for office space and electricity`, [`Staff are easier to supervise`, `Staff never need any equipment or a connection at home`, `Staff have no data to protect, so it is always safe`],
      `With fewer people in the building, the employer needs less office space and uses less power. Supervision is harder, not easier, and equipment and security still matter.`),
    mc('employer benefit', `A company in a small town allows home working. Which is a likely benefit to the company?`, `It can recruit people who live far from its office`, [`It no longer needs a website`, `It never has to pay for any equipment, as staff buy their own`, `It can see exactly what each person is doing`],
      `Home working widens the pool of possible workers, as people do not need to live near the office.`),
    mc('employer benefit', `Home working may give an employer higher productivity. Which reason best explains this?`, `Staff may be less tired because they do not commute`, [`Staff are watched by managers all day, so they work harder`, `Staff work in noisier places`, `Staff can use only paper records`],
      `Not spending time travelling can leave workers fresher and better able to concentrate. Productivity is only a possible, not guaranteed, benefit.`),
    mc('employee drawback', `Which is a drawback to an <b>employee</b> of working from home?`, `Feeling isolated from colleagues`, [`Spending more on petrol for commuting`, `Having to follow an office dress code`, `Paying rent for the employer's office`],
      `Working alone at home can cause isolation and less teamwork. The other options are not drawbacks of working from home.`),
    mc('employee drawback', `Mel finds she keeps working late in the evening because her laptop is always at hand. Which drawback is this?`, `Difficulty switching off from work`, [`Higher commuting costs on most days of the week`, `More face-to-face meetings with the whole team every day`, `Less access to online files than staff in the office have`],
      `Home workers can find it hard to separate work from home life, which can affect their health and work-life balance.`),
    mc('employee drawback', `Which is a drawback to Kiran, an employee, of working from home?`, `Distractions at home and a need for self-discipline`, [`Easier access to the office printer and its supplies`, `Longer travel time`, `Fewer files to organise`],
      `Home workers need self-discipline to stay motivated and avoid distractions.`),
    mc('employer drawback', `Which is a drawback to an <b>employer</b> of staff working from home?`, `It is harder to monitor how much work is done`, [`Staff save time and money on their daily commute to work`, `Staff can fit work round family life`, `The employer spends less on rent`],
      `Employers cannot see staff working, so supervision is harder. Saving commute time benefits staff, and saving rent is a benefit to the employer.`),
    mc('employer drawback', `Which is a data risk for an employer when staff work from home?`, `Company files may be less secure on home networks and devices`, [`Company files will be automatically deleted if staff leave the office`, `Staff can no longer access company files from their homes`, `Backups will no longer be possible`],
      `Home equipment and networks may be less well protected than the office network, so data security risks rise.`),
    mc('employer drawback', `A manager says "teamwork may suffer when everyone works from home". Which is the best reason for this?`, `Staff do not meet in person and share ideas less easily`, [`Staff are always in the same room as the other members`, `Staff do not use any devices to talk to each other`, `Staff work at identical times`],
      `Less face-to-face contact means less informal sharing, so teamwork can be weaker.`),
    mc('party check', `A question asks for a benefit to the <b>employer</b>. Which answer is a benefit to the <b>employee</b> instead, so would be rejected?`, `Employees save money on fares`, [`The company pays less for its building`, `The company can hire from a wider area`, `The company may see higher productivity`],
      `Saving on fares benefits the employee. The other three are employer benefits: a smaller building to pay for, a wider area to hire from and possibly higher productivity.`),
    mc('party check', `A question asks for a drawback to the <b>employee</b>. Which answer is on the wrong party?`, `The company finds it hard to monitor work`, [`Feeling a loss of trust in the company`, `Finding it hard to switch off`, `Missing out on face-to-face teamwork`],
      `Difficulty monitoring work is a drawback for the employer. The other options affect the worker.`),
    mc('explanation quality', `Which answer to "Explain one benefit to an employee of working from home" earns both marks?`, `Saves money, because no fares are needed to travel to the office`, [`Saves money, because it is a cheaper way to work for the staff and firm`, `Is better, because people generally like being at home more`, `Is easier, because it is a simple way of working for everyone`],
      `A full answer gives the benefit and a reason that is linked to it. The others are vague and have no reason.`),
    mc('discuss balance', `For an 8-mark discuss question about working from home, which plan is best?`, `Benefits and drawbacks for each bullet point, applied to the person named, then a conclusion`, [`Only the benefits, written in as much detail as possible, with no drawbacks at all`, `Only the drawbacks, as there are more of them than benefits, with no conclusion`, `A list of single words with no examples, no balance and no conclusion at the end`],
      `Discuss answers are marked on range, balance, links to the scenario and a conclusion.`),
    mc('discuss balance', `Viren works two days a week from home. Which sentence in a discuss answer is the best <b>conclusion</b>?`, `Overall, home working suits Viren if he is self-disciplined, but he should meet colleagues regularly to avoid isolation`, [`Home working has some good points and some bad points for most people.`, `Viren works at home and also at the office, so it is a mix of both.`, `Home working involves a computer, a connection and a place to sit, as many people know.`],
      `A strong conclusion judges the overall effect on the named person and links to the points made. The others just repeat facts or give no judgement.`),
    ms('benefits and drawbacks', `Select <b>all</b> the drawbacks of working from home for an employee.`, [`Less contact with colleagues`, `More distractions at home`, `Work and home life can blur`], [`A longer daily commute`, `Higher office rent to pay`, `Fixed hours with no flexibility`],
      `Isolation, distraction and blurred boundaries are employee drawbacks. A commute and office rent are not part of home working, and flexibility is a benefit.`),
    ms('benefits and drawbacks', `Select <b>all</b> the benefits to an <b>employer</b> of staff working from home.`, [`Lower costs for office space and power`, `A wider pool of people to recruit`, `Possibly higher productivity`], [`Easier monitoring of each worker`, `Less need for data security`, `Better teamwork in person`],
      `Lower costs, wider recruitment and possible productivity gains are employer benefits. Monitoring, security and teamwork are harder from home.`),
    { skill: 'commuting cost', gen: function () {
      var fare = pick([3.5, 4, 4.5, 5, 6]), days = pick([2, 3, 4]), wks = pick([40, 44, 46]);
      var tot = R.roundDp(fare * days * wks, 2), tr = pick(commuteScenarios);
      return nm('commuting cost', `Anan takes a ${tr} to work. A return trip costs $${fare.toFixed(2)}. He now works from home ${days} days each week. Over ${wks} weeks, how much does he save in fares? Give your answer in dollars.`, tot, '$',
        `Fares saved = ${days} days x $${fare.toFixed(2)} x ${wks} weeks = $${tot.toFixed(2)}. Saving travel costs is a benefit of working from home to the employee.`, 0.005, '$' + tot.toFixed(2));
    } },
    { skill: 'commuting time', gen: function () {
      var mins = pick([20, 25, 30, 35, 40]), days = pick([2, 3, 5]);
      var tot = mins * 2 * days / 60;
      var ans = R.roundDp(tot, 2);
      return nm('commuting time', `Leila's journey to work takes ${mins} minutes each way. She works from home ${days} days a week. How many hours of travel time does she save each week? Give your answer in hours to 2 decimal places.`, ans, 'hours',
        `Time saved = ${mins} x 2 x ${days} = ${mins * 2 * days} minutes, which is ${mins * 2 * days} / 60 = ${ans.toFixed(2)} hours.`, 0.005, ans.toFixed(2) + ' hours');
    } }
  ] };

  /* ---------------- ICT-ONL-14 Monitoring and surveillance ---------------- */
  B['ICT-ONL-14'] = { title: 'Monitoring and surveillance', items: [
    mc('methods', `A phone's GPS shows where its owner goes. Which one of these is a <b>different</b> way to track movements?`, `CCTV cameras`, [`A flash drive`, `An optical mouse`, `A speaker`],
      `CCTV, mobile phone network location, transaction tracking, social media and motion sensors in wearables can all track movements.`),
    mc('methods', `A courier's phone is located by which mast it connects to. Which method of monitoring movement is this?`, `Mobile phone network location`, [`Transaction tracking at shops`, `Social media posts about food`, `Anti-virus scanning of files`],
      `Mobile networks can estimate where a phone is from the masts it connects to, which can track movement.`),
    mc('methods', `Dina's bank card is used at a station barrier in the morning and a shop in the evening. How can her movements be known from this?`, `Transaction tracking records where and when the card was used`, [`The card records how fast she types on a keyboard`, `The shop changes her bank balance without her knowing`, `The barrier reads her thoughts as she walks through it`],
      `Card payments are recorded with a time and place, so they can build a picture of where a person has been.`),
    mc('methods', `A fitness watch counts steps and shows when its wearer is moving. Which sensor allows this?`, `A motion sensor (accelerometer)`, [`A microphone in a headset`, `A printer driver program`, `A backup tape in a store`],
      `Wearables use accelerometers or motion sensors, which can be used to monitor movement.`),
    ms('methods', `Select <b>all</b> ways that people's movements can be monitored.`, [`CCTV`, `GPS in a phone`, `Card transaction records`], [`Defragmenting a disk`, `Printing a document`, `Installing a font`],
      `CCTV, GPS and transaction tracking can all follow movements. The other options are everyday computer tasks.`),
    mc('communications', `Which people or organisations can monitor communications?`, `Website owners, employers and governments`, [`Only government agencies and the police`, `Only the person who writes the message and the one who reads it`, `Nobody, as messages cannot be seen by any other person or company`],
      `Communications can be monitored by website owners, employers and governments, depending on the service used.`),
    mc('benefit', `Explain one benefit to website owners of monitoring users' communications. Which answer earns both marks?`, `Malicious users can be identified, which makes the site safer`, [`Owners can read private messages, which is allowed in all cases`, `The site becomes quicker, because messages are shorter`, `Fewer people sign up, so there is less to manage`],
      `Owners can identify and block malicious users, which improves safety. They can also learn what users want.`),
    mc('benefit', `A shopping centre installs CCTV. Which is a purpose that benefits the public?`, `It can deter crime and help police to identify offenders`, [`It makes shoppers spend less time in the centre`, `It ends all risk of theft in every shop for ever`, `It stores customers' card numbers for the shops to use`],
      `Monitoring can improve safety and help prevent crime. It cannot remove all risk.`),
    mc('reliability', `Which answer gives a specific reason why CCTV footage may be unreliable for tracking a person?`, `The footage may not be clear`, [`CCTV is not secure enough for any use`, `CCTV is not good at anything it does`, `CCTV uses electricity from the main supply`],
      `You must say what goes wrong, such as unclear footage. Vague answers like "not secure" do not score.`),
    mc('reliability', `A face-recognition system at a stadium names the wrong person. Which weakness of CCTV monitoring does this show?`, `Face recognition is not always accurate`, [`CCTV can only record in daylight, not at night time`, `CCTV always has full coverage of every street and lane`, `CCTV cannot store video for any length of time`],
      `Face recognition can make mistakes, so people may be wrongly identified.`),
    mc('reliability', `A thief avoids cameras by walking along a lane that none of them cover. Which limitation of CCTV does this show?`, `There may not be full coverage`, [`The footage is always colour`, `The cameras are too accurate`, `The thief is known to the police`],
      `CCTV cannot see everywhere, so movements outside the covered areas may not be recorded.`),
    mc('privacy', `A company reads employees' work emails. Which is a likely drawback of this?`, `Staff may lose trust and feel their privacy is reduced`, [`Staff are sure to work faster and be happier at work`, `Emails become shorter and more polite to the readers`, `The company has no data to protect once it reads the emails`],
      `Monitoring reduces privacy and can harm trust and morale, even if it also has purposes such as spotting misuse.`),
    mc('privacy', `Which statement correctly describes a privacy effect of monitoring communications?`, `People may be less willing to speak freely if they know they are watched`, [`People always say more online when they are watched`, `People's messages become encrypted without their knowledge`, `People no longer need passwords for any of their accounts`],
      `Knowing you are monitored can reduce freedom of speech, which is an ethical concern.`),
    mc('data misuse', `A taxi firm records the GPS location of every car, all day. Which is a risk of collecting this data?`, `It could be misused or stolen, and show where drivers live`, [`It makes the taxis run slower and use more fuel on every trip`, `It deletes itself every hour, so it can never be misused`, `It is useless for any purpose, so it is never stored by the firm`],
      `Location data is personal data. If it is misused or stolen it can harm people, so data protection law applies.`),
    mc('ethics', `Which question is an <b>ethical</b> issue in monitoring people?`, `How far should safety be allowed to reduce privacy?`, [`Which camera has the most pixels and the best zoom?`, `How many cables are needed to join the cameras?`, `How long is the warranty on the equipment?`],
      `Ethics weighs benefits such as safety against harms such as loss of privacy and civil liberties.`),
    mc('ethics', `The "nothing to hide" argument says that monitoring is acceptable if you have done nothing wrong. Which is a fair criticism of it?`, `Everyone has a right to privacy, and monitored data can be misused`, [`Only criminals have any right to privacy, so honest people need none`, `Monitoring never gives accurate information and always gets things wrong`, `Privacy is not mentioned in any law, so it has no protection at all`],
      `Privacy is a right even for law-abiding people, and monitored data can be stolen or misused.`),
    mc('safety versus privacy', `A city debates putting cameras on every street to reduce crime. Which statement gives a balanced point?`, `Crime may fall, but residents lose some privacy and the footage could be misused`, [`Crime will definitely stop everywhere and nobody at all is affected by the cameras`, `Privacy is the only issue to think about, as safety matters very little`, `Cameras are cheap and common, so there is no need for any more debate`],
      `A balanced answer weighs safety benefits against privacy costs.`),
    mc('safety versus privacy', `Which is the strongest <b>conclusion</b> for a discuss answer on monitoring in a taxi company?`, `Tracking drivers helps safety and dispatch, but the firm should limit use of the data to protect drivers' privacy`, [`Tracking is a technology that is used in many places around the world.`, `Drivers are tracked by GPS, which is a satellite system that firms often use.`, `The firm owns the taxis, and the drivers work for the firm each day.`],
      `A conclusion should judge the balance and refer back to the points and the scenario, not just state facts.`),
    mc('data law', `Monitoring collects personal data. Why does this link to data protection law?`, `The data must be handled lawfully and kept secure`, [`The law bans all monitoring of people by any organisation, whatever the reason`, `The law says data collected must be made public to everyone who asks`, `The law makes data into hardware that firms must buy`],
      `Data collected by monitoring can be misused or stolen, so organisations must follow data protection rules.`),
    mc('discuss', `For an 8-mark discuss question on monitoring movements, which approach is best?`, `Developed points for safety and for privacy, with examples and a justified conclusion`, [`Only the safety benefits, supported with many examples and a long list of cameras`, `A list of devices used for tracking people and places, with no discussion`, `A description of how a camera records and stores pictures, with no effects`],
      `Discuss answers need both sides, developed with examples, and a conclusion. Describing how CCTV works is not an effect.`),
    mc('discuss', `In a discuss answer about monitoring staff, which point is on the <b>privacy</b> side?`, `Staff may feel watched and be less willing to speak freely at work`, [`Managers can spot misuse of company equipment and stop it early`, `Customers are protected from fraud`, `Crime in the car park may fall`],
      `Feeling watched and losing personal freedom is a privacy concern. The other options are benefits of monitoring.`),
    ms('monitoring effects', `Select <b>all</b> possible benefits of monitoring.`, [`It can help to prevent crime`, `It can help to improve safety`, `It can help block malicious users of a website`], [`It always gives accurate identification`, `It increases everyone's privacy`, `It removes the need for data protection`],
      `Crime prevention, safety and blocking malicious users are benefits. Monitoring is not always accurate and reduces privacy.`)
  ] };
  /* ---------------- ICT-PRS-03 Speaker notes, handouts and printing ---------------- */
  B['ICT-PRS-03'] = { title: 'Speaker notes, handouts and printing', items: [
    mc('speaker notes purpose', `Why does a presenter add speaker notes to a slide?`, `To remind the presenter what to say about that slide`, [`To show the audience a much longer version of the slide text`, `To make the slide appear faster during the talk to the audience`, `To change the background colour of every slide`],
      `Speaker notes are for the presenter. They help the talk stay on topic so that nothing is forgotten. The audience does not see them during the show.`),
    mc('speaker notes purpose', `Zara gives a talk to an online meeting. She shares her slides on screen. Where will her speaker notes be visible?`, `Only to Zara, if she uses presenter view`, [`To everyone, under each slide as it is shared`, `To everyone, as a footer at the bottom of every slide`, `Only to the people who print the handouts`],
      `Speaker notes are not part of the slides the audience sees. They are for the presenter, who can read them in presenter view or on a printed notes page.`),
    mc('speaker notes purpose', `Which statement about speaker notes is correct?`, `They are typed in the notes pane under the slide`, [`They are typed into the footer of the slide master`, `They are typed in the title placeholder of the slide`, `They are typed on the Notes and Handouts tab`],
      `Notes are typed in the notes pane under each slide. The Notes and Handouts tab is for headers and footers on printouts, not for the notes text.`),
    mc('speaker notes purpose', `A student writes that speaker notes are used "so the audience can read more detail". Why is this wrong?`, `Speaker notes are for the presenter and not seen by the audience`, [`Speaker notes can only contain pictures`, `Speaker notes can only be seen by the audience during the show`, `Speaker notes are always printed on every slide that the audience sees`],
      `Speaker notes are not displayed to the audience during a presentation. They help the presenter to remember points.`),
    mc('notes on correct slide', `Medi must add the note "Welcome all delegates" to slide 1. What should she check?`, `The note is typed in the notes pane of slide 1`, [`The note is typed in the footer of slide 2`, `The note is typed into the title placeholder`, `The note is typed in the notes pane of the last slide`],
      `Notes belong to the slide they are typed under. Typing them on another slide, or retyping the words differently, loses the mark.`),
    mc('footer location', `A task says "Enter your name in the Notes and Handouts footer". Which route is correct?`, `Insert, Header and Footer, then the Notes and Handouts tab`, [`Insert, Header and Footer, then the Slide tab, and Apply to All`, `View, Slide Master, then the top parent slide with the logo`, `Home, Layout, then the title slide, then Apply to All`],
      `The footer for printed notes and handouts is on the Notes and Handouts tab of the Header and Footer window. The Slide tab changes the footer on the slides.`),
    mc('footer location', `Which footer would a handout print show if the name was typed only on the <b>Slide</b> tab?`, `No name, because it is a different footer`, [`The name, because both tabs share one footer`, `The name, because handouts copy slide footers`, `The name, but only on the first sheet`],
      `The footer on the Notes and Handouts tab is separate from the slide footer. Text typed on the Slide tab does not appear on handouts.`),
    mc('apply to all', `Dev types text on the Notes and Handouts tab and ticks Footer, but then closes the window using the cross. What is the likely result?`, `The footer does not appear on the printouts`, [`The footer appears on all printouts anyway`, `The footer appears only on slides, not printouts`, `The presentation is deleted from the computer`],
      `Header and footer changes must be confirmed by choosing Apply to All, otherwise nothing is added.`),
    mc('handouts or notes', `A task asks for a handout of all slides. Which print choice is correct?`, `Handouts, with the number of slides per page given in the task`, [`Full page slides, with one slide on each page of paper that is printed`, `Notes pages, with the notes shown below each slide`, `Outline view, with only the slide titles and none of the pictures`],
      `A handout prints several slides on one sheet. Full page slides and notes pages print one slide per page.`),
    mc('handouts or notes', `Which print layout shows one slide at the top and the speaker notes below it?`, `Notes pages`, [`Handouts, three slides per page`, `Handouts, two slides per page`, `Full page slides`],
      `A notes page prints one slide with its notes underneath. Handouts print several slides on one sheet and do not show the notes.`),
    mc('slides per page', `A task asks for a handout "with two slides on each A4 sheet". Which setting is correct?`, `Handouts, 2 slides per page`, [`Handouts, 3 slides per page`, `Notes pages, 2 slides per page`, `Full page slides, 2 copies`],
      `Handouts let you choose how many slides go on a page. Choosing three instead of two, or choosing notes pages, would give the wrong layout.`),
    mc('slides per page', `Which of these handout layouts is listed in the specification?`, `Two slides to a page`, [`Seventeen slides to a page`, `Half a slide to a page`, `Slides printed in negative`],
      `The specification lists handouts printed two to a page and three to a page, as well as notes pages and full page slides.`),
    mc('print preview', `Before printing a handout, why should Jon check the print preview?`, `To see that the footer text and layout are correct`, [`To make the slides play in a loop for the whole show`, `To compress the images in the file so that it is smaller`, `To add speaker notes to every slide in the presentation`],
      `The print preview shows the footer and the number of slides on each page, so mistakes can be fixed before they are printed.`),
    mc('common error', `Lena prints her presentation as full page slides. The task asked for handouts with three slides on a sheet. What mistake did she make?`, `She printed slides when handouts were asked for`, [`She forgot to type her speaker notes in the Notes and Handouts footer`, `She printed the slide master design instead of the slides`, `She changed the font on the title slide`],
      `Full page slides print one slide per page. A handout prints several on one page, so she chose the wrong print layout.`),
    mc('common error', `Ali typed his name in the slide footer, but the task says to put it on the handouts. What should he do?`, `Type it again on the Notes and Handouts tab and Apply to All`, [`Delete the slide footer only and print the handout again`, `Move the name into the notes pane of slide 1 and print again`, `Print the slide master as a notes page`],
      `Handouts use the Notes and Handouts footer, so the name must be typed there and applied.`),
    mc('describe feature', `Describe how animation could enhance a presentation. Which answer would earn both marks?`, `Each point can appear one at a time, so the audience can focus on it`, [`Each point can be typed in one at a time, so the file is bigger`, `Each slide can show speaker notes, so the audience can read them`, `Each point can be printed one at a time, so paper is saved`],
      `A feature earns one mark and how it enhances the presentation earns the second. Animation makes points appear in turn to hold attention.`),
    mc('describe feature', `Which answer describes a way that slide transitions could enhance a presentation?`, `They move smoothly from one slide to the next, which keeps interest`, [`They remove the need for any slides, which saves time`, `They hide the notes from the audience, which is safer`, `They print the slides faster, which saves ink`],
      `Naming a feature is not enough; the answer must say how it helps. Transitions keep the audience interested between slides.`),
    mc('describe feature', `A student answers a 2-mark question: "Animation is a feature of presentations." What is missing?`, `How the feature makes the presentation better for the audience`, [`The name of the software and the version that was used`, `The slide number where it is used in the presentation`, `The date and place where the presentation is given`],
      `The second mark is for a linked effect, such as animation helping the audience to focus on one point at a time.`),
    ms('printing steps', `Select <b>all</b> the actions needed to print handouts with the name in the footer.`, [`Type the name on the Notes and Handouts tab`, `Choose Apply to All`, `Choose Handouts and the right number of slides per page`], [`Type the name in the notes pane of slide 1`, `Choose full page slides`, `Edit the title slide layout`],
      `The footer goes on the Notes and Handouts tab and is applied to all. Then handouts and the number per page are chosen. The other options give the wrong output.`),
    ms('speaker notes purpose', `Select <b>all</b> true statements about speaker notes.`, [`They help the presenter to remember what to say`, `They are typed in the notes pane`, `They can be printed on notes pages`], [`They are shown to the audience on the slide`, `They are typed in the footer of the handout`, `They replace the slides`],
      `Speaker notes support the presenter and can be printed on notes pages. They are not shown on the slide and do not replace it.`),
    { skill: 'sheet count', gen: function () {
      var per = pick([2, 3]), n = per * rint(2, 5) + rint(1, per - 1);
      var sheets = Math.ceil(n / per);
      return nm('sheet count', `A presentation has ${n} slides. It is printed as a handout with ${per} slides to a page. How many sheets of paper are needed?`, sheets, '',
        `${n} slides / ${per} per sheet = ${(n / per).toFixed(2)}, and part sheets still need a whole sheet, so ${sheets} sheets are used.`);
    } },
    { skill: 'sheet count', gen: function () {
      var per = pick([2, 3]), sheets = rint(3, 6), copies = rint(2, 4);
      var n = per * sheets;
      var tot = sheets * copies;
      return nm('sheet count', `Mina prints ${copies} copies of ${/^(8|11|18)/.test(String(n)) ? 'an' : 'a'} ${n}-slide handout with ${per} slides to a page. How many sheets of paper does she use in total?`, tot, '',
        `One copy needs ${n} / ${per} = ${sheets} sheets. ${copies} copies need ${sheets} x ${copies} = ${tot} sheets.`);
    } },
    mc('print layout choice', `Mr Osei must print a 12-slide presentation for his class using as few sheets of paper as possible, with every slide on a handout. Which choice uses the fewest sheets?`, `Handouts with three slides to a page`, [`Handouts with two slides to a page`, `Full page slides`, `Notes pages`],
      `Three to a page needs 12 / 3 = 4 sheets. Two to a page needs 6 sheets, and full page slides and notes pages print one slide on each sheet, so they need 12.`)
  ] };

  /* ---------------- ICT-PRS-01 Slide master, placeholders and footers ---------------- */
  B['ICT-PRS-01'] = { title: 'Slide master, placeholders and footers', items: [
    mc('master purpose', `What is a slide master?`, `A slide that controls the look of all slides made from it`, [`A slide that is shown first in every talk to the audience`, `A slide that holds all of the speaker notes of the talk`, `A slide that stores all the files used during the talk`],
      `The slide master sets the background, fonts, logo, footers and layouts that pass down to every slide created from it.`),
    mc('master benefit', `Give one advantage of using a master slide. Which answer would be credited?`, `A change made once updates every slide`, [`A change made once updates the notes only`, `A change made once updates the first slide`, `A change made once updates the printout only`],
      `Editing the master means one change is applied to all slides that use it, which saves time and keeps the look consistent.`),
    mc('master benefit', `A student gives two advantages of a master slide: "it looks the same" and "it is consistent". Why will this earn only one mark?`, `They are the same idea written twice`, [`Consistent slides are not an advantage`, `Only one advantage is allowed on a master`, `They are about the slide notes`],
      `Two marks need two different ideas, for example consistency and saving time by making one change for all slides.`),
    mc('master benefit', `Which pair gives <b>two different</b> advantages of using a master slide?`, `Slides look consistent; one change updates all slides`, [`Slides look the same as each other; slides look consistent`, `Slides match each other well; slides are alike in every way`, `One change updates all slides; one edit changes everything at once`],
      `The two ideas must be different. Consistent look is one advantage and saving time with a single edit is another.`),
    mc('master edit location', `A task asks for a logo at the bottom centre of every slide. Where should Rin put it?`, `On the top parent slide in Slide Master view`, [`On slide 1 only, using Normal view and the Insert tab`, `In the notes pane of slide 1, under the title slide`, `In the footer of the Notes and Handouts tab`],
      `A logo placed on the master appears on every slide that uses it. Placing it on slide 1 only would not meet the house style.`),
    mc('master edit location', `Which view is used to edit the slide master?`, `View, then Slide Master`, [`View, then Notes Page`, `Insert, then Header and Footer only`, `Home, then Layout`],
      `Slide Master view is opened from the View tab. In it you edit the parent master and its layouts.`),
    mc('parent master', `Tia edits the title font on one lower layout of the master. Only slides using that layout change. How could she change all layouts?`, `Edit the top parent master slide`, [`Edit each slide one at a time in Normal view`, `Edit the Notes page master for printouts`, `Edit the Handout master used for printouts`],
      `Settings on the top parent master pass down to all the layouts below it.`),
    mc('master error', `Ravi changed the font on slide 3 only. A new slide then used the old font. What did he do wrong?`, `He changed one slide when he should have edited the master`, [`He used a font that was too small for the audience to read`, `He did not add any speaker notes to slide 3 or later ones`, `He did not print a handout of the slides in time`],
      `Changes made on a normal slide only affect that slide. Changes on the master apply to every slide made from it.`),
    mc('house style', `The house style says the company name must be in a sans serif font. Which font is sans serif?`, `Arial`, [`Times New Roman`, `Georgia`, `Garamond`],
      `Arial has no small strokes (serifs) on the ends of its letters. Times New Roman, Georgia and Garamond are serif fonts.`),
    mc('house style', `The house style puts the logo bottom centre. Which result follows it?`, `The logo at the centre of the bottom edge on every slide`, [`The logo at the top left corner of every slide in the file`, `The logo at the bottom right corner of slide 1 only`, `The logo in the notes pane under slide 1`],
      `House style positions must be followed exactly, and the logo should be placed on the master so that every slide shows it.`),
    mc('footer on master', `Where should a footer be typed so that it appears on every slide?`, `Insert, Header and Footer, on the Slide tab, then Apply to All`, [`Insert, Header and Footer, on the Notes and Handouts tab, Apply to All`, `View, Notes Page, with the text typed in the notes pane below`, `Home, Layout, with the text typed in the title placeholder box`],
      `The Slide tab sets the footer on the slides. The Notes and Handouts tab sets it for printouts only.`),
    mc('footer on master', `A task asks for the slide number on all slides. Which setting gives this?`, `Tick Slide number on the Slide tab of Header and Footer`, [`Tick Slide number on the Notes and Handouts tab of Header and Footer`, `Type the numbers into each title by hand on every slide`, `Add a text box with a number on the last slide only`],
      `Slide numbers are added with Insert, Header and Footer. Typing numbers by hand does not update them.`),
    mc('title slide', `The task says the footer must not show on the title slide. Which option does this?`, `Tick "Don't show on title slide"`, [`Delete the title slide and start again`, `Untick Apply to All and press Apply`, `Move the footer into the notes`],
      `Header and Footer has an option to hide the footer and number on the title slide while keeping them on other slides.`),
    mc('placeholder', `What is a placeholder on a slide?`, `A reserved box for a title, text, picture or footer`, [`A button that starts the slide show for everyone`, `A line that separates two slides in the list`, `A colour that fills the whole slide background`],
      `Placeholders are boxes reserved for content. They keep the title and text in the same place and style on every slide.`),
    mc('placeholder', `Explain one benefit of using placeholders. Which answer would earn both marks?`, `Titles stay in the same position, so slides look consistent`, [`Titles stay hidden from view, so slides always look empty`, `Titles stay the same size, so all of the images shrink`, `Titles stay short, so the slides need no notes at all`],
      `A placeholder keeps content in the same place and style, so the slides have a consistent layout and are quicker to produce.`),
    mc('placeholder', `Pia types a new title on a blank slide but it appears at a different size from her other titles. What would have avoided this?`, `Typing the title in the title placeholder`, [`Typing the title in the notes pane under the slide`, `Typing the title in the slide footer at the bottom`, `Typing the title on the handout header and footer`],
      `The title placeholder takes its size, font and position from the master, so every title matches.`),
    mc('master settings', `Which of these can be set on a slide master?`, `Background, fonts, logo and footer`, [`Speaker notes for every slide`, `The number of slides per handout page`, `The text on each content slide`],
      `The master holds the background, title and body fonts, logo, footer, date and slide number. Notes and print options are set elsewhere.`),
    mc('title area', `A task says "give the title area a dark background and white title text". How should Sam make this change?`, `On the master, set the title area fill and font colour`, [`On slide 1, shade the whole slide dark blue and the text white`, `In the notes pane, change the font colour to white`, `In the footer, type the words white text for the title`],
      `The change must be made on the master so every slide uses it, and the dark colour should be only for the title area, not the whole slide.`),
    mc('check', `After editing the master, what should be checked?`, `A normal slide and the title slide show the changes`, [`Only the first line of the footer on slide 2`, `Only the notes pane of slide 1 in Normal view`, `Only the file size shown in the folder window`],
      `Closing the master view and looking at the slides confirms the master changes work, including on the title slide.`),
    ms('master settings', `Select <b>all</b> items that can be placed on the slide master.`, [`A logo`, `A footer`, `A slide number`], [`Speaker notes for slide 4`, `A handout header`, `The print preview`],
      `A logo, a footer and slide numbers can be on the master. Notes and handouts are set separately.`),
    ms('master benefit', `Select <b>all</b> true advantages of using a master slide.`, [`The look is the same on every slide`, `One change updates all the slides`, `New slides follow the house style`], [`The audience can see the speaker notes`, `The file prints as a handout automatically`, `Each slide must be edited by hand`],
      `A master gives a consistent style, a quick update and automatic house style for new slides. It does not deal with notes or printing.`),
    mc('footer vs notes', `A footer typed on the Notes and Handouts tab appears on...`, `Printed notes pages and handouts only`, [`Every slide when it is shown on the screen`, `The title slide only, when shown on screen`, `The master slide only, in Slide Master view`],
      `That footer is for printed notes and handouts. Footers on slides are set on the Slide tab.`)
  ] };

  /* ---------------- ICT-DEV-05 Sensors in phones, tablets and cars ---------------- */
  B['ICT-DEV-05'] = { title: 'Sensors in phones, tablets and cars', items: [
    mc('what a sensor does', `What does a sensor do in a car or phone?`, `It measures a quantity and sends the reading to a processor`, [`It stores programs and files when the device is switched off`, `It prints out the readings that the user chooses to see`, `It connects the device to the internet and the mobile mast`],
      `A sensor detects a physical quantity such as movement, light or pressure. The processor then uses the reading to decide what to do.`),
    mc('processor role', `Which statement correctly describes who makes the decision in a sensor system?`, `The processor compares the reading with a stored value`, [`The sensor itself decides what the output will be`, `The user must always choose each action by pressing a key`, `The speaker decides and sends the data back to the sensor`],
      `The sensor only measures. The processor compares the reading with a stored limit and causes an output.`),
    mc('accelerometer', `A smartphone switches itself off when it is dropped. Which sensor supplies data for this?`, `An accelerometer`, [`A fingerprint sensor on the screen`, `A rain sensor`, `A tyre pressure sensor`],
      `An accelerometer measures movement and sudden changes in speed. The processor can then switch the phone off if it detects a fall.`),
    mc('accelerometer', `A tablet changes from portrait to landscape view when turned. Which sensor allows this?`, `An accelerometer or gyroscope`, [`A proximity sensor in the front`, `A fingerprint sensor on the screen`, `A barometer for air pressure`],
      `Motion and orientation sensors tell the processor how the device is held, so the screen can rotate.`),
    ms('phone sensors', `Select <b>all</b> sensors that are found in many phones and tablets.`, [`Accelerometer`, `Light sensor`, `Proximity sensor`], [`Rain sensor`, `Tyre pressure sensor`, `Reversing sensor`],
      `Phones contain motion, light and proximity sensors. Rain, tyre pressure and reversing sensors are car sensors.`),
    mc('proximity sensor', `During a call, a phone screen turns off when held to the ear. Which sensor detects the ear?`, `A proximity sensor in the front`, [`A compass`, `A light sensor on the back`, `A fingerprint sensor on the screen`],
      `A proximity sensor detects that an object is close. The processor then turns the screen off to save power and to avoid accidental touches.`),
    mc('light sensor', `A phone dims its screen in a dark room. Which statement describes this correctly?`, `If the light sensor reading is low, the processor lowers brightness`, [`If the light sensor reading is low, the processor raises the sound volume`, `If the screen is dim, the sensor lowers the light further`, `If the room is dark, the sensor itself switches the phone off`],
      `A condition and an action are both needed: low light detected, so brightness is reduced.`),
    mc('fingerprint', `Which sensor in a phone checks who is trying to unlock it?`, `A fingerprint sensor on the screen`, [`An accelerometer`, `A light sensor`, `A proximity sensor in the front`],
      `A fingerprint sensor reads a fingertip pattern. The processor compares it with the stored pattern to unlock.`),
    mc('tyre pressure', `A car dashboard shows a warning when a tyre is low. Which description is correct?`, `If the tyre pressure falls below the limit, a warning is shown`, [`If the dashboard is dirty, a tyre warning is shown to the driver`, `If the tyre is new, the pressure sensor is shown on the dash`, `If a warning is shown, the tyre pressure then falls to zero`],
      `A tyre pressure sensor sends readings to the processor, which compares them with a stored limit and shows a warning if pressure is too low.`),
    mc('rain sensor', `A car turns its windscreen wipers on without the driver touching any controls. Which sensor makes this possible?`, `A rain sensor`, [`A tyre pressure sensor`, `A light sensor in the cabin`, `A proximity sensor in the door`],
      `A rain sensor detects water on the windscreen. The processor then switches the wipers on or changes their speed.`),
    mc('light sensor in car', `Dusk falls and a car's headlights switch on by themselves. Which description is correct?`, `If the light sensor detects low light, the lights are switched on`, [`If the headlights are on, the sensor then detects dusk outside`, `If the driver is tired, the light sensor switches on the lights`, `If the lights are off, the sensor sends the reading to the driver`],
      `A light sensor reading goes to the processor, which turns the lights on when the level is below a stored limit.`),
    mc('distance sensor', `Describe how a distance sensor is used in a car. Which answer would earn both marks?`, `If an object is close, the brakes are applied or an alarm sounds`, [`If an object is close, the sensor itself drives the car away fast`, `If an object is far away, the brakes are applied hard at once`, `If an alarm sounds, an object then becomes close to the car`],
      `The condition (an object is close) must be linked to an output (brakes applied or a warning). An output with no condition does not score.`),
    mc('output needs condition', `A student writes: "The car tells the driver when to refuel." Why does this earn no credit?`, `It gives an output but no condition that causes it`, [`It names the wrong type of car and its engine size`, `It describes a sensor rather than a processor or a user`, `It is too short to be counted as a complete sentence`],
      `The answer must say, for example, that if the fuel level is low then a warning is shown.`),
    mc('sensor vs input', `Which of these is a sensor rather than a user-operated input device?`, `Proximity sensor`, [`Keyboard`, `Graphics tablet`, `Trackerball`],
      `A sensor measures a physical quantity automatically. A keyboard, tablet or trackerball needs a person to operate it.`),
    mc('give uses', `Give another way a phone uses data from its motion sensor, besides turning off when dropped. Which answer is credited?`, `Counting steps for a health app`, [`Printing documents wirelessly from the phone`, `Storing photos in cloud storage`, `Sending texts to the user's contacts`],
      `Motion sensor data can rotate the screen, count steps, stabilise images or work as a compass. Printing, storing and texting are not uses of motion data.`),
    mc('compass', `A map app on a tablet turns the map to match the direction the user faces. Which sensor supplies the direction?`, `A compass (magnetometer)`, [`A light sensor`, `A fingerprint sensor on the screen`, `A rain sensor`],
      `A compass sensor detects direction. The processor uses it to turn the map.`),
    mc('advantage', `Which is an advantage of using sensors to make decisions for car drivers?`, `Reactions can be quicker than a person's, which can improve safety`, [`Drivers no longer need to look at the road ahead of the car`, `Faults can never happen in a car with sensors fitted`, `Cars become much cheaper to repair after any accident`],
      `Sensors and processors respond quickly, for example braking when an object is close. Drivers must still watch the road, and sensors can fail.`),
    mc('disadvantage', `Which is a disadvantage of using sensors to make decisions for drivers?`, `A faulty sensor could give a wrong reading`, [`Sensors cannot detect rain or light at any time of day`, `Sensors always work slower than people in every case`, `Sensors always stop the car from moving when switched on`],
      `Faults can cause wrong warnings or actions. Drivers may also rely on the car too much.`),
    mc('responsibility', `A car brakes late because its sensor was dirty. Which issue does this raise?`, `It is unclear who is responsible for the accident`, [`The sensor is always cheaper than an engine for the car`, `The processor is too fast to count the readings it gets`, `The driver has no way to drive once sensors are fitted`],
      `Using sensors to make decisions raises questions about responsibility between driver, maker and software.`),
    ms('car sensors', `Select <b>all</b> sensors that help improve safety in a car.`, [`A tyre pressure sensor`, `A distance sensor`, `A rain sensor`], [`A fingerprint scanner on a phone`, `A step counter in a watch`, `A compass in a phone`],
      `Tyre pressure, distance and rain sensors improve car safety. The other three are found in phones and watches.`),
    ms('good discussion', `Select <b>all</b> points that would belong in a discuss answer about sensors making decisions for drivers.`, [`Sensors can react quickly to hazards`, `Faulty sensors may cause wrong actions`, `Drivers may rely too much on the car`], [`A processor stores no data`, `Sensors work without any power`, `Cars have no moving parts`],
      `A discussion covers advantages and disadvantages. The other three statements are not true.`),
    { skill: 'tyre pressure', gen: function () {
      var lim = pick([200, 210, 220, 230]), r = lim + pick([-30, -20, -10, 10, 20, 30]);
      var warn = r < lim;
      return mc('tyre pressure', `A car's tyre sensor reads ${r} kPa. The system is set to show a warning if the pressure is below ${lim} kPa. What happens?`,
        warn ? `A warning is shown, because ${r} is below ${lim}` : `No warning is shown, because ${r} is not below ${lim}`,
        warn ? [`No warning is shown, because ${r} is above ${lim}`, `The brakes are applied automatically at ${r} kPa`, `The tyre is inflated automatically to ${lim} kPa`]
             : [`A warning is shown, because ${r} is above ${lim}`, `The brakes are applied automatically at ${r} kPa`, `The tyre is deflated automatically to ${lim} kPa`],
        warn ? `The processor compares ${r} kPa with the stored limit of ${lim} kPa. ${r} is less than ${lim}, so the warning is output.`
             : `The processor compares ${r} kPa with the stored limit of ${lim} kPa. ${r} is not less than ${lim}, so no warning is output.`);
    } },
    { skill: 'distance sensor', gen: function () {
      var lim = pick([30, 40, 50, 60]), d = lim + pick([-20, -10, 10, 20, 30]);
      var act = d < lim;
      return mc('distance sensor', `A car's distance sensor measures ${d} cm to an object. The system sounds an alarm if the distance is less than ${lim} cm. What happens?`,
        act ? `The alarm sounds, because ${d} cm is less than ${lim} cm` : `The alarm stays silent, because ${d} cm is not less than ${lim} cm`,
        act ? [`The alarm stays silent, because ${d} cm is more than ${lim} cm`, `The alarm sounds only when the car is parked`, `The sensor sounds the alarm without the processor`]
            : [`The alarm sounds, because ${d} cm is more than ${lim} cm`, `The alarm sounds only when the car is moving`, `The sensor sounds the alarm without the processor`],
        act ? `The processor compares ${d} cm with the limit of ${lim} cm. ${d} is less than ${lim}, so the alarm is the output.`
            : `The processor compares ${d} cm with the limit of ${lim} cm. ${d} is not less than ${lim}, so there is no alarm.`);
    } }
  ] };
})();
