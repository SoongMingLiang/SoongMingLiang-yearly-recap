// Everything you edit for 2026 lives in this file. Photos and video go in public/2026/.

// Went = places, made = work and things built, together = people and dogs, live = shows and races.
export type Kind = 'went' | 'made' | 'together' | 'live'

export type Day = {
  date: string // YYYY-MM-DD. Repeat a date to give one day several photos.
  kind: Kind // colours the tile; if a date repeats, its first entry decides
  title: string
  note?: string
  place?: string
  photo?: string // file name in public/2026/. Left out, the date becomes the picture.
  video?: string // file name in public/2026/; photo is then its cover image
  shape: 'wide' | 'square' | 'tall' // 4:3, 1:1, 3:4
  focus?: string // which part to keep when the shape crops the photo: '50% 0%' top, '50% 100%' bottom
}

// While true, search engines are asked not to list the page. Anyone with the link can still open it.
export const unlisted = true

// From this moment (Malaysia time) the page is a 404, unless the address ends in ?view=true.
export const closes = new Date('2027-01-02T00:00:00+08:00')

export const name = 'Ming Liang'

// Copies in public/2026/ have no GPS or camera data. Only publish copies, never the originals.
export const days: Day[] = [
  { date: '2026-01-01', kind: 'together', shape: 'wide', focus: '50% 75%', photo: '0101.webp', place: 'Ipoh', title: 'Two minutes into 2026', note: 'Mattress on the floor, and nobody dressed for the occasion.' },

  { date: '2026-02-20', kind: 'together', shape: 'wide', photo: '0220.webp', place: 'Ipoh', title: 'Everyone in one frame', note: 'Fourth night of Chinese New Year, table still full.' },

  { date: '2026-03-15', kind: 'together', shape: 'tall', photo: '0315.webp', title: 'Two in the morning, one more match', note: 'Cola had the best seat.' },

  { date: '2026-04-18', kind: 'together', shape: 'tall', photo: '0418.webp', place: 'Kuala Lumpur', title: 'One degree, one SpongeBob', note: 'My friend graduated, and even the flowers were smiling.' },

  { date: '2026-05-05', kind: 'went', shape: 'tall', photo: '0505.webp', place: 'Singapore', title: 'Looking up at Jewel', note: 'In Singapore for an AWS event.' },
  { date: '2026-05-05', kind: 'went', shape: 'tall', photo: '0505-2.webp', place: 'Singapore', title: 'The Merlion, after the rain', note: 'Caught up with a friend, and the catch-up turned into a walk.' },
  { date: '2026-05-31', kind: 'together', shape: 'wide', photo: '0531.webp', title: 'Eleven at night, table for eight', note: 'Nobody in a hurry to go home.' },

  { date: '2026-06-07', kind: 'went', shape: 'tall', photo: '0607.webp', place: 'Taipei', title: '4.25 am, by bike', note: 'Taipei was asleep. We were not.' },
  { date: '2026-06-07', kind: 'went', shape: 'tall', photo: '0607-2.webp', place: 'Taipei', title: 'Dinner at 4.44 am', note: 'Nineteen minutes later: egg crepes, dumplings, two big cups.' },
  { date: '2026-06-08', kind: 'went', shape: 'wide', focus: '50% 62%', photo: '0608.webp', place: 'Jiufen', title: 'Jiufen, inside a cloud' },
  { date: '2026-06-10', kind: 'went', shape: 'tall', photo: '0610.webp', place: 'Taipei', title: 'Ximending, shoulder to shoulder' },
  { date: '2026-06-11', kind: 'went', shape: 'tall', photo: '0611.webp', place: 'Taipei', title: 'Palm trees, past midnight', note: 'Riding through National Taiwan University.' },
  { date: '2026-06-12', kind: 'went', shape: 'tall', photo: '0612.webp', place: 'Taichung', title: 'Into Taichung, bags and all' },
  { date: '2026-06-12', kind: 'went', shape: 'square', focus: '50% 60%', photo: '0612-2.webp', place: 'Taichung', title: 'Feng Chia Night Market', note: 'Dinner, one stall at a time.' },
  { date: '2026-06-13', kind: 'together', shape: 'square', focus: '50% 57%', photo: '0613.webp', place: 'Taiwan', title: 'Graduation day', note: 'A friend’s big day. Gown, flowers, and a tree big enough for all of us.' },
  { date: '2026-06-14', kind: 'together', shape: 'square', focus: '50% 60%', photo: '0614.webp', title: 'Cola, all ears' },
  { date: '2026-06-18', kind: 'live', shape: 'square', focus: '50% 90%', photo: '0618.webp', place: 'Kuala Lumpur', title: 'Persona 5, with a full big band', note: 'Missed it in Japan in 2025, so I was lucky it came to KL.' },

  { date: '2026-07-05', kind: 'made', shape: 'wide', focus: '50% 100%', photo: '0705.webp', place: 'Kuala Lumpur', title: 'In line for the JLPT', note: 'Last chance to revise, standing up.' },

  { date: '2026-08-09', kind: 'live', shape: 'wide', focus: '50% 80%', photo: '0809.webp', place: 'Zepp Kuala Lumpur', title: 'Eve, live', note: 'The 廻帰 tour, one giant eye looking back at us.' },

  { date: '2026-09-12', kind: 'live', shape: 'wide', focus: '50% 57%', photo: '0912.webp', place: 'Bukit Jalil', title: 'Aaron\u00a0Kwok, Iconic', note: 'A sea of heads, and it was still worth it.' },

  { date: '2026-10-02', kind: 'live', shape: 'wide', photo: '1002.webp', place: 'Sepang', title: 'Race weekend, day one', note: 'Friday sun. The umbrellas were for shade.' },
  { date: '2026-10-04', kind: 'live', shape: 'tall', photo: '1004.webp', video: '1004.mp4', place: 'Sepang', title: 'Race day, in ponchos', note: 'By Sunday the umbrellas were for rain.' },
  { date: '2026-10-04', kind: 'live', shape: 'tall', photo: '1004-2.webp', place: 'Sepang', title: 'The run back to the car park', note: 'Race over, and still faster than the cars.' },

  { date: '2026-11-06', kind: 'live', shape: 'square', focus: '50% 80%', photo: '1106.webp', place: 'Petaling Jaya', title: 'FLOW, playing Naruto' },
  { date: '2026-11-08', kind: 'went', shape: 'tall', photo: '1108.webp', place: 'Port Dickson', title: 'Just before sunset' },
  { date: '2026-11-23', kind: 'made', shape: 'tall', photo: '1123.webp', place: 'Kuala Lumpur', title: 'Ready to scan', note: 'CloudJoi Connect. Lanyards out, laptops on, Monday morning.' },
  { date: '2026-11-28', kind: 'made', shape: 'tall', photo: '1128.webp', place: 'George Town', title: 'Literary festival weekend' },
  { date: '2026-11-28', kind: 'made', shape: 'tall', photo: '1128-2.webp', place: 'George Town', title: 'The view from the back room', note: 'Iced coffee and check-in code, getting ready for next week’s event in Miri.' },

  { date: '2026-12-03', kind: 'went', shape: 'tall', photo: '1203.webp', place: 'Miri', title: 'Landed in Miri' },
  { date: '2026-12-03', kind: 'went', shape: 'wide', focus: '50% 85%', photo: '1203-2.webp', place: 'Miri', title: 'Miri River outside of the hotel' },
  { date: '2026-12-04', kind: 'went', shape: 'tall', photo: '1204.webp', place: 'Brunei', title: 'Nine in the morning, still in Brunei', note: 'We got stranded, so we stayed the night.' },
  { date: '2026-12-04', kind: 'went', shape: 'tall', photo: '1204-2.webp', place: 'Bandar Seri Begawan', title: 'Coffee stop', note: 'Stranded again: our car battery died. We got coffee while finding a way back to Miri, then the mall closed for prayers with us locked inside.' },
  { date: '2026-12-04', kind: 'went', shape: 'tall', photo: '1204-3.webp', video: '1204-3.mp4', place: 'Bandar Seri Begawan', title: 'Friday, just past noon', note: 'Someone finally came and jump-started our car. Yaaaay, we are saved!' },
  { date: '2026-12-04', kind: 'made', shape: 'tall', photo: '1204-4.webp', place: 'Miri', title: 'Back in Miri, back to work', note: 'Kimbap on the left, ticket orders on the right.' },
  { date: '2026-12-06', kind: 'made', shape: 'tall', photo: '1206.webp', place: 'Kuala Lumpur', title: 'JLPT N3, pencils down', note: 'Results come next year.' },
  { date: '2026-12-13', kind: 'together', shape: 'tall', photo: '1213.webp', place: 'Kuala Lumpur', title: 'A slice with my name on it', note: 'A simple birthday celebration.' },
  { date: '2026-12-27', kind: 'together', shape: 'tall', photo: '1227.webp', title: 'Coffee, with a smile' },
  { date: '2026-12-29', kind: 'made', shape: 'square', photo: '1229.webp', place: 'Ipoh', title: 'Built a Rayquaza', note: 'Half past midnight, and it stands up on its own.' },
]

