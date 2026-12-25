// Invented letters used while the reader was being built. want: what a careful person would write down.
// null means "the letter does not say it". Money is per year for tuition and per month for living.
// Length: whole months, plus one when more than a week is left over, because the rent for that month has to be paid too.
module.exports = [
{ id: 'sample', want: { currency: 'EUR', tuition: 7200, living: 780, months: 10 }, text: `Dear student,

We are pleased to offer you a place on our one-year course. Teaching starts on 1 September 2027 and ends on 30 June 2028.

The tuition fee for the year is €7,200, payable in two equal parts. Students usually need about €780 a month for rent, food and transport.

Admissions Office` },
{ id: 'uk-deposit', want: { currency: 'GBP', tuition: 19500, living: 1171, months: 12 }, text: `Dear applicant,

Congratulations! I am delighted to confirm your unconditional offer for MSc Data Analytics. The course begins on 20 September 2027 and finishes on 16 September 2028.

Tuition fee: £19,500. To secure your place, please pay a deposit of £4,000 by 30 June 2027. The deposit is deducted from your tuition fee.

UK Visas and Immigration expects students outside London to show £1,171 per month for living costs.

Yours sincerely,
International Admissions` },
{ id: 'germany-free', want: { currency: 'EUR', tuition: 0, living: 992, months: 9 }, text: `Dear student,

Thank you for your application. You have been admitted to the Master's programme in Mechanical Engineering.

There are no tuition fees at our university. Every student pays a semester contribution of €312.50, which includes the public transport ticket. For the visa you must prove that you have €992 a month for living expenses.

Lectures start on 11 October 2027 and end on 14 July 2028. Please enrol online by 15 August 2027.` },
{ id: 'netherlands-two-fees', want: { currency: 'EUR', tuition: 15400, living: 1300, months: 10 }, text: `Dear candidate,

We are happy to inform you that you have been admitted to the Bachelor's programme in International Business. The academic year runs from 1 September 2027 to 7 July 2028.

As a non-EU student you pay the institutional tuition fee of €15,400 per year. A one-time application fee of €100 is not refundable.

We advise you to budget between €1,000 and €1,300 a month for housing, food, insurance and books.` },
{ id: 'poland-semester', want: { currency: 'EUR', tuition: 4600, living: 650, months: 9 }, text: `Dear Candidate,

we are pleased to inform you that you have been accepted for first-year studies in Computer Science taught in English. The tuition fee amounts to 2,300 EUR per semester and should be paid before the beginning of each semester. The registration fee of 200 EUR is paid once.

The average cost of living in Krakow is about 650 EUR per month. The winter semester starts on October 1, 2027, the summer semester ends on June 30, 2028.` },
{ id: 'usa-table', want: { currency: 'USD', tuition: 38450, living: 1590, months: 9 }, text: `Dear Student,

The Office of Admission is pleased to offer you a place in the Class of 2031. The estimated cost of attendance for the 2027-2028 academic year is as follows:

Tuition and fees  $38,450
Room and board  $14,310
Books and supplies  $1,100
Total  $53,860

Classes begin on August 23, 2027 and end on May 12, 2028. A $300 enrollment deposit is due by May 1, 2027.` },
{ id: 'canada', want: { currency: 'CAD', tuition: 19875, living: 1650, months: 8 }, text: `LETTER OF ACCEPTANCE

Program: Diploma in Graphic Design
Program start date: September 7, 2027
Program end date: April 28, 2028
Tuition for two semesters: CAD 19,875
Health insurance: CAD 850 per year

We recommend that you budget approximately CAD 1,650 per month for accommodation, food and transportation. This letter is valid until August 20, 2027.` },
{ id: 'japan', want: { currency: 'JPY', tuition: 535800, living: 95000, months: 12 }, text: `Notice of Admission

You have passed the entrance examination. Please complete the enrollment procedure by February 18, 2027.

Admission fee: 282,000 yen (payable once)
Tuition: 535,800 yen per year

Students in our city spend on average 95,000 yen a month on living. The school year begins on April 1, 2027 and ends on March 31, 2028.` },
{ id: 'czech', want: { currency: 'CZK', tuition: 115000, living: 14000, months: 10 }, text: `Dear applicant,

I am writing to confirm that you have been admitted to the study programme Economics and Finance.

The tuition fee for the academic year 2027/2028 is CZK 115,000. The application fee of CZK 690 has already been paid. Monthly living costs of a student in Brno amount to approx. CZK 14,000.

The academic year begins on 20 September 2027 and ends on 30 June 2028.` },
{ id: 'switzerland-range', want: { currency: 'CHF', tuition: 1460, living: 2200, months: 9 }, text: `Confirmation of admission

Tuition fees are CHF 730 per semester. In addition, a compulsory fee of CHF 74 is charged for student associations and sports.

Please plan CHF 1,900-2,200 per month for rent, health insurance, meals and leisure.

The autumn semester starts on 20 September 2027. The spring semester ends on 2 June 2028.` },
{ id: 'only-dates', want: { currency: null, tuition: null, living: null, months: 10 }, text: `Dear student,

We confirm that you have been accepted as an exchange student. The study period is from 1 September 2027 to 30 June 2028. You will receive information about your timetable and accommodation in a separate message.

Welcome Desk` },
{ id: 'no-living', want: { currency: 'EUR', tuition: 9800, living: null, months: 9 }, text: `Dear Ms Applicant,

On behalf of the Faculty of Arts I am pleased to offer you a place on the MA in Art History. Annual tuition is EUR 9,800. A non-refundable deposit of EUR 1,000 is due by 1 June 2027.

Courses begin on 13 September 2027 and end on 9 June 2028. We look forward to welcoming you.` },
{ id: 'scholarship', want: { currency: 'EUR', tuition: 9500, living: 850, months: 10 }, text: `Dear student,

We are delighted to offer you admission to the MSc in Public Policy. The annual tuition fee is €9,500. In recognition of your results you have been awarded a scholarship of €3,500.

Our students report living costs of around €850 per month. Classes start on 6 September 2027, and the final exams end on 2 July 2028.` },
{ id: 'two-years', want: { currency: 'EUR', tuition: 7900, living: 850, months: null }, text: `Dear applicant,

You have been admitted to our two-year Master's programme in Biotechnology. The programme runs from 4 September 2027 to 30 June 2029.

The tuition fee is €7,900 per year (€15,800 in total). For rent, food and transport you should expect to spend €850 a month.` },
{ id: 'sweden', want: { currency: 'SEK', tuition: 140000, living: 10656, months: 9 }, text: `Notification of selection results

You have been offered a place on the programme Sustainable Development. The tuition fee is SEK 140,000 per academic year. The first instalment of SEK 70,000 must be paid by 1 June 2027.

To get a residence permit you need to show that you can support yourself with SEK 10,656 per month. The autumn semester starts on 30 August 2027 and the spring semester ends on 4 June 2028.` },
{ id: 'australia', want: { currency: 'AUD', tuition: 41200, living: 2480, months: 9 }, text: `LETTER OF OFFER

Course: Bachelor of Nursing
Commencement date: 28 February 2028
Completion date of the first year: 24 November 2028
Indicative annual fee: A$41,200
Overseas Student Health Cover: A$650

The Department of Home Affairs estimates living costs of A$2,480 a month for a single student in Australia.` },
{ id: 'prep-course', want: { currency: 'EUR', tuition: 3900, living: 620, months: 10 }, text: `Dear student,

your place on our 10-month language and preparatory course is reserved. The price of the whole course is 3,900 EUR. You can stay with a host family with half board for 620 EUR per month.

The course begins in September 2027. Please transfer 500 EUR within two weeks to confirm your booking; this sum is part of the price.` },
{ id: 'turkey-usd', want: { currency: 'USD', tuition: 4500, living: 700, months: 9 }, text: `Dear candidate,

You have been admitted to the Faculty of Architecture. The annual tuition fee for international students is 4,500 USD and can be paid in two instalments of 2,250 USD.

A student in Ankara spends between 500 and 700 USD a month on dormitory, meals and transport. Classes begin on 22 September 2027 and the spring term ends on 9 June 2028.` },
{ id: 'hungary-slash', want: { currency: 'EUR', tuition: 7400, living: 600, months: 10 }, text: `CONDITIONAL LETTER OF ADMISSION

Tuition fee: EUR 3,700/semester
Entrance exam fee: EUR 150
Estimated living costs: EUR 500-600/month
Academic year: 6 September 2027 - 30 June 2028

The letter becomes final after we receive the tuition fee for the first semester. Deadline for payment: 15 July 2027.` },
{ id: 'informal', want: { currency: 'EUR', tuition: 6800, living: 900, months: 10 }, text: `Hi!

Good news: you're in. Fees are 6.800 € a year, and we need the first half by 15 August. Most of our students get by on 900 € monthly.

We start on 13/09/2027 and wrap up on 25/06/2028. Write to us if anything is unclear.` },
{ id: 'korea', want: { currency: 'KRW', tuition: 9700000, living: 900000, months: 10 }, text: `Certificate of Admission

Tuition: KRW 4,850,000 per semester
Dormitory (optional): KRW 1,200,000 per semester
Period of study: 2 March 2028 - 22 December 2028

International students are advised to prepare about KRW 900,000 per month for living expenses.` },
{ id: 'new-zealand-week', want: { currency: 'NZD', tuition: 32000, living: 1950, months: 9 }, text: `Offer of Place

We are pleased to offer you a place in the Graduate Diploma in Teaching in Auckland, New Zealand. The course fee is $32,000 for the year. A student levy of $920 also applies.

You will need around $450 per week for rent, groceries and buses. Your course starts on 21 February 2028 and ends on 10 November 2028.` },
{ id: 'uk-long', want: { currency: 'GBP', tuition: 23750, living: 1529, months: 12 }, text: `Dear applicant,

Thank you for choosing our university. Following the review of your documents I am pleased to make you an offer of a place on the full-time MA in Film Studies at our London campus.

Before you can enrol you must provide proof of English at IELTS 6.5. Please upload your certificate by 31 July 2027.

Your fees
The overseas tuition fee for 2027/28 is £23,750. A deposit of £5,000 is required before we can issue your Confirmation of Acceptance for Studies. Alumni receive a discount of £2,000.

Your visa
The student visa costs £524 and the Immigration Health Surcharge is £776 per year. You have to show that you can cover living costs in London of £1,529 for each month of your course.

Your dates
Induction week begins on 13 September 2027. Teaching begins on 20 September 2027. Your course ends on 8 September 2028.

We look forward to meeting you.` },
{ id: 'italy-year-living', want: { currency: 'EUR', tuition: 2800, living: 900, months: 10 }, text: `Dear student,

we are glad to inform you that you have been admitted to the degree course in Economics. The tuition fee is €2,800 per year. The regional tax of €156 is due at enrolment.

The visa office requires proof of €10,800 per year for living expenses. Lessons start on 20 September 2027 and the exam session closes on 22 July 2028.` },
{ id: 'ireland', want: { currency: 'EUR', tuition: 16500, living: 1333, months: 9 }, text: `Dear applicant,

Following your recent application, the School of Business is pleased to offer you a place on the BA in Marketing, commencing 13 September 2027 and concluding on 2 June 2028.

The fee for students from outside the EU is €16,500 per annum. We estimate that a student will spend up to €12,000 per academic year on accommodation, food and travel.

To accept, please pay €1,500 through the applicant portal before 1 July 2027.` },
{ id: 'finland', want: { currency: 'EUR', tuition: 10000, living: 900, months: 9 }, text: `Decision on admission

You have been selected for the Bachelor's Degree Programme in Tourism. The annual tuition fee is 10,000 euros. Students who pay by 15 June 2027 receive an early bird discount of 1,000 euros.

A student needs approximately 700 to 900 euros per month to cover living costs in Finland. The academic year is from 1 September 2027 to 31 May 2028.` },
{ id: 'norway-free', want: { currency: 'NOK', tuition: 0, living: 14500, months: 10 }, text: `Dear student,

We are happy to welcome you as an exchange student. You do not have to pay tuition, but there is a semester fee of NOK 650 to the student welfare organisation.

You should expect to spend about NOK 14,500 each month on housing, food and transport.

Orientation days begin on 12 August 2027. The last day of the spring semester is 16 June 2028.` },
{ id: 'denmark', want: { currency: 'DKK', tuition: 104000, living: 8000, months: 10 }, text: `Letter of admission

Programme: BSc in Architectural Technology
Start of studies: 23 August 2027
End of first year: 23 June 2028
Tuition fee: DKK 52,000 per semester
Cost of living: DKK 6,500 to 8,000 per month

Your place will be cancelled if we do not receive the first instalment by 25 June 2027.` },
{ id: 'singapore', want: { currency: 'SGD', tuition: 38200, living: 1900, months: 10 }, text: `Dear candidate,

It gives me great pleasure to offer you admission to the Bachelor of Computing programme. The tuition fee payable by international students is S$38,200 per academic year. A miscellaneous student fee of S$270 is charged as well.

Based on our survey, students in shared flats spend S$1,900 monthly. The academic year starts on August 2, 2027 and finishes on May 13, 2028.` },
{ id: 'hongkong', want: { currency: 'HKD', tuition: 182000, living: 9500, months: 9 }, text: `Offer of Admission

Programme fee (one year, full-time): HK$182,000
Deposit payable on acceptance: HK$40,000
Caution money: HK$500

For your student visa you must show that you can meet living expenses of around HK$9,500 per month in Hong Kong. The first class is on 6 September 2027 and the programme ends on 31 May 2028.` },
{ id: 'malaysia', want: { currency: 'MYR', tuition: 28000, living: 1800, months: 10 }, text: `Dear student,

Congratulations on your admission to the Bachelor of Accounting. Your tuition is RM 28,000 per year. The visa processing fee is RM 1,050.

Living in Kuala Lumpur costs an average student RM 1,800 a month. The year opens on 4 October 2027 and closes on 28 July 2028.` },
{ id: 'taiwan', want: { currency: 'TWD', tuition: 104000, living: 15000, months: 10 }, text: `Admission Notice

We are pleased to inform you that you have been admitted to the Department of Chinese Literature. Tuition and fees are NT$52,000 per semester. We suggest preparing NT$15,000 per month for living expenses.

The fall semester begins on September 13, 2027. The spring semester ends on June 30, 2028.` },
{ id: 'china', want: { currency: 'CNY', tuition: 24000, living: 3000, months: 10 }, text: `Admission Letter

You are admitted as a language student for one academic year, from September 5, 2027 to July 5, 2028.

Tuition: RMB 24,000 per year
Registration fee: RMB 400
Medical insurance: RMB 800 per year

Living costs in Chengdu are about RMB 3,000 per month. Please bring this letter to the visa office.` },
{ id: 'uk-college', want: { currency: 'GBP', tuition: 17250, living: 1171, months: 9 }, text: `Hello,

I'm writing with good news: we'd love you to join us for the International Foundation Year. It starts on Monday 20 September 2027 and ends on Friday 16 June 2028.

The course fee is £17,250. You can pay half on arrival and the other half in January. We take off £750 if you pay everything at once.

The Home Office asks for £1,171 a month in your bank account for food, rent and everything else.

Do write back if you have questions.` },
{ id: 'usa-semester', want: { currency: 'USD', tuition: 28400, living: 1350, months: 9 }, text: `Dear Admitted Student,

Welcome to the College of Engineering! Tuition for international undergraduates is $14,200 per semester. Mandatory student fees add $640 per semester.

Plan on roughly $1,350 per month for housing and meals. Fall classes start on August 30, 2027. Spring final exams end on May 19, 2028.` },
{ id: 'spain', want: { currency: 'EUR', tuition: 4200, living: 950, months: 9 }, text: `Dear student,

Your enrolment in the one-year Spanish Language and Culture programme is confirmed. The total price of the programme is 4.200 €. Books are not included and cost about 120 €.

A room in a shared flat, food and transport come to around 950 € a month in Valencia. The course runs from 27 September 2027 to 23 June 2028.` },
{ id: 'austria', want: { currency: 'EUR', tuition: 1453, living: 1100, months: 9 }, text: `Notification of admission

Dear applicant, the Rectorate has admitted you to the Bachelor's programme in Physics. As a citizen of a third country you pay a tuition fee of €726.72 per semester. The student union fee is €24.70 per semester.

According to the student service, monthly living costs are about €1,100. The winter semester begins on 1 October 2027 and the summer semester ends on 30 June 2028.` },
{ id: 'canada-total', want: { currency: 'CAD', tuition: 22400, living: 1720, months: 8 }, text: `LETTER OF ACCEPTANCE

Program: Business Administration
Start date: 2027-09-07
Completion date: 2028-04-25

Tuition: $22,400 CAD
Ancillary fees: $1,150 CAD
Total due: $23,550 CAD

Immigration authorities require proof that you have $20,635 CAD per year for living expenses in addition to tuition.` },
{ id: 'australia-trimester', want: { currency: 'AUD', tuition: 34500, living: 2500, months: 9 }, text: `Dear applicant,

We are delighted to make you an offer for the Master of Information Technology. Tuition is A$11,500 per trimester, and you will study three trimesters in the year.

Health cover of A$720 must be bought before you apply for the visa. We recommend having A$2,500 a month for living expenses.

Your studies commence on 6 March 2028 and end on 1 December 2028.` },
{ id: 'turkey', want: { currency: 'TRY', tuition: 185000, living: 25000, months: 9 }, text: `Acceptance Letter

Dear student, you have been accepted to the Department of Psychology. The annual tuition fee is 185,000 TL. An amount of 20,000 TL is required for pre-registration.

The average monthly expense of a student is 25,000 TL. Lessons start on 20 September 2027 and finish on 16 June 2028.` },
{ id: 'romania', want: { currency: 'RON', tuition: 12500, living: 2500, months: 10 }, text: `Letter of acceptance to studies

The Ministry confirms that you may study Dentistry in Romanian. The tuition fee is 12,500 lei per year. Dormitory places cost 400 lei a month.

You will need approximately 2,500 lei per month for your living costs. The academic year begins on 1 October 2027 and ends on 21 July 2028.` },
{ id: 'poland-zl', want: { currency: 'PLN', tuition: 19600, living: 3000, months: 9 }, text: `Dear Candidate,

Congratulations on being accepted! Tuition is 9,800 zł per semester and the one-time enrolment fee is 85 zł. Life in Wrocław costs a student about 3,000 zł monthly.

The first semester opens on 1 October 2027 and the second one closes on 30 June 2028.` },
{ id: 'no-tuition-said', want: { currency: 'EUR', tuition: null, living: 750, months: 10 }, text: `Dear student,

We have reserved a place for you in the student exchange between our two universities from 6 September 2027 to 30 June 2028. Your home university will send you the details of your learning agreement.

Please note that living costs here are around €750 per month. A bus pass costs €45.` },
{ id: 'not-a-letter', want: { currency: null, tuition: null, living: null, months: null }, text: `Library news

The library is open every day from 8:00 to 22:00. From 3 January 2028 printing costs €0.05 a page and a locker costs €10 per semester. Lost books are charged at €35.

The book club meets on 14 February 2028. Bring a friend!` },
{ id: 'korea-won', want: { currency: 'KRW', tuition: 8400000, living: 850000, months: 10 }, text: `Dear student,

We are glad to tell you that you have passed the screening for the Department of Media. The tuition fee for one semester is 4,200,000 won, and the entrance fee is 300,000 won.

You will need about 850,000 won a month for meals, housing and transport. The spring semester starts on March 2, 2028, and the fall semester ends on December 20, 2028.` },
{ id: 'switzerland-first', want: { currency: 'CHF', tuition: 3320, living: 2000, months: 9 }, text: `Dear student

You have been admitted to the Bachelor programme in Economics. Tuition amounts to CHF 1,660 per semester; please pay the invoice for the first semester by 31 August 2027.

For accommodation, health insurance and food we advise a budget of CHF 2,000 per month. Lectures begin on 20 September 2027. The examination session ends on 9 June 2028.` },
{ id: 'france', want: { currency: 'EUR', tuition: 3941, living: 900, months: 10 }, text: `Pre-admission certificate

You have been admitted to the second year of the Licence in History. Registration fees for students from outside the European Union are €3,941 per year.

The budget of a student in Lyon is about €900 per month, including rent. The student life contribution (CVEC) of €105 is paid separately.

The academic year runs from 6 September 2027 to 30 June 2028.` },
{ id: 'months-only', want: { currency: 'USD', tuition: 6200, living: 600, months: 10 }, text: `Dear friend,

You are accepted to our medical faculty in Tbilisi! One year costs 6,200 US dollars, and the hostel with meals, together with transport and other everyday expenses, takes around 600 US dollars a month.

Studies go from September 2027 to June 2028. The application fee of 50 US dollars is not returned.` },
{ id: 'belgium-long', want: { currency: 'EUR', tuition: 7340, living: 1000, months: 10 }, text: `Office for International Students
Our reference: ADM/2027/11873

Dear applicant,

Thank you for your interest in our university and for the documents you sent us on 14 January 2027. The admissions committee has examined your file and has decided to admit you to the Master of Science in Water Resources Engineering.

This admission is valid for the academic year 2027-2028 only. The academic year starts on Monday 20 September 2027 and ends on Saturday 8 July 2028. Students who arrive after 15 October 2027 cannot be registered.

Conditions
Your diploma must be legalised before registration. Please bring the original and one certified copy. Copies sent by email are not accepted.

Costs
You will be charged a tuition fee of €7,340 for the year. Before we send your visa documents you must transfer an advance of €850, which we subtract from the fee when you register. The handling fee of €80 is not paid back.

Belgian law requires you to prove that you have enough means of subsistence. For this academic year the amount is set at €1,000 a month. A room in a student residence costs between €420 and €610 a month, and this is part of the amount above.

Questions
Our help desk is open from Monday to Thursday between 9.00 and 12.30. We answer most emails within 5 working days.

Yours faithfully,
Head of Admissions` },
{ id: 'uk-table', want: { currency: 'GBP', tuition: 14900, living: 1171, months: 9 }, text: `OFFER SUMMARY

Course          BSc (Hons) Psychology
Start date      27 September 2027
End date        9 June 2028
Tuition fee     £14,900
Scholarship     £2,500
Deposit         £3,000

Funds needed for the visa: £1,171 for every month of study, up to nine months.` },
{ id: 'school-fees', want: { currency: 'CHF', tuition: 27500, living: 1650, months: 10 }, text: `Dear parents,

We are pleased to confirm that your daughter has a place in our boarding-free day programme for the coming school year. School begins on 23 August 2027 and finishes on 23 June 2028.

The school fees are CHF 27,500 for the year. Uniforms are ordered separately and cost CHF 380.

Families of day students usually pay around CHF 1,650 per month for a guest family, meals and the train.` },
{ id: 'estonia', want: { currency: 'EUR', tuition: 5000, living: 550, months: 10 }, text: `Dear student,

Welcome to Tartu! You have been accepted to the Bachelor's programme in Science and Technology. The study fee is 2500 euros per semester.

Students living in a dormitory manage with 450-550 euros a month. The studies begin on 30 August 2027, the spring semester ends on 18 June 2028.

Please confirm your place by 10 June 2027.` },
{ id: 'usa-year', want: { currency: 'USD', tuition: 31720, living: 1400, months: 9 }, text: `Congratulations!

You have been admitted to the School of Arts and Sciences for the Fall 2027 semester.

2027-28 tuition: $31,720
Enrollment deposit: $250 (due May 15, 2027)
International student fee: $175 per semester

On-campus housing and a meal plan average $1,400 per month. Move-in day is August 25, 2027 and commencement for the spring term is on May 14, 2028.` },
{ id: 'monthly-tuition', want: { currency: 'EUR', tuition: 4500, living: 800, months: 10 }, text: `Hello and welcome,

you are registered for our art foundation course from 1 September 2027 until 30 June 2028. The course costs 450 euros per month, paid at the start of each month. Materials are about 60 euros a month.

For a room and food in Leipzig please reckon with 800 euros per month.` },
{ id: 'dates-deadline-first', want: { currency: 'EUR', tuition: 11000, living: 950, months: 9 }, text: `Dear applicant,

You must accept this offer by 1 March 2027. After 1 April 2027 the place will be given to someone else. The visa interview should be booked before 1 June 2027.

The programme itself opens on 14 September 2027 and its last examination is on 9 June 2028. We charge €11,000 a year for it. The deposit of €2,000 is taken off this amount.

Living in Nicosia will cost you roughly €950 a month.` },
{ id: 'weekly-rent', want: { currency: 'GBP', tuition: 16800, living: 1213, months: 12 }, text: `Dear applicant,

We are delighted to offer you a place on MA Journalism, starting on 13 September 2027 and ending on 1 September 2028. The fee for overseas students is £16,800.

Our students tell us they live on about £280 per week, rent included.

If you hold a scholarship letter, send it to us before you arrive.` },
{ id: 'slovakia-free', want: { currency: 'EUR', tuition: 0, living: 520, months: 10 }, text: `Decision on admission to study

You have been admitted to the study programme Slovak Language and Literature. Studies in the Slovak language are free of charge, no tuition is collected. The enrolment fee is 25 EUR.

Average monthly costs of a student are 520 EUR. Teaching begins on 20 September 2027, the examination period ends on 30 June 2028.` },
{ id: 'dubai-like', want: { currency: 'USD', tuition: 13200, living: 1100, months: 9 }, text: `LETTER OF ADMISSION

We are pleased to inform you that you have been granted admission to the Bachelor of Interior Design.

Annual programme fee: USD 13,200
Application fee: USD 60 (paid)
Refundable security deposit: USD 500
Estimated living expenses: USD 1,100 monthly

First day of classes: 6 September 2027
Last day of classes: 19 May 2028` },
{ id: 'japan-school', want: { currency: 'JPY', tuition: 760000, living: 120000, months: 12 }, text: `Certificate of Acceptance

Your enrolment in the general course of our Japanese language school has been approved. Period of enrolment: April 5, 2027 to March 24, 2028.

Breakdown of first-year payment
Selection fee: ¥22,000
Admission fee: ¥55,000
Tuition fee: ¥760,000
Facilities and activities: ¥48,000

Most of our students spend around ¥120,000 per month for rent, food and other needs.` },
{ id: 'poland-words', want: { currency: 'EUR', tuition: 3900, living: 700, months: 9 }, text: `Dear Candidate,

It is our pleasure to inform you about your admission to first-cycle studies in Tourism and Hospitality. For one academic year of studies you will pay 3900 EUR. The entry fee of 35 EUR should be paid together with it.

According to our students, 700 EUR per month is enough for a comfortable life in Poznan. Classes are held from 1 October 2027 to 25 June 2028.` },
{ id: 'greece-only-living', want: { currency: 'EUR', tuition: null, living: 680, months: 10 }, text: `Dear exchange student,

Your nomination has been accepted. You will study with us from 27 September 2027 to 14 July 2028.

Rents in Thessaloniki have gone up. Count on about €680 a month for a small flat, food and bills. The student card costs €12.

The welcome week programme will be sent to you in August.` },
{ id: 'event', want: { currency: null, tuition: null, living: null, months: null }, text: `Dear student,

You are invited to the International Night on 12 November 2027 at 18:00 in the main hall. Tickets cost €8 for students and €15 for guests. Food from 20 countries is included.

If you want to perform on stage, sign up before 1 November 2027. Volunteers get a voucher worth €20.` },
{ id: 'accommodation-only', want: { currency: 'EUR', tuition: null, living: 465, months: 10 }, text: `Confirmation of accommodation

Dear resident, we confirm your room in the student residence Campus Nord. The lease runs from 1 September 2027 to 30 June 2028.

Monthly rent including heating, water and internet: €465
Deposit: €930
Cleaning fee on departure: €70` },
{ id: 'nz-year', want: { currency: 'NZD', tuition: 36540, living: 1667, months: 9 }, text: `Kia ora,

We are happy to offer you a place in the Bachelor of Science at our Dunedin campus. International tuition for 2028 is NZ$36,540.

Immigration New Zealand asks you to show NZ$20,000 per year for living costs. The first semester begins on 28 February 2028 and the second semester ends on 11 November 2028.

An insurance policy of NZ$760 is compulsory.` },
{ id: 'sweden-program-total', want: { currency: 'SEK', tuition: 120000, living: 10584, months: null }, text: `Dear student,

You have been selected for the two-year Master's Programme in Game Design. The programme starts on 30 August 2027 and ends on 3 June 2029.

The tuition fee for the entire programme is SEK 240,000. The first instalment is SEK 60,000.

The Migration Agency requires that you have at least SEK 10,584 per month at your disposal.` },
{ id: 'hungary-forint', want: { currency: 'HUF', tuition: 1700000, living: 250000, months: 10 }, text: `Dear student,

You have been admitted to the Faculty of Music. The tuition fee is 850,000 Ft per semester. The use of practice rooms is included.

Students in Budapest need approximately 250,000 Ft a month. The study period is 6 September 2027 to 30 June 2028.` },
{ id: 'canada-weeks', want: { currency: 'CAD', tuition: 17600, living: 1500, months: 8 }, text: `Dear future student,

Here are the details of your college certificate in Early Childhood Education.

- Classes: September 7, 2027 to April 21, 2028
- International tuition: $17,600 (two terms)
- Books and uniforms: about $900
- Mandatory health plan: $620

You should have $1,500 a month for rent, groceries and your phone. We are in Winnipeg, Canada, so please also bring warm clothes!` },
{ id: 'italy-installments', want: { currency: 'EUR', tuition: 9200, living: 1050, months: 9 }, text: `Dear student,

we confirm your admission to the Master in Fashion Management. The enrolment is completed with the payment of the first instalment of 3.200 euro by 30 June 2027; the remaining 6.000 euro are due by 31 January 2028. The overall cost of the master is therefore 9.200 euro.

Milan is not a cheap city: a student spends about 1.050 euro per month. Lessons take place from 4 October 2027 to 30 June 2028.` },
{ id: 'china-usd', want: { currency: 'USD', tuition: 3800, living: 500, months: 10 }, text: `Admission Notice

Congratulations! You have been admitted to study Clinical Medicine in English. You should register between September 1 and September 5, 2027.

Tuition fee: 3,800 USD/year
Dormitory: 600 USD/year
Insurance: 120 USD/year
Living cost: about 500 USD/month

The school year finishes on July 5, 2028.` },
{ id: 'ireland-english', want: { currency: 'EUR', tuition: 3150, living: 1400, months: 8 }, text: `Dear student,

Thank you for booking with us. Your 25-week English course begins on Monday 11 October 2027. With the holidays your stay in Ireland lasts 8 months.

The price of your course is €3,150 and includes the exam and the learner protection fee. Immigration permission costs €300.

Dublin is expensive. Please plan at least €1,400 each month for your room, food and transport.` },
{ id: 'denmark-kr', want: { currency: 'DKK', tuition: 90000, living: 7500, months: 10 }, text: `Admission to Danish higher education

Dear applicant,

You have been offered a place on Computer Science (AP degree) in Aarhus, Denmark. As a non-EU citizen you must pay tuition of 45,000 kr. per semester. The tuition for the first semester must be paid within 14 days.

You will need about 7,500 kr. a month to live on. The programme starts on 1 September 2027 and the first year ends on 30 June 2028.` },
{ id: 'vague', want: { currency: null, tuition: null, living: null, months: 9 }, text: `Dear student,

We are pleased to offer you a place on the BA in Music. Fees and scholarships are described on our website, and you will receive an invoice in the summer.

The teaching year begins on 20 September 2027 and ends on 16 June 2028. Please reply to this letter within three weeks.` },
];
