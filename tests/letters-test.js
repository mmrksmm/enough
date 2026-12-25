// 24 invented letters from the check before the last one, written before the first run on them.
// That run got 86 of 96 values right. Two mistakes were corrected after it: dates like 01.09.2027 in a letter with dollars, and "four terms a year".
module.exports = [
{ id: 'lithuania', want: { currency: 'EUR', tuition: 3560, living: 600, months: 10 }, text: `Dear applicant,

We are happy to announce that you have been selected for the bachelor programme in Creative Industries at our university in Vilnius.

For the coming year the price of studies is EUR 3,560. It may be split into two payments. The application fee you paid (EUR 100) is not deducted.

Students usually tell us that EUR 600 a month covers a dormitory room, groceries and transport.

Introduction week begins on 30 August 2027 and the summer session closes on 23 June 2028.` },
{ id: 'uk-pg', want: { currency: 'GBP', tuition: 21800, living: 1529, months: 12 }, text: `Offer reference 27/PG/40412

Dear applicant,

I am pleased to offer you a full-time place on MSc International Development for entry in September 2027.

Start date: 27 September 2027
Expected end date: 22 September 2028
Tuition fee for the first year: £21,800
Fee status: Overseas

A non-refundable deposit of £2,500 must reach us by 16 July 2027.

As the course is in London, UKVI will expect you to hold £1,529 per month towards your living costs, for a maximum of nine months.` },
{ id: 'berlin-private', want: { currency: 'EUR', tuition: 9960, living: 1050, months: 11 }, text: `Hi there,

You made it! Your place on the UX Design Diploma in Berlin is waiting for you. We kick off on 6 October 2027 and hand out the diplomas on 31 August 2028.

Tuition: 4.980 € per semester (two semesters)
One-off registration: 150 €

How much do you need to live in Berlin? Our students say 1.050 € a month with a room in a shared flat.` },
{ id: 'usa-public', want: { currency: 'USD', tuition: 24650, living: 1233, months: 9 }, text: `Office of International Admissions

Dear student,

It is my pleasure to inform you of your admission to the undergraduate program in Environmental Science beginning in Fall 2027.

Estimated expenses for nine months (August 23, 2027 - May 13, 2028)
Nonresident tuition: $24,650
Living expenses: $11,100
Health insurance: $2,380
Books: $900

You must submit proof of funds covering these amounts before we can issue your Form I-20.` },
{ id: 'exchange-iceland', want: { currency: 'EUR', tuition: 0, living: 1500, months: 9 }, text: `Dear exchange student,

Welcome to Reykjavik! As an exchange student you are exempt from tuition fees. You will only pay the registration fee of 75 euros.

Iceland is expensive, so please count on at least 1,500 euros a month for rent and food. The autumn term starts on 23 August 2027. The spring term ends on 12 May 2028.` },
{ id: 'australia-college', want: { currency: 'AUD', tuition: 18900, living: 2480, months: 10 }, text: `Letter of Offer and Written Agreement

Course: Diploma of Hospitality Management
Course dates: 7 February 2028 to 1 December 2028
Total tuition fees: AUD 18,900
Materials fee: AUD 450
Enrolment fee: AUD 250

Student visa holders must have access to sufficient funds. The current requirement works out at AUD 2,480 for each month of stay.` },
{ id: 'latvia-medicine', want: { currency: 'EUR', tuition: 14000, living: 750, months: 10 }, text: `CERTIFICATE

This is to certify that the applicant has been accepted to the study programme "Medicine" (6 years, 360 ECTS). The studies are conducted in English.

The study fee in the academic year 2027/2028 is 14 000 EUR. It must be paid by 1 August 2027.

Average living expenses are 750 EUR per month. The autumn semester begins on 1 September 2027, the spring semester ends on 30 June 2028.` },
{ id: 'spain-visa', want: { currency: 'EUR', tuition: 6300, living: 600, months: 9 }, text: `To whom it may concern

This letter confirms that the student is enrolled in the Master's Degree in Hispanic Studies from 20 September 2027 until 16 June 2028.

The student has to pay enrolment fees of 6,300 € for the full year, of which 1,000 € have been received.

According to the consulate, the student must show at least 600 € for every month of stay.` },
{ id: 'cyprus', want: { currency: 'EUR', tuition: 8940, living: 800, months: 9 }, text: `Dear student,

On behalf of the Admissions Office I would like to congratulate you on your acceptance to the BSc in Accounting.

Your annual tuition amounts to €11,175. You have been granted a 20% scholarship, so you will pay €8,940 per year.

The Fall semester starts on 27 September 2027 and the Spring semester finishes on 2 June 2028. Off-campus students spend about €800 monthly.` },
{ id: 'singapore-letter', want: { currency: 'SGD', tuition: 45150, living: 2100, months: 9 }, text: `Dear applicant

ADMISSION TO THE MASTER OF PUBLIC HEALTH

We are pleased to offer you admission as a full-time student from 10 August 2027 to 12 May 2028.

The tuition fee for the programme is S$45,150 inclusive of GST. An acceptance fee of S$5,000 is payable within 21 days and will be offset against the tuition fee.

Accommodation, meals, transport and personal expenses come to approximately S$2,100 per month.` },
{ id: 'language-camp', want: { currency: 'GBP', tuition: 5400, living: 960, months: 9 }, text: `Booking confirmation

General English, 20 lessons a week
First day: Monday 4 October 2027
Last day: Friday 23 June 2028
Course price: £5,400
Homestay with half board: £960 per month
Airport transfer: £85

Thank you for choosing our school in Brighton!` },
{ id: 'newsletter-money', want: { currency: null, tuition: null, living: null, months: null }, text: `Career Service News

Summer internships at the city museum are open now. Interns receive €520 per month and a lunch card worth €60. The internship lasts from 1 June 2028 to 31 August 2028.

Looking for a bike? The student bike shop repairs yours for €15.` },
{ id: 'norway-tuition', want: { currency: 'NOK', tuition: 168000, living: 15169, months: 10 }, text: `Dear applicant,

You have been offered admission to the Master's degree in Aquaculture. Students from countries outside the EU/EEA pay NOK 84,000 in tuition each semester.

The immigration office wants to see that you have NOK 15,169 per month for subsistence.

The study year starts on 16 August 2027 and ends on 14 June 2028. Pay the first semester before 1 July 2027.` },
{ id: 'ukraine-style', want: { currency: 'USD', tuition: 2900, living: 350, months: 10 }, text: `INVITATION FOR STUDY

The university invites you to study at the Faculty of Economics. Course duration: 01.09.2027 - 30.06.2028.

Cost of training is 2,900 USD per academic year.
Cost of living in a hostel is 60 USD per month.
Cost of food and other needs is up to 350 USD per month.

This invitation is valid until 15.10.2027.` },
{ id: 'finland-scholar', want: { currency: 'EUR', tuition: 13000, living: 850, months: 10 }, text: `Dear student,

Congratulations! You have been admitted to the Master's Programme in Computer Science.

As a citizen of a non-EU country you are liable to pay tuition fees. The fee is €13,000 per academic year. You have also been awarded a grant which covers 50% of the fee in the first year.

Monthly living costs for a single student are approximately €850. The academic year begins on 30 August 2027 and ends on 17 June 2028.` },
{ id: 'germany-blocked', want: { currency: 'EUR', tuition: 3000, living: 992, months: 10 }, text: `Notice of admission

Dear applicant,

we are pleased to admit you to the first semester of Electrical Engineering in the winter semester 2027/28.

International students from non-EU countries pay tuition fees of 1,500 euros per semester in Baden-Württemberg. In addition, all students pay an administration fee of 70 euros and a contribution of 98 euros to the student services.

To receive a visa you will need a blocked account with 11,904 euros, that is 992 euros for each month.

The lecture period begins on 4 October 2027. The summer semester lectures end on 21 July 2028.` },
{ id: 'only-tuition-date', want: { currency: 'EUR', tuition: 5600, living: null, months: null }, text: `Dear applicant,

You have been accepted. The tuition fee is EUR 5,600 per year, payable by 31 July 2027 to the account below.

Studies start on 1 October 2027. More details will follow by email.` },
{ id: 'dorm-offer', want: { currency: 'PLN', tuition: null, living: null, months: 9 }, text: `Dear student,

A place in dormitory number 4 has been assigned to you from 1 October 2027 to 30 June 2028. When you arrive, please pay a key deposit of 200 PLN and a registration charge of 30 PLN at the front desk.

Quiet hours are from 22:00 to 6:00.` },
{ id: 'hk-long', want: { currency: 'HKD', tuition: 145000, living: 12000, months: 9 }, text: `Dear applicant,

I am pleased to inform you that your application for admission to the Bachelor of Arts (Honours) programme has been successful.

1. Tuition fee
The tuition fee for non-local students in 2027/28 is HK$145,000. A deposit equal to one half of the tuition fee, HK$72,500, has to be settled by 30 April 2027. It is not refundable and not transferable.

2. Residence
A place in a student hall costs HK$7,800 per semester but cannot be guaranteed.

3. Budget
We advise you to have around HK$12,000 a month for accommodation, meals, transport and personal items.

4. Dates
The first semester commences on 1 September 2027 and the second semester concludes on 27 May 2028.` },
{ id: 'croatia', want: { currency: 'EUR', tuition: 3000, living: 700, months: 9 }, text: `Dear student,

We are pleased to welcome you to the University of Zagreb. Foreign students are charged €3,000 per academic year for the programme in English.

A single person can live here on approximately €700 a month. Lectures take place from October 2027 to June 2028.` },
{ id: 'canada-french', want: { currency: 'CAD', tuition: 26400, living: 1450, months: 8 }, text: `Offer of admission

Program: B.Sc. Biology
Fall and winter terms: September 1, 2027 to April 30, 2028

Tuition fees for international students: $26,400 for the two terms
Compulsory fees: $1,320
Living in Montréal: about $1,450 per month (rent, food, public transit)

Please confirm your acceptance by June 1, 2027 by paying $300.` },
{ id: 'czech-free', want: { currency: 'CZK', tuition: 0, living: 13500, months: 10 }, text: `Decision

You have been admitted to the study programme Czech Philology. As the programme is taught in Czech, it is tuition-free. An administrative fee of CZK 790 was paid with the application.

For your visa, a bank statement showing CZK 13,500 per month is recommended.

Teaching starts on 20 September 2027 and the academic year ends on 30 June 2028.` },
{ id: 'seoul-institute', want: { currency: 'KRW', tuition: 7120000, living: 1000000, months: 12 }, text: `Dear student,

Your application to our Korean Language Institute has been accepted. The regular programme has four terms a year and the tuition is KRW 1,780,000 per term.

Period of study: March 6, 2028 to February 20, 2029
Application fee: KRW 80,000

Students living off campus spend about KRW 1,000,000 per month.` },
{ id: 'short-note', want: { currency: 'EUR', tuition: 2400, living: 500, months: 10 }, text: `Good afternoon! Your documents are fine and you are accepted for the preparatory year in Sofia. It costs €2,400, and 500 euros a month will be enough for everything else. The lessons start on 15 September 2027 and end on 30 June 2028. See you soon!` },
];
