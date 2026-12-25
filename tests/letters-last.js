// The last check: 24 invented letters written after the work on the reader, before the first run on them.
// That first run got 91 of 96 values right. It missed "does not charge tuition fees", "between €156 and €3,900", "fees paid to date",
// "10 monthly payments of" and "you'll be done by". All five are corrected, so these letters are no longer new to the reader.
module.exports = [
{ id: 'uk-statement', want: { currency: 'GBP', tuition: 23750, living: null, months: 12 }, text: `UNCONDITIONAL OFFER

Course title: MSc Data Analytics
Course start date: 27/09/2027
Course end date: 15/09/2028
Tuition fees for the first year of the course: £23,750.00
Tuition fees paid to date: £2,000.00

Please check that these details are right before we issue your statement for the visa application. The statement stays valid for six months.` },
{ id: 'us-estimate', want: { currency: 'USD', tuition: 31200, living: 1600, months: 9 }, text: `Dear Student,

Congratulations! Below you will find the estimated costs for one academic year of 9 months.

Tuition and fees: $31,200
Living expenses: $14,400
Books and supplies: $900
Health insurance: $2,310

You must send us a bank letter that covers the total of $48,810 before we can prepare your I-20.

International Student Services, Ohio` },
{ id: 'germany-free', want: { currency: 'EUR', tuition: 0, living: 992, months: 12 }, text: `Dear Ms Example,

you have been admitted to the bachelor's programme in Physics. Our university does not charge tuition fees. You only pay the semester contribution of 312.50 euros, which includes the regional train ticket.

For your residence permit you have to show 11,904 euros on a blocked account. This is 992 euros for every month.

The programme begins on 1 October 2027. The second semester ends on 30 September 2028.` },
{ id: 'netherlands', want: { currency: 'EUR', tuition: 18600, living: 1300, months: 12 }, text: `Dear applicant,

It is my pleasure to inform you that you have been admitted to the MSc Marine Sciences. The institutional tuition fee for 2027-2028 is € 18,600. Living in our city costs between € 900 and € 1,300 a month, and finding a room can take a long time, so please begin early.

The programme starts on 1 September 2027 and runs until 31 August 2028.

Kind regards,
Admissions` },
{ id: 'sweden-two-years', want: { currency: 'SEK', tuition: 77500, living: 10584, months: null }, text: `Notification of selection results

You have been offered a place on the Master's Programme in Wood Technology, 120 credits. This is a two-year programme. The total tuition fee for the whole programme is SEK 155,000. The first payment is SEK 38,750 and has to reach us by 1 June 2027.

To get a residence permit you must be able to support yourself with at least SEK 10,584 per month.` },
{ id: 'canada', want: { currency: 'CAD', tuition: 28450, living: 1650, months: 8 }, text: `Dear Applicant,

We are delighted to welcome you to our college in Halifax, Canada. Classes start on September 7, 2027. The last exams are written on April 28, 2028, which is the end of your study year.

Your tuition is $28,450 for the year. We suggest that you set aside $1,650 every month for rent, groceries and your phone. The health plan of $760 is billed separately.` },
{ id: 'australia', want: { currency: 'AUD', tuition: 38400, living: 2476, months: 11 }, text: `LETTER OF OFFER

Campus: Brisbane, Australia
Course commencement: 19 July 2027
Course completion: 16 June 2028
Tuition fee: A$38,400 per annum
Overseas student health cover: A$620

The Department of Home Affairs asks students to have A$29,710 a year for their living costs, not counting tuition and travel.` },
{ id: 'japan', want: { currency: 'JPY', tuition: 535800, living: 95000, months: 12 }, text: `To the successful applicant

You have passed the selection for the Faculty of Letters. Your studies run from April 2027 to March 2028.

Entrance fee: 282,000 yen (paid once)
Annual tuition: 535,800 yen

Students who live alone in our town spend about 95,000 yen a month, including rent.` },
{ id: 'korea-exchange', want: { currency: 'KRW', tuition: 4350000, living: 900000, months: 4 }, text: `Dear exchange student,

Your nomination has been accepted. You will spend one semester with us, from 2 March 2028 to 21 June 2028. The tuition fee is KRW 4,350,000 per semester. The dormitory asks for a deposit of KRW 100,000. Please plan about KRW 900,000 a month for living expenses.` },
{ id: 'poland', want: { currency: 'PLN', tuition: 19600, living: 2600, months: 9 }, text: `Dear Candidate,

The Admission Board has decided to accept you for first-cycle studies in Architecture, taught in English. Tuition amounts to PLN 9,800 per semester and must be paid before the semester begins. The application fee of PLN 85 is not refundable.

Our students need around PLN 2,600 a month for a room, food and city transport. The academic year begins on 1 October 2027 and ends on 30 June 2028.` },
{ id: 'czechia', want: { currency: 'CZK', tuition: 120000, living: 14000, months: 10 }, text: `Decision on admission

You are admitted to the study programme Applied Chemistry.
Price of studies in English: CZK 120,000 per academic year
Usual monthly costs of a student: CZK 14,000
Beginning of teaching: 20 September 2027
End of the examination period: 7 July 2028

You can appeal against this decision within 30 days.` },
{ id: 'italy', want: { currency: 'EUR', tuition: 3900, living: 800, months: 10 }, text: `Dear student,

we are happy to confirm your admission to our degree in Agricultural Sciences. What you pay depends on the income of your family: tuition is between €156 and €3,900 per year. Besides that there is a regional tax of €140.

Life here is not expensive. With €800 a month you can pay for a room, eat well and see the sea on Sundays.

Lessons start on 20 September 2027. The last exam session closes on 14 July 2028.` },
{ id: 'france', want: { currency: 'EUR', tuition: 3941, living: 615, months: 10 }, text: `Dear Student,

You have been accepted into the second year of the Master in Public Policy. For students from outside the European Union the registration fee is €3,941 per year. You must also pay the student contribution of €105 before you register.

The consulate will ask you to prove that you have at least €615 for each month. The year runs from 6 September 2027 to 30 June 2028.` },
{ id: 'spain-monthly', want: { currency: 'EUR', tuition: 6500, living: 950, months: 10 }, text: `Hello!

Good news: you have a place on our cooking and hospitality course. The course costs 6,500 euros and you can pay it in 10 monthly payments of 650 euros. The uniform is another 120 euros.

A shared flat, food and the bus come to roughly 950 euros a month.

We start in October 2027 and finish in July 2028. See you soon!` },
{ id: 'switzerland', want: { currency: 'CHF', tuition: 1460, living: 2300, months: null }, text: `Admission to the Master's programme

We are pleased to confirm your admission to the two-year Master's programme in Mathematics. The tuition fee is CHF 730 per semester. Please expect living costs of CHF 1,900 to CHF 2,300 per month. Enrolment closes on 31 August 2027.` },
{ id: 'turkey', want: { currency: 'TRY', tuition: 185000, living: 28000, months: 9 }, text: `Dear Student,

You have earned the right to register in our Faculty of Economics. The annual tuition fee for international students is 185,000 TL. It is possible to pay in two instalments.

According to our survey a student in the city spends 28,000 TL per month.

Classes begin on 27 September 2027 and the spring semester ends on 11 June 2028.` },
{ id: 'singapore', want: { currency: 'SGD', tuition: 17550, living: 1400, months: 9 }, text: `Offer of admission

After the tuition grant, your fee is S$17,550 per annum. Without the grant it would be S$38,200. A hostel room and meals cost about S$1,400 monthly.

The academic year starts on 9 August 2027 and finishes on 7 May 2028. Please accept this offer by 31 May 2027.` },
{ id: 'malaysia', want: { currency: 'MYR', tuition: 24000, living: 1800, months: 9 }, text: `Dear Applicant,

Programme: Diploma in Animation
Intake: 6 September 2027
End of the final term: 2 June 2028
Tuition: RM 24,000 a year
International student charge: RM 2,150 (once)

We advise you to have RM 1,800 per month for living expenses in Penang.` },
{ id: 'china-grant', want: { currency: 'CNY', tuition: 0, living: 3500, months: 11 }, text: `Dear friend,

Congratulations on your scholarship! Tuition is waived for you, and you will receive CNY 3,000 every month from the university. Life in the city costs about CNY 3,500 a month, so please bring some savings with you.

Your programme takes place between September 2027 and July 2028.` },
{ id: 'language-school', want: { currency: 'EUR', tuition: 2480, living: 1148, months: 5 }, text: `Booking confirmation

General English course in Dublin, 20 lessons a week
First day: 10 January 2028
Last day: 26 May 2028
Course price: €2,480
Host family with half board: €265 per week
Airport transfer: €70` },
{ id: 'waiting-list', want: { currency: null, tuition: null, living: null, months: null }, text: `Dear applicant,

Thank you for your interest in our university. Your application was strong, but there were more good candidates than places. We have put you on the waiting list and will write to you again by 15 July 2027. You do not need to do anything until then.` },
{ id: 'norway', want: { currency: 'NOK', tuition: 178000, living: 12641, months: 10 }, text: `Offer of admission 2027/2028

We offer you a place on the bachelor's programme in Nursing Science. Students from outside Europe pay a tuition fee of NOK 178,000 per year.

To receive a residence permit you must have NOK 151,690 per year for your living expenses in Norway.

Orientation week starts on 9 August 2027. Teaching starts on 16 August 2027 and the spring term ends on 9 June 2028.` },
{ id: 'ireland-email', want: { currency: 'EUR', tuition: 14300, living: null, months: 9 }, text: `Hi there,

Just a quick note to say you're in! The official letter will follow by post. Fees for non-EU students are €14,300 this year, and we need €500 of that by the end of May to hold your place.

Term kicks off on 13 September 2027 and you'll be done by 26 May 2028.

Any questions, just reply to this email.` },
{ id: 'dates-only', want: { currency: null, tuition: null, living: null, months: 10 }, text: `Dear parents,

Your child has been given a place in our boarding school for the coming school year. The school year begins on Monday, 30 August 2027 and ends on Friday, 23 June 2028. The holidays are from 20 December 2027 to 7 January 2028 and from 3 to 14 April 2028. You will receive the invoice in a separate letter.` }
];
