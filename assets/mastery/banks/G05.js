/* Group G05 mastery bank: Searching for and judging information; Paper 2 databases; Paper 2 spreadsheets. Original questions, not copied from past papers. */
(function () {
  'use strict';
  var B = window.MASTERY_BANKS = window.MASTERY_BANKS || {};
  var R = window.Mastery;   // R.roundDp(x, dp), R.roundSf(x, n)

  function rint(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuf(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function sample(a, n) { return shuf(a).slice(0, n); }
  function retry() { var e = new Error('retry'); e.retry = true; throw e; }
  function need(c) { if (!c) retry(); }
  function dupCheck(o) { var seen = {}; o.forEach(function (x) { var k = String(x).toLowerCase(); if (seen[k]) retry(); seen[k] = 1; }); }
  // single-answer item: the correct option is written first (the engine shuffles the options)
  function mc(skill, q, right, wrongs, why) { var o = [right].concat(wrongs); dupCheck(o); return { skill: skill, kind: 'mcq', q: q, options: o, answer: 0, why: why }; }
  function ms(skill, q, rights, wrongs, why) { var o = rights.concat(wrongs); dupCheck(o); return { skill: skill, kind: 'multi', q: q, options: o, answers: rights.map(function (_, i) { return i; }), why: why }; }
  function nm(skill, q, answer, unit, why, o) { var r = { skill: skill, kind: 'num', q: q, answer: answer, unit: unit, why: why }; o = o || {}; if (o.tol != null) r.tol = o.tol; if (o.display) r.display = o.display; return r; }
  function G(skill, fn, family) {
    var it = { skill: skill, gen: function () { for (var i = 0; i < 200; i++) { try { return fn(); } catch (e) { if (e && e.retry) continue; throw e; } } throw new Error('too many retries'); } };
    if (family) it.family = family;
    return it;
  }
  function F(item, family) { item.family = family; return item; }
  function tbl(h, rows) { return '<table class="mc-table"><tr>' + h.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>'; }
  function grp(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function money(x, dp, sym) { var s = R.roundDp(x, dp).toFixed(dp).split('.'); return (sym || '') + grp(s[0]) + (s[1] ? '.' + s[1] : ''); }
  function pl(n, w) { return n + ' ' + w + (n === 1 ? '' : 's'); }
  function two(n) { return (n < 10 ? '0' : '') + n; }
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function ids(rows) { return rows.length ? rows.map(function (r) { return r.id; }).join(', ') : 'none'; }
  function sameSet(a, b) { return ids(a) === ids(b); }

  // ===================== ICT-ONL-18 =====================
  var onl18 = [
    mc('how-it-works', 'A search engine uses programs called web crawlers (spiders). What does a web crawler do?',
      'It visits pages and follows links to gather information about them',
      ['It ranks the pages for each user after they have typed their keywords into the box', 'It saves each user\'s bookmarks so that pages load more quickly', 'It checks that every web page shows a correct copyright notice'],
      'A crawler (spider) travels from page to page by following links and collects information about each page. Ranking is done later, when a user searches.'),
    mc('how-it-works', 'What is stored in the index of a search engine?',
      'The URL of each page together with keywords from the page',
      ['A list of the passwords chosen by website owners', 'The bookmarks and browsing history of every person who has used the search engine', 'Complete copies of all the emails sent by web users'],
      'The index is a database. For each page the crawler finds, it stores details such as the URL and keywords, so that pages can be matched quickly to a search.'),
    mc('how-it-works', 'Which list shows the stages of a search engine in the correct order?',
      'Crawl pages, store details in the index, match keywords, rank matches',
      ['Rank matches, crawl pages, match keywords, store details in the index', 'Match keywords, crawl pages, rank matches, store details in the index', 'Store details in the index, rank matches, crawl pages, match keywords'],
      'The crawler must first find pages and the details must be stored in the index. Only then can the keywords typed by a user be matched against the index and the matching pages ranked.'),
    mc('how-it-works', 'A user types some keywords and presses Enter. What does the search engine do next?',
      'It matches the keywords against its index and ranks the matching pages',
      ['It sends crawlers out to build a new copy of the whole web at that moment in time', 'It copies every matching page onto the user\'s own computer', 'It asks the user\'s ISP to delete the pages that do not match'],
      'The pages have already been crawled and indexed. When the user searches, the keywords are matched against the index and the matches are put in a ranked order.'),
    mc('ranking-factors', 'Which one of these can improve how highly a website is ranked in search results?',
      'Links to the site from other popular websites',
      ['A copyright notice at the bottom of every page', 'The site owner bookmarking the page in a browser', 'Page titles that are written in alphabetical order'],
      'Links from other popular sites and relevant keywords affect ranking. Copyright notices, bookmarks and alphabetical titles do not.'),
    mc('site-owner', 'Dalia\'s online bakery appears on page 8 of the results for "wedding cakes". Which action is most likely to raise its rank?',
      'Use relevant keywords in the page and get links from well-known sites',
      ['Add the words "all rights reserved" to every page', 'Remove the contact page so that the website has fewer links pointing away from it', 'Ask visitors to bookmark the home page in their browser'],
      'A site owner raises rank by using relevant keywords that match what people search for and by getting links from other popular sites. The other actions do not affect ranking.'),
    mc('ranking-factors', 'Two people search for "pharmacy open now" at the same time, one in Karachi and one in Leeds. They see different results. Which feature of ranking explains this?',
      'Ranking can depend on the user\'s location',
      ['Search engines show pages in alphabetical order of site name', 'Crawlers delete pages that are far from the user', 'The search engine ignores the keywords when a place is involved'],
      'Ranking can depend on keywords, links from popular sites and on the user\'s location, language and device, so people in different places can see different results.'),
    G('search-techniques', function () {
      var p = pick(['solar panel installation', 'bridge design competition', 'lake district walking routes', 'second hand bicycle prices', 'school science fair ideas']);
      return mc('search-techniques', 'Seb types <code>"' + p + '"</code> into a search engine, with quotation marks. What will the results contain?',
        'Pages that contain those words together in that exact order',
        ['Pages that contain any one of the words but not necessarily all', 'Only pages that do not contain that phrase', 'Only image files that are labelled with those words'],
        'Quotation marks tell the search engine to look for the exact phrase, with all the words in that order, which narrows the results.');
    }),
    G('search-techniques', function () {
      var pr = pick([['jaguar', 'car'], ['python', 'snake'], ['mercury', 'planet'], ['java', 'coffee'], ['apple', 'phone']]);
      return mc('search-techniques', 'A student searches for <code>' + pr[0] + ' -' + pr[1] + '</code>. What effect does the minus sign have?',
        'Pages that contain "' + pr[1] + '" are left out of the results',
        ['Pages must contain "' + pr[1] + '" to be included', 'The word "' + pr[1] + '" is replaced by a wildcard', 'Pages that contain "' + pr[1] + '" are shown last'],
        'A minus sign (or NOT) excludes the word that follows it, so pages containing "' + pr[1] + '" are removed from the results.');
    }),
    G('search-techniques', function () {
      var pr = pick([['tents', 'sleeping bags'], ['violin', 'lessons'], ['cinema', 'Karachi'], ['football', 'boots']]);
      return mc('search-techniques', 'Which search makes sure that both "' + pr[0] + '" and "' + pr[1] + '" appear on every page returned?',
        pr[0] + ' AND ' + pr[1],
        [pr[0] + ' OR ' + pr[1], pr[0] + ' NOT ' + pr[1], pr[0] + ' -' + pr[1]],
        'AND (or a plus sign) means both words must be present. OR allows either word, and NOT or a minus sign leaves a word out.');
    }),
    G('search-techniques', function () {
      var pr = pick([['trains', 'coaches'], ['kayaks', 'canoes'], ['laptops', 'notebooks'], ['hostels', 'guest houses']]);
      return mc('search-techniques', 'Lena wants pages about either ' + pr[0] + ' or ' + pr[1] + '. Which search should she use?',
        pr[0] + ' OR ' + pr[1],
        [pr[0] + ' AND ' + pr[1], pr[0] + ' NOT ' + pr[1], '"' + pr[0] + ' ' + pr[1] + '"'],
        'OR returns pages that contain either word, so it widens the search. AND needs both words, NOT leaves one out and quotation marks look for the exact phrase.');
    }),
    mc('search-techniques', 'A search is typed as <code>laptop NOT refurbished</code>. What does it return?',
      'Pages about laptops that do not contain the word "refurbished"',
      ['Only pages that contain both "laptop" and "refurbished"', 'Pages that contain either "laptop" or "refurbished"', 'Pages that contain "laptop" and the exact phrase "not refurbished"'],
      'NOT works like a minus sign. It excludes pages that contain the word that follows it.'),
    mc('search-techniques', 'Mina remembers a saying, "a stitch in * saves nine", but has forgotten one word. What does the asterisk do in <code>"a stitch in * saves nine"</code>?',
      'It stands in for the missing word',
      ['It excludes pages that contain the word "saves"', 'It makes the search engine ignore the quotation marks', 'It puts the newest pages at the top of the results'],
      'An asterisk can act as a wildcard, standing in for a word the user does not know, while the rest of the phrase is matched.'),
    mc('filters', 'Hiro is researching current mobile data prices but keeps finding pages from several years ago. Which search feature would help most?',
      'Filter the results by date to show only recent pages',
      ['Add the word "stuff" to the keywords', 'Use a wildcard to replace every keyword so that the search is much wider', 'Filter the results so that only images are shown'],
      'Filtering by date narrows the results to pages from a chosen period, so out-of-date prices are not shown.'),
    mc('filters', 'Bashir needs a photo for a school poster and must be allowed to reuse it. Which filter should he apply?',
      'Usage rights', ['Image colour', 'Image size', 'Date'],
      'The usage rights filter shows only images that the owner allows to be reused, so he complies with copyright.'),
    mc('filters', 'Gwen wants only PDF documents rather than web pages or pictures. Which filter should she use?',
      'File type', ['Usage rights', 'Place', 'Colour'],
      'Advanced search and filters can limit results by file type, so only PDF files are returned.'),
    mc('filters', 'Why does using advanced search or a filter improve a search?',
      'It narrows the results so that more relevant pages are returned',
      ['It gives the search engine more pages to crawl and a bigger index to search', 'It makes the index of the search engine larger', 'It removes the need to type any keywords'],
      'Filters and advanced search refine the results by date, type, usage rights, size or place, so the user sees more relevant pages.'),
    ms('search-techniques', 'Which of these would help to narrow down the results of a search?',
      ['Adding a second relevant keyword', 'Putting an exact phrase in quotation marks', 'Using a minus sign to leave out a word'],
      ['Typing one very general word on its own', 'Adding a bookmark to the results page'],
      'Specific keywords, quotation marks and a minus sign all narrow a search. A single general word gives broad results and a bookmark does not change a search.'),
    ms('ranking-factors', 'Which of these can affect how a page is ranked in search results?',
      ['The keywords matched on the page', 'Links from other popular sites', 'The location and language of the user'],
      ['A copyright notice on the page', 'Whether the owner has bookmarked the page'],
      'Ranking can depend on keywords, on links from popular sites and on the user\'s location, language and device. Copyright and bookmarks do not affect ranking.'),
    mc('search-techniques', 'Why must a user think carefully about the keywords they type into a search engine?',
      'Specific keywords return more relevant results than vague ones',
      ['More keywords always make the search run faster', 'Crawlers only visit pages after a user has typed a keyword into the search box', 'Keywords decide how the results page is coloured'],
      'The keywords are compared with the index. Specific, relevant keywords give results that match what the user wants, while vague ones give less relevant results.'),
    mc('search-techniques', 'Tomas wants nutrition facts for the fruit apple but his results are full of phones. Which search is most effective?',
      'apple nutrition facts -iphone', ['apple', 'apple nutrition OR iphone phone', 'apple stuff'],
      'Relevant keywords make the search specific and the minus sign leaves out the unwanted word. The other searches are vague or add the unwanted results back.'),
    mc('search-techniques', 'Renata wants pages that contain the exact film title The Long Harbour. Which search should she type?',
      '"The Long Harbour"', ['The OR Long OR Harbour', 'The Long -Harbour', 'The Long Harbour NOT'],
      'Quotation marks make the search engine look for the words together in that exact order. OR widens the search and a minus sign removes a word.'),
    mc('user-vs-owner', 'Which action is carried out by a person searching, not by a website owner?',
      'Putting quotation marks around an exact phrase',
      ['Asking well-known sites to link to the website', 'Adding relevant keywords to the content of a page', 'Publishing new pages so that a crawler can find them'],
      'Quotation marks improve a search, so a user types them. Links, keywords in the content and new pages are ways an owner raises the rank of a site.'),
    mc('how-it-works', 'Why might two search engines show different results for the same keywords?',
      'They use different methods to rank the pages in their indexes',
      ['The internet changes each time a new browser window is opened by any user', 'Only one of them uses keywords', 'One of them has no index at all'],
      'Each search engine has its own index and its own ranking process (algorithm), so the order of the matching pages can differ.'),
    mc('user-vs-owner', 'Pritha writes "vague keywords give more accurate results" in her notes. Which correction is right?',
      'Specific keywords give more relevant results',
      ['Vague keywords give more reliable results', 'Specific keywords give a larger index of pages to search', 'Vague keywords give faster crawling'],
      'Choosing specific keywords gives more relevant results. Accurate and reliable describe whether information is correct and trustworthy, which is a different idea.')
  ];
  B['ICT-ONL-18'] = { title: 'Search engines: ranking and searching effectively', items: onl18 };

  // ===================== ICT-ONL-19 =====================
  var onl19 = [
    mc('definitions', 'What does it mean to say that information is accurate?',
      'It is correct and free from mistakes',
      ['It was published recently', 'It relates to the topic that was searched for', 'It was written by a well-known expert'],
      'Accuracy means the information is correct. Being recent is age, matching the topic is relevance and an expert author helps reliability.'),
    mc('definitions', 'What does relevance mean when judging information?',
      'It relates to the topic or question being searched for',
      ['It is correct and free from errors', 'It gives only one view of the subject', 'It has been updated at some point in the last twelve months or so'],
      'Relevant information matches what the user needs. Correctness is accuracy, one view is bias and recent updates concern age.'),
    mc('definitions', 'Which statement best describes reliable information?',
      'It comes from a source that can be trusted, such as a known expert or publisher',
      ['It uses many bright colours, images and animations to hold the attention of the reader', 'It is shown on the first page of the search results', 'It has been copied onto many different websites'],
      'Reliability is about trust in the source, for example an expert author or a known publisher. A high rank or many copies does not make information reliable.'),
    mc('definitions', 'What is bias in information?',
      'It gives only one view, often written to persuade the reader',
      ['It is out of date and no longer correct', 'It does not relate to the topic searched for', 'It was written by an author whose name cannot be found on the page'],
      'Bias means the information favours one view or is written to persuade, rather than giving a balanced picture.'),
    mc('negative-effects', 'Which is a negative effect of the age of information?',
      'It may be out of date and no longer correct',
      ['It may be biased towards one company', 'It may have been written by an unknown author', 'It may be about a different topic from the search'],
      'Old information can be out of date. Bias, an unknown author and an off-topic result are problems of other properties.'),
    mc('identify-property', 'The website of Brightway Phones says its own handset is "the only phone worth buying" and lists no drawbacks. Which property of the information is the main concern?',
      'Bias', ['Age', 'Relevance', 'Cost'],
      'The page gives only one view and is written to persuade readers to buy, so it is biased. Nothing in the extract suggests it is old or off-topic.'),
    mc('identify-property', 'Mehdi finds a page comparing broadband providers. It was last updated in 2011. Which property of the information is the main concern?',
      'Age', ['Bias', 'Relevance', 'Cost'],
      'Broadband deals and speeds change quickly, so information from 2011 is out of date. Age is the property that affects its fitness for purpose.'),
    mc('identify-property', 'Anya searches for "visa rules for Kenyan visitors to Japan". The top result is a page about Japanese street food. Which property makes this result unfit for purpose?',
      'Relevance', ['Accuracy', 'Bias', 'Age'],
      'The page may be correct and well written, but it does not relate to visa rules, so it is not relevant to what Anya needs.'),
    F(mc('identify-property', 'A guide to the history of a bridge is on an anonymous blog with no author and no sources. A second guide is on a museum website, names its author and lists its sources. Which statement is correct?',
      'The museum page is more reliable because its author and sources can be checked',
      ['The blog is more reliable because personal blogs are usually updated more often', 'The museum page is more reliable because it is longer', 'Both are equally reliable because both are on the internet'],
      'A named author and listed sources let a reader check the information, which makes a source more reliable. Length and update frequency do not prove reliability.'), 'bridge'),
    mc('identify-property', 'A student\'s page says a mountain is 2,100 m high. An official survey gives 5,199 m. Which property of the student\'s page is poor?',
      'Accuracy', ['Age', 'Relevance', 'Bias'],
      'The figure is wrong, so the information is inaccurate. We cannot tell from the extract that it is old, off-topic or written to persuade.'),
    mc('properties-list', 'Which one of these is a property used to judge the fitness for purpose of information?',
      'Reliability', ['Encryption', 'Download speed', 'File size'],
      'Accuracy, age, relevance, reliability and bias are the properties. Encryption, download speed and file size are not properties of the quality of information.'),
    ms('properties-list', 'Which of these are properties used to judge whether information is fit for purpose?',
      ['Accuracy', 'Relevance', 'Reliability'],
      ['Plagiarism', 'Encryption'],
      'Accuracy, relevance and reliability are properties of information, together with age and bias. Plagiarism and encryption are about copyright and security.'),
    mc('checking', 'Which is the best way to check whether a claim on a website is true?',
      'Compare it with other independent sources',
      ['Search for the same claim on the same site again', 'Type the claim into a search engine and trust the first result', 'Read the comments and trust the one with most likes'],
      'Comparing with other independent sources shows whether they agree. Trusting a rank or a number of likes does not test the claim.'),
    mc('checking', 'Which action checks the age of a web page?',
      'Look for the date it was published or last updated',
      ['Count the number of images on the page', 'Check the size of the page when it is downloaded onto the computer', 'Count the number of links on the page'],
      'The publication or last-updated date shows how old the information is, so you can decide whether it is out of date.'),
    mc('checking', 'Ibrahim reads an article about earthquake science. Which check best shows whether it is reliable?',
      'Find out whether the author is an expert or the publisher is well known',
      ['Check how many times the article has been shared by readers on social media', 'Check whether the title contains his keywords', 'Check whether the page loads quickly'],
      'Reliable information comes from a trusted source, such as an expert author or a known publisher. Shares, keywords and speed do not show this.'),
    mc('user-generated', 'Why may a page that anyone can edit be less reliable than a page from a known publisher?',
      'The writers may be unknown and anyone can change the content',
      ['Pages that anyone can edit are never found by search engines', 'Pages that anyone can edit always load more slowly', 'Pages that anyone can edit are always older'],
      'User-generated content may have an unknown author and can be changed by anyone, so mistakes or opinions can be added without checking.'),
    mc('explaining', 'Why might a page written by a car manufacturer that compares its own cars with rivals be biased?',
      'It may show only its own products in a good light to persuade readers',
      ['Car manufacturers cannot know the facts about cars', 'Search engines never rank company websites on the first page of results', 'Car pages are always older than other pages'],
      'The company wants to sell its cars, so it may give one view and leave out weaknesses. That is bias.'),
    mc('checking', 'Oksana wants to decide whether a customer review of a laptop is trustworthy. Which action is best?',
      'Compare it with other reviews of the same laptop to see if they agree',
      ['Check whether the reviewer\'s name starts with a capital letter and has no spaces', 'Check how many words the review contains', 'Check the colour of the review page'],
      'Comparing with other reviews, or checking the reviewer\'s other reviews, shows whether the opinion is consistent and reliable.'),
    F(mc('search-results', 'Farah searches for "how often should a cycle helmet be replaced" and sees these results. Which result is the most fit for purpose?'
      + tbl(['Result', 'Title', 'Source', 'Published'], [
        ['1', 'Cycle helmet care and replacement', 'Road safety charity, named safety experts', '2025'],
        ['2', 'My helmet lasted 20 years - thread', 'Forum, anonymous users', '2019'],
        ['3', 'Replace your helmet every year - buy ours today!', 'HelmetPro online shop', '2025']]),
      'Result 1', ['Result 2', 'Result 3', 'All three results are equally suitable'],
      'Result 1 is relevant, recent and comes from named experts. Result 2 is only the opinion of unknown people, and result 3 is written by a shop that wants to sell helmets, so it is biased.'), 'helmet'),
    F(mc('search-results', 'Ravi compares two web pages that give a ferry timetable.'
      + tbl(['', 'Page X', 'Page Y'], [
        ['Author', 'The ferry company', 'Not stated'],
        ['Last updated', 'Last month', '2016'],
        ['Matches other timetables', 'Yes', 'No']])
      + 'Which page should Ravi use, and why?',
      'Page X, because it is recent, from a named source and matches other sources',
      ['Page Y, because it is older and so has been checked more', 'Page X, because it is from a company, so the information on it cannot be wrong', 'Page Y, because it does not name an author and so is unbiased'],
      'Page X is up to date, comes from a source that can be identified and agrees with other sources. Page Y is old, has no named author and does not match other sources.'), 'ferry'),
    mc('negative-effects', 'Which topic is most likely to be affected by the age of the information?',
      'The current prices of mobile data plans',
      ['The number of sides on a hexagon', 'The boiling point of pure water at sea level', 'The spelling of the word "necessary"'],
      'Prices change often, so old information soon becomes out of date. The other facts do not change.'),
    G('negative-effects', function () {
      var y = pick([2009, 2012, 2014, 2016, 2018, 2019]);
      var t = pick([
        { s: 'the latest smartphone models', yes: true },
        { s: 'the current exchange rate for the euro', yes: true },
        { s: 'the current world record for the 100 m sprint', yes: true },
        { s: 'how to find the area of a circle', yes: false },
        { s: 'the steps of the water cycle', yes: false },
        { s: 'the meaning of the word "democracy"', yes: false }]);
      return mc('negative-effects', 'A page published in ' + y + ' explains ' + t.s + '. Is the age of this page a serious concern?',
        t.yes ? 'Yes, because this information changes over time and may now be out of date' : 'No, because this information does not usually change over time',
        [t.yes ? 'No, because this information does not usually change over time' : 'Yes, because this information changes over time and may now be out of date',
          'Yes, because old pages are always biased', 'No, because every page on a search engine is up to date'],
        t.yes ? 'Information about ' + t.s + ' changes, so a page from ' + y + ' may be out of date.' : 'Information about ' + t.s + ' stays the same, so the age of the page does not matter much here.');
    }),
    mc('identify-property', 'A result is written by an expert, is recent and is correct, but it is about gardening when the user searched for cycling. Which property does it fail?',
      'Relevance', ['Accuracy', 'Reliability', 'Age'],
      'The information may be good, but it does not relate to the topic searched for. That makes it irrelevant and so not fit for purpose.'),
    mc('positive-effects', 'How does reliability positively affect the fitness for purpose of information?',
      'The information can be trusted because it matches other sources',
      ['The information is always short and easy to read', 'The information always appears at the top of the first page of results', 'The information is always free to copy'],
      'Reliable information comes from a trusted source and agrees with other sources, so the reader can depend on it.'),
    ms('identify-property', 'Which of these are signs that an article may be biased?',
      ['It is written mainly to persuade the reader to buy something', 'It shows only one side of an argument', 'It is paid for by a company that it praises'],
      ['It gives the author\'s name and qualifications', 'Its statistics are linked to named sources'],
      'Writing to persuade, one-sided views and payment by the company being praised all point to bias. A named, qualified author and sourced statistics make information more trustworthy.')
  ];
  B['ICT-ONL-19'] = { title: 'Evaluating information', items: onl19 };

  // ===================== ICT-DB-01 =====================
  var db01 = [
    mc('structure', 'In a database table, what is a record?',
      'All of the data about one item or person, held in one row',
      ['One piece of data about every item in the table, held in one column', 'A set of linked tables that make up the whole database', 'A field that is different for every row of the table'],
      'A record is one row and holds all the data about one item or person. A column is a field, which holds one type of data.'),
    mc('structure', 'In a database table, what is a field?',
      'One piece of data about each item, held in one column',
      ['All of the data about one person or item, held together in one row', 'A rule that stops invalid data being typed', 'A link between two tables'],
      'A field is a column and holds one piece of data (such as a surname) for every record. The row that holds all the data about one item is a record.'),
    G('structure', function () {
      var t = pick([
        { f: ['Member ID', 'Surname', 'Town', 'Joined'], r: [['M101', 'Khan', 'Leeds', '2021'], ['M102', 'Ortiz', 'York', '2023'], ['M103', 'Wells', 'Hull', '2022'], ['M104', 'Baig', 'Leeds', '2024'], ['M105', 'Novak', 'Bath', '2020']] },
        { f: ['Part code', 'Description', 'Price', 'In stock', 'Supplier'], r: [['P01', 'Hinge', '2.50', '40', 'S3'], ['P02', 'Bracket', '4.10', '12', 'S1'], ['P03', 'Bolt', '0.35', '300', 'S3'], ['P04', 'Washer', '0.10', '500', 'S2']] }]);
      var n = rint(3, t.r.length);
      return nm('structure', 'This table extract shows every record in the table.' + tbl(t.f, t.r.slice(0, n)) + 'How many <b>fields</b> does the table have?',
        t.f.length, '', 'Each column heading is a field, so there are ' + t.f.length + ' fields. The ' + n + ' rows of data are records.');
    }),
    G('structure', function () {
      var f = pick([['Item ID', 'Name', 'Price'], ['Pupil ID', 'Surname', 'Form', 'Club'], ['Room', 'Type', 'Beds']]), n = rint(5, 12);
      return nm('structure', 'A database table has ' + f.length + ' fields: ' + f.join(', ') + '. There is one row of data for each of ' + n + ' items. How many <b>records</b> does the table hold?',
        n, '', 'Each row of data is one record, so there are ' + n + ' records. The ' + f.length + ' fields are the columns.');
    }),
    mc('keys', 'What is the purpose of a primary key in a table?',
      'It is different for every record, so it identifies one record only',
      ['It is copied from another table so that it can link the two tables together', 'It checks that the data typed in is sensible', 'It lists the choices the user can pick from'],
      'A primary key is a field with a different value in every record, so each record can be found uniquely. Linking to another table is the job of a foreign key.'),
    G('keys', function () {
      var t = pick([
        { tb: 'MEMBER', f: ['Member ID', 'Surname', 'Town', 'Year joined'], k: 'Member ID', why: 'Surnames, towns and years are shared by several members' },
        { tb: 'PRODUCT', f: ['Product code', 'Product name', 'Price', 'Supplier'], k: 'Product code', why: 'Names, prices and suppliers can be shared by several products' },
        { tb: 'STUDENT', f: ['Student number', 'First name', 'Year group', 'Form'], k: 'Student number', why: 'First names, year groups and forms are shared by several students' }]);
      var wr = t.f.filter(function (x) { return x !== t.k; });
      return mc('keys', 'Which field is the most suitable <b>primary key</b> in the ' + t.tb + ' table (' + t.f.join(', ') + ')?',
        t.k, wr, t.why + ', but ' + t.k + ' is different for every record.');
    }),
    mc('keys', 'What is a foreign key?',
      'A field in one table that is the primary key of another table',
      ['A field that has a different value for every record in its own table', 'A field that can only hold Yes or No', 'A field that is not allowed to be empty'],
      'A foreign key is a field in one table that is the primary key in another table. It is what links the two tables together.'),
    G('keys', function () {
      var s = pick([
        { a: 'CUSTOMER', af: ['Customer ID', 'Name', 'Town'], b: 'ORDER', bf: ['Order ID', 'Customer ID', 'Order date'], fk: 'Customer ID' },
        { a: 'TEACHER', af: ['Teacher ID', 'Surname', 'Subject'], b: 'CLASS', bf: ['Class code', 'Teacher ID', 'Room'], fk: 'Teacher ID' },
        { a: 'COACH', af: ['Coach ID', 'Name', 'Sport'], b: 'SESSION', bf: ['Session ID', 'Coach ID', 'Day'], fk: 'Coach ID' }]);
      return mc('keys', 'The database has two tables.' + tbl([s.a + ' table'], [[s.af.join(', ')]]) + tbl([s.b + ' table'], [[s.bf.join(', ')]]) + 'Which field is the <b>foreign key</b> in the ' + s.b + ' table?',
        s.fk, s.bf.filter(function (x) { return x !== s.fk; }), s.fk + ' is the primary key of the ' + s.a + ' table, so in the ' + s.b + ' table it is the foreign key that links the two tables.');
    }),
    G('relationships', function () {
      var s = pick([
        ['hotel', 'bookings', 'HOTEL', 'BOOKING'], ['author', 'books', 'AUTHOR', 'BOOK'], ['teacher', 'classes', 'TEACHER', 'CLASS'], ['customer', 'orders', 'CUSTOMER', 'ORDER']]);
      return mc('relationships', 'In a database, one ' + s[0] + ' can have many ' + s[1] + ', but each of those ' + s[1] + ' belongs to only one ' + s[0] + '. Which relationship links the ' + s[2] + ' table to the ' + s[3] + ' table?',
        'One-to-many', ['One-to-one', 'Many-to-many', 'No relationship is needed'],
        'One record in ' + s[2] + ' is linked to many records in ' + s[3] + ', so the relationship is one-to-many. This is the usual relationship between linked tables.');
    }),
    mc('relationships', 'A school database has a CLASS table (the "one" side) and an ENROLMENT table (the "many" side). Which table should have its data entered first?',
      'The CLASS table', ['The ENROLMENT table', 'Either, because the order never matters', 'Neither, because both are filled in automatically'],
      'A foreign key value in ENROLMENT must already exist in CLASS when referential integrity is enforced, so the "one" side table is filled first.'),
    mc('referential-integrity', 'A booking is typed with the Client ID C9999, but no client has that ID. Referential integrity is enforced. What happens?',
      'The record is refused because the foreign key value does not exist in the CLIENT table',
      ['The record is saved and a new client record is created automatically in the CLIENT table', 'The record is saved but the client name is left empty', 'The CLIENT table is sorted into order of Client ID'],
      'Enforcing referential integrity stops a foreign key value being entered if it does not exist in the other table.'),
    mc('referential-integrity', 'Referential integrity is enforced between the CLIENT and BOOKING tables. A user tries to delete a client who has bookings. What happens?',
      'The deletion is blocked because other records depend on that client',
      ['The client and all of the bookings are deleted at once without any warning', 'The client is deleted but the bookings are kept', 'The bookings are moved to the first client in the table'],
      'Referential integrity stops a record being deleted when other records depend on it, so no booking is left without a client.'),
    mc('referential-integrity', 'Which answer explains one reason why referential integrity is enforced for relationships?',
      'It stops a booking being entered for a client who is not in the CLIENT table',
      ['It keeps the data in the database safe so that it can be found quickly by anyone', 'It makes the database quicker', 'It makes the tables look tidier'],
      'A full answer says what is prevented. "Keeps data safe", "quicker" and "tidier" are too vague to earn marks. Preventing an invalid foreign key value is a clear reason.'),
    mc('relational-advantage', 'Explain one advantage of using two linked tables instead of one large table to store clients and their bookings.',
      'Client details are stored once, so there is less repeated data and fewer errors',
      ['The tables are always smaller because bookings are not stored', 'Linked tables do not need any primary keys', 'The client details can be deleted at any time without affecting any of the bookings'],
      'Each client\'s details are stored once in the CLIENT table instead of in every booking record, so there is less repeated data and fewer mistakes.'),
    mc('data-types', 'Give the reason why Number is not a suitable data type for a telephone number.',
      'It could lose a leading zero and the number is never used in calculations',
      ['Telephone numbers are too long to be stored in a Number field or any other field', 'Numbers can only be stored in the first field of a table', 'Number fields cannot be used in a table with a primary key'],
      'A number field would drop a leading 0 and telephone numbers are not used in calculations, so the Text data type is used.'),
    mc('data-types', 'Which data type should be used for a field that holds only Yes or No?',
      'Boolean (Yes/No)', ['Text', 'Date/Time', 'Currency'],
      'A field with only two possible values, Yes or No, uses the Boolean (Yes/No) data type.'),
    G('data-types', function () {
      var d = pick([
        { f: 'Price of a ticket in pounds, such as £12.50', t: 'Currency' }, { f: 'Date of birth', t: 'Date/Time' }, { f: 'Postcode', t: 'Text' },
        { f: 'Number of tickets bought', t: 'Number' }, { f: 'Has a medical form been returned?', t: 'Boolean (Yes/No)' }, { f: 'Email address', t: 'Text' }]);
      var all = ['Currency', 'Date/Time', 'Text', 'Number', 'Boolean (Yes/No)'];
      return mc('data-types', 'Which data type is the most appropriate for the field "' + d.f + '"?', d.t, shuf(all.filter(function (x) { return x !== d.t && !(d.t === 'Currency' && x === 'Number'); })).slice(0, 3),
        d.t + ' fits "' + d.f + '". Fields that hold codes or symbols, such as postcodes and email addresses, use Text because they are not used in calculations.');
    }),
    G('validation', function () {
      var y = rint(2026, 2028), m = rint(1, 12), last = new Date(y, m, 0).getDate();
      return mc('validation', 'A hotel wants to make sure that every arrival date typed into the database is between 1 ' + MONTHS[m - 1] + ' ' + y + ' and ' + last + ' ' + MONTHS[m - 1] + ' ' + y + '. Which validation check should be used?',
        'Range check', ['Presence check', 'Length check', 'Format check'],
        'A range check tests that a value lies between a lowest and a highest limit. Here the limits are the first and last days of ' + MONTHS[m - 1] + '.');
    }),
    mc('validation', 'A club wants to be sure that the Email field is never left empty when a member is added. Which validation check should be used?',
      'Presence check', ['Range check', 'Type check', 'Length check'],
      'A presence check makes sure that something has been entered in the field. It does not check whether what was entered is sensible.'),
    G('validation', function () {
      var l = pick(['AB', 'KT', 'PL', 'RS']), d = rint(100, 999);
      return mc('validation', 'Every product code must be two capital letters followed by three digits, for example ' + l + d + '. Which validation check tests this pattern?',
        'Format check', ['Range check', 'Presence check', 'Length check'],
        'A format check tests that data follows a set pattern of letters and digits. A length check would only test the number of characters.');
    }),
    mc('validation', 'The field "Number in stock" must only accept whole numbers. Which check stops a user typing the word "ten"?',
      'Type check', ['Presence check', 'Length check', 'Double entry of the data'],
      'A type check tests that the data is the right type, such as a number rather than text.'),
    G('validation', function () {
      var n = rint(4, 8);
      return mc('validation', 'A field must hold a membership PIN of exactly ' + n + ' characters. Which validation check rejects a PIN with ' + (n - 1) + ' characters?',
        'Length check', ['Range check', 'Presence check', 'Type check'],
        'A length check tests the number of characters in the data. A ' + (n - 1) + '-character PIN is too short.');
    }),
    mc('validation', 'The Preferred Contact field in a CLIENT table is set as a lookup list with the values Mobile and Email, so that no other value can be typed in. Explain why a lookup is used.',
      'Only the listed values can be chosen, so entries are consistent with no typing errors',
      ['The values are stored in a different table and cannot be changed by the user', 'The user can type any value they like as well as choosing from the listed ones', 'The field is used to join the CLIENT table to the BOOKING table, giving a relationship'],
      'A lookup list gives the user a set list to pick from. "Limit to list" stops anything else being typed, so data is consistent and there are fewer errors.'),
    mc('validation', 'Cherise suggests a presence check to make sure that every booking date is in July 2027. Why is this unsuitable?',
      'A presence check only tests that something is entered, so a range check is needed',
      ['A presence check cannot be used on a Date/Time field, only on fields that hold text', 'A presence check would reject every date that is typed', 'A presence check can only be used on Yes/No fields'],
      'A presence check only tests that something is entered. To test that a date lies between two limits, a range check is needed.'),
    ms('validation', 'Which of these are validation checks?',
      ['Range check', 'Presence check', 'Length check', 'Type check'],
      ['Reading the data back to a second person', 'Typing the data in twice'],
      'Range, presence, length, type and format checks are validation. Reading data back and double entry are verification, which checks it was copied correctly.'),
    mc('validation', 'A date of 05/06/2027 passes a range check but is not the date the customer wanted. What does this show about validation?',
      'Validation checks that data is reasonable, not that it is correct',
      ['Validation always proves that data is correct', 'Validation only works on text fields', 'Validation is carried out by the user after the data has been saved'],
      'Validation tests whether data is sensible and allowed. A wrong date inside the allowed range still passes.'),
    mc('field-size', 'A Text field has a field size of 3 and is used for a class code. A user tries to type the code "SCI4". What happens?',
      'The fourth character is not accepted because the field size is 3',
      ['The code is stored in full because Text fields have no limit on length', 'The code is changed into a number', 'The whole record is deleted'],
      'The field size sets the maximum number of characters a Text field accepts, so a code with 4 characters cannot be entered in full.'),
    mc('relationships', 'Which action creates a one-to-many relationship between CLIENT and BOOKING?',
      'Join Client ID in CLIENT to Client ID in BOOKING and switch on referential integrity',
      ['Join Booking ID in BOOKING to Surname in CLIENT and switch on referential integrity', 'Type the word "relationship" into the Client ID field of each table', 'Sort both tables into order of Client ID and save them'],
      'A relationship is made by joining the primary key to the matching foreign key (the same field in both tables). Enforcing referential integrity then protects the link.')
  ];
  B['ICT-DB-01'] = { title: 'Database theory: keys, relationships, data types and validation', items: db01 };

  // ===================== ICT-DB-03 =====================
  var SERIF = ['Times New Roman', 'Georgia', 'Garamond', 'Cambria', 'Book Antiqua', 'Palatino Linotype'];
  var SANS = ['Arial', 'Calibri', 'Verdana', 'Tahoma', 'Segoe UI', 'Trebuchet MS'];
  var db03 = [
    mc('form-purpose', 'Why is a data entry form safer than typing straight into a table?',
      'It shows one record at a time with labelled boxes, so values go in the right fields',
      ['It stops any record ever being deleted from the database, whoever is using the form at the time', 'It removes the need to have a primary key', 'It stores the data in a different file from the table'],
      'A form shows one record at a time with clear labels, so there is less chance of typing a value in the wrong field. The data still goes into the table.'),
    mc('form-setup', 'Task A2 says "Create a form for the ORDER table." What should you do first?',
      'Select the ORDER table, then use the form creation tool or wizard',
      ['Open the CUSTOMER table instead, then use the form creation tool to build the form', 'Create a report and change its type to form', 'Type the field names into a blank document'],
      'The form is created from the table named in the task, so select that table first. A form built on the wrong table loses marks.'),
    mc('form-header', 'Where should the title of a data entry form be placed so that it prints once at the top and is part of the form design?',
      'In the form header', ['In the form footer', 'In the page footer of a report', 'In the Relationships window'],
      'The form header holds the title and logo. The footer is at the bottom of the form and the Relationships window is not part of a form.'),
    G('title-format', function () {
      var f = pick(SERIF);
      return mc('title-format', 'The title of a form must use a serif font. Which font should be chosen?', f, sample(SANS, 3),
        f + ' is a serif font because its letters have small strokes (serifs) at the ends. Arial, Calibri, Verdana, Tahoma and similar fonts are sans serif.');
    }),
    G('title-format', function () {
      var c = pick([['dark red', 'white'], ['navy blue', 'white'], ['dark green', 'white'], ['black', 'white'], ['pale yellow', 'black'], ['light grey', 'black']]);
      var wrongs = c[1] === 'white' ? ['dark blue', 'black', 'dark grey'] : ['white', 'light yellow', 'pale grey'];
      return mc('title-format', 'The title of a form has a ' + c[0] + ' background. Which text colour will be easiest to read?', c[1], wrongs,
        'Dark backgrounds need light (white) text and pale backgrounds need dark text, so ' + c[1] + ' gives good contrast on ' + c[0] + '.');
    }),
    mc('title-format', 'A brief asks for the form title to appear as pale lettering on a dark panel. Which settings of the title label will do this?',
      'Background colour set to a dark colour and text colour set to white',
      ['Text colour set to a dark colour and background colour set to white', 'Font set to serif and size set to 36', 'Border width set to 2pt and border colour set to red'],
      'The background colour fills the label and the text colour is the colour of the lettering, so a dark panel with white lettering needs both set.'),
    G('widths', function () {
      var w = pick([2, 3, 4, 5]);
      return mc('widths', 'The brief asks for the headings that name each field on a form to be ' + w + ' cm wide. What should be selected before setting the width?',
        'The labels that show the field headings', ['The text boxes that hold the data', 'The form footer only', 'The table in the database window'],
        'The field headings are the label controls. The text boxes hold the data and need to be selected when the task names the field contents. Set Width to ' + w + ' cm for the labels.');
    }),
    mc('widths', 'The brief asks for the boxes that show the data in each field to be 4 cm wide. Which controls need their width set to 4 cm?',
      'The text boxes that hold the data', ['The labels that show the field names', 'The form header only', 'The command buttons'],
      'Field contents are held in text boxes. Labels are the field headings, so check which one the task names.'),
    mc('evidence', 'The evidence must prove that a control on your form was set to 3 cm wide. Which screenshot gives it?',
      'Design view with the control selected and its properties showing Width 3cm',
      ['Form view showing one record with data in the boxes', 'The table in datasheet view', 'The database home screen listing the form name in the Navigation Pane'],
      'Design view with the control\'s properties visible proves the width setting. Form view shows the result but not the property.'),
    mc('header-items', 'The brief says the club logo must appear at the top right of the form. Where do you add it?',
      'Insert the image in the form header, at the right', ['In the form footer, at the bottom right of the form window', 'In the first text box of the detail section', 'In the table design view as a field name'],
      'A logo is inserted as an image in the header. Position it as the brief states, here top right.'),
    mc('header-items', 'The form must show the date and it must always be today\'s date. What should be used?',
      'A date field that updates itself automatically', ['A label with today\'s date typed in', 'A text box that has been set to show the table\'s primary key value', 'A line drawn across the header'],
      'An automatic date field updates itself each day. A typed date would become wrong the next day.'),
    mc('header-items', 'Which format code makes a date show as 05-Mar-26?',
      'dd-mmm-yy', ['dd-mm-yy', 'dd-mmmm-yyyy', 'd/m/yyyy'],
      'dd gives the two-digit day, mmm the three-letter month (Mar) and yy the two-digit year. dd-mm-yy would show 05-03-26.'),
    mc('controls', 'A brief asks for a reminder on the form: "Hand your answers to reception". Which is the best way to add it?',
      'Add a label and type the words exactly as given', ['Add a field to the table with the words as its name', 'Add the words to the title of the database file', 'Add a number box and type the words as a value'],
      'A label holds fixed text on a form. Type the words exactly as given, with the same spelling and capital letters.'),
    mc('controls', 'A brief asks for a button on the form that moves to the next record. Which button action is correct?',
      'Go to the next record', ['Delete the current record', 'Close the form', 'Print a report'],
      'The next-record button runs a "go to next record" action. Deleting, closing and printing are different actions.'),
    mc('controls', 'Which button action saves the record that has just been typed into the form?',
      'Save the current record', ['Go to the first record', 'Open another form', 'Run a macro'],
      'A save-record action writes the new record to the table. Going to the first record only moves between records and does not save anything on its own.'),
    mc('controls', 'Which control property gives the text boxes on a form a 2pt border?',
      'Border width set to 2pt', ['Font size set to 2', 'Width set to 2cm', 'Special effect set to raised'],
      'The border width property sets the thickness of the border. The control\'s properties must be visible in the screenshot as evidence.'),
    G('data-entry', function () {
      var recs = [
        { f: ['Pass ID', 'Rider ID', 'Zone code'], v: ['PS58', 'KEL1473', 'ZNOR3'] },
        { f: ['Order ref', 'Customer ID', 'Product code'], v: ['OR305', 'TEV2210', 'KLT88'] },
        { f: ['Loan ID', 'Member ID', 'Book code'], v: ['LN742', 'RAH0418', 'HQ905'] },
        { f: ['Entry ID', 'Runner ID', 'Race code'], v: ['EN091', 'SIM3307', 'TENK2'] }];
      var r = pick(recs), k = rint(0, 3), correct = r.v;
      var wr = [
        [correct[0], correct[1], correct[2].slice(0, -1) + (correct[2].slice(-1) === '8' ? '6' : '8')],
        [correct[0], correct[2], correct[1]],
        [correct[0].toLowerCase(), correct[1], correct[2]]];
      var forms = wr.slice(); forms.splice(k, 0, correct);
      return { skill: 'data-entry', kind: 'mcq', keepOrder: true,
        q: 'A form must be used to add this record: ' + r.f[0] + ' <b>' + correct[0] + '</b>, ' + r.f[1] + ' <b>' + correct[1] + '</b>, ' + r.f[2] + ' <b>' + correct[2] + '</b>. These are four completed forms.' +
          tbl(['Field', 'Form 1', 'Form 2', 'Form 3', 'Form 4'], r.f.map(function (f, i) { return [f, forms[0][i], forms[1][i], forms[2][i], forms[3][i]]; })) + 'Which form has the record entered correctly?',
        options: ['Form 1', 'Form 2', 'Form 3', 'Form 4'], answer: k,
        why: 'Form ' + (k + 1) + ' matches the record exactly. The others have a wrong character, two values in the wrong fields, or a lower-case letter where capitals were given.' };
    }),
    mc('data-entry', 'A user adds a new record by typing it into the table instead of into the form they created. What is the problem?',
      'The task says to use the form, so the evidence would not show the form being used',
      ['The record cannot be saved into the table until a form has been created for it', 'The form will be deleted from the database', 'The primary key will be changed automatically when data is added outside a form'],
      'When a task says to use the form, the marks are for entering the data with the form, so the screenshot must show the completed form.'),
    mc('data-entry', 'While adding a record through a form, a user types "madrid" where the task gives "Madrid". Why can this lose a mark?',
      'Values must be typed exactly as given, including capital letters', ['Forms only accept capital letters', 'Table fields cannot hold lower-case text', 'The form will refuse to save any record with a lower-case letter'],
      'The data must be entered accurately, including spelling and capitals. The form will normally accept the lower-case version, which is why the user must check it.'),
    mc('evidence', 'A screenshot of a completed form has labels such as "Booking Refere" cut off at the edge. What should be done?',
      'Widen the labels so every heading and value can be read, then retake the screenshot', ['Leave it as it is, because the data has already been saved correctly in the table behind it', 'Delete the cut-off fields from the form', 'Change the table name'],
      'All headings and values on the form must be readable in the evidence. Widen the controls in design view and recheck.'),
    mc('form-header', 'Where should the automatic date and the logo go if the task says they should be in the form header?',
      'In the header section at the top of the form', ['In the detail section beside the first record', 'In the form footer at the bottom', 'In the Navigation Pane'],
      'Items that belong in the header, such as the title, logo and date, are placed in the form header. Placing them in the detail section or footer loses the mark.'),
    ms('form-purpose', 'Which of these can be done by customising a form in design view?',
      ['Change the font of the title', 'Set the width of the field headings', 'Add a logo to the header', 'Add a command button'],
      ['Create a relationship between two tables', 'Change the data type of a field in the table'],
      'Design view is used to change fonts, widths, images and controls on the form. Relationships and data types belong to the Relationships window and table design.'),
    mc('form-setup', 'The task says to SAVE the form as ORDER_FORM. A student saves it as "Order Form 1". Why does this lose a mark?',
      'The form must be saved with the name given in the task', ['Spaces cannot be used in the names of forms in a database file', 'The form would be saved as a table', 'The data would be deleted'],
      'Marks are given for following the instructions exactly, including the file or object name.'),
    mc('data-entry', 'A form shows one record at a time. How do you check that the record you typed has actually been saved to the table?',
      'Open the table and find the new record, or move to another record and back', ['Close the database without saving anything, then open the form again tomorrow morning', 'Check that the form title is a serif font', 'Print the Relationships window'],
      'Records are saved when you move off them or save them. Opening the table shows that the data is in the table.')
  ];
  B['ICT-DB-03'] = { title: 'Database: create a data entry form and add a record', items: db03 };

  // ===================== ICT-DB-05 =====================
  function mkId(p, i) { return p + (i < 9 ? '0' : '') + (i + 1); }
  function dmy(d) { return two(d.d) + '/' + two(d.m) + '/' + d.y; }
  function lastDay(y, m) { return new Date(y, m, 0).getDate(); }
  function optsFromSets(sets) { // sets: array of row arrays; returns strings or retries when not distinct/non-empty
    var s = sets.map(ids); need(sets.every(function (r) { return r.length > 0; })); return s;
  }
  var db05 = [
    G('and-or-logic', function () {
      var types = ['Cottage', 'Cabin', 'Flat', 'Barn'], rows = [];
      for (var i = 0; i < 8; i++) rows.push({ id: mkId('P', i), type: pick(types), sleeps: rint(2, 8), pets: pick(['Yes', 'No']) });
      var T = pick(types), AND = rows.filter(function (r) { return r.type === T && r.pets === 'Yes'; });
      var OR = rows.filter(function (r) { return r.type === T || r.pets === 'Yes'; });
      var A = rows.filter(function (r) { return r.type === T; }), C = rows.filter(function (r) { return r.pets === 'Yes'; });
      need(AND.length >= 1 && AND.length <= 3);
      var s = optsFromSets([AND, OR, A, C]);
      return mc('and-or-logic', 'A query on this table has <code>"' + T + '"</code> in the Type criteria and <code>Yes</code> in the Pets criteria, <b>both in the same Criteria row</b>.' +
        tbl(['ID', 'Type', 'Sleeps', 'Pets'], rows.map(function (r) { return [r.id, r.type, r.sleeps, r.pets]; })) + 'Which records does the query return?',
        s[0], [s[1], s[2], s[3]], 'Criteria in the same row mean AND, so a record must be a ' + T + ' and allow pets. That gives ' + s[0] + '. The other lists come from OR or from using only one criterion.');
    }, 'q-cottage'),
    G('and-or-logic', function () {
      var bikes = ['Road', 'Mountain', 'Hybrid'], sizes = ['S', 'M', 'L'], rows = [];
      for (var i = 0; i < 8; i++) rows.push({ id: mkId('R', i), bike: pick(bikes), size: pick(sizes), rate: rint(12, 30) });
      var b = pick(bikes), z = pick(sizes);
      var OR = rows.filter(function (r) { return r.bike === b || r.size === z; }), AND = rows.filter(function (r) { return r.bike === b && r.size === z; });
      var A = rows.filter(function (r) { return r.bike === b; }), C = rows.filter(function (r) { return r.size === z; });
      need(AND.length >= 1 && OR.length <= 6);
      var s = optsFromSets([OR, AND, A, C]);
      return mc('and-or-logic', 'In a query on this table, <code>"' + b + '"</code> is typed under Bike in the Criteria row and <code>"' + z + '"</code> is typed under Size in the <b>or</b> row below it.' +
        tbl(['ID', 'Bike', 'Size', 'Rate'], rows.map(function (r) { return [r.id, r.bike, r.size, r.rate]; })) + 'Which records does the query return?',
        s[0], [s[1], s[2], s[3]], 'Criteria on different rows mean OR. A record is returned if it is a ' + b + ' bike or if its size is ' + z + ', which gives ' + s[0] + '.');
    }, 'q-bike'),
    G('operators', function () {
      var lo = pick([80, 90, 100]), hi = lo + pick([40, 50, 60]), rows = [];
      for (var i = 0; i < 9; i++) rows.push({ id: mkId('H', i), price: rint(lo - 25, hi + 25) });
      rows[rint(0, 8)].price = lo; rows[rint(0, 8)].price = hi;
      var cnt = rows.filter(function (r) { return r.price >= lo && r.price <= hi; });
      need(cnt.length >= 2 && cnt.length <= 7);
      return nm('operators', 'A query on the PRICE field uses the criterion <code>Between ' + lo + ' And ' + hi + '</code>.' + tbl(['Room', 'Price'], rows.map(function (r) { return [r.id, r.price]; })) + 'How many records does the query return?',
        cnt.length, '', 'Between includes both limits, so prices from ' + lo + ' to ' + hi + ' are returned: ' + ids(cnt) + '. That is ' + cnt.length + ' records.');
    }, 'q-rooms'),
    G('dates', function () {
      var rows = [], mm = [2, 3, 3, 3, 4, 2, 3, 4];
      for (var i = 0; i < 8; i++) { var m = pick([2, 3, 3, 4]); rows.push({ id: mkId('K', i), d: { d: rint(1, lastDay(2026, m)), m: m, y: 2026 }, n: pick([7, 10, 14]) }); }
      rows[0].d = { d: 1, m: 3, y: 2026 }; rows[1].d = { d: 31, m: 3, y: 2026 };
      var N = pick([7, 10, 14]), c = rows.filter(function (r) { return r.d.m === 3 && r.n === N; });
      need(c.length >= 1 && c.length <= 4);
      return nm('dates', 'A query has <code>Between #01/03/2026# And #31/03/2026#</code> under HOLIDAY DATE and <code>' + N + '</code> under NIGHTS, in the same row.' +
        tbl(['Booking', 'Holiday date', 'Nights'], rows.map(function (r) { return [r.id, dmy(r.d), r.n]; })) + 'How many records does the query return?',
        c.length, '', 'A record must be in March 2026 (both end dates included) and have ' + N + ' nights. These are ' + ids(c) + ', so ' + pl(c.length, 'record') + '.');
    }, 'q-dates'),
    G('dates', function () {
      var y = rint(2026, 2027), m = rint(1, 12), ld = lastDay(y, m), M = MONTHS[m - 1];
      var lo = '#01/' + two(m) + '/' + y + '#', hi = '#' + ld + '/' + two(m) + '/' + y + '#';
      return mc('dates', 'A query must list the holidays that start in ' + M + ' ' + y + '. Which criterion should be typed under HOLIDAY DATE?',
        'Between ' + lo + ' And ' + hi, ['&gt;=' + lo, '"' + M + ' ' + y + '"', '&gt;' + lo + ' And &lt;' + hi],
        'Dates are written between # signs. The range must have both ends, and Between includes the first and last day. Using only one end returns later months too, and &gt; and &lt; leave out the first and last days.');
    }),
    G('wildcards', function () {
      var pool = ['Seabreeze Lodge', 'Padstow Inn', 'Pinewood Lodge', 'Harbour View', 'Bluebay Hotel', 'Lakeside Lodge', 'Sandpiper Inn', 'Hillcrest Lodge', 'Oakpad Cottage', 'Stonebridge Inn', 'Baybridge Manor', 'Sunset Cove'];
      var pats = [['*Lodge', /lodge$/i], ['*Inn', /inn$/i], ['S*', /^s/i], ['*bay*', /bay/i], ['*pad*', /pad/i], ['P*', /^p/i]];
      var p = pick(pats), names = sample(pool, 8), c = names.filter(function (n) { return p[1].test(n); });
      need(c.length >= 1 && c.length <= 4);
      return nm('wildcards', 'A query uses the criterion <code>Like "' + p[0] + '"</code> on the NAME field (it is not case sensitive).' + tbl(['Name'], names.map(function (n) { return [n]; })) + 'How many of these records does the query return?',
        c.length, '', 'The star stands for any characters. "' + p[0] + '" matches ' + c.join(', ') + ', which is ' + pl(c.length, 'record') + '.');
    }, 'q-names'),
    G('sorting', function () {
      var rows = [], used = {};
      for (var i = 0; i < 6; i++) { var p; do { p = rint(20, 90); } while (used[p]); used[p] = 1; rows.push({ id: mkId('W', i), price: p, name: pick(['Pottery', 'Sketching', 'Baking', 'Weaving', 'Carving', 'Printing']) + ' ' + (i + 1) }); }
      var desc = rows.slice().sort(function (a, b) { return b.price - a.price; }), asc = rows.slice().sort(function (a, b) { return a.price - b.price; });
      return mc('sorting', 'The Sort row for PRICE is set to <b>Descending</b>.' + tbl(['ID', 'Workshop', 'Price'], rows.map(function (r) { return [r.id, r.name, r.price]; })) + 'Which record is shown first in the results?',
        desc[0].id, [asc[0].id, rows[0].id === desc[0].id ? rows[1].id : rows[0].id, desc[1].id],
        'Descending puts the highest value first, so the record with price ' + desc[0].price + ' (' + desc[0].id + ') is at the top. The lowest price would come first in Ascending order.');
    }, 'q-sort1'),
    G('sorting', function () {
      var cabins = ['Balcony', 'Inside', 'Suite'], rows = [], used = {};
      for (var i = 0; i < 6; i++) { var p; do { p = rint(30, 99) * 10; } while (used[p]); used[p] = 1; rows.push({ id: mkId('T', i), cabin: cabins[i % 3 === 0 ? 0 : rint(0, 2)], price: p }); }
      function seq(f) { return rows.slice().sort(f).map(function (r) { return r.id; }).join(', '); }
      var cmpA = function (a, b) { return a.cabin < b.cabin ? -1 : a.cabin > b.cabin ? 1 : b.price - a.price; };
      var right = seq(cmpA), w1 = seq(function (a, b) { return a.cabin < b.cabin ? -1 : a.cabin > b.cabin ? 1 : a.price - b.price; });
      var w2 = seq(function (a, b) { return b.price - a.price; }), w3 = seq(function (a, b) { return a.cabin < b.cabin ? 1 : a.cabin > b.cabin ? -1 : b.price - a.price; });
      return mc('sorting', 'A query sorts CABIN <b>Ascending</b> and then PRICE <b>Descending</b> (CABIN is the left-hand field in the grid).' + tbl(['ID', 'Cabin', 'Price'], rows.map(function (r) { return [r.id, r.cabin, r.price]; })) + 'In which order are the records shown?',
        right, [w1, w2, w3], 'Records are put in A to Z order of CABIN first. Where two records have the same cabin, the higher PRICE comes first. This gives ' + right + '.');
    }, 'q-sort2'),
    G('operators', function () {
      var t = rint(0, 3), a = rint(2, 9) * 5, b = a + rint(2, 6) * 5, r;
      if (t === 0) r = { s: 'fewer than ' + a + ' nights', ok: '&lt;' + a, w: ['&lt;=' + a, '&gt;' + a, '&gt;=' + a], why: '"Fewer than" does not include ' + a + ', so &lt;' + a + ' is correct. &lt;= would include ' + a + '.' };
      else if (t === 1) r = { s: 'at least ' + a + ' nights', ok: '&gt;=' + a, w: ['&gt;' + a, '&lt;' + a, '&lt;=' + a], why: '"At least ' + a + '" includes ' + a + ', so &gt;=' + a + ' is correct. &gt; would leave out exactly ' + a + '.' };
      else if (t === 2) r = { s: 'more than ' + a + ' nights and no more than ' + b + ' nights', ok: '&gt;' + a + ' And &lt;=' + b, w: ['&gt;=' + a + ' And &lt;=' + b, '&gt;' + a + ' And &lt;' + b, '&gt;' + a + ' Or &lt;=' + b], why: '"More than ' + a + '" is &gt;' + a + ' and "no more than ' + b + '" is &lt;=' + b + '. Both must be true, so And is used, not Or.' };
      else r = { s: 'between ' + a + ' and ' + b + ' nights, including both', ok: 'Between ' + a + ' And ' + b, w: ['&gt;' + a + ' And &lt;' + b, '&lt;' + a + ' Or &gt;' + b, 'Between ' + b + ' And ' + a], why: 'Between includes both limits, with the lower limit first. &gt; and &lt; would leave out ' + a + ' and ' + b + '.' };
      return mc('operators', 'A query must find holidays of <b>' + r.s + '</b>. Which criterion should be typed under NIGHTS?', r.ok, r.w, r.why);
    }),
    G('operators', function () {
      var cabins = ['Inside', 'Balcony', 'Suite'], rows = [];
      for (var i = 0; i < 9; i++) rows.push({ id: mkId('N', i), cabin: pick(cabins) });
      var c = rows.filter(function (r) { return r.cabin !== 'Inside'; }); need(c.length >= 3 && c.length <= 7);
      return nm('operators', 'The criterion <code>&lt;&gt; "Inside"</code> (or <code>Not "Inside"</code>) is used on the CABIN field.' + tbl(['Booking', 'Cabin'], rows.map(function (r) { return [r.id, r.cabin]; })) + 'How many records does the query return?',
        c.length, '', 'Not or &lt;&gt; excludes the stated value, so every record that is not an Inside cabin is returned. That is ' + c.length + ' records.');
    }, 'q-cabins'),
    G('multi-table', function () {
      var cities = ['Leeds', 'York', 'Hull', 'Bath'], cl = [];
      for (var i = 0; i < 4; i++) cl.push({ id: 'G' + (i + 1), city: cities[i] });
      var bk = [], N = pick([3, 5]);
      for (var j = 0; j < 8; j++) bk.push({ id: 'BK' + (j + 1), cl: pick(cl).id, n: pick([2, 3, 4, 5, 7]) });
      var C = pick(cities), cityOf = {}; cl.forEach(function (c) { cityOf[c.id] = c.city; });
      var res = bk.filter(function (b) { return cityOf[b.cl] === C && b.n >= N; });
      need(res.length >= 1 && res.length <= 4);
      return nm('multi-table', 'A query uses the CLIENT and BOOKING tables, joined on Client ID. It has <code>"' + C + '"</code> under City and <code>&gt;=' + N + '</code> under Nights, in the same row.' +
        tbl(['Client ID', 'City'], cl.map(function (c) { return [c.id, c.city]; })) + tbl(['Booking', 'Client ID', 'Nights'], bk.map(function (b) { return [b.id, b.cl, b.n]; })) + 'How many records does the query return?',
        res.length, '', 'The join links each booking to its client. The bookings returned are those for a client in ' + C + ' with at least ' + N + ' nights: ' + ids(res) + '. That is ' + pl(res.length, 'record') + '.');
    }, 'q-join'),
    G('design-grid', function () {
      var f = ['Booking ID', 'Cruise ID', 'Email', 'Last Name', 'Holiday Date'], o = sample(f, 3), perms = [];
      perms.push(o); perms.push([o[1], o[0], o[2]]); perms.push([o[2], o[1], o[0]]); perms.push([o[0], o[2], o[1]]);
      var s = perms.map(function (p) { return p.join(', '); });
      return mc('design-grid', 'A list must show only the fields <b>' + o.join(', ') + '</b> in that order. Which order of fields in the query grid, from left to right, is correct?',
        s[0], [s[1], s[2], s[3]], 'The fields in the grid are shown left to right, so the order must match the task exactly: ' + s[0] + '.');
    }),
    mc('multi-table', 'A query is needed on the HOTEL and BOOKING tables. Why must the two tables be joined on the key field in the query?',
      'The join matches each booking to its hotel, so the right records appear together',
      ['The join sorts the records of both tables into alphabetical order by hotel name', 'The join hides the fields that are not needed', 'The join makes every criterion in the grid work as OR instead of as AND'],
      'Without the join line every hotel is matched with every booking, which gives wrong results. The join links the foreign key to the primary key.'),
    mc('design-grid', 'A field such as ROOM TYPE is used only for a criterion and must not appear in the results. What should be done in the grid?',
      'Untick the Show box for that field', ['Delete the criterion from the field', 'Move the field to the far right and leave Show ticked', 'Change the Sort row to Descending'],
      'The criterion still works when Show is unticked, but the field is not displayed in the results.'),
    mc('operators', 'Which criterion finds records where the CITY field is Cardiff?',
      '"Cardiff"', ['#Cardiff#', 'Cardiff + 1', '&gt;Cardiff And &lt;Cardiff'],
      'Text criteria are typed in quotes (the software may add them for you). Hash signs are for dates and numbers are typed without a symbol.'),
    mc('and-or-logic', 'In a query grid, the criteria <code>"Suite"</code> under CABIN and <code>10</code> under NIGHTS are typed on <b>different rows</b>. What does this ask for?',
      'Cabins that are Suites <b>or</b> holidays of 10 nights', ['Suites that are booked for exactly 10 nights', 'Only the 10-night holidays in a Suite, sorted', 'Neither condition, because the grid needs one row'],
      'Criteria on different rows are joined by OR. To require both conditions, type them in the same row.'),
    mc('wildcards', 'Which criterion finds all names that have "pad" anywhere in them, such as "Padstow" and "Oakpad"?',
      'Like "*pad*"', ['Like "pad*"', 'Like "*pad"', 'Like "pad"'],
      'A star on both sides means any characters before and after, so "pad" can be anywhere. "pad*" needs it at the start and "*pad" at the end.'),
    mc('dates', 'A student types <code>&gt;=#01/03/2026#</code> only, when the task asks for bookings in March 2026. What is wrong?',
      'Dates after March are also returned, so an upper limit is needed',
      ['Dates before the start of March are also returned in the results list', 'Dates cannot be typed with # signs', 'The query will sort the dates in descending order'],
      'Only a lower limit was given, so April and later months are included. Add an end date with And, or use Between.'),
    mc('sorting', 'A list must be sorted so that the latest HOLIDAY DATE is at the top. Which Sort setting is correct?',
      'Descending on HOLIDAY DATE', ['Ascending on HOLIDAY DATE, earliest first', 'Descending on BOOKING ID', 'Ascending on LAST NAME'],
      'Descending order of dates puts the most recent date first. Ascending would put the earliest date first.'),
    mc('sorting', 'A table of guests must be sorted into alphabetical order by LAST NAME. Which setting is correct?',
      'Sort LAST NAME A to Z (ascending)', ['Sort LAST NAME Z to A (descending)', 'Sort GUEST ID A to Z', 'Sort EMAIL Z to A'],
      'Alphabetical order of a field is ascending (A to Z), applied to the field named in the task.'),
    mc('operators', 'Which criterion finds records where the EMAIL field has been left blank?',
      'Is Null', ['"Null"', '0', 'Is Not Null'],
      'Is Null finds empty fields. "Null" in quotes would look for the word Null as text and Is Not Null finds the records that have an email.'),
    mc('operators', 'A DEPOSIT PAID field uses the Yes/No data type. Which criterion lists the bookings with the deposit paid?',
      'Yes', ['"Deposit"', '1 To 10', 'Is Null'],
      'In a Yes/No field the criterion Yes (or True) selects the records where the box is ticked.'),
    mc('and-or-logic', 'The task asks for holidays that are in Cornwall <b>and</b> for 3 days. A student typed "Cornwall" under NIGHTS and 3 under LOCATION. What is the problem?',
      'Each criterion is under the wrong field', ['The criteria should be on different rows', 'The criteria need # signs', 'The sort row has not been set'],
      'A criterion must be under the field it tests. A text criterion under a numeric field returns nothing or an error.'),
    mc('evidence', 'The screenshot of the query design must show all of the grid. Which screenshot gives the best evidence?',
      'The whole design grid, with every field, criterion and sort setting readable',
      ['Only the table boxes at the top of the design window, with the grid scrolled out of sight', 'Only the first column of the grid', 'The results with the design window closed'],
      'The marks for the query are awarded from the design view, so every field, criterion and sort setting must be readable. Results are shown separately.'),
    mc('multi-table', 'Isra has already built a saved query that lists all 2026 bookings. She now wants only the 10-night bookings from that list. What can she do?',
      'Build a new query from the saved query and add the criterion 10 under NIGHTS', ['Delete the saved query and then start the whole task again from the very beginning', 'Sort the saved query by NIGHTS and leave it', 'Change the data type of NIGHTS to Text'],
      'Searching within results can be done by basing a new query on the saved one, then adding a further criterion.')
  ];
  B['ICT-DB-05'] = { title: 'Database: query with criteria and sorting', items: db05 };

  // ===================== ICT-DB-06 =====================
  var db06 = [
    mc('report-source', 'A report must show only the guests who booked direct and returned a medical form. How should the report be built?',
      'Build and save a query with those criteria, then base the report on the saved query',
      ['Base the report on the whole table, then delete the unwanted records by hand afterwards', 'Create the report first, then build the query from the report', 'Use the form wizard on the table and print the form'],
      'A report shows the results of a query. Build and save the query with the right criteria and fields first, then create the report from it so only the required records appear.'),
    mc('report-source', 'A report built on a table shows 60 records, but the task needs only the 12 that meet a condition. What is the most likely mistake?',
      'The report was built on the table instead of the saved query',
      ['The report was saved with a name that is different from the one in the task', 'The report title is in a serif font', 'The logo is not in the header'],
      'The condition belongs in the query. A report built directly on the table includes every record.'),
    mc('report-source', 'Which order of tasks is correct for producing a database report?',
      'Create and save the query, then create the report from it, then format the report',
      ['Create the report from the table, then write the query, then delete the whole report', 'Format the report, then create the query, then choose the table', 'Sort the table, then close the database, then create the report'],
      'A report depends on a query for its records and fields, so the query comes first. The report is then created from it and formatted to the brief.'),
    mc('header-footer', 'A task says: include "Pinecrest Outdoor Centre" in the <b>report footer</b>. Where does this text appear when printed?',
      'Once, at the end of the whole report', ['At the bottom of every page that is printed', 'At the top of every page', 'Once, above the title'],
      'The report footer prints once at the end of the report. The page footer is the one that repeats at the bottom of every page.'),
    mc('header-footer', 'Which section of a report prints at the top of every page?',
      'Page header', ['Report header', 'Report footer', 'Detail'],
      'A page header repeats on every page. The report header prints once at the start of the report.'),
    mc('header-footer', 'A title should print once at the start of the report. Which section should it be placed in?',
      'Report header', ['Page footer', 'Report footer', 'Group footer'],
      'The title belongs in the report header, which appears once at the top of the first page.'),
    G('grouping', function () {
      var vals = pick([['None', 'Nuts', 'Gluten', 'Dairy', 'Shellfish'], ['Beginner', 'Improver', 'Advanced'], ['Leeds', 'York', 'Hull', 'Bath', 'Derby']]), n = rint(7, 11), rows = [], seen = {};
      for (var i = 0; i < n; i++) { var v = pick(vals); rows.push(['C' + (101 + i), v]); seen[v] = 1; }
      var cnt = Object.keys(seen).length; need(cnt >= 3);
      var head = vals.indexOf('None') >= 0 ? 'Allergies' : vals.indexOf('Beginner') >= 0 ? 'Level' : 'City';
      return nm('grouping', 'A query returns the ' + n + ' records below. A report is created from it and <b>grouped on ' + head.toUpperCase() + '</b>.' + tbl(['Client', head], rows) + 'How many group headings does the report show?',
        cnt, '', 'Grouping puts records with the same ' + head + ' under one heading. There are ' + cnt + ' different values (' + Object.keys(seen).join(', ') + '), so ' + cnt + ' group headings.');
    }),
    mc('grouping', 'A report must be grouped on ALLERGIES. Which result shows it was done correctly?',
      'Each different allergy appears once as a heading, with its clients listed beneath',
      ['The clients are listed in order of Client ID with no group headings shown anywhere in the report', 'The allergy appears in the report footer only', 'Each client has a heading of their own name'],
      'Grouping organises the records under a heading for each different value of the grouped field.'),
    mc('grouping', 'What is the difference between grouping and sorting in a report?',
      'Grouping puts records with the same value under one heading; sorting puts them in order',
      ['Grouping deletes any duplicate records from the report, while sorting hides some of them', 'Grouping changes the fonts, while sorting changes the colours', 'Grouping is done in a form, while sorting is done in a table only'],
      'A group heading collects records that share a value in one field. Sorting arranges records in ascending or descending order.'),
    mc('grouping', 'A task says the report must be grouped on CITY. A student groups it on CLIENT ID. What is wrong?',
      'The report is grouped on the wrong field, so a heading appears for each client',
      ['The report has too many pages because every record is printed twice', 'The report footer is missing because grouping removes every footer from reports', 'The query was not saved'],
      'The grouping field must be the one named in the task. Client ID is different for every record, so every client gets a heading and nothing is grouped.'),
    mc('title-controls', 'Which report title is the most suitable for a list of members who booked a pottery class?',
      'Pottery Class Bookings', ['Report', 'Query 1', 'MEMBERS_QUERY'],
      'A suitable title says what the list shows. "Report", "Query 1" and the name of the saved query do not describe the content.'),
    mc('title-controls', 'A task asks for the automatic date to be right aligned in its text box. What should be done?',
      'Select the date text box and use the Align Right button', ['Delete the date text box and type the date on the right of the page', 'Move the date to the report footer and leave it', 'Select the title and use Align Right'],
      'The automatic date is a text box. Select it and apply right alignment, so it stays an automatic date.'),
    mc('title-controls', 'A task says there must be no page numbers on the report, but the date must stay. What should be done?',
      'Delete the page number text box and leave the date box', ['Delete the date text box and leave the page number text box in place', 'Delete both text boxes', 'Change the page number to Roman numerals'],
      'Page numbers are a separate text box in the header or footer. Delete only that one, so the date remains.'),
    mc('layout', 'A report title and some data show as truncated text. What should be done?',
      'Widen the controls in Design view and check in Report view or Print Preview', ['Reduce the font size of the title and the data until they are too small to see', 'Delete the longest records from the query', 'Save the report with a shorter name'],
      'No truncation means every heading and value can be read in full. Widen the controls and check the layout in Report view or Print Preview.'),
    mc('layout', 'The task says the report must fit on one page. Which change is most likely to help?',
      'Use landscape and narrower columns so that all the fields fit across the page',
      ['Add a page break after every record so that each one prints on its own page', 'Increase the font size of all the data so that it is easier to read on the page', 'Add more fields to the query'],
      'Making the controls fit across the page, using landscape if needed, stops a report spilling onto extra pages. More fields or larger text makes it worse.'),
    mc('layout', 'A task asks for a report that matches the house style, with the logo top right. Where is the logo placed?',
      'In the report header, at the top right', ['In the page footer, at the bottom left', 'In the detail section beside each record', 'In the Navigation Pane of the database'],
      'A logo belongs in the header, positioned as the house style says, here top right.'),
    mc('report-source', 'A report is meant to show only CLIENT ID, CLIENT NAME, EMAIL ADDRESS and ALLERGIES. It also shows PHONE NUMBER. What is the best fix?',
      'Remove PHONE NUMBER from the report (or the query) so only the four fields show',
      ['Hide PHONE NUMBER by changing the font colour to white so that nothing can be seen', 'Add a fifth heading that says "Phone number not needed"', 'Delete the CLIENT ID field'],
      'Only the required fields should be shown. Hiding with a white font still leaves the field in the report.'),
    G('query-for-report', function () {
      var rows = [], types = ['Birthday', 'Naming', 'Wedding'], svc = ['Catering', 'Decor', 'Music'];
      for (var i = 0; i < 8; i++) rows.push({ id: mkId('Z', i), type: pick(types), svc: pick(svc), paid: pick(['Yes', 'No']) });
      var T = pick(types), res = rows.filter(function (r) { return r.type === T && r.paid === 'Yes'; }); need(res.length >= 1 && res.length <= 4);
      return nm('query-for-report', 'A report is created from a saved query. The query has <code>"' + T + '"</code> under TYPE and <code>Yes</code> under DEPOSIT PAID, both in the same row.' +
        tbl(['ID', 'Type', 'Service', 'Deposit paid'], rows.map(function (r) { return [r.id, r.type, r.svc, r.paid]; })) + 'How many records will be printed in the report?',
        res.length, '', 'Criteria in the same row mean AND. The records that are ' + T + ' parties with the deposit paid are ' + ids(res) + ', so ' + pl(res.length, 'record') + (res.length === 1 ? ' is' : ' are') + ' printed.');
    }, 'q-party'),
    mc('query-for-report', 'The report must be for clients who booked direct <b>and</b> completed a medical form. How should the criteria be placed in the query?',
      'Both criteria in the same Criteria row', ['One criterion in the Criteria row and one in the or row', 'Both criteria in the or row only', 'No criteria, with a filter added to the report'],
      'The same row means AND. Criteria on different rows would return clients who meet either condition.'),
    mc('report-source', 'What is the main purpose of a database report compared with a form?',
      'To present query results in a printable layout; a form is used to enter data',
      ['To store the records in a table, while a form is used to print them out', 'To validate the data that is typed in, while a form removes duplicate records', 'To join tables, while a form sorts them'],
      'A report is an output layout for printing or viewing information. A form is mainly for entering or editing records.'),
    mc('title-controls', 'Why is the Date and Time tool used for the date on a report, rather than typing the date?',
      'It is an automatic date, so it is always up to date when the report opens',
      ['It saves a copy of the report in the table so that it can be edited later', 'It checks that the records are valid', 'It makes the report fit on one page'],
      'The tool inserts an automatic date field that changes each day, so the printout always shows the day it was produced.'),
    mc('evidence', 'Which screenshot proves that the report has no truncation?',
      'Report view or Print Preview showing every title, heading and value in full',
      ['Design view with the controls selected and the Property Sheet shown beside them', 'The query in datasheet view', 'The table design with the field names'],
      'To show that headings and values are complete, show the report as it prints: Report view or Print Preview.'),
    mc('layout', 'A report must use a serif font for the title and match the house style used for the rest of the work. What does "match the house style" mean?',
      'Use the same fonts, colours and logo position as the other documents', ['Use a different colour scheme and font on each page so that they stand out', 'Use the default font and no logo', 'Copy the data from the other documents'],
      'A house style is a set of design rules that is applied consistently, so the report looks like part of the same set.'),
    mc('sorting', 'A query sorts PARTY DATE in ascending order. The report is created from it and has no other sorting set. In what order do the records print?',
      'In ascending order of PARTY DATE, earliest first', ['In descending order of PARTY DATE', 'In the order that the records were originally typed into the table', 'In alphabetical order of the title'],
      'A report based on a sorted query keeps that order unless the report sets its own sorting.')
  ];
  B['ICT-DB-06'] = { title: 'Database: query, then a formatted report', items: db06 };

  // ===================== ICT-SS-02 =====================
  function colLetter(n) { return String.fromCharCode(64 + n); }
  var ss02 = [
    ms('currency', 'The COSTS worksheet has these columns: Hire per day, Number of days, Insurance cost, Number of drivers, Total cost. Which columns should be formatted as currency?',
      ['Hire per day', 'Insurance cost', 'Total cost'], ['Number of days', 'Number of drivers'],
      'Only money amounts are formatted as currency. A number of days or drivers is a count, so it should not have a currency symbol.'),
    G('currency', function () {
      var v = rint(100, 9999) + rint(1, 99) / 100 + 0.001 * pick([1, 2, 3, 4, 6, 7, 8, 9]);
      v = R.roundDp(v, 3);
      var shown = R.roundDp(v, 2);
      need(Math.abs(R.roundDp(v * 1000, 0) % 10) !== 5);
      return nm('currency', 'A cell holds <code>' + v.toFixed(3) + '</code>. It is formatted as currency with the £ symbol and <b>2 decimal places</b>. What number is displayed (ignoring the £ symbol and any comma)?',
        shown, '', 'Currency with 2 decimal places rounds the displayed value to the nearest penny: ' + shown.toFixed(2) + '. The stored value stays ' + v.toFixed(3) + '.', { tol: 0.004, display: shown.toFixed(2) });
    }),
    G('currency', function () {
      var v = rint(1000, 9999) + rint(1, 9) / 10; need(Math.round(v * 10) % 10 !== 5);
      var shown = R.roundDp(v, 0);
      return nm('currency', 'A price cell holds <code>' + v.toFixed(1) + '</code>. It is formatted as currency with the € symbol and <b>no decimal places</b>. What whole number is displayed (ignoring the € symbol and any comma)?',
        shown, '', 'With no decimal places the value is rounded to the nearest whole number, so ' + v.toFixed(1) + ' is displayed as ' + grp(shown) + '.', { display: String(shown) });
    }),
    G('percent', function () {
      var p = rint(11, 98) / 1000 + pick([1, 2, 3, 4, 6, 7, 8, 9]) / 10000; // e.g. 0.0734
      p = R.roundDp(p, 4); need(Math.round(p * 10000) % 10 !== 5); var shown = R.roundDp(p * 100, 1);
      need(Math.abs((p * 1000) % 1 - 0.5) > 0.05 || true);
      return nm('percent', 'A cell holds <code>' + p + '</code> and is formatted as a percentage with <b>1 decimal place</b>. What number appears before the % sign?',
        shown, '', 'A percentage format multiplies by 100, so ' + p + ' becomes ' + R.roundDp(p * 100, 2) + ', which is shown to 1 decimal place as ' + shown + '%.', { tol: 0.04, display: String(shown) });
    }),
    G('stored-vs-shown', function () {
      var a = rint(11, 98) + rint(101, 999) / 1000; a = R.roundDp(a, 3); var m = pick([10, 100]);
      var res = R.roundDp(a * m, 6), shown = R.roundDp(res, 0); need(Math.abs(res - Math.floor(res) - 0.5) > 0.001);
      return nm('stored-vs-shown', 'Cell A1 holds <code>' + a.toFixed(3) + '</code> but is formatted to show 1 decimal place. Cell B1 contains <code>=A1*' + m + '</code> and is formatted to show 0 decimal places. What does B1 display?',
        shown, '', 'Formatting only changes what is shown. A1 is still ' + a.toFixed(3) + ', so B1 works out ' + res + ' and displays it rounded to ' + shown + '.', { display: String(shown) });
    }),
    mc('wrap', 'The heading "Number of days hire" is wider than its column. Which setting makes it fit by splitting it over several lines?',
      'Wrap Text', ['Merge and Centre', 'Shrink the font colour', 'Show Formulas'],
      'Wrap Text keeps the heading inside the column width by putting it on more than one line. Merge and Centre joins cells.'),
    mc('wrap', 'After turning on Wrap Text, only the first line of a heading can be read because the row is too short. What should be done?',
      'AutoFit the row height so the whole heading shows', ['Turn Wrap Text off again', 'Apply a currency format to the heading', 'Delete the second line of the heading so that it fits in the row'],
      'The heading must be fully visible, so the row height needs to be fitted (or increased) after wrapping.'),
    G('borders', function () {
      var rows = rint(18, 40), cols = rint(5, 9), start = 1 + pick([0, 1]);
      var last = rows + start;
      var right = 'A' + start + ':' + colLetter(cols) + last;
      return mc('borders', 'In the BOOKINGS worksheet the headings are in row ' + start + ' and there are ' + rows + ' records beneath them, in columns A to ' + colLetter(cols) + '. The task says to show borders on all cells that contain data. Which range should All Borders be applied to?',
        right, ['A1:' + colLetter(cols) + (last + 5), 'A' + (start + 1) + ':' + colLetter(cols) + last, 'A' + start + ':' + colLetter(cols - 1) + last],
        'The range must run from the first heading to the last record in the last column: ' + right + '. A range that misses the headings or a column, or one that includes empty rows, is wrong.');
    }),
    mc('visible', 'A column shows ##### in several cells. What does this mean and what should be done?',
      'The column is too narrow for the number, so widen it or AutoFit the column', ['The formula is wrong, so retype it', 'The cell is formatted as text, so delete it', 'The sheet is protected, so it must be unprotected before the numbers can be seen'],
      '##### means a number or date does not fit the column width. Widening the column or using AutoFit makes all data visible.'),
    ms('visible', 'Which of these show that "all data is visible" has NOT been achieved in a worksheet?',
      ['A cell shows #####', 'A long heading is cut off at the edge of its column'],
      ['A heading wraps over two lines and both lines can be read', 'A column has been widened so that every value is shown in full'],
      '"All data is visible" means no #### and no text cut off. A heading that wraps with the row high enough, or a widened column, is fine.'),
    mc('print-options', 'A task says the gridlines must be displayed when the sheet is printed. Which setting does this?',
      'Turn on the print option for gridlines in the page setup', ['Turn on the view option for gridlines, which only changes the screen', 'Apply All Borders to the whole sheet', 'Turn on Wrap Text'],
      'The print option for gridlines sends them to the printer. The view option only changes what is seen on screen.'),
    mc('print-options', 'A task says the row and column headings must be displayed when printed. Where is this set?',
      'Turn on the print option for row and column headings in the page setup', ['Turn on the view option for headings, which only changes the screen', 'Add an empty row above the data', 'Format the first row as bold'],
      'Row and column headings (1, 2, 3 and A, B, C) are printed when the print option for headings is switched on.'),
    mc('formula-view', 'A task asks for evidence that shows the formulae rather than their results. Which setting is needed?',
      'Switch the worksheet to formulae view (show formulae)', ['Switch on Wrap Text for every cell in the sheet', 'Apply the currency format to every cell of the data', 'Hide the gridlines on the screen when printing'],
      'Formulae view displays the formulae in the cells instead of their results. After switching, widen the columns so each formula can be read in full.'),
    mc('formula-view', 'In formulae view the formula in column F is cut off by the next column. What should be done before taking the screenshot or printing?',
      'Widen the columns so every function and formula is shown in full', ['Turn Show Formulas off again', 'Change all of the cells to currency format with two decimal places shown', 'Delete the cells that are cut off'],
      'The evidence must show all functions and formulae without being cut off, so the columns need to be wide enough.'),
    mc('header-footer', 'A task says the page footer must show the text "Sales summary". Where should it be added?',
      'In the footer, using Header and Footer or Page Setup', ['In cell A1 as a heading', 'In the header section of the page, using Page Setup instead', 'In the formula bar of the last cell'],
      'Header and footer text prints at the top or bottom of every page. A footer is at the bottom, so use the footer, not the header.'),
    mc('print-options', 'A sheet must be printed in landscape so that its values fit onto a single page of A4. Which print settings are needed?',
      'Landscape orientation, and scaling so all the columns fit on one page', ['Portrait orientation with a 200% scale', 'Landscape orientation with the gridlines and all the headings turned off', 'Formulae view with Wrap Text turned on'],
      'Landscape is set in Page Layout and scaling to fit makes the data fit on one side of A4.'),
    mc('highlight', 'A task asks for the Total cost to stand out from the other money amounts. Which is the best way to do this?',
      'Apply bold and a cell fill (shading) to the Total cost cells', ['Change the Total cost cells into text', 'Apply exactly the same format as every other money cell in the worksheet', 'Hide the other columns'],
      'Extra formatting such as bold, shading or a border makes the totals stand out. Using the same format as the rest does not.'),
    mc('currency', 'The task says currency values must show the £ symbol with two decimal places. A student formats the whole sheet as currency, including Number of days. What is wrong?',
      'Only the money cells should be formatted as currency', ['Currency cannot be set to show two decimal places on any cells', 'The £ symbol can only be used for text', 'Number of days must be shown as a date'],
      'Currency should be applied to the cells that hold money. A number of days is not money.'),
    mc('dates', 'Which format shows the date 5 March 2026 as 05/03/2026?',
      'dd/mm/yyyy', ['mm/dd/yyyy', 'd mmmm yyyy', 'dddd'],
      'dd is the day, mm the month and yyyy the year, in that order. mm/dd/yyyy would put the month first.'),
    mc('borders', 'A task says to put a border on all cells of the data. Which is the best choice?',
      'All Borders on the data range', ['Outside Borders only on the whole sheet', 'A thick bottom border on row 1 only', 'Shading on the data range'],
      'All Borders puts a line around every cell. Outside borders only draw the edge of the range.'),
    mc('print-options', 'Which print setting would show cell references such as A1 and row numbers on the printout?',
      'Print Headings', ['Print Gridlines', 'Print Titles', 'Print Comments'],
      'Row and column headings are the letters and numbers around the sheet, so Print Headings is the setting that prints them.'),
    mc('header-footer', 'The footer text "Week 21" is spelled "week21" in a printout. Why can this lose a mark?',
      'Text that is given in the task must be typed exactly as shown', ['Footers cannot contain numbers', 'Footers are always printed in capital letters whatever is typed', 'The footer must be one word'],
      'Accuracy matters: spelling, spaces and capital letters must match the instruction.')
  ];
  B['ICT-SS-02'] = { title: 'Spreadsheet: currency, text wrap, borders and print settings', items: ss02 };

  // ===================== ICT-SS-01 =====================
  var DAYN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function rdate() { var y = rint(2025, 2027), m = rint(1, 12), d = rint(1, 28); return { y: y, m: m, d: d, w: new Date(y, m - 1, d).getDay() }; }
  var ss01 = [
    mc('heading-row', 'How do you add a new heading row above the data in a spreadsheet?',
      'Right-click the number of row 1 and choose Insert', ['Right-click the letter of column A and choose Delete', 'Select the data and choose Sort A to Z', 'Type the heading in the formula bar of the last row'],
      'Inserting a row at the top shifts the data down and leaves a blank row 1 for the heading.'),
    G('merge', function () {
      var n = rint(4, 10), last = colLetter(n);
      return mc('merge', 'The data in a worksheet fills columns A to ' + last + '. A task says to merge and centre the heading across the whole table. Which range should be merged in row 1?',
        'A1:' + last + '1', ['A1:' + colLetter(n - 1) + '1', 'A1:' + last + '2', 'B1:' + last + '1'],
        'The merge range must cover every column of the table, so A1:' + last + '1. Select that whole range first, then choose Merge and Centre.');
    }),
    G('merge', function () {
      var a = pick(['B', 'C']), b = colLetter(a.charCodeAt(0) - 64 + rint(4, 6));
      return mc('merge', 'The heading is typed in cell ' + a + '1. The task says to merge and centre cells ' + a + '1 to ' + b + '1. What must be done before choosing Merge and Centre?',
        'Select the cells ' + a + '1 to ' + b + '1', ['Select the whole of column A', 'Select only cell ' + a + '1', 'Select the cells A1 to ' + b + '1'],
        'Merge and Centre joins the cells that are selected. The correct range, ' + a + '1:' + b + '1, has to be selected first.');
    }),
    G('shading', function () {
      var c = pick([['dark green', 'white'], ['navy', 'white'], ['black', 'white'], ['light green', 'dark green'], ['light yellow', 'black'], ['pale blue', 'navy']]);
      var wrongs = c[1] === 'white' ? ['black', 'dark green', 'navy'].filter(function (x) { return x !== c[0]; }).slice(0, 2).concat(['dark grey']) : ['white', 'light yellow', 'pale pink'].filter(function (x) { return x !== c[1]; }).slice(0, 3);
      return mc('shading', 'The heading row has <b>' + c[0] + '</b> cell shading. Which font colour will keep the heading readable?', c[1], wrongs,
        'Cell shading is the fill colour and font colour is a separate setting. Dark shading needs a light font and pale shading needs a dark font.');
    }),
    G('font', function () {
      var f = pick(SERIF);
      return mc('font', 'A task says the heading must use a serif font. Which font should be chosen?', f, sample(SANS, 3),
        f + ' is a serif font. Sans-serif fonts such as Arial and Calibri have no small strokes at the ends of letters.');
    }),
    mc('font', 'A task says: "font size 22, bold and underline". A student makes the text bold and sets font size 22 only. Which instruction has been missed?',
      'Underline', ['Merge and centre', 'Row height', 'Cell shading'],
      'Bold and underline are separate settings. Each one in the list must be applied.'),
    mc('row-height', 'How should a row height of 30 be set?',
      'Right-click the row number, choose Row Height and type 30', ['Drag the row border until the heading row looks about the right height', 'Type 30 into the heading cell', 'Set the font size to 30'],
      'Typing the value in the Row Height box gives the exact size. Dragging only gives an approximate height.'),
    mc('alignment', 'A task says the heading must be centred horizontally and vertically in the row. Which is needed?',
      'Both the Centre button and the Middle Align button', ['The Centre button only', 'The Merge and Centre button only, because it also centres vertically', 'The Top Align button and the Centre button'],
      'Horizontal and vertical centring are two separate alignment settings. Merge and Centre only centres horizontally.'),
    mc('date', 'Cell A2 must hold the current date and time and update by itself. Which formula is correct?',
      '=NOW()', ['=TODAY', '=DATE()', '=TIME(NOW)'],
      '=NOW() inserts the current date and time and updates automatically. =TODAY() gives the date only.'),
    mc('date', 'Cell A2 should show only today\'s date, updated automatically, with no time. Which formula should be used?',
      '=TODAY()', ['=NOW()', '=DAY()', '=CALENDAR()'],
      '=TODAY() returns the current date without the time. =NOW() adds the time.'),
    mc('date', 'Why is a function such as =NOW() used instead of typing today\'s date in a cell?',
      'It updates automatically, so the date is always right when the file is opened', ['It stops the sheet from being printed twice by two different users', 'It converts the cell to text', 'It keeps the date from ever changing, so that the sheet always shows the same date'],
      'A typed date stays as typed and soon becomes out of date. =NOW() always shows the current date and time.'),
    G('date-format', function () {
      var dt = rdate(); need(dt.d <= 12 && dt.d !== dt.m);
      var f = pick([
        { code: 'dd mmmm yyyy', out: function (d) { return two(d.d) + ' ' + MONTHS[d.m - 1] + ' ' + d.y; } },
        { code: 'dd/mm/yy', out: function (d) { return two(d.d) + '/' + two(d.m) + '/' + String(d.y).slice(2); } },
        { code: 'dd-mmm-yyyy', out: function (d) { return two(d.d) + '-' + MONTHS[d.m - 1].slice(0, 3) + '-' + d.y; } }]);
      var ans = f.out(dt), alt = [f.out({ d: dt.m, m: dt.d, y: dt.y }), f.out({ d: dt.d, m: dt.m, y: dt.y + 1 }), dt.d + ' ' + MONTHS[dt.m - 1]];
      return mc('date-format', 'A cell holds the date ' + dt.d + ' ' + MONTHS[dt.m - 1] + ' ' + dt.y + ' and has the custom number format <code>' + f.code + '</code>. What does the cell display?',
        ans, alt, 'In the format, d is the day, m the month and y the year. ' + f.code + ' shows ' + ans + '.');
    }),
    G('date-format', function () {
      var dt = rdate(); need(dt.d !== dt.m); var g = pick([
        { code: 'dddd dd mmmm', out: DAYN[dt.w] + ' ' + two(dt.d) + ' ' + MONTHS[dt.m - 1] },
        { code: 'mmmm yyyy', out: MONTHS[dt.m - 1] + ' ' + dt.y },
        { code: 'dd/mm/yyyy', out: two(dt.d) + '/' + two(dt.m) + '/' + dt.y }]);
      var codes = ['dddd dd mmmm', 'mmmm yyyy', 'dd/mm/yyyy', 'yyyy-mm-dd', 'mm/dd/yyyy'];
      return mc('date-format', 'Which custom format makes the date ' + dt.d + '/' + dt.m + '/' + dt.y + ' appear as <b>' + g.out + '</b>? (The date is written day/month/year.)', g.code, shuf(codes.filter(function (c) { return c !== g.code; })).slice(0, 3),
        g.code + ' gives ' + g.out + '. Each code letter decides which part of the date is shown, so check the day, month and year parts.');
    }),
    mc('header-footer', 'A task says to put the text "Completed:" and an automated date in the <b>header</b>. How is this done?',
      'Open Header and Footer, type the text in the header and insert the Date field', ['Type the text and =NOW() into cell A1, then merge the cells across the top row', 'Type the text in the footer section instead and insert a date field there', 'Type the text in the header and type today\'s date'],
      'The header is at the top of the printed page. Use the Header and Footer dialog, type the text and insert a date field so it updates.'),
    mc('header-footer', 'Which of these is at the bottom of each printed page?',
      'Footer', ['Header', 'Heading row', 'Title bar'],
      'A footer is printed at the bottom of every page and a header at the top.'),
    mc('header-footer', 'The current time must appear in the middle of the printed footer. Which part of the footer should be used?',
      'The centre section of the footer', ['The left section of the footer, beside the page edge', 'The right section of the header', 'Cell A1 of the worksheet'],
      'The footer has left, centre and right sections. A centred item goes in the centre section.'),
    mc('merge', 'The heading is typed in B1, an automated date and time is needed in A1 and the heading must be merged and centred across B1 to H1. Which is correct?',
      'Merge B1:H1 only, and put =NOW() in A1', ['Merge A1:H1 and then put =NOW() in cell A1', 'Merge A1:B1 and put =NOW() in H1', 'Merge A1:H1 and type the date by hand'],
      'The merge must be exactly the range in the task, B1 to H1. A1 stays separate so it can hold the date and time.'),
    mc('border', 'A task asks for a double border around the merged heading cells. Where is this set?',
      'The cell border settings, choosing the double line style', ['The header and footer settings of the page', 'The page orientation settings, choosing landscape', 'The sort and filter settings for the data'],
      'Border style is set in the cell border settings (or on the borders button). A double style is chosen from the line styles.'),
    mc('row-height', 'A blank row must be left between the heading and the data, and made about half the height of the normal rows. What should be done?',
      'Insert a row below the heading and set its height to about half the standard height', ['Delete row 2 so that the data starts straight after the heading in row 3, with no gap', 'Type spaces in each cell of the blank row', 'Merge the blank row with the heading'],
      'Insert a new row and set its height to roughly half the standard row height, which is a small value.'),
    mc('font', 'A heading must have font size 18, white font colour and italics. Which set of settings is correct?',
      'Font size 18, font colour white and the Italic button', ['Row height 18, cell shading white and the Bold button', 'Font size 18, cell shading white and the Underline button', 'Column width 18, font colour black and the Italic button'],
      'Font size, font colour and italics are all font settings. Row height and shading are different settings.'),
    ms('font', 'Which of these are text (font) styling settings?',
      ['Bold', 'Underline', 'Font size', 'Font colour'], ['Row height', 'Insert a row'],
      'Bold, underline, font size and font colour style the text. Row height and inserting a row change the layout of the sheet.'),
    mc('shading', 'A heading has dark shading but the font colour has been left as black. What is the problem?',
      'The heading is hard to read, so the font colour should be changed to a light colour', ['The shading will not print, so the heading row must be given a border instead', 'The merge has been undone, so the heading will not now be centred across the table', 'The row height is too low'],
      'Text colour and cell shading must contrast so that the heading can be read.'),
    mc('save', 'The task says to SAVE the spreadsheet as HEADING_TASK. After finishing the formatting, what should be done?',
      'Save the file with exactly that name and check the screenshot shows each change', ['Save it with a new name each time', 'Leave it unsaved and print it, because the name is only needed for the printout', 'Save it as a table in a database'],
      'The marks are for the changes asked for in the task. Using the exact file name and checking the result is part of following the instructions.')
  ];
  B['ICT-SS-01'] = { title: 'Spreadsheet: format the heading row, add the date and header or footer', items: ss01 };

  // ===================== ICT-SS-05 =====================
  function sheet(rows, firstRow, ncols) {
    var h = ['']; for (var i = 0; i < ncols; i++) h.push(colLetter(i + 1));
    return tbl(h, rows.map(function (r, i) { return [firstRow + i].concat(r); }));
  }
  var ss05 = [
    G('sum', function () {
      var v = []; for (var i = 0; i < 6; i++) v.push(rint(5, 60));
      var a = rint(0, 1), b = a + rint(3, 4), seg = v.slice(a, b + 1), t = seg.reduce(function (x, y) { return x + y; }, 0);
      return nm('sum', 'Look at the worksheet.' + sheet(v.map(function (x) { return [x]; }), 2, 1) + 'What result does <code>=SUM(A' + (a + 2) + ':A' + (b + 2) + ')</code> give?', t, '',
        'The range A' + (a + 2) + ':A' + (b + 2) + ' holds ' + seg.join(', ') + '. Adding them gives ' + t + '.');
    }, 'sh1'),
    G('average', function () {
      var n = rint(4, 6), v, s;
      do { v = []; for (var i = 0; i < n; i++) v.push(rint(10, 90)); s = v.reduce(function (x, y) { return x + y; }, 0); } while (s % n !== 0);
      return nm('average', 'A worksheet holds these scores in cells B2 to B' + (n + 1) + ': ' + v.join(', ') + '. What result does <code>=AVERAGE(B2:B' + (n + 1) + ')</code> give?', s / n, '',
        'AVERAGE finds the mean. The total is ' + s + ' and there are ' + n + ' values, so ' + s + ' ÷ ' + n + ' = ' + (s / n) + '.');
    }),
    G('max-min', function () {
      var v = []; for (var i = 0; i < 6; i++) v.push(rint(12, 95));
      var mx = Math.max.apply(null, v), mn = Math.min.apply(null, v); need(v.indexOf(mx) === v.lastIndexOf(mx) && v.indexOf(mn) === v.lastIndexOf(mn));
      return nm('max-min', 'The cells C2 to C7 hold ' + v.join(', ') + '. What result does <code>=MAX(C2:C7)-MIN(C2:C7)</code> give?', mx - mn, '',
        'MAX returns the largest value (' + mx + ') and MIN the smallest (' + mn + '), so the result is ' + mx + ' - ' + mn + ' = ' + (mx - mn) + '.');
    }),
    G('countif', function () {
      var v = []; for (var i = 0; i < 12; i++) v.push(rint(2, 5)); var k = rint(0, 11), c = v.filter(function (x) { return x === v[k]; }).length; need(c >= 2 && c <= 6);
      var rows = v.map(function (x, i) { return ['Film ' + (i + 1), x]; });
      return nm('countif', 'Hana has a worksheet of film star ratings in B2:B13.' + sheet(rows, 2, 2) + 'Cell B14 contains <code>=COUNTIF(B2:B13,B' + (k + 2) + ')</code>. What result does it show?', c, '',
        'B' + (k + 2) + ' holds ' + v[k] + '. COUNTIF counts the cells in B2:B13 that hold the same value, which is ' + c + ' cells.');
    }, 'sh-hotel'),
    G('countif', function () {
      var v = []; for (var i = 0; i < 8; i++) v.push(rint(10, 90)); var T = pick([40, 50, 60]), c = v.filter(function (x) { return x > T; }).length; need(c >= 2 && c <= 6);
      return nm('countif', 'The cells D2 to D9 hold ' + v.join(', ') + '. What result does <code>=COUNTIF(D2:D9,"&gt;' + T + '")</code> give?', c, '',
        'COUNTIF counts only the cells that meet the condition. The values greater than ' + T + ' are ' + v.filter(function (x) { return x > T; }).join(', ') + ', so the answer is ' + c + '.');
    }),
    G('count-counta', function () {
      var cells = [], nNum = rint(2, 4), nTxt = rint(1, 3), nBl = rint(1, 2);
      for (var i = 0; i < nNum; i++) cells.push(rint(5, 90)); for (i = 0; i < nTxt; i++) cells.push(pick(['n/a', 'late', 'TBC']));
      for (i = 0; i < nBl; i++) cells.push(''); cells = shuf(cells);
      var fn = pick(['COUNT', 'COUNTA']), ans = fn === 'COUNT' ? nNum : nNum + nTxt;
      return nm('count-counta', 'Cells A1 to A' + cells.length + ' hold:' + sheet(cells.map(function (c) { return [c === '' ? '(empty)' : c]; }), 1, 1) + 'What result does <code>=' + fn + '(A1:A' + cells.length + ')</code> give?', ans, '',
        fn === 'COUNT' ? 'COUNT counts only the cells that hold numbers. There are ' + nNum + ' numbers.' : 'COUNTA counts every cell that is not empty, numbers and text. There are ' + (nNum + nTxt) + ' such cells.');
    }),
    G('len', function () {
      var s = pick(['Garden Tools', 'Blue Harbour Cafe', 'Oak Lane Books', 'River Walk Tours', 'Zahra Bakery', 'North Pier Gifts', 'Green Door Studio']);
      return nm('len', 'Cell A1 contains the text <code>' + s + '</code>. What result does <code>=LEN(A1)</code> give? (Spaces count as characters.)', s.length, '',
        'LEN returns the number of characters in the cell, including spaces. "' + s + '" has ' + s.length + ' characters.');
    }),
    G('product', function () {
      var a = rint(2, 6), b = rint(2, 6), c = rint(2, 5), k = rint(2, 3);
      return nm('product', 'Cells A4, B4 and C4 hold ' + a + ', ' + b + ' and ' + c + '. What result does <code>=PRODUCT(A4:C4,' + k + ')</code> give?', a * b * c * k, '',
        'PRODUCT multiplies all the numbers it is given: ' + a + ' × ' + b + ' × ' + c + ' × ' + k + ' = ' + (a * b * c * k) + '.');
    }),
    G('references', function () {
      var r = rint(4, 9), op = pick(['*', '+']);
      var right = '=B' + r + op + 'C' + r, w = ['=B2' + op + 'C2', '=B' + r + op + 'C2', '=B2' + op + 'C' + r];
      return mc('references', 'Cell D2 contains <code>=B2' + op + 'C2</code>. It is copied down to cell D' + r + '. Which formula is in D' + r + '?', right, w,
        'Both references are relative, so when the formula moves down ' + (r - 2) + ' rows each row number increases by ' + (r - 2) + '. The result is ' + right + '.');
    }),
    G('references', function () {
      var r = rint(4, 9);
      var right = '=B' + r + '*$F$1', w = ['=B2*$F$1', '=B' + r + '*F' + r, '=B' + r + '*$F$' + r];
      return mc('references', 'Cell D2 contains <code>=B2*$F$1</code>, where F1 holds a tax rate. It is copied down to cell D' + r + '. Which formula is in D' + r + '?', right, w,
        'B2 is relative, so it changes to B' + r + '. $F$1 is an absolute reference, so it stays the same wherever the formula is copied.');
    }),
    mc('absolute', 'Which statement explains why a formula would use an absolute reference such as $B$1?',
      'The cell with a fixed value, such as a tax rate, stays the same when the formula is copied',
      ['It makes the formula work out the answer more quickly than a relative reference would', 'It makes the results always display as whole numbers, however the formula is copied', 'It changes the cell reference so that it always refers to the next row down when copied'],
      'An absolute reference ($) does not change when the formula is copied, so every copy still uses the same cell, such as one rate stored in a single cell.'),
    mc('named-range', 'Explain one advantage of using a named range such as "Prices" in a spreadsheet.',
      'Formulae are easier to read and write, so there are fewer errors when copied',
      ['The cells in the range can never be changed by anyone who opens the workbook', 'The range is printed on a separate page', 'The formula always returns a text result'],
      'A name such as Prices is easier to understand than A2:D9 and it stays the same when formulae are copied, so mistakes with references are less likely.'),
    mc('named-range', 'In the STOCK worksheet, cells A2:D9 have been given the name "Prices". What is this feature called?',
      'A named range', ['An absolute reference', 'A validation rule', 'A chart legend'],
      'Giving a group of cells a name so it can be used in formulae is a named range.'),
    mc('lookup', 'Explain one advantage of using a lookup table in a spreadsheet.',
      'Values are found automatically from the table and update if the table changes',
      ['The table sorts itself into alphabetical order every time a formula is copied down', 'The results are always displayed as currency', 'The formulae do not need any cell references'],
      'A lookup table stores values once and a function finds the right one, so a change in the table changes every result that uses it.'),
    mc('replication', 'Which statement explains why a formula is replicated down a column?',
      'A formula is keyed in once and copied, which saves time and reduces errors',
      ['Every copy of the formula is changed so that it holds exactly the same result', 'The formula is turned into a fixed number', 'The worksheet is protected from any later changes'],
      'Replication copies the formula down a column with the references adjusted, so it is quicker than typing each formula and there are fewer mistakes.'),
    mc('worksheets', 'Which is a reason for splitting data over several worksheets in one workbook?',
      'To keep related information organised and stop one sheet becoming cluttered',
      ['To make the whole spreadsheet print on a single page without any scaling being needed', 'To change every formula into a function', 'To make the file smaller than one worksheet'],
      'Separate sheets (for example data, costs and information) keep the workbook tidy and easy to use.'),
    mc('worksheets', 'A BOOKINGS sheet uses a price from a PRICES sheet. When the price on PRICES changes, the BOOKINGS total changes too. What does this show?',
      'The sheets are linked, so data passes between them and updates automatically',
      ['The sheets have been merged into one single worksheet that holds every piece of the data', 'The BOOKINGS sheet is protected', 'The PRICES sheet has been replicated'],
      'Linked worksheets pass data between sheets, so the results update when the source value changes.'),
    mc('header', 'What is the purpose of a header in a spreadsheet?',
      'To show the same text, such as a name or title, at the top of every printed page',
      ['To work out the total of a column of numbers and show it at the foot of the page', 'To hide the data in a column', 'To check that a number is in range'],
      'A header prints the same text at the top of each page. A footer does the same at the bottom.'),
    mc('legend', 'What is the purpose of a chart legend?',
      'It shows what each colour or series in the chart represents', ['It shows the total of all the values that are plotted in the chart', 'It shows the formulae behind the chart', 'It sets the scale of the axes'],
      'The legend is a key that links each colour or pattern in the chart to a series name.'),
    mc('datetime', 'Which statement explains why an automatic date and time field is added to a worksheet?',
      'It always shows the current date and time, without anyone typing it in again',
      ['It stops other users from opening the file after the date and time shown has passed', 'It converts all the numbers to dates', 'It protects the formulae from being copied'],
      'An automatic field such as =NOW() updates itself, so a printout always shows when it was produced.'),
    mc('functions', 'Explain one reason why SUM is used rather than adding each cell with a plus sign.',
      'It adds a whole range quickly and updates if a value changes',
      ['It rounds each value to the nearest pound', 'It only adds the cells that are in bold', 'It copies the numbers into a new column and then adds up that column'],
      'SUM adds a range in one short formula and recalculates whenever a value in the range changes, so there are fewer errors than typing each cell.'),
    mc('functions', 'Describe how <code>=COUNTIF(C2:C21,C6)</code> works.',
      'It counts the cells in C2:C21 that hold the same value as cell C6',
      ['It counts every cell in the range C2:C21 that has anything at all in it', 'It adds up the values in C2:C21 that match C6', 'It counts the number of characters in C6'],
      'COUNTIF only counts the cells that meet its condition. Here the condition is "equal to the value in C6". COUNTA counts non-empty cells and SUMIF adds.'),
    mc('functions', 'Describe the purpose of the LEN function.',
      'It returns the number of characters in a cell, including spaces', ['It returns the number of cells that are used in a chosen range of cells', 'It returns the largest value in a range', 'It returns the width of a column'],
      'LEN counts the characters in the text of a cell, such as a name or code.'),
    ms('functions', 'Which of these statements about functions are correct?',
      ['AVERAGE returns the mean of a range', 'MAX returns the largest value in a range', 'PRODUCT multiplies the numbers it is given'],
      ['COUNTIF adds up the cells that match a condition', 'LEN returns the largest value in a cell'],
      'AVERAGE, MAX and PRODUCT are described correctly. COUNTIF counts matching cells (it does not add them) and LEN counts characters.')
  ];
  B['ICT-SS-05'] = { title: 'Spreadsheet theory: functions, references, named ranges and worksheets', items: ss05 };

  // ===================== ICT-SS-03 =====================
  var VEH = ['Compact', 'Estate', 'Minibus', 'Van', 'Coupe', 'Pickup'];
  function infoTable() {
    var names = sample(VEH, 5), rows = names.map(function (n) { return [n, rint(4, 14) * 10, rint(1, 8) * 5]; });
    return rows;
  }
  function infoHtml(rows) { return '<b>INFO worksheet</b>' + sheet(rows, 2, 3); }
  var ss03 = [
    G('vlookup-result', function () {
      var t = infoTable(), k = rint(0, 4), col = pick([2, 3]);
      return nm('vlookup-result', 'The INFO worksheet holds the hire rates. Cell B3 contains <code>' + t[k][0] + '</code> and cell C3 contains <code>=VLOOKUP(B3,INFO!$A$2:$C$6,' + col + ',FALSE)</code>.' + infoHtml(t) + 'What number does C3 display?',
        t[k][col - 1], '', 'VLOOKUP finds "' + t[k][0] + '" in the first column of the table and returns the value from column ' + col + ' of that row, which is ' + t[k][col - 1] + '.');
    }, 'sh-vl1'),
    G('vlookup-formula', function () {
      var t = infoTable(), col = pick([2, 3]), nm_ = col === 2 ? 'rate per day' : 'insurance cost';
      var right = '=VLOOKUP(B4,INFO!$A$2:$C$6,' + col + ',FALSE)';
      var w = ['=VLOOKUP(B4,INFO!$A$2:$C$6,' + (5 - col) + ',FALSE)', '=VLOOKUP(B4,INFO!A2:C6,' + col + ',FALSE)', '=VLOOKUP(B4,INFO!$A$2:$C$6,' + col + ')'];
      return mc('vlookup-formula', 'The vehicle type is in B4. The INFO worksheet table A2:C6 has Type in column A, Rate per day in column B and Insurance cost in column C. The vehicle types are not in alphabetical order and an exact match is needed. The formula will be copied down column D. Which formula correctly gets the <b>' + nm_ + '</b>?',
        right, w, 'The lookup range is locked with $ so it does not slide when copied, the column number is ' + col + ' for the ' + nm_ + ', and FALSE gives an exact match. The other formulae use the wrong column, a relative range or no FALSE.');
    }),
    G('vlookup-copy', function () {
      var r = rint(4, 7);
      var right = '=VLOOKUP(A' + r + ',F' + r + ':G' + (r + 4) + ',2,FALSE)';
      return mc('vlookup-copy', 'Cell C2 contains <code>=VLOOKUP(A2,F2:G6,2,FALSE)</code> with no $ signs. It is copied down to cell C' + r + '. Which formula is in C' + r + '?',
        right, ['=VLOOKUP(A' + r + ',F2:G6,2,FALSE)', '=VLOOKUP(A2,F2:G6,2,FALSE)', '=VLOOKUP(A' + r + ',F' + r + ':G6,2,FALSE)'],
        'Relative references move with the formula. Every part of the range moves down ' + (r - 2) + ' rows, so the table slides away from its data. This is why the lookup range needs absolute references such as $F$2:$G$6.');
    }),
    G('vlookup-column', function () {
      var s = rint(1, 3), n = rint(3, 5), target = rint(2, n), letters = [], i;
      for (i = 0; i < n; i++) letters.push(colLetter(s + i));
      return nm('vlookup-column', 'A lookup table is in the range <code>' + letters[0] + '2:' + letters[n - 1] + '9</code>. The lookup key is in column ' + letters[0] + '. The value to return is in column ' + letters[target - 1] + '. What column number should be typed in the VLOOKUP function?',
        target, '', 'The column number counts from the first column of the table range, not from column A. Column ' + letters[0] + ' is 1, so column ' + letters[target - 1] + ' is ' + target + '.');
    }),
    mc('vlookup-error', 'A VLOOKUP using FALSE shows #N/A for the code "XL5" even though the table is in the right place. What is the most likely cause?',
      'The code "XL5" is not found in the first column of the lookup table', ['The formula has too many brackets', 'The result column is formatted as currency', 'The sheet has been printed in landscape instead of portrait orientation'],
      'With FALSE, VLOOKUP needs an exact match in the first column of the table. If the value is not there, the error #N/A appears.'),
    mc('vlookup-error', 'What does the final argument FALSE (or 0) do in <code>=VLOOKUP(B3,INFO!$A$2:$C$6,2,FALSE)</code>?',
      'It makes VLOOKUP look for an exact match', ['It stops the formula from being copied down to other rows', 'It returns the result as text', 'It sorts the table first'],
      'FALSE tells VLOOKUP to find the exact key. Without it, an approximate match is used, which can return the wrong row.'),
    G('if-result', function () {
      var t = pick([1000, 1500, 2000]), v = t + rint(-6, 6) * 100;
      var ans = v > t ? 'Large' : 'Small';
      need(v !== t);
      return mc('if-result', 'Cell G4 holds ' + v + '. Cell H4 contains <code>=IF(G4&gt;' + t + ',"Large","Small")</code>. What does H4 display?', ans, [ans === 'Large' ? 'Small' : 'Large', 'TRUE', 'G4'],
        'The condition G4&gt;' + t + ' is ' + (v > t ? 'true' : 'false') + ' because ' + v + (v > t ? ' is greater than ' : ' is not greater than ') + t + ', so the formula displays ' + ans + '.');
    }),
    G('if-discount', function () {
      var rate = pick([5, 10, 15, 20]), lim = pick([200, 250, 300]), c = rint(18, 44) * 10 + pick([0, 5]);
      var res = c > lim ? R.roundDp(c * (1 - rate / 100), 2) : c;
      return nm('if-discount', 'Cell B8 holds the discount rate <code>' + rate + '%</code>. Cell C2 holds <code>' + c + '</code> and cell D2 contains <code>=IF(C2&gt;' + lim + ',C2*(1-$B$8),C2)</code>. What number does D2 display?', res, '',
        c > lim ? 'C2 (' + c + ') is more than ' + lim + ', so the discount applies: ' + c + ' × (1 - ' + rate / 100 + ') = ' + res.toFixed(2) + '.' : 'C2 (' + c + ') is not more than ' + lim + ', so there is no discount and D2 shows ' + c + '.', { tol: 0.005, display: res.toFixed(2) });
    }),
    G('if-build', function () {
      var d = rint(5, 14);
      var right = '=IF(E2&gt;' + d + ',"Late","")';
      return mc('if-build', 'Column E holds the number of days a booking is overdue. In column F, "Late" must show if the days are <b>more than ' + d + '</b>, otherwise the cell must be blank. Which formula, typed in F2, is correct?',
        right, ['=IF(E2&lt;' + d + ',"Late","")', '=IF(E2&gt;' + d + ',Late,"")', '=IF(E2&gt;=' + d + ',"Late","")'],
        'The condition is E2&gt;' + d + ' and the text must be in double quotes. "" gives a blank cell. &lt; is the wrong way round and &gt;= would include ' + d + ' days, which is not "more than".');
    }),
    mc('if-build', 'In the formula <code>=IF(D5&gt;=60,"Pass","Fail")</code>, which part is the value returned when the condition is false?',
      '"Fail"', ['"Pass"', 'D5&gt;=60', '60'], 'IF has three parts: the condition, the value if true and the value if false. "Fail" is the third part.'),
    G('if-sum', function () {
      var a = rint(20, 60), b = rint(20, 60), c = rint(20, 60), pass = pick([100, 120, 140]), s = a + b + c;
      need(s !== pass);
      var ans = s >= pass ? 'Pass' : 'Fail';
      return mc('if-sum', 'Cells B2, C2 and D2 hold ' + a + ', ' + b + ' and ' + c + '. Cell E2 contains <code>=IF(SUM(B2:D2)&gt;=' + pass + ',"Pass","Fail")</code>. What does E2 display?', ans, [ans === 'Pass' ? 'Fail' : 'Pass', String(s), 'SUM'],
        'SUM(B2:D2) = ' + a + ' + ' + b + ' + ' + c + ' = ' + s + '. That is ' + (s >= pass ? 'at least ' : 'less than ') + pass + ', so the formula displays ' + ans + '.');
    }),
    G('countif-formula', function () {
      var f = pick(['Large SUV', 'Minibus', 'Convertible']), r = rint(30, 60);
      var right = '=COUNTIF(C4:C' + r + ',"' + f + '")';
      return mc('countif-formula', 'The vehicle types are in cells C4 to C' + r + '. Which formula counts how many bookings are for a <b>' + f + '</b>?',
        right, ['=SUM(C4:C' + r + ',"' + f + '")', '=COUNTIF("' + f + '",C4:C' + r + ')', '=COUNTIF(C4:C' + (r - 1) + ',"' + f + '")'],
        'COUNTIF takes the range first and then the condition in quotes. The range must run to the last record, C' + r + ', or one booking is missed.');
    }),
    G('countif-result', function () {
      var types = ['Small', 'Large', 'Premium', 'Standard'], v = [], i; for (i = 0; i < 10; i++) v.push(pick(types));
      var T = pick(types), c = v.filter(function (x) { return x === T; }).length; need(c >= 2 && c <= 5);
      return nm('countif-result', 'The cells C2 to C11 hold: ' + v.join(', ') + '. What result does <code>=COUNTIF(C2:C11,"' + T + '")</code> give?', c, '',
        'COUNTIF counts the cells in the range that equal "' + T + '". There are ' + c + ' of them.');
    }),
    G('sum-range', function () {
      var n = rint(20, 45), first = 3, last = first + n - 1;
      return mc('sum-range', 'The data records are in rows ' + first + ' to ' + last + ' of column G. Which formula gives the total of all the records?', '=SUM(G' + first + ':G' + last + ')',
        ['=SUM(G' + (first + 1) + ':G' + last + ')', '=SUM(G' + first + ':G' + (last - 1) + ')', '=SUM(G' + first + ',G' + last + ')'],
        'The range must start at the first record and end at the last one. The other formulae miss the first record, miss the last record, or add only the two end cells.');
    }),
    G('summary-functions', function () {
      var rows = [], i; for (i = 0; i < 6; i++) rows.push({ r: rint(5, 20) * 5, d: rint(2, 8) });
      var tot = rows.map(function (x) { return x.r * x.d; }), fn = pick(['MAX', 'MIN']);
      var ans = fn === 'MAX' ? Math.max.apply(null, tot) : Math.min.apply(null, tot);
      return nm('summary-functions', 'Each row shows a daily rate and a number of days.' + sheet(rows.map(function (x, k) { return [x.r, x.d, '=A' + (k + 2) + '*B' + (k + 2)]; }), 2, 3) + 'Column C works out the cost of each hire. What does <code>=' + fn + '(C2:C7)</code> display?',
        ans, '', 'The costs are ' + tot.join(', ') + '. ' + fn + ' returns the ' + (fn === 'MAX' ? 'largest' : 'smallest') + ' of them, ' + ans + '.');
    }, 'sh-hire'),
    G('formula-order', function () {
      var b = rint(2, 9), c = rint(2, 9), d = rint(2, 9), brackets = pick([true, false]);
      var f = brackets ? '=(B2+C2)*D2' : '=B2+C2*D2', res = brackets ? (b + c) * d : b + c * d;
      return nm('formula-order', 'Cells B2, C2 and D2 hold ' + b + ', ' + c + ' and ' + d + '. What does <code>' + f + '</code> display?', res, '',
        brackets ? 'Brackets are worked out first: (' + b + ' + ' + c + ') × ' + d + ' = ' + res + '.' : 'Multiplication is done before addition: ' + c + ' × ' + d + ' = ' + (c * d) + ', then ' + b + ' + ' + (c * d) + ' = ' + res + '.');
    }),
    G('percentage', function () {
      var p = pick([5, 10, 15, 20, 25]), x = rint(4, 40) * 5;
      var res = R.roundDp(x * (1 + p / 100), 2);
      return nm('percentage', 'Cell B1 holds the VAT rate <code>' + p + '%</code> and cell B4 holds the price <code>' + x + '</code>. Cell C4 contains <code>=B4*(1+$B$1)</code>. What number does C4 display?', res, '',
        'The rate is ' + p / 100 + ', so B4 × (1 + ' + p / 100 + ') = ' + x + ' × ' + (1 + p / 100) + ' = ' + res.toFixed(2) + '.', { tol: 0.005, display: res.toFixed(2) });
    }),
    G('percentage', function () {
      var t = rint(8, 20) * 10, part = rint(1, 7) * 10 + rint(0, 1) * 5; need(part < t);
      var res = R.roundDp(part / t * 100, 1);
      return nm('percentage', 'Cell B2 holds ' + part + ' and the total in cell B10 is ' + t + '. Cell C2 contains <code>=B2/$B$10*100</code>. What number does C2 display, rounded to 1 decimal place?', res, '',
        part + ' ÷ ' + t + ' × 100 = ' + R.roundDp(part / t * 100, 4) + ', which is ' + res + ' to 1 decimal place.', { tol: 0.04, display: String(res) });
    }),
    G('cost-formula', function () {
      var r = rint(5, 20) * 5, d = rint(2, 9), ins = rint(2, 9) * 10, k = pick([0, 1]);
      var res = k ? r * d + ins : r * (d) + ins * d;
      return nm('cost-formula', k ? 'The daily rate is ' + r + ', the hire is for ' + d + ' days and the insurance cost is a single charge of ' + ins + ' for the whole hire. A formula <code>=(B2*C2)+D2</code> uses B2 for the rate, C2 for the days and D2 for the insurance. What is the total cost?'
        : 'The daily rate is ' + r + ' and the insurance is ' + ins + ' per day. The hire is for ' + d + ' days. A formula <code>=(B2+D2)*C2</code> uses B2 for the rate, C2 for the days and D2 for the daily insurance. What is the total cost?', res, '',
        k ? '(' + r + ' × ' + d + ') + ' + ins + ' = ' + (r * d) + ' + ' + ins + ' = ' + res + '. The insurance is added once, not multiplied by the days.' : '(' + r + ' + ' + ins + ') × ' + d + ' = ' + (r + ins) + ' × ' + d + ' = ' + (r + ins) * d + '.');
    }),
    G('percentage', function () {
      var c = rint(12, 60) * 5, rate = pick([5, 10, 20]);
      var res = R.roundDp(c - c * rate / 100, 2);
      return nm('percentage', 'Cell B8 holds a discount rate of <code>' + rate + '%</code>. A price of <code>' + c + '</code> is in C3. Cell D3 contains <code>=C3-(C3*$B$8)</code>. What number does D3 display?', res, '',
        'The discount is ' + c + ' × ' + rate / 100 + ' = ' + R.roundDp(c * rate / 100, 2) + ', so ' + c + ' - ' + R.roundDp(c * rate / 100, 2) + ' = ' + res.toFixed(2) + '.', { tol: 0.005, display: res.toFixed(2) });
    }),
    mc('references', 'The discount rate is stored in cell B8. In the IF formula it should be used as:',
      'A reference to the cell, such as $B$8', ['The typed number 5%', 'The typed number 0.05', 'The word "discount" typed in quotation marks'],
      'Using a cell reference means that if the rate in B8 changes, every result updates. An absolute reference stops it moving when the formula is replicated.'),
    mc('references', 'A formula multiplies each price by a rate in F1 and is replicated down column D. Why must F1 be written as $F$1?',
      'So the reference to F1 stays fixed in every copy of the formula', ['So the price is rounded in every copy', 'So that the formula can only ever be used in row 2 of the whole worksheet', 'So the formula returns text'],
      'Without $ the reference to F1 would move down one row in each copy, and would point at empty cells.'),
    mc('replication', 'A formula has been entered in the first row of a column of 36 records. What should be done next?',
      'Replicate the formula to the last record and check the last answer is sensible', ['Retype the formula 35 times', 'Copy only the first ten rows', 'Delete the formula and type the answers in as numbers so they cannot change by mistake'],
      'Dragging the fill handle copies the formula to every row, adjusting relative references. Checking the last row shows the replication worked.'),
    mc('if-build', 'A student writes <code>=IF(G4&lt;1500,"High","Low")</code> to show "High" when G4 is <b>more than</b> 1500. What is wrong?',
      'The comparison is the wrong way round', ['The quotation marks should be removed', 'The formula needs a VLOOKUP', 'The cell should be formatted as currency'],
      'G4&lt;1500 tests for fewer than 1500. "More than" needs G4&gt;1500.'),
    mc('if-build', 'Which part of an IF formula must be in double quotes when it is a message such as Late?',
      'The text that is to be displayed', ['The cell references', 'The comparison operator, such as the greater than sign', 'The brackets'],
      'Text results must be in double quotes. Cell references and numbers are not.'),
    mc('formula-structure', 'The total cost must update if the rate in column B changes. Which is the best way to write the formula in D2?',
      '=B2*C2, using cell references', ['=450*3, typing the numbers into the formula', '=D2, using the result', '="B2*C2", in quotation marks'],
      'Using cell references means the answer recalculates whenever the data changes. Typed numbers would stay the same.')
  ];
  B['ICT-SS-03'] = { title: 'Spreadsheet: lookup, IF, SUM, COUNTIF and replication', items: ss03 };

  // ===================== ICT-SS-07 =====================
  var CH = [
    { s: 'compare the number of tickets sold for five different shows', t: 'Column chart', why: 'compares amounts between categories' },
    { s: 'show how the average monthly temperature of a town changed over twelve months', t: 'Line chart', why: 'shows change over time' },
    { s: 'show what share of a school\'s budget is spent on each of six departments', t: 'Pie chart', why: 'shows parts of a whole' },
    { s: 'compare the heights of eight different bridges', t: 'Bar chart', why: 'compares amounts between categories' },
    { s: 'show how the temperature at a seaside resort changed hour by hour during one day', t: 'Line chart', why: 'shows change over time' },
    { s: 'show the percentage of visitors who arrive by car, train, bus or on foot', t: 'Pie chart', why: 'shows parts of a whole' }];
  var ss07 = [
    G('chart-type', function () {
      var c = pick(CH), types = ['Column chart', 'Line chart', 'Pie chart', 'Bar chart'];
      var wr = types.filter(function (x) { return x !== c.t && !(c.t === 'Column chart' && x === 'Bar chart') && !(c.t === 'Bar chart' && x === 'Column chart'); });
      return mc('chart-type', 'A chart is needed to ' + c.s + '. Which type of chart is the most suitable?', c.t, wr.concat(wr.length < 3 ? ['Scatter graph'] : []).slice(0, 3),
        c.t + ' is suitable because it ' + c.why + '. A line chart is for change over time, a pie chart for parts of a whole, and column or bar charts for comparing categories.');
    }),
    G('chart-type', function () {
      var s = pick([
        { s: 'the heights of six mountains', w: 'the heights are not parts of one whole' },
        { s: 'the temperature of five different cities on one day', w: 'the temperatures are not parts of one whole' },
        { s: 'the lengths of seven rivers', w: 'the lengths are not parts of one whole' },
        { s: 'the prices of eight laptop models', w: 'the prices are not parts of one whole' }]);
      return mc('chart-type', 'Which chart type is <b>not</b> suitable for showing ' + s.s + '?', 'Pie chart', ['Column chart', 'Bar chart'],
        'Pie chart is unsuitable because ' + s.w + '. A column or bar chart compares separate categories.');
    }),
    mc('chart-type', 'Which chart is best for showing how two measured values, such as hours revised and test mark, are related?',
      'Scatter graph', ['Pie chart', 'Column chart of totals', 'Bar chart of names'],
      'A scatter graph plots pairs of values so a pattern, with a possible trend line, can be seen. Pie charts show parts of a whole.'),
    mc('data-selection', 'A worksheet has Treatment in column A, Price in column B, Number sold in column C and Staff in column D. A chart of Treatment against Number sold is needed. Which selection is correct?',
      'Select the Treatment column, then hold Ctrl and select the Number sold column', ['Select all four columns, A to D, and then insert the chart', 'Select the Price column and the Number sold column and then insert the chart from them', 'Select only column C'],
      'The chart needs the category labels (column A) and the values (column C). Hold Ctrl to select columns that are not next to each other.'),
    G('data-selection', function () {
      var n = rint(1, 4), names = ['Sales', 'Costs', 'Profit', 'Refunds'];
      var cols = names.slice(0, n);
      return nm('data-selection', 'Rows 2 to 6 hold monthly figures. Column A holds the month names and ' + (n === 1 ? 'column B holds sales' : 'columns B to ' + colLetter(n + 1) + ' hold ' + cols.join(', ').toLowerCase()) + '. A column chart is created by selecting A1:' + colLetter(n + 1) + '6, including the headings. How many data series does the chart contain?',
        n, '', 'The month names in column A are the category labels, not a series. Each of the other columns (' + cols.join(', ') + ') is one series, so the chart has ' + n + ' data series.');
    }),
    mc('data-selection', 'A student selects A2:C9 including the Total row at the bottom of the data. The chart has one huge column and several small ones. What is wrong?',
      'The Total row was included, so it was charted as another category', ['The chart type should be a pie chart', 'The axis titles are missing so the reader cannot tell what the columns show', 'The data labels are inside the columns'],
      'Totals should not be charted with the individual values because they are much larger. Select only the labels and values needed.'),
    G('title', function () {
      var t = pick([
        { good: 'Number of facial treatments sold', bad: ['Chart 1', 'Treatments', 'Sheet 2 data'], d: 'says what is shown' },
        { good: 'Monthly rainfall at Greystone in 2025', bad: ['Rainfall', 'Graph', 'Column chart'], d: 'says what, where and when' },
        { good: 'Share of the school budget by department', bad: ['Pie', 'Money', 'Chart title'], d: 'says what the parts are' },
        { good: 'Tickets sold for each show in May', bad: ['Shows', 'Series 1', 'Tickets'], d: 'says what is counted and for which items' }]);
      return mc('title', 'Which is the most suitable title for the chart?', t.good, t.bad, '"' + t.good + '" ' + t.d + '. The other titles are too vague to tell the reader what the chart shows.');
    }),
    G('axis-titles', function () {
      var p = pick([
        { x: 'Type of treatment', y: 'Number sold' }, { x: 'Month', y: 'Rainfall (mm)' }, { x: 'Show', y: 'Tickets sold' }, { x: 'Department', y: 'Budget (£)' }, { x: 'Player', y: 'Goals scored' }]);
      return mc('axis-titles', 'A column chart shows the categories along the bottom (horizontal) axis and the values up the side (vertical) axis. Which pair of axis titles is correct?',
        'X axis: ' + p.x + '; Y axis: ' + p.y, ['X axis: ' + p.y + '; Y axis: ' + p.x, 'X axis: X; Y axis: Y', 'X axis: Series 1; Y axis: Chart'],
        'The horizontal axis names the categories (' + p.x + ') and the vertical axis names the values and their unit (' + p.y + '). Labels such as X and Y are too vague.');
    }),
    mc('axis-titles', 'Which chart has appropriate axis titles?',
      'A chart with "Month" under the bottom axis and "Rainfall (mm)" beside the vertical axis', ['A chart with only the bottom axis labelled and nothing at all beside the vertical axis', 'A chart with the generic titles "X" for one axis and "Y" for the other', 'A chart with the main chart title copied onto both of its axes'],
      'Both axes need a title that names the item and, for values, the unit. Missing, vague or repeated titles do not earn the mark.'),
    mc('legend', 'A chart shows the sales of two products for each month as two sets of columns. What must be added so the reader knows which colour is which?',
      'A legend with the series names', ['A trend line', 'A second chart title', 'A data table in the next worksheet'],
      'When there are two or more series, a legend (key) with appropriate series names explains each colour.'),
    mc('legend', 'A chart shows one set of values and the legend says "Series1". How should this be improved?',
      'Edit the series name in the chart\'s data settings so it describes the data', ['Delete the chart title, because it is repeated in the legend', 'Change the chart to a scatter graph so that the legend is removed', 'Use a much bigger font size for the numbers on the axis scale'],
      'Series names can be edited in the chart\'s data settings, so the legend explains what the values are.'),
    mc('data-labels', 'The task says the chart must show the value above each column. What should be added?',
      'Data labels showing the values', ['A trend line', 'A major gridline across the chart', 'A legend'],
      'Data labels print the value on or beside each column or pie slice.'),
    mc('data-labels', 'A pie chart must show the percentage of each slice. What should be set?',
      'Data labels that show the percentage', ['A horizontal axis title for the bottom of the chart', 'Minor gridlines', 'A secondary axis'],
      'Pie charts have no axes. Data labels can show the percentage, and the legend or category labels name the slices.'),
    mc('data-labels', 'The task says the data labels must be placed inside the column at the top, with white text on a dark background. Where are these settings made?',
      'The formatting options for the data labels', ['The formatting options for the axis', 'The page setup options for printing', 'The options for choosing the chart type'],
      'Label position, text colour and background fill are all set in the formatting options for the data labels.'),
    mc('formatting', 'The task says the columns must have a visible 2pt border. Which setting does this?',
      'Format the data series and set a solid border line of width 2pt', ['Format the chart area and set a solid fill colour for it', 'Format the axis and change how its numbers are shown', 'Change the page setup so that titles print on every page'],
      'The border of the columns belongs to the data series, so format the data series and set a solid line of width 2pt.'),
    mc('formatting', 'The task asks for major and minor gridlines on a chart. Where are they added?',
      'Add them as chart elements in the chart\'s own formatting options', ['In the header and footer settings of the page setup', 'In the page setup, with the print option for gridlines on', 'In the cell border settings for the worksheet'],
      'Chart gridlines are chart elements. Printing the worksheet gridlines is a different setting.'),
    mc('filter-first', 'A worksheet is filtered so that only the rows for one treatment type are visible, and a column chart is then created from the data. What will the chart show?',
      'Only the rows that are visible after the filter', ['All the rows of the worksheet, including the ones hidden by the filter', 'Only the heading row', 'The rows that were filtered out'],
      'Charts normally show only visible cells, so filtering first means only the filtered data is charted.'),
    mc('filter-first', 'A student creates a chart of all treatments before filtering, when the task says to chart only the facials. What is the problem?',
      'The chart includes data that should have been left out', ['The chart has no title, so the reader cannot tell what it shows', 'The axes are in the wrong order', 'The legend is too small'],
      'The task needs a filter first and a chart from the filtered data. Charting everything shows extra data.'),
    mc('size', 'A chart pasted into a document is so small that the axis titles and numbers cannot be read. What should be done?',
      'Make the chart larger before pasting it, so all its text is readable', ['Delete the axis titles', 'Change the chart to a pie chart', 'Print it at the bottom of the page in a smaller font size so it fits'],
      'The chart must be easy to read. Enlarge it or its fonts so every title, label and value can be read.'),
    mc('trend', 'What is the purpose of adding a trend line to a scatter graph or line chart?',
      'To show the general direction of the data', ['To show the exact value of every point plotted on the chart', 'To explain what each colour means', 'To give the chart a title'],
      'A trend line is a line of best fit that shows whether values are generally rising, falling or staying level.'),
    mc('scale', 'A column chart has values up to 80 but the vertical axis goes up to 1000. What problem does this cause and how can it be fixed?',
      'The columns look very short, so the maximum of the axis scale should be reduced', ['The columns look too long, so the axis title should be deleted from the chart', 'The legend is hidden, so the series should be renamed', 'The title is too long, so the chart should be a pie chart'],
      'The axis scale can be set so that the data fills the chart, making the differences easy to see.'),
    ms('formatting', 'Which of these should a well-formatted chart usually include?',
      ['A suitable title', 'Titles for both axes', 'A legend when there is more than one series', 'Labels or scale that make the values easy to read'],
      ['A 3-D effect added to every chart', 'Every column of the worksheet, whether needed or not'],
      'A title, axis titles, a legend for several series and readable values are expected. A 3-D effect and extra unrelated data make a chart harder to read.'),
    mc('chart-type', 'A worksheet column lists the percentage length of each type of ski run. Which chart shows these as parts of a whole, with the percentages labelled?',
      'A pie chart with percentage data labels', ['A line chart with a trend line for each slice', 'A scatter graph with gridlines', 'A column chart with no title'],
      'The percentages are parts of a whole, so a pie chart with percentage labels is the best choice.')
  ];
  B['ICT-SS-07'] = { title: 'Spreadsheet: create and format charts', items: ss07 };
})();