// Whole numbers of days. kind sets the colour, matching the calendar; without one the tile is yellow.
export const counted: { days: number; label: string; note: string; kind?: Kind }[] = [
  // 5 May Singapore, 7 to 13 June Taiwan, 3 and 4 December Brunei
  { days: 10, label: 'days outside Malaysia', note: 'Singapore, Taiwan and Brunei.', kind: 'went' },
  // 18 June, 9 August, 12 September, 2 and 4 October, 6 November
  { days: 6, label: 'days at a show or race', note: 'Four concerts and a race weekend.', kind: 'live' },
  // 23 and 28 November, 4 December
  { days: 3, label: 'days working at events', note: 'CloudJoi Connect, George Town and Miri.', kind: 'made' },
  // 3 and 4 December
  { days: 2, label: 'days stranded in Brunei', note: 'Customs closed at 10pm, one dead battery, one locked mall.' },
]

export const letter = {
  title: 'What I’m taking with me',
  lines: [
    'Go to the show. It might come to you a year later.',
    'Check the car battery before crossing a border.',
    'Say yes to dinner at 4.44 am.',
  ],
  close: 'Thank you to everyone who rode, queued, ran and got stranded with me. It has been a hectic year, both physically and mentally, but I am grateful for the people who made it worthwhile.',
  next: 'On to 2027',
}
