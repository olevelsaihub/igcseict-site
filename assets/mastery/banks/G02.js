/* Group G02 mastery bank: Software and operating systems; Digital devices and convergence; Connecting devices and network types. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;   // R.roundDp, R.roundSf (not needed here: whole-number answers only)

  // ---- small helpers local to this file ----
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function rint(lo, hi) { return lo + Math.floor(Math.random() * (hi - lo + 1)); }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sample(a, n) { return shuf(a).slice(0, n); }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  // q: the right answer is always written first; the engine shuffles the options.
  function qm(q, right, wrong, why) { return { kind: 'mcq', q: q, options: [right].concat(wrong), answer: 0, why: why }; }
  function qx(q, rights, wrong, why) {
    return { kind: 'multi', q: q, options: rights.concat(wrong), answers: rights.map(function (_, i) { return i; }), why: why };
  }
  function mc(skill, q, right, wrong, why, fam) { var o = qm(q, right, wrong, why); o.skill = skill; if (fam) o.family = fam; return o; }
  function ms(skill, q, rights, wrong, why, fam) { var o = qx(q, rights, wrong, why); o.skill = skill; if (fam) o.family = fam; return o; }
  function gn(skill, fn, fam) { var o = { skill: skill, gen: fn }; if (fam) o.family = fam; return o; }
  var NAMES = ['Amira', 'Tomas', 'Priya', 'Kofi', 'Lena', 'Rafael', 'Mei', 'Oskar', 'Farah', 'Dev', 'Ines', 'Hugo', 'Nadia', 'Jabari'];

  // =====================================================================
  // ICT-DEV-14  System software and application software
  // =====================================================================
  var SYS_PROGS = ['operating system', 'backup tool', 'file compression tool', 'anti-malware scanner', 'disk formatting tool'];
  var APP_PROGS = ['word processor', 'spreadsheet program', 'web browser', 'presentation program', 'photo-editing program', 'email program', 'video-editing program', 'database program'];

  B['ICT-DEV-14'] = { title: 'System software and application software', items: [
    mc('purpose-system', 'Which statement best describes the purpose of system software?',
      'It manages the hardware and gives a platform on which other programs can run',
      ['It lets the user carry out a task such as writing a letter or editing a photo', 'It stores the documents and pictures that the user has created', 'It makes the screen and keyboard work only while a game is open'],
      'System software runs and looks after the computer itself, including its hardware, memory and security, and gives other programs somewhere to run. Letting the user do a task is the job of application software.'),
    mc('purpose-application', 'Which statement is the best description of application software?',
      'A program that lets the user carry out a task, such as editing photos',
      ['A program that manages the memory and hardware of the computer', 'A program that must be installed before any hardware can work', 'A program stored in a chip that can never be changed or replaced'],
      'Application software is written for the user, to do tasks such as writing, calculating or editing. Managing memory and hardware is the job of system software.'),
    ms('classify', 'Select <b>all</b> of the items below that are system software.',
      ['The operating system', 'A backup tool that copies files to a drive'],
      ['A spreadsheet program', 'A photo-editing program', 'A web browser'],
      'The operating system and utility software such as a backup tool look after the computer, so they are system software. A spreadsheet, photo editor and browser let the user do tasks, so they are application software.'),
    gn('classify', function () {
      var nA = rint(2, 4), nS = rint(2, 3);
      var apps = sample(APP_PROGS, nA), sys = sample(SYS_PROGS, nS);
      var list = shuf(apps.concat(sys));
      return { kind: 'num', q: 'A technician records the programs on a school laptop:<br>' + list.map(function (p) { return '&bull; ' + p; }).join('<br>') + '<br>How many of these programs are <b>application software</b>?',
        answer: nA, unit: '', display: String(nA),
        why: 'The application programs (used to do tasks for the user) are: ' + apps.join(', ') + '. That makes ' + nA + '. The other ' + nS + ' (' + sys.join(', ') + ') look after the computer, so they are system software.' };
    }),
    mc('contrast', 'Which answer correctly contrasts the two types of software?',
      'Application software does tasks for the user, but system software does tasks for the computer',
      ['System software does tasks for the user, but application software does tasks for the computer', 'Application software is always free, but system software must be bought', 'System software is only stored in RAM, but application software is only stored on disk'],
      'The key difference is who the software serves: application software serves the user, system software serves the computer. The other answers are reversed or invent differences that are not true.'),
    mc('installed', 'Dalia installs a new drawing program on her laptop. Where is the program installed so that it is still there after the laptop is switched off?',
      'On the backing storage, such as the SSD or hard drive',
      ['In the processor, which keeps a copy of every program', 'In the RAM only, as it holds programs permanently', 'In the monitor, which stores its own software'],
      'Software is installed on storage, which keeps its contents without power. RAM is cleared when the power is off, and the processor and monitor do not hold installed programs.'),
    mc('installed', 'Dalia starts her installed drawing program. What happens next?',
      'The program is copied from storage into RAM, and the processor then runs it from there',
      ['The processor copies the program from RAM into storage so that it can be run', 'The program runs straight from the hard drive without using any memory', 'The operating system deletes the program from storage once it is opened'],
      'The processor can only run instructions held in memory, so the program is loaded from storage into RAM first. Storage keeps the program for next time.'),
    mc('no-apps', 'Which of these devices would most likely need extra application software installed by its user?',
      'A laptop used for homework and design',
      ['The controller of a traffic-light system', 'The engine management unit in a car', 'The controller inside a microwave oven'],
      'A laptop does many different jobs, so users add application software for each job. The other devices do one fixed job and have their software built in.'),
    mc('no-apps', 'A digital thermostat only ever controls the heating. Which statement explains why it does not need extra application software?',
      'It does one fixed job, so the software it needs is already built in',
      ['It has no processor, so it cannot run any software at all', 'It is too small to have a screen, so applications cannot be shown', 'Applications only work on devices that are joined to a network'],
      'An embedded device has predefined functions and built-in software for its limited job, so it does not need more programs. It does contain a processor and software.'),
    mc('interface', 'A user clicks icons and menus to open files and programs. Which software provides this way of working with the computer?',
      'The operating system, as part of system software',
      ['A word processor, as part of application software', 'The processor, as part of the clock speed', 'The monitor, as a type of storage'],
      'System software, mainly the operating system, provides the interface between the user and the machine. The word processor is only one program that runs on that interface.'),
    mc('misconception', 'Ben says: ‘Windows is application software because I use it every day.’ Which reply is correct?',
      'It is system software, because it manages the computer, even if it is used often',
      ['He is right, because any software that the user uses often must be an application', 'It is utility software, as it only copies and compresses files', 'It is hardware, as it has to be installed on the computer'],
      'How often something is used does not decide its type. Windows is an operating system, so it is system software: it runs the computer and provides a platform for applications.'),
    mc('scenario', 'Tariq wants to write a formal letter to the council. Which type of software does he need for this task?',
      'Application software, such as a word processor',
      ['Utility software, such as a compression tool', 'Embedded software built into the keyboard', 'Firmware that sets up the hardware at start-up'],
      'Writing a letter is a task for the user, so it needs application software such as a word processor. Utilities maintain the computer rather than create a letter.'),
    ms('contrast', 'Select <b>all</b> of the true statements about system software.',
      ['It manages memory and security', 'It provides a platform for application programs to run', 'The operating system is an example'],
      ['It lets the user create a poster or a budget', 'It is only needed on mobile phones'],
      'System software manages hardware, memory and security, and gives application programs a platform. Creating a poster or budget is for application software, and every computer needs system software, not only phones.'),
    mc('platform', 'A games company says its new game ‘needs a platform to run’. Which software gives it that platform?',
      'The operating system, which is system software',
      ['Another game from the same company', 'The word processor on the same computer', 'The keyboard driver chip on the motherboard'],
      'Application programs such as games rely on the operating system to use the hardware and memory, so the operating system is the platform. Other applications cannot provide it.'),
    mc('purpose-both', 'Which is the best reason why a computer needs system software as well as application software?',
      'Applications cannot manage the hardware, so system software must run the computer',
      ['System software is what makes application software free for any user to run it', 'Application software is just a smaller copy of system software, kept on the same disk', 'System software is only needed to keep the files on a disk in alphabetical order'],
      'Application programs only do user tasks. Something must control the hardware and memory and share them between programs, and that is system software.'),
    gn('classify', function () {
      var tasks = [
        ['writing a CV', 'Application software'], ['adding up a shop’s weekly takings', 'Application software'],
        ['editing holiday photos', 'Application software'], ['sharing out the RAM between open programs', 'System software'],
        ['checking a password when a user logs in', 'System software'], ['showing the icons and menus on the desktop', 'System software']];
      var t = pick(tasks), n = pick(NAMES);
      var q = 'A computer is used for this job: <b>' + t[0] + '</b>. Which type of software does the job described?';
      var wrong = ['Application software', 'System software', 'Input hardware', 'Storage hardware'].filter(function (x) { return x !== t[1]; }).slice(0, 3);
      return qm(q, t[1], wrong, cap(t[0]) + (t[1] === 'Application software' ? ' is a task for the user, so it is done by application software.' : ' is the computer looking after itself, so it is done by system software.') + ' Hardware is the physical equipment, not software.');
    }),
    gn('classify', function () {
      var right = pick(APP_PROGS), wrong = sample(SYS_PROGS, 3);
      return qm('Which of these programs is <b>application software</b>?', right, wrong,
        (/^[aeiou]/.test(right) ? 'An ' : 'A ') + right + ' lets the user carry out a task, so it is application software. The others (' + wrong.join(', ') + ') maintain or run the computer, so they are system software.');
    }),
    gn('classify', function () {
      var right = pick(SYS_PROGS), wrong = sample(APP_PROGS, 3);
      return qm('Which of these programs is <b>system software</b>?', right, wrong,
        'The ' + right + ' looks after the computer, so it is system software. The others (' + wrong.join(', ') + ') let the user do tasks, so they are application software.');
    }),
    mc('describe-marks', 'A question asks: ‘Describe the purpose of system software.’ Which answer would earn the marks?',
      'To manage and control the computer’s hardware and provide a platform for applications',
      ['Examples are Windows, Linux and macOS, which many people use at home', 'To let the user carry out a task such as writing letters or sums', 'To make the computer work better when the user needs it'],
      'A purpose needs what the software does: managing the hardware and giving applications a platform. A list of examples gives no purpose, and ‘carry out a task for the user’ describes application software.'),
    mc('describe-marks', 'A question asks: ‘Describe how application software is different from system software.’ Which answer would earn full marks?',
      'Application software does tasks for the user, but system software does tasks for the computer',
      ['Application software is newer than system software, and it is updated more often by its makers', 'System software carries out tasks for the user, whereas application software looks after the computer', 'Application software can be bought, whereas system software can only be hired from the maker each month'],
      'A contrast must give both sides: application software serves the user, system software serves the machine. Answers about age or price are not differences in purpose, and one option reverses the sides.'),
    mc('classify', 'Which of these is <b>not</b> a role of system software?',
      'Letting the user edit a photograph',
      ['Managing the computer’s memory', 'Keeping the computer system secure', 'Providing an interface between the user and the machine'],
      'Editing a photograph is a user task, so it is done by application software. Memory management, security and the user interface are all system software roles.'),
    ms('classify', 'Select <b>all</b> of the tasks that are carried out by application software.',
      ['Designing a poster for a school fair', 'Making a budget with formulas in a spreadsheet'],
      ['Sharing out RAM between open programs', 'Checking a password at log-in', 'Managing the files on the hard drive'],
      'A poster and a budget are things the user creates, so application software does them. Sharing RAM, checking passwords and managing files are tasks of the operating system, which is system software.'),
    mc('misconception', 'A student says: ‘System software is the physical parts inside the computer.’ Which statement corrects this?',
      'System software is a set of programs, but hardware is the physical parts they control',
      ['System software is the screen, keyboard and mouse, which the user touches and holds', 'System software is only the programs that the user buys in a shop or downloads', 'System software is another name for the processor chip and the RAM modules'],
      'Software means programs and data; hardware is the physical equipment. System software is a type of program that controls the hardware, so it cannot be the physical parts.')
  ]};

  // =====================================================================
  // ICT-DEV-19  Open source and proprietary software
  // =====================================================================
  B['ICT-DEV-19'] = { title: 'Open source and proprietary software', items: [
    mc('define-open', 'Which statement defines open source software?',
      'Software with published source code that anyone can view, change and share',
      ['Software that is always free of charge and has no owner or licence at all', 'Software whose source code is kept secret by the company that wrote it and sold under a licence', 'Software that can only be run on a single computer at a time'],
      'Open source means the source code is made available to users, who may look at it, change it and share it. It is often free, but the word refers to the code, not the price.'),
    mc('define-prop', 'Which statement describes proprietary software?',
      'Software owned by a company, with secret code, sold under a licence',
      ['Software whose source code is published so that any user can edit it', 'Software that has no source code because it is built into the hardware', 'Software that can only be downloaded from the internet and never bought'],
      'Proprietary software is owned by a company. The source code is kept secret and the user buys a licence, which does not allow them to change or share the code.'),
    mc('misconception', 'Maya says: ‘Open source software is always free.’ Which reply is the best?',
      'Not always: it is often free, but ‘open source’ is about the code, not the price',
      ['She is right, because open source means that the user can never be charged any fee at all', 'She is wrong, because open source software always costs more than proprietary', 'She is wrong, because open source software does not have any source code'],
      'Many open source products are free or cheap, but the term describes access to the source code. Some open source products are sold with support, so ‘always free’ is wrong.'),
    ms('benefit-open', 'Select <b>all</b> of the benefits of using open source software.',
      ['A large community of developers can find and fix faults', 'Users can change the code to suit their own needs', 'It is often free or cheaper than proprietary software'],
      ['A professional helpline run by the owner is guaranteed', 'A company tests every feature before the software is released'],
      'Open source benefits come from the public code: community fixes, freedom to modify and low cost. Guaranteed helplines and company testing are benefits of proprietary software.'),
    mc('drawback-open', 'A small charity uses an open source database. Which is a likely drawback for the charity?',
      'There may be no professional helpline, so staff rely on online communities',
      ['The source code is hidden, so nobody outside the owner can check how the program works', 'The charity must pay a yearly licence fee to the program’s owner', 'The charity is not allowed to see or change anything inside the program'],
      'Open source projects often have limited professional support. The other options describe proprietary software, not open source.'),
    mc('benefit-prop', 'A dental surgery chooses proprietary booking software. Which benefit is explained correctly?',
      'Support is provided, because the publisher employs a help team',
      ['It is free, because companies give away the code to all their customers', 'Staff can edit the code, because the licence lets them make changes', 'It is more modern, because everyone can see and improve its source code'],
      'A benefit of proprietary software is customer support from the company. Free use, editable code and public code belong to open source, not proprietary software.'),
    ms('drawback-prop', 'Select <b>all</b> of the drawbacks of proprietary software.',
      ['A licence fee must be paid to use it', 'Users cannot change the source code to add their own features'],
      ['A community of volunteers fixes its faults for free', 'The source code can be viewed by anyone', 'There is no customer support available'],
      'Proprietary software costs money and its code cannot be changed by the user. Community fixes and public code describe open source, and proprietary software usually does offer support.'),
    ms('licence-types', 'Select <b>all</b> of the items that are software licensing types.',
      ['Open source', 'Proprietary', 'Freeware'],
      ['WPA2', 'Bluetooth', 'Print spooling'],
      'Open source, proprietary and freeware describe how software may be licensed. WPA2 is a security protocol, Bluetooth is a wireless connection and print spooling is an operating system function.'),
    mc('define-prop', 'A company sells accounting software and does not allow customers to see how it is written. What type of software is this?',
      'Proprietary software',
      ['Open source software', 'Utility software', 'Embedded software'],
      'Software that keeps its source code secret and is sold under a licence is proprietary. Open source software would publish its code.'),
    gn('scenario', function () {
      var org = pick(['a youth club', 'a small design studio', 'a village library', 'a family-run bakery']);
      if (Math.random() < 0.5) {
        return qm('Staff at ' + org + ' include a programmer who wants to change the code of a scheduling program to add a feature of their own. Which type of software suits this, and why?',
          'Open source, because the licence allows the code to be changed',
          ['Proprietary, because users are allowed to edit the code', 'Open source, because the publisher fixes any fault within a day', 'Proprietary, because the source code is available to everyone'],
          'Only open source software gives users access to the source code and permission to change it. Proprietary software keeps the code secret.');
      }
      return qm('Staff at ' + org + ' have no IT experts and need a helpline and regular tested updates for their scheduling program. Which type of software suits this, and why?',
        'Proprietary, because the publisher provides support and updates',
        ['Open source, because a company guarantees a helpline for it', 'Open source, because the source code is kept secret from users', 'Proprietary, because any user can edit the code to fix faults'],
        'Proprietary software usually comes with customer support, testing and regular updates from the publisher. Open source relies mainly on a community, and its code is not secret.');
    }, 'dev19-scenario'),
    mc('cost', 'Which statement about cost is correct?',
      'Open source is often free or cheaper, but proprietary software needs a bought licence',
      ['Open source software always costs more than proprietary software, because its code is public', 'Proprietary software is free, because the company owns the code', 'Both types must be paid for every year by every user'],
      'Many open source programs are free or low cost, while proprietary software is sold under a licence. The company owning the code is why it charges, not why it is free.'),
    mc('security', 'Why might the public source code of open source software be seen as a security risk?',
      'Attackers, as well as developers, can study the code to find weaknesses',
      ['Nobody is ever able to read the code, so faults are never found by anyone', 'The software is not able to be updated after it is released', 'The software needs an internet connection every time it runs'],
      'Because anyone can read the code, attackers can look for weaknesses as well as helpers. This is a possible drawback; it is not true that open source cannot be updated or checked.'),
    mc('owner-control', 'Who is normally allowed to change the source code of proprietary software?',
      'Only the owning company, or people it permits',
      ['Any user who has bought a licence for the software', 'Anyone who has an internet connection and a copy', 'Nobody at all, not even the company that wrote it'],
      'The source code of proprietary software is secret and owned by the company, so only the company, or those it permits, can change it. A licence gives the right to use the software, not to alter it.'),
    mc('drawback-open', 'A firm switches to an open source office package, and files from clients sometimes display wrongly. Which drawback of open source does this show?',
      'Compatibility problems with other programs and file formats',
      ['The firm must pay much higher licence fees every year to the owner', 'Nobody outside the firm can see how the package is built', 'The community has stopped giving help on every problem'],
      'Compatibility problems are a known drawback of open source software. The other statements are either not true of open source or not suggested by the problem.'),
    ms('define-open', 'Select <b>all</b> of the things that the licence of open source software normally allows a user to do.',
      ['View the source code', 'Change the source code', 'Share the program with other people'],
      ['Receive guaranteed professional support from the original author', 'Have the code tested by a paid team before it is released'],
      'Open source licences allow viewing, changing and sharing the code. Guaranteed support and company testing are not part of an open source licence.'),
    mc('explain-marks', 'A question asks for ‘one benefit of open source software, explained’. Which answer shows a benefit and a linked reason?',
      'Faults are fixed fast, because a large community can work on the code',
      ['It is a lot better than proprietary software in nearly every possible way', 'It is cheaper, so it costs less money than the other type', 'It is free, because people do not have to pay for it'],
      'A mark for the benefit and a mark for the linked reason need a ‘because’. The other answers are vague or only repeat the benefit in different words.'),
    mc('drawback-open', 'An office manager finds an open source package hard to learn and missing some advanced features. Which drawback does this describe?',
      'It may have fewer advanced features and a less polished interface',
      ['The source code cannot be seen by anybody outside the company that owns it', 'The licence fee is too high for the office to afford', 'The owner of the code sends the office a new bill every month'],
      'Fewer advanced features and a less polished interface are common drawbacks of open source software. The other statements do not fit open source.'),
    mc('benefit-prop', 'Why is proprietary software often more reliable?',
      'The company tests it fully and then issues regular updates',
      ['Its code is public, so thousands of volunteers check it', 'It is free, so there are fewer faults in the finished program', 'Users can change the code themselves to fix any fault'],
      'Proprietary software is developed and tested by the company that owns it, and updated regularly. Public code and user changes are features of open source software.'),
    gn('classify', function () {
      var os = ['Its source code is published for anyone to read', 'It is supported mainly by a community of volunteer developers', 'Users may change the code and share their own version'];
      var pr = ['Users must buy a licence and may not copy or alter the code', 'The company that owns it keeps the source code secret', 'Customer support is provided by the company that owns it'];
      var isOs = Math.random() < 0.5, s = pick(isOs ? os : pr);
      return qm('Which type of software does this statement describe? <b>‘' + s + '’</b>',
        isOs ? 'Open source software' : 'Proprietary software',
        [isOs ? 'Proprietary software' : 'Open source software', 'Software that is true of both types'],
        isOs ? 'Open source software has public code that users and a community can view, change and share.' : 'Proprietary software is owned by a company that keeps the code secret, sells licences and gives support.');
    }),
    mc('licence-rules', 'Rahul gives a copy of a proprietary program to a friend. Why is this not allowed?',
      'The licence does not allow copying or sharing without permission',
      ['A proprietary program can only run on one computer in the world', 'The friend would automatically change the source code when using it', 'Copies of a program are always slower than the original'],
      'A proprietary licence gives the user the right to use the software, but not to copy or share it. Proprietary programs can be installed on several computers if the licence says so.'),
    gn('cost', function () {
      var n = pick([20, 25, 30, 40, 50]), p = pick([35, 40, 45, 60, 75, 80]), total = n * p;
      return { kind: 'num', q: 'A college buys ' + n + ' licences for a proprietary design package at $' + p + ' each. It could use an open source alternative that has no licence fee and no other costs. How much does the college save on licences by choosing the open source package? Give your answer in $.',
        answer: total, unit: '$', display: String(total),
        why: 'Each licence costs $' + p + ', so ' + n + ' licences cost ' + n + ' x ' + p + ' = $' + total + '. The open source package costs nothing, so the saving is $' + total + '.' };
    }),
    mc('odd-one', 'Which of these is <b>not</b> a characteristic of open source software?',
      'The owner keeps the source code secret',
      ['The source code can be viewed by anyone', 'There is often a large community of developers', 'It is often free to use'],
      'Open source means the source code is available. Keeping the code secret is a characteristic of proprietary software.'),
    ms('define-prop', 'Select <b>all</b> of the true statements about proprietary software.',
      ['A licence has to be bought to use it', 'It is owned by a company', 'The source code is kept secret'],
      ['Users may freely give copies to anyone', 'A community of volunteers adds new features'],
      'Proprietary software is owned by a company, sold under a licence and has secret code. Free copying and volunteer features belong to open source software.')
  ]};

  // =====================================================================
  // ICT-DEV-16  Operating system functions
  // =====================================================================
  B['ICT-DEV-16'] = { title: 'Operating system functions', items: [
    mc('memory', 'What does the memory management function of an operating system do?',
      'It gives each running program its own RAM and keeps programs apart',
      ['It adds more RAM chips to the computer whenever the free space runs out', 'It permanently deletes any program that has not been used for a whole week', 'It copies every file to a second drive each night'],
      'Memory management shares out the RAM between programs and keeps them apart. It cannot add chips, and copying files is a backup job.'),
    mc('memory', 'Why does an operating system use memory management?',
      'So several programs can run at once without crashing or damaging data',
      ['So that the computer needs much less RAM installed than it used to need', 'So that files are listed in alphabetical order in each folder', 'So that the screen can refresh faster than the processor can run'],
      'Without memory management programs could overwrite each other’s data and the computer would crash. It does not change how much RAM is fitted.'),
    mc('spooling', 'What happens when a user sends a print job to a shared printer that uses print spooling?',
      'The job joins a queue held in memory or on disk, and the user can carry on working',
      ['The printer is made to print each page faster than its normal speed', 'The document is stored permanently inside the printer’s own chip', 'The user has to wait until the last page has printed before doing anything else'],
      'Print spooling stores jobs in a queue so the printer can work through them while the user uses the computer. The queue is held in memory or on disk, not permanently in the printer.'),
    mc('spooling', 'Twenty staff in an office share one printer. Why is print spooling needed?',
      'Jobs wait in a queue, so none are lost and nobody has to wait',
      ['It lets every staff member print on any printer anywhere in the world', 'It makes the printer print each job faster than normal', 'It stops all but one person from ever using the printer'],
      'Spooling queues the jobs from many users and feeds them to the slow printer one at a time. The printer does not become faster.'),
    mc('spooling', 'A student says: ‘Print spooling makes printing faster.’ Which correction is best?',
      'Printing speed is the same, but spooling lets the user keep working',
      ['Spooling makes printing slower, as every document is copied twice before it prints', 'It is correct, because spooling compresses the document so that it prints sooner', 'It is wrong, because spooling is a way to send a document to another country'],
      'The benefit of spooling is that the user is not held up waiting for the printer. The printer’s speed is not changed.'),
    mc('input', 'Joel plugs a new keyboard into his laptop and starts typing straight away. Which software makes it possible for the laptop to accept this input?',
      'The operating system, which manages input and output devices',
      ['The spreadsheet program, which is a type of application software', 'The monitor, which is the output device', 'The backup tool, which makes copies of his files'],
      'The operating system manages the input and output devices and passes what is typed to the programs. The other options are an application, an output device and a utility.'),
    mc('resource', 'Four programs want to use the processor at the same time. Which operating system function shares it out fairly?',
      'Resource management',
      ['Print spooling', 'File compression', 'Data encryption'],
      'Resource management shares the processor, memory and devices between tasks. Print spooling queues print jobs, and compression and encryption are utilities.'),
    mc('resource', 'Why does an operating system need resource management?',
      'To share processor, memory and devices between tasks so they do not clash',
      ['To make the hardware last longer by switching it off', 'To change files into a different format automatically', 'To raise the amount of data a disk is able to store'],
      'Several tasks compete for the same hardware, so the operating system shares it out. This prevents conflicts and crashes.'),
    mc('security', 'Which of these is an operating system security function?',
      'Asking for a password and controlling which files each user can open',
      ['Making a copy of every file on the computer at the end of each working day', 'Squeezing large files into smaller zip folders', 'Giving every program its own area of RAM'],
      'Log-ins and access rights are operating system security. Copying files is backup, squeezing files is compression, and sharing out RAM is memory management.'),
    ms('state-functions', 'Select <b>all</b> of the functions of an operating system.',
      ['Memory management', 'Managing user accounts and passwords', 'Print spooling'],
      ['Editing a photograph', 'Compressing a folder into a zip file'],
      'Memory management, user accounts and print spooling are operating system functions. Editing photos is application software and compressing files is a utility task.'),
    mc('network', 'A school has 30 computers that log in to a central server, and each pupil sees only their own files. What type of operating system makes this possible?',
      'A network operating system, managing many users and their rights',
      ['A single-user operating system with one account for the whole room', 'An embedded operating system built into the keyboard', 'A word processor that has a log-in option'],
      'A network operating system controls log-ins and permissions for many users. A single-user system has only one user, and a word processor is an application.'),
    mc('network', 'Ewan’s home laptop is used only by him and is never joined to a server. Which type of operating system does it need?',
      'A single-user operating system',
      ['A network operating system that runs the log-ins of many users', 'A mainframe operating system for thousands of users', 'No operating system, as it is not on a network'],
      'One person using one computer needs a single-user operating system. Every computer needs an operating system, even when it is not on a network.'),
    mc('not-os', 'A student answers ‘State one function of an operating system’. Which answer would <b>not</b> be correct?',
      'Correcting the spelling in a letter',
      ['Managing the files on the storage drive', 'Providing a user interface', 'Managing the memory'],
      'Correcting spelling is a task done with a word processor, which is application software. File management, the user interface and memory management are operating system functions.'),
    mc('file', 'Nadia saves an essay into a folder. Which operating system function keeps track of where it is stored so that it can be opened later?',
      'File management',
      ['Print spooling', 'Resource management of the processor', 'Data encryption'],
      'File management records where each file is stored and lets it be found and opened again. Print spooling queues printing and encryption scrambles data.'),
    mc('interface', 'Which operating system function lets the user choose commands by clicking icons and menus?',
      'The user interface',
      ['Print spooling', 'Memory management', 'File compression'],
      'The user interface is how the user communicates with the computer. The others work in the background and do not let the user choose commands.'),
    mc('virtual-memory', 'All the RAM is in use and a user opens another program. What might the operating system do?',
      'Move some data to space on the storage drive, which is called virtual memory',
      ['Delete the oldest program from the drive to make room', 'Install extra RAM chips by itself while the computer is on', 'Switch off the processor until the user closes a program'],
      'The operating system manages memory and can use part of the storage drive as virtual memory when RAM runs short. It cannot add RAM chips or delete programs by itself.'),
    gn('spooling-calc', function () {
      var ppm = pick([10, 15, 20, 25, 30]), k = rint(2, 8), total = ppm * k;
      var a = rint(5, total - 10), b = rint(5, total - a - 5), c = total - a - b;
      return { kind: 'num', q: 'Three jobs of ' + a + ', ' + b + ' and ' + c + ' pages are in a print queue. The printer prints ' + ppm + ' pages every minute and starts on the queue at once. How many minutes does it take to print all three jobs?',
        answer: k, unit: 'minutes', display: String(k),
        why: 'Total pages = ' + a + ' + ' + b + ' + ' + c + ' = ' + total + '. Time = ' + total + ' / ' + ppm + ' = ' + k + ' minutes. The spooler holds the jobs in the queue, so the user can use the computer meanwhile.' };
    }),
    gn('identify-function', function () {
      var rows = [
        ['The operating system gives each of the open programs its own part of the RAM.', 'Memory management'],
        ['Documents from several staff are held in a line until the printer is ready.', 'Print spooling'],
        ['A user must type a password before the computer will open their files.', 'Security'],
        ['The operating system shares processor time between a game and a download.', 'Resource management'],
        ['The operating system keeps a record of the folders and where each file is stored.', 'File management']];
      var all = ['Memory management', 'Print spooling', 'Security', 'Resource management', 'File management'];
      var r = pick(rows);
      return qm('Which operating system function does this describe? <b>' + r[0] + '</b>', r[1], sample(all.filter(function (x) { return x !== r[1]; }), 3),
        'The description matches ' + r[1].toLowerCase() + '. The operating system has several functions, and each deals with a different job.');
    }),
    mc('explain-marks', 'A question asks: ‘Explain why operating systems use memory management.’ Which answer earns both marks?',
      'It prevents crashes, because each program is given its own share of RAM',
      ['It is used to manage the memory that is inside the computer', 'It makes the whole computer run faster for every single user', 'It stores the files that the user has saved on the disk drive for later'],
      'Two marks need a function and its reason. One option only repeats the question, another is too vague, and the last describes storage rather than memory management.'),
    ms('spooling', 'Select <b>all</b> of the reasons why print spooling is useful.',
      ['The user can carry on working while documents print', 'Print jobs are not lost while the printer is busy', 'Many users can share one printer'],
      ['It makes the printer print faster', 'It uses less ink for each page'],
      'Spooling queues jobs, so the computer is freed up, jobs wait safely and several users can share one printer. It changes neither the speed of the printer nor its ink use.'),
    mc('classify', 'What type of software is the operating system?',
      'System software',
      ['Application software', 'Communication software', 'Web authoring software'],
      'The operating system runs the computer and provides a platform for other programs, so it is system software.'),
    mc('why-needed', 'What would happen if a computer had no operating system?',
      'Programs would have no platform and no way to use the hardware',
      ['The hardware would still work but each program would run more slowly', 'Programs would run normally but could not be saved', 'Only the keyboard and mouse would stop working'],
      'The operating system controls the hardware and gives programs a platform. Without it, application programs could not run at all.'),
    mc('security', 'On a school network, why does the operating system give pupils different access rights from teachers?',
      'To keep data secure, so users open only the files they are allowed',
      ['To make the pupils’ computers run faster than the teachers’ computers', 'To stop the pupils from ever saving a file of their own', 'To use less electricity when the pupils log in'],
      'Access rights are part of operating system security: they stop users reaching files they should not see.')
  ]};

  // =====================================================================
  // ICT-DEV-17  Utility software
  // =====================================================================
  var UTIL = [
    ['Compression', 'makes files smaller'],
    ['Encryption', 'scrambles data so it cannot be read without the key'],
    ['Backup', 'makes copies of files so they can be restored'],
    ['Anti-malware', 'finds and removes malicious software'],
    ['Formatting', 'prepares a drive by setting up its file system'],
    ['File conversion', 'changes a file from one type to another']];
  var UTIL_TASKS = ['making a folder of photos smaller to email', 'scrambling a file so that only the key holder can read it', 'copying a week’s work to an external drive', 'removing a virus found on a laptop', 'getting a new memory card ready for use', 'changing a document into a different file type'];
  var APP_TASKS = ['typing a school report', 'adding up figures in a table', 'designing a poster', 'preparing a slideshow', 'editing a short video', 'sending an email to a friend'];

  B['ICT-DEV-17'] = { title: 'Utility software', items: [
    mc('purpose', 'Which statement best describes utility software?',
      'System software that manages, maintains or improves the computer system',
      ['Application software that creates documents and other digital products', 'Hardware that protects the computer from power surges', 'Software that is only used on computers joined to a network'],
      'Utility software is a kind of system software that does maintenance and configuration jobs. Creating documents is the job of application software.'),
    gn('match-job', function () {
      var u = pick(UTIL), others = sample(UTIL.filter(function (x) { return x !== u; }), 3);
      return qm('Which utility software ' + u[1] + '?', u[0], others.map(function (x) { return x[0]; }),
        u[0] + ' is the utility that ' + u[1] + '. The others do different jobs.');
    }),
    mc('category', 'Mia wants to compress a folder of pictures. What type of software is the tool she should use?',
      'Utility software',
      ['Image editing software', 'Control software', 'Presentation software'],
      'Compression is a maintenance job for the computer, done by utility software, not by an image editor, control or presentation program.'),
    mc('compress-vs-encrypt', 'Which answer correctly shows the difference between compression and encryption?',
      'Compression makes a file smaller, whereas encryption makes data unreadable without a key',
      ['Compression makes data unreadable without a key, whereas encryption makes a file smaller', 'Compression copies a file to a safe place, whereas encryption deletes the file', 'Compression and encryption both make a file smaller, but only one keeps it secret'],
      'Compression reduces file size. Encryption scrambles data so it cannot be understood without the key. They do different jobs.'),
    mc('backup', 'A designer’s drive fails. Which utility should have been used regularly so that the work could be restored?',
      'Backup software',
      ['Compression software', 'Formatting software', 'File conversion software'],
      'Backup software makes separate copies of files that can be restored if the originals are lost. Formatting would actually erase the drive.'),
    mc('anti-malware', 'A school finds a program secretly recording what pupils type. Which utility finds and removes it?',
      'Anti-malware software',
      ['Backup software', 'Compression software', 'File conversion software'],
      'Anti-malware software detects and removes malicious software such as spyware. The others do not look for threats.'),
    mc('formatting', 'A new USB flash drive must be set up so a computer can store files on it. Which utility job is this?',
      'Formatting',
      ['Compression', 'Encryption', 'File conversion'],
      'Formatting prepares a drive by setting up its file system so files can be stored and found.'),
    mc('file-conversion', 'Zoe has a word-processed report but the website accepts only PDF files. Which utility job does she need?',
      'File conversion, changing the file from one type to another',
      ['Formatting, setting up a drive to hold files', 'Backup, making a second copy of her files', 'Encryption, scrambling the report so nobody can read it'],
      'Changing a document from one file type to another is done by file conversion. The other jobs would not change the file type.'),
    ms('classify', 'Select <b>all</b> of the tasks that are done by utility software.',
      ['Compressing a large folder', 'Making a backup of important files', 'Encrypting a confidential file'],
      ['Creating a budget in a spreadsheet', 'Editing a photograph'],
      'Compression, backup and encryption look after the computer or its data, so they are utility tasks. A budget and a photo edit are tasks for application software.'),
    mc('purpose-marks', 'A question asks: ‘Give the purpose of utility software.’ Which answer would earn the mark?',
      'To manage, maintain or enhance a computer system',
      ['To carry out a task', 'Antivirus and backup tools', 'To let the user create digital products such as letters and posters'],
      'The purpose is maintaining or managing the computer. ‘To carry out a task’ is too vague to separate utility from application software, and a list of examples does not give a purpose.'),
    gn('count', function () {
      var nU = rint(2, 4), nA = rint(2, 3);
      var u = sample(UTIL_TASKS, nU), a = sample(APP_TASKS, nA), list = shuf(u.concat(a));
      return { kind: 'num', q: 'A technician lists jobs that staff do on a computer:<br>' + list.map(function (p) { return '&bull; ' + p; }).join('<br>') + '<br>How many of these jobs are done by <b>utility software</b>?',
        answer: nU, unit: '', display: String(nU),
        why: 'The utility jobs are: ' + u.join('; ') + '. That is ' + nU + '. The other ' + nA + ' are user tasks done by application software.' };
    }),
    gn('classify', function () {
      var right = pick(['backup tool', 'file compression tool', 'anti-malware scanner', 'disk formatting tool']), wrong = sample(['word processor', 'spreadsheet program', 'presentation program', 'photo-editing program', 'web browser'], 3);
      return qm('Which of these is <b>utility software</b>?', right, wrong,
        (/^[aeiou]/.test(right) ? 'An ' : 'A ') + right + ' looks after the computer or its data, so it is utility software. The others (' + wrong.join(', ') + ') are application software used for user tasks.');
    }),
    mc('combine', 'A virus deletes Lila’s coursework from her laptop. Which pair of utilities would have found the virus and let her get the work back?',
      'Anti-malware software to find the virus, and backup software to restore the work',
      ['Compression software to find the virus, and formatting software to restore the work', 'Backup software to find the virus, and anti-malware software to restore the work', 'Encryption software to find the virus, and compression software to restore the work'],
      'Anti-malware software finds and removes malicious software, and a backup is a separate copy that the work can be restored from. The other pairs give the jobs to the wrong utilities.'),
    mc('scenario', 'A solicitor emails confidential files. Which utility lets only the person with the key read them?',
      'Encryption software',
      ['Compression software', 'Backup software', 'Formatting software'],
      'Encryption scrambles data so it is unreadable without the key. Compression makes the file smaller but does not stop someone reading it.'),
    mc('scenario', 'An email system allows attachments of up to 10 MB, but Idris has a 25 MB folder to send. Which utility should he use first?',
      'Compression software',
      ['Anti-malware software', 'Formatting software', 'Encryption software'],
      'Compression makes files smaller, so the folder could fit within the limit. Encryption does not reduce size and formatting would erase data.'),
    ms('classify', 'Select <b>all</b> of the true statements about utility software.',
      ['It is a type of system software', 'It carries out maintenance and configuration tasks', 'Compression and backup tools are examples'],
      ['It is used to create digital products such as posters', 'It only works on computers that are joined to a network'],
      'Utility software is system software that maintains the computer, and compression and backup tools are examples. It is not used to create posters and does not need a network.'),
    mc('formatting', 'What does formatting a drive do?',
      'Sets up the file system so that files can be stored, and normally erases what was on it',
      ['Makes a copy of every file on the drive and keeps it somewhere safe', 'Scrambles each file on the drive so that nobody can read it without a key', 'Squeezes every file on the drive so that more of them fit on it'],
      'Formatting prepares the drive by creating the file system, which normally removes existing data. Copying, scrambling and squeezing are backup, encryption and compression.'),
    mc('anti-malware', 'Which statement about anti-malware software is correct?',
      'It scans for malicious software and removes what it finds',
      ['It stops any fault in the computer hardware from ever happening', 'It encrypts every file that it scans', 'It makes copies of the scanned files on another drive'],
      'Anti-malware software detects malicious programs such as viruses and spyware and removes them. It does not encrypt or copy files.'),
    mc('backup', 'Which description is of a backup?',
      'A copy of files kept separately, so they can be restored if the originals are lost or damaged',
      ['A smaller version of the files, made so that they take up less storage space', 'A version of the files that cannot be read by anyone without a key', 'A file that has been moved from one folder to another folder on the same drive, so it is tidier'],
      'A backup is a separate copy for restoring files. A smaller version is compression and an unreadable version is encryption.'),
    mc('odd-one', 'Which of these is <b>not</b> a utility?',
      'A word processor',
      ['A disk formatting tool', 'A compression tool', 'A backup tool'],
      'A word processor creates documents for the user, so it is application software. The other three maintain or manage the computer.'),
    gn('job-name', function () {
      var u = pick(UTIL), others = sample(UTIL.filter(function (x) { return x !== u; }), 3);
      return qm('A technician runs <b>' + u[0].toLowerCase() + '</b> software. What does it do?', u[1].charAt(0).toUpperCase() + u[1].slice(1),
        others.map(function (x) { return cap(x[1]); }),
        u[0] + ' software ' + u[1] + '. The other options describe different utilities.');
    }),
    mc('why-not-application', 'Why is backup software classed as utility software rather than application software?',
      'It looks after the computer and its data, rather than producing something for the user',
      ['It can only be used by the manufacturer of the computer', 'It does not need any storage space to be installed', 'It only works when a printer is attached'],
      'Utilities do maintenance and management jobs. Application software produces or handles something for the user, such as a document.')
  ]};

  // =====================================================================
  // ICT-DEV-15  Types of application software and their features
  // =====================================================================
  var NEEDS = [
    ['A café owner needs to store table bookings and search them by date.', 'Database software'],
    ['A band wants to record vocals and layer drums and guitar tracks.', 'Sound editing software'],
    ['A florist wants to crop photographs and adjust their brightness for a catalogue.', 'Image editing software'],
    ['A team of builders needs to plan tasks, see deadlines and who does what.', 'Project management software'],
    ['A student wants to build and publish the pages of a website.', 'Web authoring software'],
    ['A manager wants to model costs with formulas that update automatically.', 'Spreadsheet software'],
    ['A teacher wants to show text and images to a class, slide by slide.', 'Presentation software'],
    ['A greenhouse must switch heaters on when a sensor reads low temperatures.', 'Control software']];
  var NEED_TYPES = ['Database software', 'Sound editing software', 'Image editing software', 'Project management software', 'Web authoring software', 'Spreadsheet software', 'Presentation software', 'Control software'];

  B['ICT-DEV-15'] = { title: 'Types of application software and their features', items: [
    gn('choose-software', function () {
      var r = pick(NEEDS);
      var pool = NEED_TYPES.filter(function (x) { return x !== r[1] && !(r[1] === 'Database software' && x === 'Spreadsheet software'); });
      return qm('Which type of software best meets this need? <b>' + r[0] + '</b>', r[1], sample(pool, 3),
        'The need matches ' + r[1].toLowerCase() + '. Each type of application software is designed for a different job.');
    }),
    mc('choose-software', 'A dance school wants to store its student records and quickly find all students in a given class. Which type of software is best?',
      'Database software',
      ['Presentation software', 'Image editing software', 'Sound editing software'],
      'A database stores and links records and can search them. The other types do not manage records.'),
    ms('image-features', 'Select <b>all</b> of the features that image editing software has.',
      ['Changing brightness and contrast', 'Cropping a picture', 'Applying filters and effects'],
      ['Fading music in and out', 'Layering several audio tracks'],
      'Image editors adjust brightness and contrast, crop and apply filters. Fading and audio layers are sound editing features.'),
    mc('sound-features', 'Rosa wants to cut a cough out of a recording and fade the music in at the start. Which type of software does she need?',
      'Sound editing software',
      ['Image editing software', 'Project management software', 'Web authoring software'],
      'Cutting, trimming and fading are sound editing features. The others work with pictures, tasks and web pages.'),
    mc('pm-features', 'Which feature of project management software shows tasks as bars against a timeline?',
      'A Gantt chart',
      ['A filter', 'A mail merge', 'A layer'],
      'A Gantt chart (timeline) shows when each task starts and ends. Filters, mail merge and layers belong to other types of software.'),
    mc('critical-path', 'What does the critical path in project management software show?',
      'The longest sequence of dependent tasks, which sets the shortest time the project can take',
      ['The tasks that are cheapest to complete in the project', 'The tasks that have already been finished by the team', 'The tasks that can be left out without delaying the end'],
      'The critical path is the longest chain of tasks that depend on each other. If any of them is late, the whole project is late.'),
    mc('pm-features', 'A team of six builders needs to see who is doing each task and be told when a task is ready for the next person. Which feature helps most?',
      'Collaboration and scheduling tools in project management software',
      ['Filters and effects in image editing software', 'Multi-track layering in sound editing software', 'Hyperlinks in web authoring software'],
      'Collaboration and scheduling tools share the work and show who does what. The other features belong to different types of software.'),
    mc('brand-vs-type', 'A question asks: ‘State one type of application software.’ Which answer would gain the mark?',
      'Web authoring software',
      ['Microsoft Excel', 'Adobe Photoshop', 'Audacity'],
      'The answer must be a type of software. Names of products are brands, which do not gain marks on their own.'),
    mc('communication', 'Which description gives the purpose of communication software?',
      'To send and receive messages and files and to give remote access to another computer',
      ['To edit text, pictures and video before they are sent out', 'To protect data from being read while it travels on a network', 'To make a computer start up faster each morning and close programs that are not needed'],
      'Communication software exchanges messages and files and can give remote access to systems. The other options describe different software.'),
    mc('email-drawback', 'Why might an email with a 40 MB video sent to 200 customers fail?',
      'The message may be rejected for being too large, or marked as spam by filters',
      ['Email systems can only carry plain text and not video', 'An email cannot be sent to more than ten people at the same time, so most customers miss it', 'A video can only be opened in the same program that made it'],
      'Large attachments and bulk mailings can be bounced for size or blocked by spam filters. Email can carry video and can have many recipients.'),
    mc('remote-access', 'A technician fixes a staff member’s computer from another city by controlling its screen. Which type of software gives this remote access?',
      'Communication software',
      ['Control software', 'Project management software', 'Web authoring software'],
      'Communication software can give remote access to systems. Control software controls machines using sensors, not a remote screen.'),
    mc('control', 'Which type of software would run a greenhouse by switching heaters on when a temperature sensor reads low?',
      'Control software',
      ['Web authoring software', 'Presentation software', 'Image editing software'],
      'Control software takes input from sensors and produces an output, such as turning on a heater.'),
    ms('types', 'Select <b>all</b> of the types of application software.',
      ['Word processing', 'Spreadsheet', 'Project management'],
      ['The operating system', 'Backup utility', 'File compression utility'],
      'Word processing, spreadsheet and project management software let the user do tasks. The operating system and utilities are system software.'),
    mc('feature-wrong-type', 'Which feature would you <b>not</b> expect in sound editing software?',
      'Changing the brightness and contrast of a frame',
      ['Layering several recorded tracks on top of each other to make one song', 'Fading in and out', 'Trimming the start of a recording'],
      'Brightness and contrast belong to image editing. Layering, fading and trimming are sound editing features.'),
    mc('sound-features', 'Which pair contains two features of sound editing software?',
      'Trim and fade out',
      ['Crop and filter', 'Gantt chart and milestone', 'Hyperlink and template'],
      'Trim and fade out are sound editing features. Crop and filter are image editing, and a Gantt chart and milestone belong to project management.'),
    mc('feature-link', 'A team must finish a project before a deadline. Which answer gives a feature of project management software and links it to the situation?',
      'A Gantt chart, so the team can see the order and timing of tasks and spot delays',
      ['Filters, so that the photographs look different from each other', 'Reverb, so that the recorded song sounds fuller', 'Brightness, so that the poster looks lighter on the page'],
      'A feature earns a mark and the link to the deadline earns a second. The other features belong to image or sound editing.'),
    gn('critical-path-calc', function () {
      var a, b, c, d;
      do { a = rint(2, 8); b = rint(2, 8); c = rint(2, 8); d = rint(2, 8); } while (a + b === c + d);
      var p1 = a + b, p2 = c + d, ans = Math.max(p1, p2);
      return { kind: 'num', q: 'A project has two chains of tasks that start on the same day. Chain 1: task A takes ' + a + ' days, and task B (' + b + ' days) can only start after A is finished. Chain 2: task C takes ' + c + ' days, and task D (' + d + ' days) can only start after C is finished. The project is finished when both chains are done. What is the shortest time, in days, the whole project can take?',
        answer: ans, unit: 'days', display: String(ans),
        why: 'Chain 1 takes ' + a + ' + ' + b + ' = ' + p1 + ' days and chain 2 takes ' + c + ' + ' + d + ' = ' + p2 + ' days. The longer chain (the critical path) sets the shortest time, which is ' + ans + ' days.' };
    }),
    mc('office-tasks', 'A question asks for ‘one task that office productivity tools can do’. Which answer is a task rather than a product name?',
      'Producing a business letter',
      ['Microsoft Office', 'Formatting a USB drive', 'Protecting a laptop from malware'],
      'A task is something the user does. Microsoft Office is a brand, and formatting a drive and anti-malware are utility tasks.'),
    mc('milestone', 'What is a milestone in project management software?',
      'A key point in the project, such as the completion of a stage',
      ['A task that takes the longest time to finish', 'A tool that makes the screen brighter', 'A note recording which members of the team have left the project and when they left'],
      'Milestones mark important points such as finishing a stage, which helps the team track progress.'),
    mc('web-authoring', 'Which type of software is used to design and build the pages of a website without writing every line of code by hand?',
      'Web authoring software',
      ['Database software', 'Spreadsheet software', 'Control software'],
      'Web authoring software is made for creating and editing web pages, with page layout, text, images and links.'),
    mc('communication-purpose', 'Which of these is a use of communication software?',
      'Sending a message with a photo attached to a colleague',
      ['Calculating the total of a column of figures', 'Planning the order of tasks in a project', 'Raising the volume of a recorded track'],
      'Exchanging messages and files is the purpose of communication software. The other options are spreadsheet, project management and sound editing tasks.'),
    mc('feature-type', 'A design student uses layers, cropping and filters. Which type of software has these features?',
      'Image editing software',
      ['Sound editing software', 'Database software', 'Presentation software'],
      'Layers, cropping and filters are image editing features.'),
    mc('brand-vs-type', 'A question asks for the purpose of communication software. Which answer is <b>too vague</b> to gain the mark on its own?',
      'To communicate',
      ['To send messages and files', 'To give remote access to another computer', 'To exchange text, images, audio or video'],
      'Saying only ‘to communicate’ repeats the name of the software. The marks are for sending or sharing messages and files, or giving remote access.')
  ]};

  // =====================================================================
  // ICT-DEV-02  Smartphones, SIM cards and convergence
  // =====================================================================
  var REPLACED = [
    ['camera', 'a digital camera'], ['torch', 'a hand torch'], ['satnav', 'a satnav unit'],
    ['music player', 'an MP3 player'], ['alarm clock', 'a bedside alarm clock'], ['video recorder', 'a camcorder']];
  var NOT_REPLACED = ['a desktop printer', 'a network switch', 'a mainframe computer', 'a photocopier'];

  B['ICT-DEV-02'] = { title: 'Smartphones, SIM cards and convergence', items: [
    mc('convergence', 'Which statement defines convergence?',
      'Features of several devices are combined into one device',
      ['Two devices are joined together by a cable or Bluetooth', 'A device becomes smaller each time a new model is released', 'Many users share a single device by logging in at different times'],
      'Convergence means functions that used to need separate devices are combined into one, or that devices come to share the same features. Joining devices together is not convergence.'),
    mc('convergence', 'Which of these is an example of convergence?',
      'A phone that is also a camera, a music player and a torch',
      ['A phone connected to a television by a cable', 'Two phones sharing a photo file with each other by Bluetooth', 'A television with a larger screen than last year’s model'],
      'In convergence the functions of several devices are in one device. Connecting devices is not the same thing.'),
    mc('sim', 'What is the main purpose of a SIM card in a smartphone?',
      'It identifies the subscriber to the mobile network so that the phone can use the network',
      ['It stores all the photographs and apps on the phone', 'It speeds up the processor of the smartphone', 'It joins the phone to a Wi-Fi router in the home'],
      'The SIM holds subscriber identity details, so the network can check the account before it allows calls, texts or mobile data. Photographs and apps are in the phone’s own storage.'),
    mc('sim', 'Which data is held on a SIM card?',
      'The subscriber’s identity and account details',
      ['The phone’s photographs and apps that were downloaded', 'The password of the home Wi-Fi router', 'The phone’s operating system'],
      'A SIM stores data that identifies the subscriber. Photos, apps and the operating system are kept in the phone’s own storage.'),
    mc('sim', 'A tablet has a SIM slot. Which connection can the SIM give when there is no Wi-Fi?',
      'Mobile data, such as 4G',
      ['Bluetooth', 'Wi-Fi', 'Infra-red'],
      'A SIM connects a device to the mobile (cellular) network, which provides mobile data such as 4G. Bluetooth, Wi-Fi and infra-red do not need a SIM.'),
    mc('sim', 'Mo moves his SIM card from his old phone to a new one. What is most likely to happen?',
      'The new phone uses his number and plan, because the SIM identifies him',
      ['The new phone receives all of his apps and photos stored on the SIM card', 'Mo loses his number, because it is stored in the old phone’s memory', 'The network blocks him, because a SIM only works in one phone'],
      'The SIM carries the subscriber identity, so the plan and number follow it. Apps and photos are held in the phone, not on the SIM.'),
    mc('sim', 'A phone has no SIM card fitted, but it is joined to home Wi-Fi. Which statement is correct?',
      'It cannot make calls or use mobile data, as no subscriber is identified',
      ['It can make mobile calls using the network, but it cannot connect to Wi-Fi', 'It cannot be switched on at all until a SIM card has been fitted', 'It can use mobile data from any available network even without a SIM'],
      'Without a SIM the mobile network cannot check an account, so calls, texts and mobile data are blocked. Wi-Fi does not depend on the SIM.'),
    mc('camcorder', 'What is a camcorder mainly used for?',
      'Recording video',
      ['Printing photographs', 'Storing data on a network', 'Browsing the web using a SIM'],
      'A camcorder is designed mainly to record video. Many can also take still photographs or be used as a webcam.'),
    ms('camcorder', 'Select <b>all</b> of the things that a camcorder can be used for.',
      ['Recording video', 'Taking still photographs', 'Acting as a webcam'],
      ['Printing photographs', 'Scanning documents to text'],
      'Camcorders record video, can take photos and can often be used as a webcam. They do not print or scan.'),
    ms('tv-benefits', 'Zara links her tablet to her television to watch a film. Select <b>all</b> of the benefits of this.',
      ['A bigger screen to view the film on', 'Better sound from the larger speakers', 'The film can be watched by several people together'],
      ['The tablet battery lasts longer', 'The film loads faster from the internet'],
      'A TV gives a larger screen and better sound, so a group can watch together. The tablet still has to do the work, so battery life is not improved.'),
    mc('tv-drawbacks', 'Leila streams a film from her tablet to the lounge television. Which drawback is she most likely to notice?',
      'The tablet’s battery drains faster',
      ['The film becomes smaller than it was on the tablet', 'The tablet can no longer connect to the internet', 'The sound becomes quieter than on the tablet'],
      'Sending the picture to a TV uses extra power, so the battery drains faster. The picture is larger, not smaller, and the sound is normally better.'),
    ms('tv-drawbacks', 'Select <b>all</b> of the possible drawbacks of linking a tablet to a television.',
      ['The tablet battery drains faster', 'There can be lag or buffering', 'Extra cables or setup may be needed'],
      ['The picture gets smaller', 'The tablet can no longer be switched on'],
      'Linking uses extra power, may cause delay and needs setting up. The picture shows on a bigger screen and the tablet still works.'),
    mc('tv-explain', 'Which answer gives a benefit of linking a tablet to a TV with a linked reason?',
      'The sound is better, because the TV’s speakers are larger',
      ['The sound is better, as it is better than it was on the tablet', 'The tablet works faster, because the TV has a processor too', 'The film is free, because televisions do not charge for films'],
      'A mark for the benefit and a mark for the reason need a ‘because’ that explains. Repeating the benefit gives no reason, and the other reasons are false.'),
    mc('convergence', 'Smartphone screens have grown larger while tablets now make calls. What is the term for devices becoming more alike in this way?',
      'Convergence',
      ['Tethering', 'Encryption', 'Spooling'],
      'Convergence means devices share more and more of the same features. Tethering is sharing a phone’s internet connection.'),
    mc('multifunctional', 'A smartwatch tells the time, tracks heart rate and makes contactless payments. Which term describes a device that does many jobs?',
      'Multifunctional device',
      ['Single-function device', 'Output device', 'Peripheral'],
      'A multifunctional device combines several functions in one. A single-function device would do only one job.'),
    ms('multifunctional', 'Select <b>all</b> of the functions that a smartphone can combine into one device.',
      ['Camera', 'Music player', 'Torch'],
      ['Data-centre server', 'Large-format printer'],
      'A smartphone is a converged device that can replace a camera, music player and torch. It does not replace a server or large printer.'),
    gn('replaced-device', function () {
      var r = pick(REPLACED);
      return qm('A smartphone’s <b>' + r[0] + '</b> feature combines into the phone the work of which separate device?', cap(r[1]), sample(NOT_REPLACED, 3).map(cap),
        'A smartphone is converged: its ' + r[0] + ' feature does the job of ' + r[1] + '. The other devices are not replaced by a phone’s built-in features.');
    }),
    mc('camcorder', 'A videographer needs a device built mainly for recording long video clips. Which is the best choice?',
      'A camcorder',
      ['A games console', 'A media player', 'A SIM card'],
      'A camcorder is made for recording video. A console plays games, a media player plays stored media and a SIM card identifies a subscriber.'),
    mc('tv-link', 'Which can send a tablet’s screen to a television?',
      'An HDMI cable, or wireless screen casting',
      ['A SIM card inserted into the television', 'A keyboard attached to the television', 'A memory card slot on the tablet'],
      'A tablet can show its screen on a TV by a cable or by wireless casting. A SIM identifies a mobile subscriber and has no use in a television.'),
    mc('multifunctional', 'Why is a smartphone called a multifunctional device and not just a phone?',
      'It combines several functions, such as camera, GPS and games, in one device',
      ['It can only be used with more than one SIM card at a time', 'It needs to be connected to a television to be useful', 'It is used by several people at once on one screen'],
      'Multifunctional means one device does many jobs. A phone with a camera, GPS and games is an example.'),
    mc('home-entertainment', 'Which device plays films and music from the internet or from storage on a TV?',
      'A media player',
      ['A camcorder', 'A SIM card', 'A scanner'],
      'A media player plays stored or streamed films and music through a TV or home entertainment system. A camcorder records video, a SIM identifies a subscriber and a scanner is an input device.'),
    mc('convergence-explain', 'Which explanation of why a smartphone is called a converged device is correct?',
      'It combines features that once needed separate devices',
      ['It can only be used when it is connected to another device', 'It has been designed so that it can work in several countries', 'It contains a SIM that can be shared between several phones'],
      'Convergence is about combining the features of different devices into one.')
  ]};

  // =====================================================================
  // ICT-NET-01  Wireless connection types and how devices communicate
  // =====================================================================
  var WIRELESS = ['Bluetooth', 'Wi-Fi', 'NFC', 'infra-red', '4G'];
  var WIRED = ['a USB cable', 'an Ethernet cable', 'a fibre-optic cable', 'an HDMI cable'];
  var TECH_SCEN = [
    ['Kai wants to listen to music on his phone through wireless earbuds.', 'Bluetooth', 'It is short range and low power, which suits small personal devices.'],
    ['Hana pays for a bus ticket by tapping her phone on a reader.', 'NFC', 'It works over a few centimetres, which suits contactless payment.'],
    ['Joel streams a film on his laptop using the home router.', 'Wi-Fi', 'It reaches the internet through the router and has the bandwidth for video.'],
    ['Pia browses the web on her phone while on a motorway journey.', '4G', 'It is a mobile network that uses a SIM, so it works while travelling.'],
    ['An old TV remote only works when pointed straight at the television.', 'Infra-red', 'It needs a clear line of sight between the two devices.']];

  B['ICT-NET-01'] = { title: 'Wireless connection types and how devices communicate', items: [
    mc('classify', 'Which of these is a type of wireless connection?',
      'Infra-red',
      ['An Ethernet cable', 'A USB cable', 'An HDMI cable'],
      'Infra-red sends data through the air, so it is wireless. Ethernet, USB and HDMI all use cables.'),
    ms('classify', 'Select <b>all</b> of the wireless technologies.',
      ['Wi-Fi', 'NFC', 'Infra-red'],
      ['USB', 'Ethernet', 'WPA2'],
      'Wi-Fi, NFC and infra-red are wireless. USB and Ethernet use cables, and WPA2 is a security protocol, not a connection type.'),
    mc('wifi-vs-bluetooth', 'Which statement correctly compares Wi-Fi with Bluetooth?',
      'Wi-Fi has a longer range and a higher bandwidth than Bluetooth',
      ['Wi-Fi has a shorter range and a lower bandwidth than Bluetooth', 'Wi-Fi needs a clear line of sight but Bluetooth does not', 'Wi-Fi needs a SIM card but Bluetooth does not'],
      'Both use radio waves, but Wi-Fi reaches farther and carries more data per second. Neither needs a SIM or line of sight.'),
    mc('choose', 'Ibrahim wants wireless earbuds for his phone. Which technology is the best choice, and why?',
      'Bluetooth, because it is short range and low power, which suits small personal devices',
      ['Wi-Fi, because earbuds need to be connected to the internet to play music', 'Infra-red, because it works well when the earbuds are in a pocket', 'NFC, because it is able to send large films over a long distance'],
      'Bluetooth is designed for short-range, low-power links such as earbuds. Infra-red needs line of sight and NFC only works over a few centimetres.'),
    mc('choose', 'Joel wants to stream a film on his laptop from the internet at home. Which is the better choice, and why?',
      'Wi-Fi, because it connects to the internet through a router and has enough bandwidth',
      ['Bluetooth, because it connects to the internet by itself and uses little power', 'Infra-red, because it has a long range and passes through walls', 'NFC, because it can transfer data over several metres'],
      'Wi-Fi connects to the internet through a router and carries large amounts of data. Bluetooth cannot reach the internet on its own and has limited bandwidth.'),
    mc('bluetooth-limits', 'Why can a phone not use Bluetooth alone to reach files stored in the cloud?',
      'Bluetooth has no internet connection, and is short range with low bandwidth',
      ['Bluetooth is a wired connection, so it needs a cable to be plugged in', 'Cloud storage only accepts data that has been sent by infra-red signals', 'Bluetooth can only send text, never files'],
      'Cloud storage is reached over the internet. Bluetooth is a short-range, low-bandwidth link to nearby devices and does not use internet protocols on its own.'),
    mc('infrared', 'A TV remote that uses infra-red stops working when a cushion is placed in front of the TV. Why?',
      'Infra-red needs a clear line of sight between the two devices',
      ['Infra-red has a very long range, so the signal becomes confused', 'Infra-red needs a SIM card, and the cushion is blocking it', 'Infra-red can only be used when Wi-Fi is switched on'],
      'Infra-red needs a direct, unblocked path between the devices, so an object in the way stops the signal.'),
    mc('nfc', 'Hana taps her phone on a reader at a till to pay. Which technology is used?',
      'NFC',
      ['5G', 'GPS', 'Ethernet'],
      'NFC works over a few centimetres and is used for contactless payment. 5G is a mobile network, GPS receives satellite signals and Ethernet uses a cable.'),
    mc('nfc', 'What is the typical range of NFC?',
      'A few centimetres',
      ['About 100 metres', 'Several kilometres', 'Anywhere in the world'],
      'NFC is a very short-range technology, which is why a phone must be held close to the reader.'),
    mc('cellular', 'Which two technologies both connect a phone to the mobile network using a SIM?',
      '4G and 5G',
      ['Bluetooth and NFC', 'Wi-Fi and infra-red', 'GPS and Ethernet'],
      '4G and 5G are cellular networks and need a SIM to identify the subscriber. The other pairs do not use a SIM.'),
    mc('gps', 'Which statement about GPS is correct?',
      'A GPS receiver gets signals from satellites',
      ['GPS is a mobile network that needs a SIM to connect', 'GPS is a short-range link that works over a few centimetres', 'GPS is a wired connection that uses a cable'],
      'GPS works by receiving signals from satellites. It is not a cellular network and it is not a short-range or wired connection.'),
    mc('methods', 'A TV programme is sent from a transmitter and picked up by an aerial. Which method of communication is this?',
      'Broadcast',
      ['Wired (cable)', 'Bluetooth', 'Infra-red'],
      'TV and radio signals sent out from a transmitter for many receivers to pick up are broadcast.'),
    mc('methods', 'A ship far out at sea has no phone masts nearby. Which method can it use to communicate?',
      'Satellite',
      ['Bluetooth', 'NFC', 'An Ethernet cable'],
      'Satellite links work where there are no masts or cables. Bluetooth and NFC are short range, and Ethernet needs a cable.'),
    gn('not-wireless', function () {
      var right = pick(WIRED), wrong = sample(WIRELESS, 3);
      return qm('Which of these is <b>not</b> a wireless connection?', cap(right), wrong.map(cap),
        cap(right) + ' uses a cable, so it is wired. ' + wrong.map(cap).slice(0, 2).join(', ') + ' and ' + wrong.map(cap)[2] + ' are wireless.');
    }),
    gn('best-technology', function () {
      var r = pick(TECH_SCEN), all = ['Bluetooth', 'NFC', 'Wi-Fi', '4G', 'Infra-red'];
      return qm('Which wireless technology fits best? <b>' + r[0] + '</b>', r[1], sample(all.filter(function (x) { return x !== r[1]; }), 3),
        r[1] + ' fits this situation. ' + r[2] + ' The other options do not match what is described.');
    }),
    mc('not-connection', 'Which of these is <b>not</b> a way of connecting devices?',
      'WPA2',
      ['Bluetooth', 'Wi-Fi', 'NFC'],
      'WPA2 is a security protocol that protects a Wi-Fi network. It does not connect devices on its own.'),
    mc('broadcast-diagram', 'Which sequence correctly shows how a television receives a broadcast?',
      'A transmitter sends a radio signal that is received by an aerial connected to the television',
      ['A router sends the signal by Wi-Fi to a SIM card inside the television', 'A phone mast passes the signal by Bluetooth to the television', 'A cable carries the signal from a USB stick to the transmitter'],
      'A broadcast uses a transmitter to send a signal and an aerial to receive it. The other sequences use the wrong devices or connections.'),
    mc('no-repeat', 'A question asks: ‘Name one wireless technology other than Bluetooth.’ Which answer would score the mark?',
      'Wi-Fi',
      ['Bluetooth', 'USB', 'WPA'],
      'The answer must be wireless and not the one already given. USB is wired and WPA is security, not a connection.'),
    mc('wifi-vs-bluetooth', 'Two friends want to send a large video file between laptops in the same room. Why is Wi-Fi better than Bluetooth for this?',
      'Wi-Fi has a higher bandwidth, so large files transfer more quickly',
      ['Wi-Fi uses less power, so the file takes up less space', 'Bluetooth needs a cable, which slows the transfer', 'Wi-Fi needs line of sight, which makes the signal stronger'],
      'Wi-Fi can move more data each second than Bluetooth. Bluetooth is wireless and does not need a cable, and neither needs line of sight.'),
    gn('transfer-time', function () {
      var k = rint(3, 9), size = 20 * k, bt = size / 0.5, wf = size / 20;
      return { kind: 'num', q: 'For this question, assume Bluetooth transfers 0.5 MB each second and Wi-Fi transfers 20 MB each second. A file is ' + size + ' MB. How many seconds longer does the transfer take by Bluetooth than by Wi-Fi?',
        answer: bt - wf, unit: 'seconds', display: String(bt - wf),
        why: 'Bluetooth time = ' + size + ' / 0.5 = ' + bt + ' s. Wi-Fi time = ' + size + ' / 20 = ' + wf + ' s. The difference is ' + bt + ' - ' + wf + ' = ' + (bt - wf) + ' s, which shows Wi-Fi’s higher bandwidth.' };
    }),
    ms('bluetooth', 'Select <b>all</b> of the true statements about Bluetooth.',
      ['It has a short range', 'It uses low power', 'It suits devices such as keyboards and watches'],
      ['It has a higher bandwidth than Wi-Fi', 'It connects a device to the internet on its own'],
      'Bluetooth is short range and low power, so it suits small personal devices. It has less bandwidth than Wi-Fi and cannot reach the internet on its own.'),
    mc('infrared', 'Which wireless technology needs a clear line of sight between the devices?',
      'Infra-red',
      ['Wi-Fi', 'Bluetooth', '4G'],
      'Infra-red is blocked by objects in the way. Wi-Fi, Bluetooth and 4G use radio waves, which can pass around and through many obstacles.'),
    mc('cellular', 'Why does a phone need a SIM to use 5G but not to use Bluetooth?',
      '5G is a provider’s network that needs the subscriber identified; Bluetooth does not',
      ['5G uses a cable that plugs into the SIM, but Bluetooth is wireless', 'Bluetooth needs a SIM only when more than two devices are joined together at the same time', 'A SIM adds power so that 5G signals can travel further'],
      'Cellular networks such as 5G belong to a provider and use the SIM to identify the customer. Bluetooth connects devices directly and needs no subscriber.'),
    mc('choose', 'A driver’s phone stays in a bag while it plays music through the car stereo. Why is Bluetooth better than infra-red for this?',
      'Bluetooth does not need a clear line of sight between the phone and the stereo',
      ['Bluetooth can reach the internet for the music without a router', 'Bluetooth works over many kilometres, so the car can go anywhere', 'Bluetooth must have a SIM card fitted to the car stereo'],
      'Infra-red needs a direct path, which a bag would block. Bluetooth uses radio waves, so the phone can stay out of sight.')
  ]};

  // =====================================================================
  // ICT-NET-02  LAN, WAN and PAN
  // =====================================================================
  var NET_SCEN = [
    ['A computer room of 20 PCs wired together inside one school building.', 'LAN'],
    ['A phone linked to wireless earbuds and a smartwatch worn by one person.', 'PAN'],
    ['A bank joins branches in different countries using lines rented from telecoms companies.', 'WAN'],
    ['A home router joins two laptops, a printer and a smart TV in one house.', 'LAN'],
    ['A phone sends photos to a laptop over Bluetooth while they sit one metre apart.', 'PAN'],
    ['A charity links its offices in three cities so that staff share one database.', 'WAN']];

  B['ICT-NET-02'] = { title: 'LAN, WAN and PAN', items: [
    mc('define-network', 'Which statement defines a network?',
      'Connected computers or devices that can share data and resources',
      ['A single computer with a very large amount of storage', 'A set of programs that look after the memory of a computer system', 'Any device that can connect to a television'],
      'A network joins devices so that they can share data and resources such as printers and files.'),
    gn('classify', function () {
      var r = pick(NET_SCEN);
      return qm('Which type of network is described? <b>' + r[0] + '</b>', r[1], ['LAN', 'WAN', 'PAN', 'Client-server'].filter(function (x) { return x !== r[1]; }).slice(0, 3),
        'This is a ' + r[1] + ': ' + (r[1] === 'LAN' ? 'a small area such as one building or site, run by one owner.' : r[1] === 'WAN' ? 'it covers a large area and joins sites together, often using lines owned by others.' : 'a few personal devices over a very short range.') + ' Client-server describes how a network is organised, not its size.');
    }, 'net02-classify'),
    mc('differences', 'Which answer correctly contrasts a LAN with a WAN?',
      'A LAN covers a small area and has one owner, but a WAN covers a large area',
      ['A LAN covers a large area and is owned by many companies, but a WAN covers one building only', 'A LAN is always wireless and cheap, but a WAN always uses cables and is slower', 'A LAN has only two devices in a room, but a WAN has exactly ten devices in a city'],
      'The usual differences are the size of the area covered and who owns the infrastructure. The other statements reverse them or invent rules.'),
    mc('wan-example', 'Which of these is the best-known example of a WAN?',
      'The internet',
      ['A home Wi-Fi network', 'A Bluetooth link between a phone and headphones', 'The computers in one school room'],
      'The internet joins networks across the whole world, so it is a WAN. The other options are PAN or LAN examples.'),
    ms('pan-devices', 'Select <b>all</b> of the devices that could be on one person’s PAN.',
      ['A smartphone', 'A smartwatch', 'Wireless earbuds'],
      ['A web server in another country', 'A company mainframe'],
      'A PAN joins a few personal devices over a very short range. A web server and a mainframe are not personal devices and are far away.'),
    mc('pan-tech', 'Which technologies would normally be used to make a PAN?',
      'Bluetooth or NFC',
      ['Rented telephone lines', 'Undersea fibre-optic cables', 'Satellite links'],
      'A PAN uses short-range wireless such as Bluetooth or NFC. The other options are used for wide areas.'),
    mc('why-wan', 'Anita needs files from her company’s server in another country. Why does she need a WAN?',
      'The server is outside her LAN, so a link over a wide area is needed',
      ['A WAN is always faster than a LAN, so it suits large files', 'A WAN is always wireless, which her laptop needs to reach the server', 'A LAN cannot share files of any kind between computers'],
      'To reach a computer outside the site you need a network that covers a wide area. WANs are not always fast or wireless, and a LAN can share files within one site.'),
    mc('misconception', 'A student writes: ‘A WAN has to be wireless.’ Which reply is correct?',
      'This is wrong: a WAN is defined by its large area, and it can use cables',
      ['This is right, because cables are never able to join up two distant cities', 'This is right, because all wired networks are LANs', 'This is wrong, because a WAN never uses any wireless links'],
      'A WAN is about size and reach, not the type of connection. WANs often use cables and may also use wireless or satellite links.'),
    mc('ownership', 'Who normally owns and runs the cables and equipment of a LAN?',
      'The organisation that uses it',
      ['Telecoms companies, who rent them out', 'The government of the country', 'The owner of the internet'],
      'A LAN covers one site and the owner runs it. WANs often use lines owned by other companies.'),
    mc('company-sites', 'A company has one office in each of two countries. Which statement is correct?',
      'Each office’s own network is a LAN, and the link joining the two offices is a WAN',
      ['Each office’s own network is a WAN, and the link joining the two offices is a LAN', 'Each office’s own network is a PAN, and the link joining the two offices is a LAN', 'The offices and the link between them together make one big LAN, because one company owns them'],
      'A network on one site is a LAN. Joining sites in different countries covers a very wide area, so that link is a WAN, whatever the company owns.'),
    mc('not-network', 'Which of these is <b>not</b> a network?',
      'One laptop that is not connected to anything',
      ['Two phones sharing a file by Bluetooth', 'A school computer room joined by cables', 'The internet, which joins many networks worldwide'],
      'A network needs two or more connected devices. A laptop on its own is not connected to anything.'),
    gn('count', function () {
      var pool = NET_SCEN.slice(), target = pick(['LAN', 'WAN', 'PAN']), list = sample(pool, 5);
      var n = list.filter(function (x) { return x[1] === target; }).length;
      if (n === 0) { list[0] = pool.filter(function (x) { return x[1] === target; })[0]; list = shuf(list); n = list.filter(function (x) { return x[1] === target; }).length; }
      var names = { LAN: 'local area networks (LANs)', WAN: 'wide area networks (WANs)', PAN: 'personal area networks (PANs)' };
      return { kind: 'num', q: 'Five networks are described:<br>' + list.map(function (x) { return '&bull; ' + x[0]; }).join('<br>') + '<br>How many of these are ' + names[target] + '?',
        answer: n, unit: '', display: String(n),
        why: 'The ' + target + ' descriptions are the ones that match: ' + list.filter(function (x) { return x[1] === target; }).map(function (x) { return x[0].replace(/\.$/, ''); }).join('; ') + '. That gives ' + n + '.' };
    }, 'net02-count'),
    mc('size-order', 'Which list puts the networks in order from the smallest area to the largest area?',
      'PAN, LAN, WAN',
      ['WAN, LAN, PAN', 'LAN, PAN, WAN', 'PAN, WAN, LAN'],
      'A PAN covers the space around one person, a LAN a building or site, and a WAN a large area such as a country or the world.'),
    mc('pan-use', 'Which is a valid use of a PAN?',
      'Sending photos from a phone to a laptop over Bluetooth',
      ['Sharing files between offices in two countries', 'Giving every home in a town access to the web', 'Linking two buildings that are at opposite ends of a large city'],
      'A PAN links a few personal devices close together. The other options need networks covering larger areas.'),
    mc('internet', 'Which statement about the internet is correct?',
      'It is a WAN because it joins many networks over a very large area',
      ['It is a LAN owned by one company and kept inside a single office building', 'It is a PAN because it uses a Bluetooth connection', 'It is not a network because no single company runs it'],
      'The internet joins networks across the world, which makes it a WAN, even though no single company owns it.'),
    ms('lan-features', 'Select <b>all</b> of the features of a LAN.',
      ['It covers a small area such as one building', 'Its owner runs the cables and equipment', 'It can be made with cables or with Wi-Fi'],
      ['It joins networks in different countries', 'It usually relies on lines owned by telecoms companies'],
      'A LAN covers one site that its owner runs, and it can use cables or Wi-Fi. Joining distant networks and using other companies’ lines describe a WAN.'),
    ms('wan-features', 'Select <b>all</b> of the features of a WAN.',
      ['It covers a large area', 'It joins LANs together', 'It often uses infrastructure owned by other companies'],
      ['It covers only a single room', 'It is always owned by one small company'],
      'WANs cover large areas, join LANs and often use third-party lines. A single room is a very small area.'),
    mc('scenario-wan', 'A club has three offices in different towns and wants them to share one customer database. Which type of network connects the offices?',
      'WAN',
      ['PAN', 'LAN of one office only', 'A Bluetooth link'],
      'The offices are far apart, so a network that covers a wide area is needed. A PAN or a single LAN could not reach other towns.'),
    mc('not-by-size', 'Which of these is <b>not</b> a type of network defined by its size?',
      'Peer-to-peer',
      ['LAN', 'WAN', 'PAN'],
      'LAN, WAN and PAN describe the area covered. Peer-to-peer describes how a network is organised.'),
    mc('home', 'At Sam’s house a router joins a desktop, a smart TV and two phones. Which statement is correct?',
      'The devices at home form a LAN, and the internet they reach is a WAN',
      ['The devices at home form a WAN, and the internet is a PAN', 'The devices at home form a PAN, and the internet is a LAN', 'The devices at home form a WAN, because the router is a wireless device'],
      'The devices at one site make a LAN. The internet joins networks worldwide, so it is a WAN.'),
    mc('why-lan', 'A school shares one printer between the computers in one building. Why does it use a LAN rather than a WAN?',
      'All the devices are on one site, so the school runs its own cables',
      ['A WAN cannot print documents, because it only carries messages', 'A LAN is the only kind of network that is able to be wireless', 'Printers will only work when they are on a PAN'],
      'A LAN suits a single site, and the owner can run it. WANs are for wide areas and printing is not restricted to LANs.'),
    mc('pan-define', 'Which statement describes a personal area network (PAN)?',
      'A few personal devices joined over a very short range',
      ['Many offices joined over a large area using rented lines', 'All the computers in a school joined by a router', 'A network that the whole world can use'],
      'A PAN is the smallest kind of network, around one person. The other options describe a WAN, a LAN and the internet.')
  ]};
  // Items that share a scenario or idea get the same family tag, so one check never shows two of them.
  function tag(id, fam, subs) {
    B[id].items.forEach(function (it) {
      if (it.family === fam) return;
      var q = typeof it.gen === 'function' ? '' : it.q;
      if (subs.some(function (x) { return q.indexOf(x) >= 0; })) it.family = fam;
    });
  }
  function tagGen(id, fam, idxs) { idxs.forEach(function (i) { B[id].items[i].family = fam; }); }
  tag('ICT-DEV-14', 'dev14-dalia', ['Dalia']);
  tag('ICT-NET-01', 'net01-scen', ['Ibrahim wants', 'Joel wants', 'Hana taps']);
  tagGen('ICT-NET-01', 'net01-scen', [14]);
  tag('ICT-DEV-15', 'dev15-scen', ['dance school', 'Rosa wants', 'team of six builders', 'Which type of software would run a greenhouse']);
  tagGen('ICT-DEV-15', 'dev15-scen', [0]);
  tag('ICT-NET-02', 'net02-classify', ['A club has three offices', 'At Sam', 'Which is a valid use of a PAN']);
  B['ICT-NET-02'].items.forEach(function (it) { if (it.family === 'net02-count') it.family = 'net02-classify'; });
  B['ICT-DEV-17'].items.forEach(function (it) { if (typeof it.gen === 'function' && (it.skill === 'match-job' || it.skill === 'job-name')) it.family = 'dev17-job'; });
})();
